import { Buffer } from 'node:buffer'
import { createHash } from 'node:crypto'
import { readdir, rm } from 'node:fs/promises'
import path from 'node:path'
import process from 'node:process'
import { loadExistingFile, readJsonFile, writeJsonFile } from './cache.ts'
import { PATHS, repoRelative, UPSTREAM_SOURCE } from './config.ts'
import { fetchJson, fetchWithRetry, mapLimit, sha256, writeFileAtomic, writeIfChanged } from './http.ts'
import { SOURCE_FILES } from './source-map.ts'

export interface SourceRunOptions {
  /** Override the pinned commit; the pin itself lives in `UPSTREAM_SOURCE.ref`. */
  ref?: string
  force?: boolean
  dryRun?: boolean
  onLog?: (message: string) => void
}

export interface SourceTreeEntry {
  dest: string
  path: string
  /** Upstream tree URL at the pinned commit. */
  url: string
  files: number
  bytes: number
}

export interface SourceFileEntry {
  path: string
  bytes: number
  sha256: string
}

export interface SourceManifest {
  upstream: {
    repository: string
    url: string
    ref: string
    /** Upstream commit URL, so a reader can diff the snapshot against `androidx-main`. */
    commitUrl: string
    commitDate: string
    license: string
    licenses: SourceFileEntry[]
    trees: SourceTreeEntry[]
  }
  /** Sorted by `path`; paths are relative to `skills/material-implementation/source/`. */
  files: SourceFileEntry[]
}

interface RemoteEntry {
  path: string
  size: number
  sha: string
}

const API = `https://api.github.com/repos/${UPSTREAM_SOURCE.repository}`
const RAW = `https://raw.githubusercontent.com/${UPSTREAM_SOURCE.repository}`

function githubHeaders(): Record<string, string> {
  const headers: Record<string, string> = { accept: 'application/vnd.github+json' }
  const token = process.env.GITHUB_TOKEN
  if (token) {
    headers.authorization = `Bearer ${token}`
  }
  return headers
}

function rateLimitHint(url: string, error: unknown): Error {
  const message = error instanceof Error
    ? error.message
    : String(error)
  if (/HTTP 40[13]|HTTP 429/.test(message)) {
    return new Error(`${message}\nGitHub rejected ${url} (unauthenticated: 60 requests/hour). Set GITHUB_TOKEN to raise the limit; directory listings are cached in cache/source/.`)
  }
  return error instanceof Error
    ? error
    : new Error(message)
}

/**
 * Only clean commit SHAs and ref names are accepted, so `--ref` can never
 * escape the cache directory or inject URL path segments.
 */
export function validateRef(ref: string): string {
  if (
    !/^[\w.-]+$/.test(ref)
    || ref.startsWith('-')
    || ref === '.'
    || ref.includes('..')
  ) {
    throw new Error(`Invalid git ref "${ref}": expected a commit SHA or ref name matching [A-Za-z0-9._-]+ (no path separators, "..", or leading "-")`)
  }
  return ref
}

function cachePath(ref: string, ...segments: string[]): string {
  return path.join(PATHS.sourceCache, validateRef(ref), ...segments)
}

async function loadCommitDate(ref: string, options: SourceRunOptions): Promise<string> {
  const file = cachePath(ref, 'commit.json')
  if (!options.force) {
    const cached = await readJsonFile<{ date?: string }>(file)
    if (cached?.date) {
      return cached.date
    }
  }
  const url = `${API}/commits/${ref}`
  let commit: { commit?: { committer?: { date?: string } } }
  try {
    commit = await fetchJson<typeof commit>(url, {
      headers: githubHeaders(),
    })
  }
  catch (error) {
    throw rateLimitHint(url, error)
  }
  const date = commit.commit?.committer?.date
  if (!date) {
    throw new Error(`No committer date for ${UPSTREAM_SOURCE.repository}@${ref}`)
  }
  await writeJsonFile(file, { date })
  return date
}

async function listRemoteTree(ref: string, root: string, options: SourceRunOptions): Promise<RemoteEntry[]> {
  const file = cachePath(ref, `${root.replaceAll('/', '-')}.tree.json`)
  if (!options.force) {
    const cached = await readJsonFile<RemoteEntry[]>(file)
    if (cached) {
      return cached
    }
  }
  const entries: RemoteEntry[] = []
  async function walk(dir: string): Promise<void> {
    const url = `${API}/contents/${dir}?ref=${ref}`
    let items: Array<{ type: string, path: string, size?: number, sha: string }>
    try {
      items = await fetchJson<typeof items>(url, {
        headers: githubHeaders(),
      })
    }
    catch (error) {
      throw rateLimitHint(url, error)
    }
    for (const item of items) {
      if (item.type === 'dir') {
        await walk(item.path)
      }
      else if (item.type === 'file') {
        entries.push({ path: item.path, size: item.size ?? 0, sha: item.sha })
      }
    }
  }
  await walk(root)
  entries.sort((a, b) => a.path.localeCompare(b.path))
  await writeJsonFile(file, entries)
  return entries
}

/** `git` names a blob by the sha1 of its header plus content, so the API's `sha` verifies the download. */
function gitBlobSha(buffer: Buffer): string {
  return createHash('sha1').update(`blob ${buffer.length}\0`).update(buffer).digest('hex')
}

async function readBlob(ref: string, remotePath: string, expected: RemoteEntry, options: SourceRunOptions): Promise<Buffer> {
  const file = cachePath(ref, 'blob', remotePath)
  if (!options.force) {
    const cached = await loadExistingFile(file)
    if (cached && cached.length === expected.size) {
      return cached
    }
  }
  const url = `${RAW}/${ref}/${remotePath}`
  const response = await fetchWithRetry(url)
  if (!response.ok) {
    throw new Error(`HTTP ${response.status} for ${url}`)
  }
  const buffer = Buffer.from(await response.arrayBuffer())
  if (buffer.length !== expected.size) {
    throw new Error(`${remotePath}: expected ${expected.size} bytes, received ${buffer.length}`)
  }
  if (gitBlobSha(buffer) !== expected.sha) {
    throw new Error(`${remotePath}: blob sha mismatch (expected ${expected.sha})`)
  }
  await writeFileAtomic(file, buffer)
  return buffer
}

/**
 * The license sits outside the vendored subtrees, so no tree listing carries
 * its blob sha; the download is checked for being non-empty and recorded by
 * sha256 like every other file, which a rerun compares against.
 */
async function readRootFile(ref: string, remotePath: string, options: SourceRunOptions): Promise<Buffer> {
  const file = cachePath(ref, 'blob', remotePath)
  if (!options.force) {
    const cached = await loadExistingFile(file)
    if (cached && cached.length > 0) {
      return cached
    }
  }
  const url = `${RAW}/${ref}/${remotePath}`
  const response = await fetchWithRetry(url)
  if (!response.ok) {
    throw new Error(`HTTP ${response.status} for ${url}`)
  }
  const buffer = Buffer.from(await response.arrayBuffer())
  if (buffer.length === 0) {
    throw new Error(`${remotePath} at ${ref} is empty`)
  }
  await writeFileAtomic(file, buffer)
  return buffer
}

async function listLocalFiles(dir: string): Promise<string[]> {
  const entries = await readdir(dir, { withFileTypes: true }).catch(() => [])
  const files: string[] = []
  for (const entry of entries) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      files.push(...await listLocalFiles(full))
    }
    else {
      files.push(full)
    }
  }
  return files
}

/** The vendored tree mirrors one commit exactly, so stray files are always stale. */
async function pruneSourceTree(keep: ReadonlySet<string>): Promise<number> {
  const local = await listLocalFiles(PATHS.sourceTree)
  let removed = 0
  for (const file of local) {
    if (!keep.has(path.relative(PATHS.sourceTree, file).split(path.sep).join('/'))) {
      await rm(file)
      removed++
    }
  }
  const directories = [
    ...new Set(local.map(file => path.dirname(file))),
  ]
    .sort((a, b) => b.split(path.sep).length - a.split(path.sep).length)
  for (const directory of directories) {
    const empty = (await readdir(directory).catch(() => ['keep'])).length === 0
    if (empty) {
      await rm(directory).catch(() => {})
    }
  }
  return removed
}

export async function vendorSource(options: SourceRunOptions = {}): Promise<SourceManifest> {
  const log = options.onLog ?? (() => {})
  const ref = validateRef(options.ref ?? UPSTREAM_SOURCE.ref)
  if (options.ref && options.ref !== UPSTREAM_SOURCE.ref) {
    log(`warning: --ref overrides the pin; update UPSTREAM_SOURCE.ref in scripts/crawl/config.ts to keep the snapshot reproducible`)
  }
  const commitDate = await loadCommitDate(ref, options)
  const blobs = new Map<string, Buffer>()
  const files: SourceFileEntry[] = []
  const licenses: SourceFileEntry[] = []
  const trees: SourceTreeEntry[] = []

  for (const tree of UPSTREAM_SOURCE.trees) {
    const remote = await listRemoteTree(ref, tree.path, options)
    if (remote.length === 0) {
      throw new Error(`${tree.path} is empty at ${ref}; the upstream layout moved`)
    }
    const buffers = await mapLimit(remote, 4, entry => readBlob(ref, entry.path, entry, options))
    let bytes = 0
    remote.forEach((entry, index) => {
      const buffer = buffers[index] as Buffer
      const dest = `${tree.dest}/${entry.path.slice(tree.path.length + 1)}`
      bytes += buffer.length
      blobs.set(dest, buffer)
      files.push({
        path: dest,
        bytes: buffer.length,
        sha256: sha256(buffer),
      })
    })
    trees.push({
      dest: tree.dest,
      path: tree.path,
      url: `https://github.com/${UPSTREAM_SOURCE.repository}/tree/${ref}/${tree.path}`,
      files: remote.length,
      bytes,
    })
    log(`${tree.dest}: ${remote.length} files, ${(bytes / 1024 / 1024).toFixed(2)} MB`)
  }

  for (const license of UPSTREAM_SOURCE.licenses) {
    const buffer = await readRootFile(ref, license, options)
    blobs.set(path.basename(license), buffer)
    licenses.push({
      path: path.basename(license),
      bytes: buffer.length,
      sha256: sha256(buffer),
    })
  }

  files.sort((a, b) => a.path.localeCompare(b.path))
  const manifest: SourceManifest = {
    upstream: {
      repository: UPSTREAM_SOURCE.repository,
      url: `https://github.com/${UPSTREAM_SOURCE.repository}`,
      ref,
      commitUrl: `https://github.com/${UPSTREAM_SOURCE.repository}/commit/${ref}`,
      commitDate,
      license: UPSTREAM_SOURCE.license,
      licenses,
      trees,
    },
    files,
  }

  const bytes = files.reduce((total, file) => total + file.bytes, 0)
  if (options.dryRun) {
    log(`dry run: ${files.length} files, ${(bytes / 1024 / 1024).toFixed(2)} MB, would write ${repoRelative(PATHS.sourceTree)}`)
    return manifest
  }

  let changed = 0
  for (const [dest, buffer] of blobs) {
    if (await writeIfChanged(path.join(PATHS.sourceTree, dest), buffer)) {
      changed++
    }
  }
  const removed = await pruneSourceTree(new Set(blobs.keys()))
  await writeJsonFile(PATHS.sourceManifest, manifest)
  log(`wrote ${changed} changed files, removed ${removed} stale files, ${files.length} total (${(bytes / 1024 / 1024).toFixed(2)} MB)`)

  const pages = await readJsonFile<{ pages: IndexPage[] }>(PATHS.pageManifest)
  if (!pages) {
    throw new Error(`${repoRelative(PATHS.pageManifest)} is missing; run pnpm crawl build first`)
  }
  await writeFileAtomic(PATHS.sourceIndex, renderIndex(manifest, pages.pages))
  log(`wrote ${repoRelative(PATHS.sourceIndex)}`)
  return manifest
}

export interface IndexPage {
  slug: string
  title: string
}

function globToRegExp(pattern: string): RegExp {
  const source = pattern
    .split('*')
    .map(part => part.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
    .join('[^/]*')
  return new RegExp(`^${source}$`)
}

export function matchesPattern(pattern: string, file: string): boolean {
  return pattern.includes('*')
    ? globToRegExp(pattern).test(file)
    : pattern === file
}

function resolvePatterns(slug: string, patterns: readonly string[], available: readonly string[]): string[] {
  const resolved = new Set<string>()
  for (const pattern of patterns) {
    const matches = available.filter(file => matchesPattern(pattern, file))
    if (matches.length === 0) {
      throw new Error(`source-map: ${slug} references ${pattern}, which no vendored file matches (upstream rename? fix the mapping)`)
    }
    for (const match of matches) {
      resolved.add(match)
    }
  }
  return [...resolved].sort((a, b) => a.localeCompare(b))
}

function tableRow(page: IndexPage, files: readonly string[]): string {
  const cells = files.map(file => `\`${file}\``).join('<br>')
  return `| ${page.title} — \`${page.slug}\` | ${cells} |`
}

export function renderIndex(
  manifest: SourceManifest,
  pages: readonly IndexPage[],
  mapping: Readonly<Record<string, readonly string[]>> = SOURCE_FILES,
): string {
  const bySlug = new Map(pages.map(page => [page.slug, page]))
  const available = manifest.files.map(file => file.path)
  const referenced = new Set<string>()
  const components: string[] = []
  const foundations: string[] = []

  for (const [slug, patterns] of Object.entries(mapping)) {
    const page = bySlug.get(slug)
    if (!page) {
      throw new Error(`source-map: ${slug} is not a mirrored page (meta/pages.json); drop or rename the entry`)
    }
    const files = resolvePatterns(slug, patterns, available)
    for (const file of files) {
      referenced.add(file)
    }
    const row = tableRow({ slug, title: page.title }, files)
    if (slug.startsWith('components/')) {
      components.push(row)
    }
    else {
      foundations.push(row)
    }
  }

  const ordered = [
    ...components,
    ...foundations,
  ]
  const orphaned = available.filter(file => !referenced.has(file))

  return `# Source index

Generated by \`pnpm crawl source\`. Do not edit: the page-to-file mapping lives in
\`scripts/crawl/source-map.ts\` of the [material-docs](https://github.com/Teages/material-docs)
repository, and the per-file record in [\`snapshot.json\`](snapshot.json) beside this file.

- Upstream: [\`${manifest.upstream.repository}@${manifest.upstream.ref.slice(0, 12)}\`](${manifest.upstream.commitUrl})
  (${manifest.upstream.commitDate.slice(0, 10)}) — this is the commit the source
  below was copied from. Check it against
  [\`androidx-main\`](${manifest.upstream.url}/commits/androidx-main) to see whether
  a refresh is due.
- License: ${manifest.upstream.license}, see \`source/LICENSE.txt\`
- Snapshot: ${manifest.files.length} files in ${manifest.upstream.trees.length} trees
  (${manifest.upstream.trees.map(tree => `\`${tree.dest}\` ${tree.files} files, [tree](${tree.url})`).join('; ')})
- Paths below are relative to this skill's \`source/\` directory; \`snapshot.json\`
  carries the same commit plus a sha256 per file.

Read \`SKILL.md\` first: it explains which source answers which question and how
this code relates to the design pages in the \`material-design\` skill.

## Design pages

| Design page | Source files |
| --- | --- |
${ordered.join('\n')}

## Not indexed

These files are part of the snapshot but back no single page: shared helpers,
component variants the mirror has no page for, and upstream documentation.

${orphaned.map(file => `- \`${file}\``).join('\n')}
`
}

import type { SourceManifest } from '../../scripts/crawl/source.ts'
import { readdir, readFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { beforeAll, describe, expect, it } from 'vitest'
import { sha256 } from '../../scripts/crawl/http.ts'
import { SOURCE_FILES } from '../../scripts/crawl/source-map.ts'
import { matchesPattern, renderIndex, validateRef } from '../../scripts/crawl/source.ts'

const root = path.resolve(fileURLToPath(new URL('../..', import.meta.url)))
const sourceDir = path.join(root, 'skills', 'material-implementation', 'source')

let manifest: SourceManifest
let files: string[]

beforeAll(async () => {
  manifest = JSON.parse(await readFile(path.join(root, 'skills', 'material-implementation', 'snapshot.json'), 'utf8')) as SourceManifest
  files = manifest.files.map(file => file.path)
})

async function walk(dir: string): Promise<string[]> {
  const entries = await readdir(dir, { withFileTypes: true })
  const found: string[] = []
  for (const entry of entries) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      found.push(...await walk(full))
    }
    else {
      found.push(path.relative(sourceDir, full).split(path.sep).join('/'))
    }
  }
  return found
}

describe('material-implementation snapshot', () => {
  it('records one pinned commit and its trees', () => {
    expect(manifest.upstream.repository).toBe('androidx/androidx')
    expect(manifest.upstream.ref).toMatch(/^[0-9a-f]{40}$/)
    expect(manifest.upstream.commitDate).toMatch(/^\d{4}-\d{2}-\d{2}T/)
    expect(manifest.upstream.commitUrl).toBe(`https://github.com/androidx/androidx/commit/${manifest.upstream.ref}`)
    for (const tree of manifest.upstream.trees) {
      expect(tree.url).toBe(`https://github.com/androidx/androidx/tree/${manifest.upstream.ref}/${tree.path}`)
    }
    expect(manifest.upstream.licenses.map(entry => entry.path)).toContain('LICENSE.txt')
    expect(manifest.upstream.trees.length).toBeGreaterThan(0)
  })

  it('matches its own manifest: every file is recorded, unmodified, and nothing is stray', async () => {
    const recorded = new Map(manifest.files.map(file => [file.path, file]))
    for (const [file, entry] of recorded) {
      const buffer = await readFile(path.join(sourceDir, file))
      expect(buffer.length, file).toBe(entry.bytes)
      expect(sha256(buffer), file).toBe(entry.sha256)
    }
    const licenses = manifest.upstream.licenses.map(entry => entry.path)
    const onDisk = await walk(sourceDir)
    expect(onDisk.filter(file => !licenses.includes(file)).sort()).toEqual([
      ...recorded.keys(),
    ].sort())
    for (const license of licenses) {
      expect(onDisk, license).toContain(license)
    }
  })

  it('resolves every source-map pattern against the vendored files', () => {
    for (const [slug, patterns] of Object.entries(SOURCE_FILES)) {
      for (const pattern of patterns) {
        expect(files.filter(file => matchesPattern(pattern, file)).length, `${slug} → ${pattern}`).toBeGreaterThan(0)
      }
    }
  })

  it('states the pinned commit in the skill itself, so an installed copy can be traced', async () => {
    const index = await readFile(path.join(root, 'skills', 'material-implementation', 'INDEX.md'), 'utf8')
    expect(index).toContain(manifest.upstream.commitUrl)
    expect(index).toContain('snapshot.json')
    const skill = await readFile(path.join(root, 'skills', 'material-implementation', 'SKILL.md'), 'utf8')
    expect(skill).toContain('snapshot.json')
    expect(skill).not.toContain('meta/source.json')
  })

  it('indexes every mapped page', async () => {
    const pages = JSON.parse(await readFile(path.join(root, 'meta', 'pages.json'), 'utf8')) as { pages: Array<{ slug: string, title: string }> }
    const markdown = await readFile(path.join(root, 'skills', 'material-implementation', 'INDEX.md'), 'utf8')
    for (const slug of Object.keys(SOURCE_FILES)) {
      expect(pages.pages.some(page => page.slug === slug), slug).toBe(true)
      expect(markdown, slug).toContain(`\`${slug}\``)
    }
  })
})

describe('validateRef', () => {
  it('accepts commit SHAs and plain ref names', () => {
    expect(validateRef('f8cc0e8d7ded801cd5a85bbd527eeb80f5944e13')).toBe('f8cc0e8d7ded801cd5a85bbd527eeb80f5944e13')
    expect(validateRef('v1.0.0')).toBe('v1.0.0')
  })

  it('rejects traversal, separators, and unsafe refs', () => {
    for (const bad of [
      '',
      '.',
      '..',
      '../../etc/passwd',
      '../foo',
      'foo/bar',
      'foo\\bar',
      'foo..bar',
      '-flag',
      'ref with space',
      'ref\u0000',
    ]) {
      expect(() => validateRef(bad), bad).toThrow(/Invalid git ref/)
    }
  })
})

describe('renderIndex', () => {
  const snapshot: SourceManifest = {
    upstream: {
      repository: 'androidx/androidx',
      url: 'https://github.com/androidx/androidx',
      ref: 'f'.repeat(40),
      commitUrl: `https://github.com/androidx/androidx/commit/${'f'.repeat(40)}`,
      commitDate: '2026-01-02T03:04:05Z',
      license: 'Apache-2.0',
      licenses: [],
      trees: [
        {
          dest: 'androidx-material3',
          path: 'compose/material3',
          url: 'https://example.test/tree',
          files: 3,
          bytes: 10,
        },
      ],
    },
    files: [
      { path: 'androidx-material3/Button.kt', bytes: 1, sha256: 'a' },
      { path: 'androidx-material3/tokens/FilledButtonTokens.kt', bytes: 1, sha256: 'b' },
      { path: 'androidx-material3/Unused.kt', bytes: 1, sha256: 'c' },
    ],
  }
  const pages = [
    { slug: 'components/buttons', title: 'Buttons' },
    { slug: 'components/cards', title: 'Cards' },
  ]
  const mapping = {
    'components/buttons': ['androidx-material3/Button.kt', 'androidx-material3/tokens/*.kt'],
  }

  it('lists matched files per page and leaves the rest under "Not indexed"', () => {
    const markdown = renderIndex(snapshot, pages, mapping)
    expect(markdown).toContain('| Buttons — `components/buttons` | `androidx-material3/Button.kt`<br>`androidx-material3/tokens/FilledButtonTokens.kt` |')
    expect(markdown).toContain('## Not indexed')
    expect(markdown).toContain('- `androidx-material3/Unused.kt`')
    expect(markdown).not.toContain('`components/cards`')
    expect(markdown.startsWith('# Source index\n')).toBe(true)
  })

  it('is deterministic', () => {
    expect(renderIndex(snapshot, pages, mapping)).toBe(renderIndex(snapshot, pages, mapping))
  })

  it('fails when a mapped page no longer exists', () => {
    expect(() => renderIndex(snapshot, [], mapping)).toThrow(/not a mirrored page/)
  })

  it('fails when a mapped file no longer exists', () => {
    const renamed: SourceManifest = {
      ...snapshot,
      files: snapshot.files.filter(file => file.path !== 'androidx-material3/Button.kt'),
    }
    expect(() => renderIndex(renamed, pages, mapping)).toThrow(/no vendored file matches/)
  })
})

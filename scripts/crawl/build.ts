import type { TokenCleanupRecord, TokenIndex, TokenIndexEntry, TokenTableData } from './tokens.ts'
import type {
  BuildContext,
  CarbonManifest,
  CarbonPage,
  CarbonRoute,
  MediaEntry,
  OutputManifest,
  OutputPage,
  OutputTab,
} from './types.ts'
import { readdir, readFile, rm } from 'node:fs/promises'
import path from 'node:path'
import { stringify as yamlStringify } from 'yaml'
import { loadCacheState, readJsonFile, saveCacheState, writeJsonAtomic, writeJsonFile } from './cache.ts'
import { absoluteAsset, PATHS, repoRelative, SITE } from './config.ts'
import { collectMedia, fetchPage, pageDescription, pageSourceUrl, pageTitle, visibleChunks, visibleSections } from './content.ts'
import { discover, routeTabs } from './discover.ts'
import { isTokenTableChunk, tokenTableKey } from './dsdb.ts'
import { fileExists, mapLimit, writeIfChanged } from './http.ts'
import { buildLegacyMap, legacyMapSummary, serializeLegacyMap } from './legacy.ts'
import { createHtmlProcessor } from './markdown/html.ts'
import { buildLinkMap, buildSiteUrlMap, createHrefRewriter } from './markdown/links.ts'
import { pageToMarkdown, pageToRawHtml } from './markdown/page.ts'
import { escapeLinkText, escapeMarkdownText, markdownLink } from './markdown/util.ts'
import { downloadMedia, mediaInventory, mediaSummary } from './media.ts'
import { findEscapingLinks } from './skill-links.ts'
import { normalizeText } from './text.ts'
import {
  serializeTokenCleanup,
  serializeTokenTable,
  TOKEN_INDEX_SCHEMA,
  tokenIndexEntry,
  tokenTableId,
  tokenTableSlug,
} from './tokens.ts'

export interface RunOptions {
  only: string[]
  media: boolean
  videos: 'link' | 'download' | 'skip'
  concurrency: number
  force: boolean
  prune: boolean
  dryRun: boolean
  onLog?: (message: string) => void
}

export interface BuildOptions extends Omit<RunOptions, 'force'> {
  manifest: CarbonManifest
  pages: FetchedPage[]
  forceMedia?: boolean
}

export interface FetchedPage {
  route: CarbonRoute
  page: CarbonPage
}

const SKIP_SLUGS = new Set([
  '',
  'blog',
  'get-started',
  'search.html',
])

export async function loadManifest(): Promise<CarbonManifest> {
  const manifest = await readJsonFile<CarbonManifest>(PATHS.manifest)
  if (!manifest) {
    throw new Error('No crawl manifest found. Run `pnpm crawl discover` first.')
  }
  return manifest
}

export function selectRoutes(routes: CarbonRoute[], only: string[]): CarbonRoute[] {
  return routes.filter((route) => {
    if (!route.exportedCarbonFileId || SKIP_SLUGS.has(route.slug)) {
      return false
    }
    if (only.length === 0) {
      return true
    }
    return only.some(pattern => matchesSlug(route.slug, pattern))
  })
}

export function matchesSlug(slug: string, pattern: string): boolean {
  const normalized = pattern.trim().replace(/^\/+|\/+$/g, '')
  if (!normalized) {
    return false
  }
  if (normalized.includes('*')) {
    const regex = new RegExp(`^${normalized.split('*').map(escapeRegExp).join('.*')}$`)
    return regex.test(slug)
  }
  return slug === normalized || slug.startsWith(`${normalized}/`)
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

export async function fetchPages(
  routes: CarbonRoute[],
  manifest: CarbonManifest,
  options: { concurrency: number, onLog?: (message: string) => void, force?: boolean },
): Promise<FetchedPage[]> {
  const state = await loadCacheState()
  let done = 0
  const pages = await mapLimit(routes, Math.max(1, options.concurrency), async (route) => {
    const fetched = await fetchPage(route, manifest.carbonVersion, state, options.force ?? false)
    done++
    options.onLog?.(`content ${done}/${routes.length}: ${route.slug}`)
    return { route, page: fetched.page }
  })
  await saveCacheState(state)
  return pages
}

export async function build(options: BuildOptions): Promise<OutputManifest> {
  const { manifest, pages } = options
  const selected = pages.filter(item => !SKIP_SLUGS.has(item.route.slug))
  options.onLog?.(`build: ${selected.length} pages, ${selected.reduce((sum, item) => sum + visibleSections(item.page).length, 0)} tabs`)

  const outputPages = planOutputPages(selected, manifest, options.only)
  const fullRun = options.only.length === 0
  const docsReadme = path.join(PATHS.docs, 'README.md')
  const docsIndex = path.join(PATHS.docs, 'index.md')
  let linkPages = outputPages
  if (!fullRun) {
    const existing = await readJsonFile<OutputManifest>(PATHS.outputManifest)
    if (existing?.pages?.length) {
      linkPages = absoluteOutputPages(existing.pages)
    }
  }
  const linkMap = buildLinkMap({
    pages: linkPages,
    routes: manifest.routes,
    docsIndex,
  })
  const siteUrlMap = buildSiteUrlMap(manifest.routes)
  const anchors = collectReferencedAnchors(selected)
  if (!fullRun) {
    for (const anchor of await collectAnchorsFromDocs()) {
      anchors.add(anchor)
    }
  }
  const mediaInput = collectAllMedia(selected)
  const state = await loadCacheState()
  const mediaPlan = await downloadMedia(mediaInput, state, {
    enabled: options.media && !options.dryRun,
    videos: options.videos,
    concurrency: options.concurrency,
    force: options.forceMedia ?? false,
    onProgress: (done, total, url) => {
      if (done === total || done % 50 === 0) {
        const phase = url.startsWith('encode:')
          ? 'encode'
          : 'fetch'
        options.onLog?.(`${phase} ${done}/${total}`)
      }
    },
  })
  if (mediaPlan.warnings.length) {
    options.onLog?.(`media warnings: ${mediaPlan.warnings.length}`)
  }
  await saveCacheState(state)

  const mediaEntries = mediaPlan.entries
  for (const page of outputPages) {
    const pageData = selected.find(item => item.route.slug === page.slug)?.page
    const header = pageData?.headerImageUrl?.trim()
    if (header) {
      const entry = mediaEntries.get(header) ?? mediaEntries.get(new URL(header, SITE).toString())
      page.headerImage = entry
        ? repoRelative(absoluteAsset(entry.path))
        : header
    }
  }

  const context = createBuildContext({
    manifest,
    linkMap,
    siteUrlMap,
    anchors,
    mediaEntries,
    state,
    videos: options.videos,
    tokenTableIds: planTokenTableIds(outputPages, selected),
  })

  const expected = new Set<string>([
    docsReadme,
    path.join(PATHS.docs, 'index.md'),
    path.join(PATHS.docs, 'ATTRIBUTION.md'),
  ])
  let changed = 0
  let unchanged = 0
  for (const page of outputPages) {
    const item = selected.find(entry => entry.route.slug === page.slug)
    if (!item) {
      continue
    }
    const sections = visibleSections(item.page)
    for (const tab of page.tabs) {
      const section = sections.find(candidate => candidate.name === tab.label) ?? sections[page.tabs.indexOf(tab)]
      if (!section) {
        continue
      }
      const currentFile = tab.file
      const processor = createHtmlProcessor(context, currentFile)
      const markdown = await pageToMarkdown({
        page: item.page,
        slug: page.slug,
        description: page.description,
        section,
        tabs: page.tabs,
        tab,
        hasTabs: page.tabs.length > 1,
        isFirstTab: page.tabs[0] === tab,
        currentFile,
        processor,
      }, context)
      expected.add(currentFile)
      if (options.dryRun) {
        changed++
      }
      else if (await writeIfChanged(currentFile, markdown)) {
        changed++
      }
      else {
        unchanged++
      }
      const rawFile = path.join(PATHS.htmlCache, rawHtmlPath(page.slug, tab))
      if (!options.dryRun) {
        const raw = await pageToRawHtml({
          page: item.page,
          slug: page.slug,
          description: page.description,
          section,
          tabs: page.tabs,
          tab,
          hasTabs: page.tabs.length > 1,
          isFirstTab: page.tabs[0] === tab,
          currentFile,
          processor,
        }, context)
        await writeIfChanged(rawFile, raw)
      }
    }
  }

  const tokenTables = context.tokenTables ?? new Map()
  const tokenRawTables = context.tokenRawTables ?? new Map()
  if (!options.dryRun) {
    let tokenChanged = 0
    const cleanedTables = [...tokenTables].filter(([, data]) => data.sets.length > 0)
    for (const [id, data] of cleanedTables) {
      if (await writeIfChanged(path.join(PATHS.tokenData, `${id}.json`), serializeTokenTable(data))) {
        tokenChanged++
      }
    }
    for (const [id, data] of tokenRawTables) {
      if (await writeIfChanged(path.join(PATHS.tokenRaw, `${id}.json`), serializeTokenTable(data))) {
        tokenChanged++
      }
    }
    const emptyTables = tokenTables.size - cleanedTables.length
    await writeIfChanged(PATHS.tokenCleanup, await collectTokenCleanup(tokenTables))
    const legacyMap = buildLegacyMap([
      ...tokenRawTables.values(),
    ])
    await writeIfChanged(PATHS.tokenLegacyMap, serializeLegacyMap(legacyMap))
    options.onLog?.(`legacy map: ${legacyMapSummary(legacyMap)}`)
    options.onLog?.(`token tables: ${cleanedTables.length} cleaned, ${tokenRawTables.size} raw${emptyTables > 0
      ? ` (${emptyTables} empty, not written)`
      : ''} (${tokenChanged} changed)`)
    if (fullRun && options.prune) {
      await removeUnknown(PATHS.tokenData, new Set(cleanedTables.map(([id]) => path.join(PATHS.tokenData, `${id}.json`))))
      await removeUnknown(PATHS.tokenRaw, new Set([
        ...tokenRawTables.keys(),
      ].map(id => path.join(PATHS.tokenRaw, `${id}.json`))))
    }
    const tokenIndex = await collectTokenIndex(context.tokenTablePages ?? new Map())
    if (await writeIfChanged(PATHS.tokenIndex, `${JSON.stringify(tokenIndex, null, 2)}\n`)) {
      options.onLog?.('token index: updated')
    }
    await writeIfChanged(PATHS.tokenReadme, renderTokenReadme(tokenIndex))
  }
  if (!options.dryRun) {
    if (fullRun) {
      await writeIfChanged(path.join(PATHS.docs, 'README.md'), renderIndex(outputPages, manifest))
      await writeIfChanged(path.join(PATHS.docs, 'index.md'), renderVitePressHome())
      await writeIfChanged(path.join(PATHS.docs, 'ATTRIBUTION.md'), renderAttribution())
      const portablePages = outputPages.map(page => ({
        ...page,
        files: page.files.map(portablePath),
        tabs: page.tabs.map(tab => ({
          ...tab,
          file: portablePath(tab.file),
        })),
      }))
      await writeJsonAtomic(PATHS.outputManifest, {
        site: SITE,
        carbonVersion: manifest.carbonVersion,
        dataModuleVersion: manifest.dataModuleVersion,
        pages: portablePages,
      } satisfies OutputManifest)
      await writeJsonFile(path.join(PATHS.meta, 'broken-links.json'), [...context.brokenLinks].toSorted())
      const escapes = await findEscapingLinks(PATHS.skill, PATHS.docs)
      if (escapes.length) {
        throw new Error(`Skill links resolve outside ${PATHS.skill}:\n${escapes.slice(0, 30).join('\n')}`)
      }
      if (options.prune) {
        await pruneDocs(expected)
      }
    }
    await writeAssetManifest(mediaEntries, options)
  }

  const inventory = await mediaInventory(mediaEntries.values())
  options.onLog?.(`docs: ${changed} changed, ${unchanged} unchanged`)
  options.onLog?.(`media: ${mediaSummary(mediaEntries.values())}${inventory.missing.length
    ? `, ${inventory.missing.length} missing`
    : ''}`)
  if (context.brokenLinks.size) {
    const sample = [...context.brokenLinks].slice(0, 15)
    options.onLog?.(`broken internal links: ${context.brokenLinks.size} (${sample.join(', ')})`)
  }
  if (context.warnings.length) {
    options.onLog?.(`warnings: ${context.warnings.length} (${context.warnings.slice(0, 5).join(' | ')})`)
  }
  return {
    site: SITE,
    carbonVersion: manifest.carbonVersion,
    dataModuleVersion: manifest.dataModuleVersion,
    pages: outputPages,
  }
}

interface TokenCleanupEntry extends TokenCleanupRecord {
  id: string
  source: string
}

interface CreateContextOptions {
  manifest: CarbonManifest
  linkMap: Map<string, string>
  siteUrlMap: Map<string, string>
  anchors: Set<string>
  mediaEntries: Map<string, MediaEntry>
  state: Awaited<ReturnType<typeof loadCacheState>>
  videos: 'link' | 'download' | 'skip'
  tokenTableIds: Map<string, string>
}

/**
 * Assigns readable table ids (`navigation-bar`, `buttons-2`, …) up front, so the
 * Markdown and raw-HTML passes agree on them without depending on render order.
 */
function planTokenTableIds(pages: OutputPage[], selected: FetchedPage[]): Map<string, string> {
  const ids = new Map<string, string>()
  for (const page of pages) {
    const item = selected.find(entry => entry.route.slug === page.slug)
    if (!item) {
      continue
    }
    const sections = visibleSections(item.page)
    page.tabs.forEach((tab, index) => {
      const section = sections.find(candidate => candidate.name === tab.label) ?? sections[index]
      if (!section) {
        return
      }
      const slug = tokenTableSlug(tab.sourceUrl)
      let ordinal = 0
      for (const chunk of visibleChunks(section)) {
        if (isTokenTableChunk(chunk)) {
          ids.set(tokenTableKey(tab.sourceUrl, chunk), tokenTableId(slug, ordinal++))
        }
      }
    })
  }
  return ids
}

function createBuildContext(options: CreateContextOptions): BuildContext {
  const brokenLinks = new Set<string>()
  const warnings: string[] = []
  const rewriterCache = new Map<string, (href: string) => string>()
  const rewriter = (currentFile: string): ((href: string) => string) => {
    let cached = rewriterCache.get(currentFile)
    if (!cached) {
      cached = createHrefRewriter({
        map: options.linkMap,
        siteUrls: options.siteUrlMap,
        currentFile,
        brokenLinks,
      })
      rewriterCache.set(currentFile, cached)
    }
    return cached
  }
  const context: BuildContext = {
    site: SITE,
    root: PATHS.root,
    docsDir: PATHS.docs,
    assetsDir: PATHS.assets,
    carbonVersion: options.manifest.carbonVersion,
    state: options.state,
    linkMap: options.linkMap,
    anchors: options.anchors,
    media: options.mediaEntries,
    videos: options.videos,
    warnings,
    brokenLinks,
    tokenTables: new Map(),
    tokenRawTables: new Map(),
    tokenTablePages: new Map(),
    tokenTableIds: options.tokenTableIds,
    rewriteHref: (href, currentFile) => rewriter(currentFile)(href),
    resolveMedia: (source, currentFile) => {
      const normalized = new URL(source, SITE).toString()
      const entry = options.mediaEntries.get(source) ?? options.mediaEntries.get(normalized)
      if (!entry) {
        return normalized
      }
      const target = absoluteAsset(entry.path)
      const relative = path.relative(path.dirname(currentFile), target).split(path.sep).join('/')
      return relative || entry.path
    },
  }
  return context
}

export function planOutputPages(pages: FetchedPage[], manifest: CarbonManifest, only: string[]): OutputPage[] {
  const result: OutputPage[] = []
  for (const { route, page } of pages) {
    if (only.length > 0 && !only.some(pattern => matchesSlug(route.slug, pattern))) {
      continue
    }
    const sections = visibleSections(page)
    if (sections.length === 0) {
      continue
    }
    const routeTabInfo = routeTabs(route, manifest.sitemapUrls)
    const hasTabs = Boolean(route.tabs?.length) && sections.length > 1
    const tabs: OutputTab[] = sections.map((section) => {
      const tabInfo = routeTabInfo.find(tab => tab.label === section.name)
      const tabPath = tabInfo?.slug ?? slugify(section.name)
      const file = hasTabs
        ? path.join(PATHS.docs, route.slug, `${tabPath}.md`)
        : path.join(PATHS.docs, `${route.slug}.md`)
      return {
        label: section.name,
        slug: hasTabs ? tabPath : '',
        file,
        sourceUrl: hasTabs
          ? `${SITE}/${route.slug}/${tabPath}`
          : pageSourceUrl(route),
      }
    })
    result.push({
      slug: route.slug,
      carbonPath: route.carbonPath ?? null,
      fileId: route.exportedCarbonFileId ?? '',
      title: pageTitle(page),
      headerTitle: pageTitle(page),
      description: pageDescription(page) || normalizeText(route.description) || normalizeText(route.metadata?.share_description),
      section: route.slug.split('/')[0] ?? 'home',
      sourceUrl: `${SITE}/${route.slug}`,
      updated: page.updatedTimestamp,
      pageCanonId: page.pageCanonId,
      headerImage: page.headerImageUrl,
      tabs,
      files: tabs.map(tab => tab.file),
      hidden: false,
    })
  }
  return result
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .replaceAll('&', '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export function collectReferencedAnchors(pages: FetchedPage[]): Set<string> {
  const anchors = new Set<string>()
  for (const { page } of pages) {
    for (const section of visibleSections(page)) {
      for (const block of section.contentBlocks) {
        for (const chunk of block.contentChunks) {
          if (!chunk.htmlValue) {
            continue
          }
          for (const match of chunk.htmlValue.matchAll(/href="([^"#]*#[^"]+)"/g)) {
            const value = match[1] ?? ''
            const hash = value.split('#').at(-1)
            if (hash && /^[0-9a-f]{8}-/i.test(hash)) {
              anchors.add(hash)
            }
          }
        }
      }
    }
  }
  return anchors
}

function collectAllMedia(pages: FetchedPage[]): { images: Set<string>, videos: Set<string>, headers: Set<string> } {
  const images = new Set<string>()
  const videos = new Set<string>()
  const headers = new Set<string>()
  for (const { page } of pages) {
    const media = collectMedia(page)
    for (const value of media.images) {
      images.add(value)
    }
    for (const value of media.videos) {
      videos.add(value)
    }
    for (const value of media.headers) {
      headers.add(value)
    }
  }
  return { images, videos, headers }
}

async function collectAnchorsFromDocs(): Promise<Set<string>> {
  const anchors = new Set<string>()
  if (!(await fileExists(PATHS.docs))) {
    return anchors
  }
  for (const file of await readdir(PATHS.docs, { recursive: true })) {
    if (!file.endsWith('.md')) {
      continue
    }
    const content = await readFile(path.join(PATHS.docs, file), 'utf8')
    for (const match of content.matchAll(/#([0-9a-f]{8}-[0-9a-f-]{27,})/gi)) {
      if (match[1]) {
        anchors.add(match[1])
      }
    }
  }
  return anchors
}

function absoluteOutputPages(pages: OutputPage[]): OutputPage[] {
  return pages.map(page => ({
    ...page,
    files: page.files.map(absolutePath),
    tabs: page.tabs.map(tab => ({
      ...tab,
      file: absolutePath(tab.file),
    })),
  }))
}

function absolutePath(file: string): string {
  return path.isAbsolute(file)
    ? file
    : path.join(PATHS.root, file)
}

function portablePath(file: string): string {
  return path.relative(PATHS.root, file).split(path.sep).join('/')
}

function rawHtmlPath(slug: string, tab: OutputTab): string {
  if (tab.slug) {
    return path.join(slug, `${tab.slug}.html`)
  }
  return `${slug}.html`
}

async function writeAssetManifest(entries: Map<string, MediaEntry>, options: BuildOptions): Promise<void> {
  if (!options.media) {
    return
  }
  const existing = await readJsonFile<MediaEntry[]>(PATHS.assetManifest) ?? []
  const current = new Map(existing.map(entry => [entry.source, entry]))
  const fullRun = options.only.length === 0
  if (fullRun) {
    current.clear()
  }
  for (const entry of entries.values()) {
    current.set(entry.source, entry)
  }
  const list = [
    ...current.values(),
  ].toSorted((a, b) => a.source.localeCompare(b.source))
  await writeJsonFile(PATHS.assetManifest, list)
  if (options.prune && fullRun) {
    const expected = new Set(list.map(entry => absoluteAsset(entry.path)))
    for (const directory of [PATHS.images, PATHS.videos]) {
      await removeUnknown(directory, expected)
    }
  }
}

async function removeUnknown(directory: string, expected: Set<string>): Promise<void> {
  if (!(await fileExists(directory))) {
    return
  }
  for (const file of await readdir(directory)) {
    const absolute = path.join(directory, file)
    if (!expected.has(absolute)) {
      await rm(absolute, { force: true })
    }
  }
}

async function pruneDocs(expected: Set<string>): Promise<void> {
  if (!(await fileExists(PATHS.docs))) {
    return
  }
  for (const file of await readdir(PATHS.docs, { recursive: true })) {
    const absolute = path.join(PATHS.docs, file)
    if (absolute.endsWith('.md') && !expected.has(absolute)) {
      await rm(absolute, { force: true })
    }
  }
}

function renderVitePressHome(): string {
  const frontmatter = {
    layout: 'home',
    hero: {
      name: 'Material Design 3',
      text: 'Offline Reference',
      tagline: 'Markdown mirror of m3.material.io',
      image: {
        light: '/logo-light.svg',
        dark: '/logo-dark.svg',
        alt: 'Material Design 3',
      },
      actions: [
        { theme: 'brand', text: 'Browse Foundations', link: '/foundations/overview/principles' },
        { theme: 'alt', text: 'Components', link: '/components/buttons/overview' },
        { theme: 'alt', text: 'Live source', link: 'https://m3.material.io' },
      ],
    },
    features: [
      {
        title: 'Foundations',
        details: 'Accessibility, layout, interaction, design tokens, and more.',
        link: '/foundations',
        linkText: 'Browse',
      },
      {
        title: 'Styles',
        details: 'Color, typography, shape, motion, elevation, spacing, and icons.',
        link: '/styles',
        linkText: 'Browse',
      },
      {
        title: 'Components',
        details: 'Buttons, cards, dialogs, navigation, text fields, and more.',
        link: '/components',
        linkText: 'Browse',
      },
      {
        title: 'Develop',
        details: 'Android, Jetpack Compose, Flutter, and Web implementation guidance.',
        link: '/develop',
        linkText: 'Browse',
      },
      {
        title: 'Local search',
        details: 'Press Ctrl/⌘ K to search all mirrored pages offline.',
        link: '/foundations/overview/principles',
        linkText: 'Start reading',
      },
      {
        title: 'Attribution',
        details: 'Material 3 content and imagery are available from Google under Apache 2.0 or CC BY 4.0.',
        link: '/ATTRIBUTION',
        linkText: 'Read',
      },
    ],
  }
  return `---\n${yamlStringify(frontmatter, { lineWidth: 0 }).trimEnd()}\n---\n`
}

function renderIndex(pages: OutputPage[], manifest: CarbonManifest): string {
  const groups = new Map<string, OutputPage[]>()
  for (const page of pages) {
    const list = groups.get(page.section) ?? []
    list.push(page)
    groups.set(page.section, list)
  }
  const sectionOrder = [
    'foundations',
    'styles',
    'components',
    'develop',
  ]
  const sectionTitles: Record<string, string> = {
    foundations: 'Foundations',
    styles: 'Styles',
    components: 'Components',
    develop: 'Develop',
  }
  const sections = [
    ...groups.keys(),
  ].toSorted((a, b) => {
    const indexA = sectionOrder.indexOf(a)
    const indexB = sectionOrder.indexOf(b)
    if (indexA === -1 && indexB === -1) {
      return a.localeCompare(b)
    }
    if (indexA === -1) {
      return 1
    }
    if (indexB === -1) {
      return -1
    }
    return indexA - indexB
  })
  const lines: string[] = [
    '# Material Design 3 — Offline Reference',
    '',
    'An unofficial offline mirror of [m3.material.io](https://m3.material.io), built from the site\'s Carbon content API.',
    '',
    `- Content version: \`${manifest.carbonVersion}\``,
    `- Pages: ${pages.length} (${pages.reduce((sum, page) => sum + page.tabs.length, 0)} tab pages)`,
    '',
    '> [!NOTE]',
    '> Material 3 content, guidelines, imagery, and resources are available from Google under the [Apache 2.0](https://www.apache.org/licenses/LICENSE-2.0.html) or [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) license. See [ATTRIBUTION.md](./ATTRIBUTION.md).',
    '',
    '## Start here',
    '',
    '- [Get started on m3.material.io](https://m3.material.io/get-started)',
    '- [Material Design blog](https://m3.material.io/blog)',
    '- [Search the live site](https://m3.material.io/search.html)',
    '',
  ]
  for (const section of sections) {
    lines.push(`## ${sectionTitles[section] ?? toTitleCase(section)}`, '')
    for (const page of groups.get(section) ?? []) {
      const first = page.tabs[0]
      const link = first
        ? relativeFromDocs(first.file)
        : page.sourceUrl
      const description = page.description
        ? ` — ${escapeMarkdownText(page.description)}`
        : ''
      lines.push(`- [${escapeLinkText(page.title)}](${link})${description}`)
      if (page.tabs.length > 1) {
        const tabs = page.tabs.map(tab => `[${escapeLinkText(normalizeText(tab.label))}](${relativeFromDocs(tab.file)})`).join(' · ')
        lines.push(`  - ${tabs}`)
      }
    }
    lines.push('')
  }
  lines.push('## Source', '', `- [m3.material.io](${SITE})`, '')
  return lines.join('\n')
}

function relativeFromDocs(file: string): string {
  const relative = path.relative(PATHS.docs, file).split(path.sep).join('/')
  return `./${relative}`
}

/**
 * Rebuilds `tokens/index.json` from the table files on disk, keeping the page
 * mapping recorded by previous (including `--only`) builds.
 */
async function collectTokenIndex(pagesById: Map<string, Set<string>>): Promise<TokenIndex> {
  const existing = await readJsonFile<TokenIndex>(PATHS.tokenIndex)
  const pages = new Map<string, string[]>()
  for (const entry of existing?.tables ?? []) {
    pages.set(entry.id, entry.pages)
  }
  for (const [id, files] of pagesById) {
    pages.set(id, [...files].map(portablePath).toSorted())
  }
  const tables: TokenIndexEntry[] = []
  if (await fileExists(PATHS.tokenData)) {
    for (const file of await readdir(PATHS.tokenData)) {
      if (!file.endsWith('.json')) {
        continue
      }
      const data = JSON.parse(await readFile(path.join(PATHS.tokenData, file), 'utf8')) as TokenTableData
      tables.push(tokenIndexEntry(data, pages.get(data.id) ?? []))
    }
  }
  tables.sort((a, b) => a.title.localeCompare(b.title) || a.id.localeCompare(b.id))
  return { schema: TOKEN_INDEX_SCHEMA, tables }
}

/**
 * Records the keys the cleanup pass dropped or renamed, keeping entries from
 * previous (including `--only`) builds.
 */
async function collectTokenCleanup(tables: Map<string, TokenTableData>): Promise<string> {
  const previous = await readJsonFile<{ tables?: TokenCleanupEntry[] }>(PATHS.tokenCleanup)
  const records = new Map<string, { id: string, source: string, cleanup: TokenCleanupRecord }>()
  for (const entry of previous?.tables ?? []) {
    records.set(entry.id, {
      id: entry.id,
      source: entry.source,
      cleanup: {
        droppedSets: entry.droppedSets ?? [],
        droppedTokens: entry.droppedTokens ?? [],
        renamed: entry.renamed ?? {},
      },
    })
  }
  for (const data of tables.values()) {
    if (data.cleanup) {
      records.set(data.id, { id: data.id, source: data.source, cleanup: data.cleanup })
    }
  }
  return serializeTokenCleanup([
    ...records.values(),
  ])
}

function renderTokenReadme(index: TokenIndex): string {
  const totalTokens = index.tables.reduce((sum, table) => sum + table.tokens, 0)
  const lines: string[] = [
    '# Token data',
    '',
    'Normalized design-token tables from m3.material.io, one JSON file per table.',
    '',
    '- `data/<id>.json` — cleaned table: deprecated keys removed, upstream typos fixed. One token per line, so `rg` works.',
    '- `raws/<id>.json` — the same table as published upstream, including deprecated keys. The docs render these.',
    '- `cleanup.json` — keys dropped or renamed by the cleanup pass, with the successors upstream named.',
    '- `legacy-map.json` — baseline (pre-expressive) tokens mapped to their expressive replacements.',
    '- `index.json` — machine-readable index of tables, pages, and token counts.',
    '',
    'Tables whose sets are all deprecated or baseline are omitted from `data/` (they stay in `raws/`), so this index only lists tables with tokens.',
    '',
    'The Markdown tables in `../references/` show the default context plus values that change when a single context differs. Use these files for the full matrix.',
    '',
    `Tables: ${index.tables.length} · Tokens: ${totalTokens}`,
    '',
    '| Table | Tokens | Contexts | Page | Source |',
    '| --- | ---: | ---: | --- | --- |',
  ]
  for (const table of index.tables) {
    const page = table.pages[0]
      ? relativeFromTokens(table.pages[0])
      : ''
    const title = table.title.replaceAll('|', '\\|')
    lines.push(`| ${markdownLink(title, `data/${table.id}.json`)} | ${table.tokens} | ${table.contexts} | ${page
      ? markdownLink('page', page)
      : '—'} | ${markdownLink('source', table.source)} |`)
  }
  lines.push('')
  return lines.join('\n')
}

function relativeFromTokens(file: string): string {
  const absolute = path.isAbsolute(file)
    ? file
    : path.join(PATHS.root, file)
  const relative = path.relative(path.dirname(PATHS.tokenReadme), absolute).split(path.sep).join('/')
  if (relative.startsWith('.')) {
    return relative
  }
  return `./${relative}`
}

function toTitleCase(value: string): string {
  return value.replace(/\b\w/g, char => char.toUpperCase())
}

function renderAttribution(): string {
  return [
    '# Attribution',
    '',
    'This directory is an unofficial offline mirror of the Material Design 3 website.',
    '',
    'The source site states: **“All Material 3 content, guidelines, imagery, and resources are available under the Apache 2.0 or CC BY 4.0 license.”**',
    '',
    '- Source: [m3.material.io](https://m3.material.io), including its [Get started](https://m3.material.io/get-started) page where this license statement appears',
    '- License options: [Apache License 2.0](https://www.apache.org/licenses/LICENSE-2.0.html) or [Creative Commons Attribution 4.0 International (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/)',
    '- This mirror is dual-licensed under Apache 2.0 or CC BY 4.0, at your option',
    '- If you reuse the mirrored content under CC BY 4.0, credit Google / Material Design 3, link to the license, and indicate any changes',
    '- Changes: the original web content was crawled through the public Carbon content API and converted to Markdown. PNG, JPEG, and GIF images were deduplicated. Long edges follow 1280 × edge / (edge + 960): edges of 320px and below stay unchanged, and larger edges shrink toward 1280. Files are stored as WebP quality 75, including animated WebP for GIF sources. Token tables were normalized from the public DSDB data modules.',
    '- Icons and other assets may be subject to additional licenses or trademark rights; see the original pages for details.',
    '',
    'Material Design, Material Symbols, and Google are trademarks of Google LLC. This mirror is not affiliated with or endorsed by Google.',
    '',
    'Google and the original authors retain copyright in the mirrored material; the licenses above govern permitted reuse and do not grant trademark rights.',
    '',
  ].join('\n')
}

export async function sync(options: RunOptions): Promise<OutputManifest> {
  const manifest = await discover()
  const routes = selectRoutes(manifest.routes, options.only)
  options.onLog?.(`discover: ${manifest.routes.length} routes, ${routes.length} selected, carbonVersion=${manifest.carbonVersion}`)
  const pages = await fetchPages(routes, manifest, {
    concurrency: options.concurrency,
    onLog: options.onLog,
    force: options.force,
  })
  return build({
    only: options.only,
    media: options.media,
    videos: options.videos,
    concurrency: options.concurrency,
    prune: options.prune,
    dryRun: options.dryRun,
    onLog: options.onLog,
    manifest,
    pages,
    forceMedia: options.force,
  })
}

export async function rebuild(options: RunOptions): Promise<OutputManifest> {
  const manifest = await loadManifest()
  const routes = selectRoutes(manifest.routes, options.only)
  const pages: FetchedPage[] = []
  for (const route of routes) {
    if (!route.exportedCarbonFileId) {
      continue
    }
    const file = path.join(PATHS.content, manifest.carbonVersion, route.exportedCarbonFileId)
    const page = await readJsonFile<CarbonPage>(file)
    if (!page) {
      options.onLog?.(`missing cache: ${route.slug}; run \`pnpm crawl fetch\``)
      continue
    }
    pages.push({ route, page })
  }
  return build({
    only: options.only,
    media: options.media,
    videos: options.videos,
    concurrency: options.concurrency,
    prune: options.prune,
    dryRun: options.dryRun,
    onLog: options.onLog,
    manifest,
    pages,
    forceMedia: options.force,
  })
}

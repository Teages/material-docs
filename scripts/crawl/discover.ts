import type { CarbonManifest, CarbonRoute, CarbonRouteTab } from './types.ts'
import { mkdir } from 'node:fs/promises'
import path from 'node:path'
import { PATHS, SITE } from './config.ts'
import { fetchText, writeFileAtomic } from './http.ts'

const MAIN_SCRIPT_RE = /src="(\/static\/angular\/main\.[^"]+\.js)"/
const CARBON_VERSION_RE = /carbonVersion:"([^"]+)"/
const DATA_MODULE_VERSION_RE = /dataModuleVersion:"([^"]+)"/

export interface RouteTab {
  label: string
  slug: string
  sourceUrl: string
  icon?: string
}

export function tabSlug(label: string): string {
  return label
    .toLowerCase()
    .replaceAll('&', '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export function routeTabs(route: CarbonRoute, sitemapUrls: string[] = []): RouteTab[] {
  const urls = new Set(sitemapUrls)
  return (route.tabs ?? []).map((tab: CarbonRouteTab) => {
    const slug = tabSlug(tab.label)
    const computed = `${route.slug}/${slug}`
    const sourcePath = urls.has(`/${computed}`) || urls.size === 0
      ? computed
      : findTabUrl(route.slug, slug, urls) ?? computed
    return {
      label: tab.label,
      slug,
      sourceUrl: `${SITE}/${sourcePath}`,
      icon: tab.icon,
    }
  })
}

function findTabUrl(routeSlug: string, slug: string, urls: Set<string>): string | null {
  const prefix = `/${routeSlug}/`
  const candidates = [...urls].filter(url => url.startsWith(prefix))
  return candidates.find(url => url.endsWith(`/${slug}`))?.slice(1) ?? null
}

export interface RouteMetadata {
  slug: string
  description?: string
  metadata?: CarbonRoute['metadata']
}

export function parseRouteMetadata(source: string): Map<string, RouteMetadata> {
  const result = new Map<string, RouteMetadata>()
  const marker = 'JSON.parse(\''
  let searchFrom = 0
  while (true) {
    const start = source.indexOf(marker, searchFrom)
    if (start === -1) {
      break
    }
    searchFrom = start + marker.length
    const literal = readJsStringLiteral(source, searchFrom)
    if (!literal || !literal.includes('"share_description"')) {
      continue
    }
    try {
      const parsed = JSON.parse(unescapeJsString(literal)) as RouteMetadata[]
      for (const entry of parsed) {
        if (entry && typeof entry.slug === 'string') {
          result.set(entry.slug.replace(/^\/+|\/+$/g, ''), {
            ...entry,
            slug: entry.slug.replace(/^\/+|\/+$/g, ''),
          })
        }
      }
    }
    catch {
      // Ignore unrelated JSON.parse strings that are not route metadata.
    }
  }
  return result
}

function readJsStringLiteral(source: string, start: number): string | null {
  let index = start
  let output = ''
  while (index < source.length) {
    const char = source[index]!
    if (char === '\\') {
      output += source.slice(index, index + 2)
      index += 2
      continue
    }
    if (char === '\'') {
      return output
    }
    output += char
    index++
  }
  return null
}

export function unescapeJsString(value: string): string {
  let output = ''
  for (let index = 0; index < value.length; index++) {
    const char = value[index]!
    if (char !== '\\') {
      output += char
      continue
    }
    const next = value[index + 1]
    if (!next) {
      output += char
      break
    }
    const simple: Record<string, string> = {
      'n': '\n',
      'r': '\r',
      't': '\t',
      'b': '\b',
      'f': '\f',
      'v': '\v',
      '0': '\0',
      '\'': '\'',
      '"': '"',
      '\\': '\\',
      '/': '/',
    }
    if (next in simple) {
      output += simple[next]!
      index++
    }
    else if (next === 'u' && /^[0-9a-f]{4}$/i.test(value.slice(index + 2, index + 6))) {
      output += String.fromCharCode(Number.parseInt(value.slice(index + 2, index + 6), 16))
      index += 5
    }
    else if (next === 'x' && /^[0-9a-f]{2}$/i.test(value.slice(index + 2, index + 4))) {
      output += String.fromCharCode(Number.parseInt(value.slice(index + 2, index + 4), 16))
      index += 3
    }
    else if (next === '\n') {
      index++
    }
    else {
      output += next
      index++
    }
  }
  return output
}

export async function fetchMainScript(): Promise<{ scriptUrl: string, source: string }> {
  const home = await fetchText(`${SITE}/`, {
    headers: { accept: 'text/html' },
  })
  const match = home.match(MAIN_SCRIPT_RE)
  if (!match?.[1]) {
    throw new Error('Could not find the Angular main script in the m3.material.io home page. The site structure may have changed.')
  }
  const scriptUrl = new URL(match[1], SITE).toString()
  const source = await fetchText(scriptUrl)
  return { scriptUrl, source }
}

export function parseEnvironment(source: string): { carbonVersion: string, dataModuleVersion: string } {
  const carbonVersion = source.match(CARBON_VERSION_RE)?.[1]
  const dataModuleVersion = source.match(DATA_MODULE_VERSION_RE)?.[1]
  if (!carbonVersion || !dataModuleVersion) {
    throw new Error('Could not extract carbonVersion/dataModuleVersion from the Angular main script.')
  }
  return { carbonVersion, dataModuleVersion }
}

export interface ParsedRoutes {
  routes: CarbonRoute[]
  blogRoutes: CarbonRoute[]
}

export function parseRoutes(source: string): ParsedRoutes {
  const candidates = new Map<string, CarbonRoute[]>()
  const marker = '[{"slug":"'
  let searchFrom = 0
  while (true) {
    const start = source.indexOf(marker, searchFrom)
    if (start === -1) {
      break
    }
    searchFrom = start + marker.length
    const raw = extractJsonArray(source, start)
    if (!raw) {
      continue
    }
    let parsed: unknown
    try {
      parsed = JSON.parse(raw)
    }
    catch {
      continue
    }
    if (!Array.isArray(parsed) || parsed.length === 0) {
      continue
    }
    const entries = parsed.filter(isRoute)
    if (entries.length === 0) {
      continue
    }
    if (!entries.some(entry => entry.exportedCarbonFileId)) {
      continue
    }
    const key = entries.map(entry => entry.slug).join(',')
    candidates.set(key, entries)
  }
  const all = [
    ...candidates.values(),
  ].sort((a, b) => b.length - a.length)
  const routes = all.find(entries => entries.some(entry => entry.slug === ''))
  const blogRoutes = all.find(entries => entries !== routes && entries.some(entry => entry.exportedCarbonFileId && entry.slug.length > 0)) ?? []
  if (!routes) {
    throw new Error('Could not locate the Carbon route manifest in the Angular main script.')
  }
  return {
    routes: normalizeRoutes(routes),
    blogRoutes: normalizeRoutes(blogRoutes),
  }
}

function isRoute(value: unknown): value is CarbonRoute {
  return Boolean(
    value
    && typeof value === 'object'
    && typeof (value as CarbonRoute).slug === 'string'
    && ('exportedCarbonFileId' in value),
  )
}

function normalizeRoutes(routes: CarbonRoute[]): CarbonRoute[] {
  const seen = new Set<string>()
  const normalized: CarbonRoute[] = []
  for (const route of routes) {
    const slug = route.slug.replace(/^\/+|\/+$/g, '')
    if (seen.has(slug)) {
      continue
    }
    seen.add(slug)
    normalized.push({ ...route, slug })
  }
  return normalized
}

export function extractJsonArray(source: string, start: number): string | null {
  let depth = 0
  let inString = false
  let escaped = false
  for (let index = start; index < source.length; index++) {
    const char = source[index]!
    if (inString) {
      if (escaped) {
        escaped = false
      }
      else if (char === '\\') {
        escaped = true
      }
      else if (char === '"') {
        inString = false
      }
      continue
    }
    if (char === '"') {
      inString = true
    }
    else if (char === '[') {
      depth++
    }
    else if (char === ']') {
      depth--
      if (depth === 0) {
        return source.slice(start, index + 1)
      }
    }
  }
  return null
}

export interface SitemapData {
  urls: string[]
  imageUrls: string[]
  lastmod: Map<string, string>
}

export async function fetchSitemap(): Promise<SitemapData> {
  const xml = await fetchText(`${SITE}/sitemap.xml`, {
    headers: { accept: 'application/xml,text/xml' },
  })
  const urls: string[] = []
  const imageUrls: string[] = []
  const lastmod = new Map<string, string>()
  for (const match of xml.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
    const block = match[1] ?? ''
    const loc = block.match(/<loc>([\s\S]*?)<\/loc>/)?.[1]?.trim()
    if (!loc) {
      continue
    }
    const url = decodeXml(loc).replace(SITE, '') || '/'
    urls.push(url)
    const modified = block.match(/<lastmod>([\s\S]*?)<\/lastmod>/)?.[1]?.trim()
    if (modified) {
      lastmod.set(url, modified)
    }
    for (const image of block.matchAll(/<image:loc>([\s\S]*?)<\/image:loc>/g)) {
      const value = image[1]?.trim()
      if (value) {
        imageUrls.push(decodeXml(value))
      }
    }
  }
  return { urls, imageUrls, lastmod }
}

function decodeXml(value: string): string {
  return value
    .replaceAll('&amp;', '&')
    .replaceAll('&lt;', '<')
    .replaceAll('&gt;', '>')
    .replaceAll('&quot;', '"')
    .replaceAll('&#39;', '\'')
}

export async function discover(): Promise<CarbonManifest> {
  const [{ scriptUrl, source }, sitemap] = await Promise.all([
    fetchMainScript(),
    fetchSitemap(),
  ])
  const environment = parseEnvironment(source)
  const { routes, blogRoutes } = parseRoutes(source)
  const routeMetadata = parseRouteMetadata(source)
  for (const route of [
    ...routes,
    ...blogRoutes,
  ]) {
    const metadata = routeMetadata.get(route.slug)
    if (metadata) {
      route.description = route.description ?? metadata.description
      route.metadata = route.metadata ?? metadata.metadata
    }
  }
  const manifest: CarbonManifest = {
    fetchedAt: new Date().toISOString(),
    site: SITE,
    mainScript: scriptUrl,
    carbonVersion: environment.carbonVersion,
    dataModuleVersion: environment.dataModuleVersion,
    routes,
    blogRoutes,
    sitemapUrls: sitemap.urls,
    sitemapImageUrls: sitemap.imageUrls,
  }
  await mkdir(PATHS.cache, { recursive: true })
  await writeFileAtomic(PATHS.manifest, JSON.stringify(manifest, null, 2))
  await writeFileAtomic(path.join(PATHS.cache, 'sitemap.json'), JSON.stringify({
    urls: sitemap.urls,
    imageUrls: sitemap.imageUrls,
    lastmod: Object.fromEntries(sitemap.lastmod),
  }, null, 2))
  return manifest
}

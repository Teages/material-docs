import type { CarbonRoute, OutputPage } from '../types.ts'
import path from 'node:path'
import { SITE } from '../config.ts'
import { tabSlug } from '../discover.ts'

export interface LinkMapInput {
  pages: OutputPage[]
  routes: CarbonRoute[]
  docsIndex: string
}

export function buildLinkMap({ pages, routes, docsIndex }: LinkMapInput): Map<string, string> {
  const map = new Map<string, string>()
  const routeBySlug = new Map(routes.map(route => [route.slug, route]))
  const add = (key: string | null | undefined, file: string): void => {
    if (!key) {
      return
    }
    const normalized = normalizeKey(key)
    if (normalized && !map.has(normalized)) {
      map.set(normalized, file)
    }
  }
  add('/', docsIndex)
  map.set('', docsIndex)
  for (const page of pages) {
    const first = page.files[0]
    if (!first) {
      continue
    }
    add(page.slug, first)
    add(page.carbonPath, first)
    if (page.carbonPath?.startsWith('m3/pages/')) {
      add(page.carbonPath.slice('m3/pages/'.length), first)
    }
    for (const tab of page.tabs) {
      const key = page.slug
        ? `${page.slug}/${tab.slug}`
        : tab.slug
      add(key, tab.file)
      if (page.carbonPath) {
        add(`${page.carbonPath}/${tab.slug}`, tab.file)
        if (page.carbonPath.startsWith('m3/pages/')) {
          add(`${page.carbonPath.slice('m3/pages/'.length)}/${tab.slug}`, tab.file)
        }
      }
      add(tab.sourceUrl.replace(SITE, ''), tab.file)
    }
    const route = routeBySlug.get(page.slug)
    for (const alternate of route?.alternateSlugs ?? []) {
      const normalized = normalizeKey(alternate)
      if (/(?:^|\/)tab[- ]?1$/i.test(normalized)) {
        add(normalized.replace(/(?:^|\/)tab[- ]?1$/i, ''), first)
        add(normalized, first)
        continue
      }
      add(normalized, first)
      for (const tab of page.tabs) {
        add(`${normalized}/${tab.slug}`, tab.file)
      }
    }
  }
  return map
}

export function normalizeKey(value: string): string {
  let decoded = value.trim()
  try {
    decoded = decodeURIComponent(decoded)
  }
  catch {
    // Keep the raw value when it is not valid percent-encoding.
  }
  return decoded
    .replace(/^https?:\/\/m3\.material\.io/i, '')
    .replace(/^\/+|\/+$/g, '')
    .replace(/\s+/g, ' ')
}

export function resolveInternalPath(
  map: Map<string, string>,
  pathname: string,
): { file: string, key: string } | null {
  const raw = pathname.replace(/^\/+|\/+$/g, '')
  const variants = [raw]
  const googlePrefixed = raw.replace(/^google-material-3\/pages\//, 'm3/pages/')
  if (googlePrefixed !== raw) {
    variants.push(googlePrefixed)
  }
  for (const variant of [...variants]) {
    if (variant.startsWith('m3/pages/')) {
      variants.push(variant.slice('m3/pages/'.length))
    }
  }
  const candidates = [
    ...new Set(variants.map(normalizeKey)),
  ]
  for (const candidate of candidates) {
    const direct = map.get(candidate)
    if (direct) {
      return { file: direct, key: candidate }
    }
  }
  const segments = candidates[0]?.split('/') ?? []
  for (let length = segments.length - 1; length >= 1; length--) {
    const prefix = segments.slice(0, length).join('/')
    const direct = map.get(prefix)
    if (direct) {
      const remainder = segments.slice(length).join('/')
      const tabKey = `${prefix}/${remainder}`
      const tab = map.get(tabKey) ?? map.get(normalizeKey(tabKey))
      return { file: tab ?? direct, key: tabKey }
    }
  }
  return null
}

export function relativeDocLink(currentFile: string, targetFile: string, hash: string): string {
  if (currentFile === targetFile) {
    return hash || path.basename(targetFile)
  }
  const relative = path.relative(path.dirname(currentFile), targetFile).split(path.sep).join('/')
  return `${relative}${hash}`
}

export function buildSiteUrlMap(routes: CarbonRoute[]): Map<string, string> {
  const map = new Map<string, string>()
  const add = (key: string | null | undefined, url: string): void => {
    if (!key) {
      return
    }
    const normalized = normalizeKey(key)
    if (normalized && !map.has(normalized)) {
      map.set(normalized, url)
    }
  }
  map.set('', SITE)
  map.set('/', SITE)
  for (const route of routes) {
    if (!route.slug) {
      continue
    }
    const base = `${SITE}/${route.slug}`
    add(route.slug, base)
    add(route.carbonPath, base)
    for (const tab of route.tabs ?? []) {
      const slug = tabSlug(tab.label)
      add(`${route.slug}/${slug}`, `${base}/${slug}`)
      if (route.carbonPath) {
        add(`${route.carbonPath}/${slug}`, `${base}/${slug}`)
      }
    }
    for (const alternate of route.alternateSlugs ?? []) {
      add(alternate, base)
      for (const tab of route.tabs ?? []) {
        add(`${alternate}/${tabSlug(tab.label)}`, `${base}/${tabSlug(tab.label)}`)
      }
    }
  }
  return map
}

const UNSAFE_SCHEME = /^(?:javascript|vbscript|data):/i

/**
 * Browsers strip leading C0 controls/space and ignore tabs/newlines inside a
 * scheme, so collapse ASCII control characters and whitespace before checking.
 */
export function isUnsafeHref(href: string): boolean {
  let normalized = ''
  for (const char of href) {
    if (char.charCodeAt(0) > 0x20) {
      normalized += char
    }
  }
  return UNSAFE_SCHEME.test(normalized)
}

export function createHrefRewriter(options: {
  map: Map<string, string>
  siteUrls?: Map<string, string>
  currentFile: string
  brokenLinks: Set<string>
}): (href: string) => string {
  return (href: string) => {
    const trimmed = href.trim()
    if (isUnsafeHref(trimmed)) {
      return ''
    }
    if (!trimmed || trimmed.startsWith('#') || /^(?:mailto|tel|sms):/i.test(trimmed)) {
      return trimmed
    }
    let url: URL
    try {
      url = new URL(trimmed, SITE)
    }
    catch {
      return trimmed
    }
    if (url.hostname !== 'm3.material.io') {
      return url.toString()
    }
    const target = resolveInternalPath(options.map, url.pathname)
    if (!target) {
      if (
        url.pathname.startsWith('/_dsm/')
        || url.pathname.startsWith('/static/')
        || url.pathname.startsWith('/blog/')
        || url.pathname === '/blog'
        || url.pathname === '/get-started'
        || url.pathname === '/search.html'
      ) {
        return url.toString()
      }
      const fallback = options.siteUrls
        ? resolveInternalPath(options.siteUrls, url.pathname)
        : null
      if (fallback) {
        return `${fallback.file}${url.hash}`
      }
      options.brokenLinks.add(`${url.pathname}${url.hash}`)
      return url.toString()
    }
    return relativeDocLink(options.currentFile, target.file, url.hash)
  }
}

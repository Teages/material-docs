import type { CacheState, CarbonBlock, CarbonChunk, CarbonPage, CarbonRoute, CarbonSection } from './types.ts'
import path from 'node:path'
import { PATHS, SITE } from './config.ts'
import { fetchJsonCached } from './http.ts'
import { normalizeText } from './text.ts'

export interface FetchedPage {
  route: CarbonRoute
  page: CarbonPage
  notModified: boolean
}

export function contentCacheFile(carbonVersion: string, fileId: string): string {
  return path.join(PATHS.content, carbonVersion, fileId)
}

export async function fetchPage(
  route: CarbonRoute,
  carbonVersion: string,
  state: CacheState,
  force = false,
): Promise<FetchedPage> {
  if (!route.exportedCarbonFileId) {
    throw new Error(`Route ${route.slug} has no exportedCarbonFileId`)
  }
  const url = `${SITE}/_dsm/content/m3/${carbonVersion}/${route.exportedCarbonFileId}`
  const result = await fetchJsonCached<CarbonPage>(url, contentCacheFile(carbonVersion, route.exportedCarbonFileId), state, { force })
  return { route, page: result.value, notModified: result.notModified }
}

export function visibleSections(page: CarbonPage): CarbonSection[] {
  return page.sections
    .filter(section => section.isVisible !== false)
    .toSorted((a, b) => (a.position ?? 0) - (b.position ?? 0))
}

export function visibleBlocks(section: CarbonSection): CarbonBlock[] {
  return section.contentBlocks.filter(block => !block.isHidden)
}

export function visibleChunks(section: CarbonSection): CarbonChunk[] {
  return visibleBlocks(section).flatMap(block => block.contentChunks)
}

export function pageTitle(page: CarbonPage): string {
  return normalizeText(page.headerTitle) || normalizeText(page.title) || page.slug
}

export function pageDescription(page: CarbonPage): string {
  return normalizeText(page.description)
}

export interface CollectedMedia {
  images: Set<string>
  videos: Set<string>
  headers: Set<string>
}

export function collectMedia(page: CarbonPage): CollectedMedia {
  const images = new Set<string>()
  const videos = new Set<string>()
  const headers = new Set<string>()
  if (page.headerImageUrl?.trim()) {
    headers.add(page.headerImageUrl.trim())
  }
  for (const section of visibleSections(page)) {
    for (const chunk of visibleChunks(section)) {
      const image = chunk.imageUrl?.trim() || chunk.imageUrlFife?.trim()
      if (image) {
        images.add(image)
      }
      for (const source of inlineImageSources(chunk.htmlValue)) {
        images.add(source)
      }
      const video = chunk.videoUrl?.trim()
      if (video) {
        videos.add(video)
      }
    }
  }
  return { images, videos, headers }
}

export function inlineImageSources(html: string | null): string[] {
  if (!html || !html.includes('<img')) {
    return []
  }
  const sources: string[] = []
  for (const match of html.matchAll(/<img\b[^>]*\ssrc="([^"]+)"/gi)) {
    const source = match[1]
    if (source) {
      sources.push(absoluteUrl(decodeHtml(source)))
    }
  }
  return sources
}

export function absoluteUrl(value: string): string {
  try {
    return new URL(value, SITE).toString()
  }
  catch {
    return value
  }
}

function decodeHtml(value: string): string {
  return value
    .replaceAll('&amp;', '&')
    .replaceAll('&#38;', '&')
    .replaceAll('&quot;', '"')
}

export function pageSourceUrl(route: CarbonRoute, tabPath?: string): string {
  const base = route.slug
    ? `${SITE}/${route.slug}`
    : SITE
  return tabPath
    ? `${SITE}/${route.slug}/${tabPath}`
    : base
}

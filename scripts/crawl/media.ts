import type { Buffer } from 'node:buffer'
import type { CacheState, MediaEntry, MediaPlan } from './types.ts'
import { copyFile, link, mkdir, readFile, stat } from 'node:fs/promises'
import { availableParallelism } from 'node:os'
import path from 'node:path'
import sharp from 'sharp'
import { absoluteAsset, PATHS } from './config.ts'
import { absoluteUrl } from './content.ts'
import { downloadBuffer, fileExists, formatBytes, mapLimit, sha256, writeFileAtomic } from './http.ts'

export const IMAGE_ENCODE = {
  format: 'webp',
  cap: 1280,
  knee: 960,
  quality: 75,
  alphaQuality: 90,
  effort: 6,
} as const

/** Long edge after `cap * edge / (edge + knee)`. Edges at or below cap - knee stay unchanged. */
export function targetLongEdge(longEdge: number): number {
  if (longEdge <= 0) {
    return longEdge
  }
  const curved = Math.round((IMAGE_ENCODE.cap * longEdge) / (longEdge + IMAGE_ENCODE.knee))
  return Math.min(longEdge, Math.max(1, curved))
}

const ENCODE_STAMP = path.join(PATHS.assets, 'encode.json')

export interface MediaOptions {
  enabled: boolean
  videos: 'link' | 'download' | 'skip'
  concurrency: number
  force: boolean
  onProgress?: (done: number, total: number, url: string, entry: MediaEntry | null) => void
}

export interface MediaInput {
  images: Iterable<string>
  videos: Iterable<string>
  headers: Iterable<string>
}

export async function downloadMedia(
  input: MediaInput,
  state: CacheState,
  options: MediaOptions,
): Promise<MediaPlan> {
  const entries = new Map<string, MediaEntry>()
  const warnings: string[] = []
  if (!options.enabled) {
    return { entries, warnings }
  }
  const images = uniqueSources([
    ...input.images,
    ...input.headers,
  ])
  const videos = options.videos === 'download'
    ? uniqueSources(input.videos)
    : []
  const all = [
    ...images.map(source => ({ source, kind: 'image' as const })),
    ...videos.map(source => ({ source, kind: 'video' as const })),
  ].toSorted((a, b) => a.source.localeCompare(b.source))

  const shaToEntry = new Map<string, MediaEntry>()
  const encoded = new Set<string>()
  const jobs: Array<{ entry: MediaEntry, digest: string, sourceExt: string }> = []
  const reuseExisting = await encodeStampMatches()
  let done = 0
  const results = await mapLimit(all, Math.max(1, options.concurrency), async (item, index) => {
    const normalized = absoluteUrl(item.source.trim())
    try {
      let extension: string
      let digest: string
      let bytes: number
      const previous = state.media[normalized]
      if (!options.force && previous) {
        const cacheFile = path.join(PATHS.mediaCache, `${previous.sha256}.${previous.ext}`)
        if (await fileExists(cacheFile)) {
          extension = previous.ext
          digest = previous.sha256
          bytes = previous.bytes
        }
        else {
          const result = await fetchAndCacheMedia(normalized, item.kind)
          extension = result.ext
          digest = result.sha256
          bytes = result.bytes
        }
      }
      else {
        const result = await fetchAndCacheMedia(normalized, item.kind)
        extension = result.ext
        digest = result.sha256
        bytes = result.bytes
      }
      options.onProgress?.(++done, all.length, normalized, null)
      return {
        index,
        source: normalized,
        kind: item.kind,
        digest,
        extension,
        bytes,
      }
    }
    catch (error) {
      done++
      warnings.push(`media ${item.source}: ${(error as Error).message}`)
      options.onProgress?.(done, all.length, item.source, null)
      return null
    }
  })
  for (const result of results) {
    if (!result) {
      continue
    }
    state.media[result.source] = {
      sha256: result.digest,
      ext: result.extension,
      bytes: result.bytes,
      fetchedAt: new Date().toISOString(),
    }
    const storedExt = outputExtension(result.kind, result.extension)
    let entry = shaToEntry.get(result.digest)
    if (!entry) {
      entry = {
        source: result.source,
        path: assetPath(result.kind, result.digest, result.source, storedExt),
        sha256: result.digest,
        bytes: result.bytes,
        kind: result.kind,
        ext: storedExt,
      }
      shaToEntry.set(result.digest, entry)
    }
    entries.set(result.source, entry)
    if (!encoded.has(result.digest)) {
      encoded.add(result.digest)
      jobs.push({ entry, digest: result.digest, sourceExt: result.extension })
    }
  }
  let encodedDone = 0
  const parallelJobs = Math.max(1, options.concurrency)
  sharp.concurrency(Math.max(1, Math.floor(availableParallelism() / parallelJobs)))
  await mapLimit(jobs, parallelJobs, async (job) => {
    await ensureAsset(job.entry, job.digest, job.sourceExt, reuseExisting)
    options.onProgress?.(++encodedDone, jobs.length, `encode:${job.entry.path}`, job.entry)
  })
  await writeFileAtomic(ENCODE_STAMP, `${JSON.stringify(IMAGE_ENCODE, null, 2)}\n`)
  return { entries, warnings }
}

function uniqueSources(values: Iterable<string>): string[] {
  const set = new Set<string>()
  for (const value of values) {
    const trimmed = value?.trim()
    if (trimmed && !trimmed.startsWith('data:')) {
      set.add(absoluteUrl(trimmed))
    }
  }
  return [...set].toSorted((a, b) => a.localeCompare(b))
}

async function fetchAndCacheMedia(url: string, kind: 'image' | 'video'): Promise<{ ext: string, sha256: string, bytes: number }> {
  const { buffer, contentType } = await downloadBuffer(url)
  const digest = sha256(buffer)
  const extension = extensionFor(url, contentType, kind)
  const cacheFile = path.join(PATHS.mediaCache, `${digest}.${extension}`)
  if (!(await fileExists(cacheFile))) {
    await writeFileAtomic(cacheFile, buffer)
  }
  return { ext: extension, sha256: digest, bytes: buffer.length }
}

export function extensionFor(url: string, contentType: string, kind: 'image' | 'video'): string {
  const fromType = contentType.split(';')[0]?.trim().toLowerCase()
  const typeMap: Record<string, string> = {
    'image/png': 'png',
    'image/jpeg': 'jpg',
    'image/jpg': 'jpg',
    'image/gif': 'gif',
    'image/webp': 'webp',
    'image/avif': 'avif',
    'image/svg+xml': 'svg',
    'video/mp4': 'mp4',
    'video/webm': 'webm',
    'video/quicktime': 'mov',
  }
  if (fromType && typeMap[fromType]) {
    return typeMap[fromType]!
  }
  try {
    const extension = path.extname(new URL(url).pathname).slice(1).toLowerCase()
    if (/^(?:png|jpe?g|gif|webp|avif|svg|mp4|webm|mov)$/.test(extension)) {
      return extension === 'jpeg'
        ? 'jpg'
        : extension
    }
  }
  catch {
    // Fall through to the kind-based default.
  }
  return kind === 'video'
    ? 'mp4'
    : 'png'
}

export function outputExtension(kind: 'image' | 'video', sourceExt: string): string {
  if (kind === 'image' && (sourceExt === 'png' || sourceExt === 'jpg' || sourceExt === 'gif')) {
    return 'webp'
  }
  return sourceExt
}

export async function encodeStoredImage(source: Buffer): Promise<Buffer> {
  const meta = await sharp(source, { animated: true, limitInputPixels: false }).metadata()
  const animated = (meta.pages ?? 1) > 1
  const frameWidth = meta.width ?? 1
  const frameHeight = meta.pageHeight ?? meta.height ?? 1
  const longEdge = Math.max(frameWidth, frameHeight)
  const target = targetLongEdge(longEdge)
  let pipeline = sharp(source, { animated, limitInputPixels: false })
  if (target < longEdge) {
    const scale = target / longEdge
    pipeline = pipeline.resize({
      width: Math.max(1, Math.round(frameWidth * scale)),
      height: Math.max(1, Math.round(frameHeight * scale)),
      fit: 'fill',
    })
  }
  return pipeline.webp({
    quality: IMAGE_ENCODE.quality,
    alphaQuality: IMAGE_ENCODE.alphaQuality,
    effort: IMAGE_ENCODE.effort,
    loop: animated ? 0 : undefined,
  }).toBuffer()
}

async function encodeStampMatches(): Promise<boolean> {
  try {
    const current = JSON.parse(await readFile(ENCODE_STAMP, 'utf8')) as typeof IMAGE_ENCODE
    return current.format === IMAGE_ENCODE.format
      && current.cap === IMAGE_ENCODE.cap
      && current.knee === IMAGE_ENCODE.knee
      && current.quality === IMAGE_ENCODE.quality
      && current.alphaQuality === IMAGE_ENCODE.alphaQuality
      && current.effort === IMAGE_ENCODE.effort
  }
  catch {
    return false
  }
}

export function assetPath(kind: 'image' | 'video', sha: string, source: string, ext: string): string {
  const prefix = kind === 'video'
    ? 'assets/videos'
    : 'assets/images'
  return `${prefix}/${sha.slice(0, 8)}-${safeBaseName(source, ext)}`
}

export function safeBaseName(source: string, ext: string): string {
  let base = 'media'
  try {
    const url = new URL(source)
    const decodedPath = decodeURIComponent(url.pathname)
    const last = decodedPath.split('/').filter(Boolean).at(-1) ?? ''
    base = last
  }
  catch {
    base = source.split('/').at(-1) ?? 'media'
  }
  const withoutExtension = base.replace(/\.[^.]+$/, '')
  const safe = withoutExtension
    .toLowerCase()
    .replace(/[^a-z0-9._-]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^[-.]+|[-.]+$/g, '')
    .slice(0, 60)
  return `${safe || 'media'}.${ext}`
}

async function ensureAsset(entry: MediaEntry, digest: string, sourceExt: string, reuseExisting: boolean): Promise<void> {
  const target = absoluteAsset(entry.path)
  await mkdir(path.dirname(target), { recursive: true })
  const cacheFile = path.join(PATHS.mediaCache, `${digest}.${sourceExt}`)
  if (outputExtension(entry.kind, sourceExt) !== sourceExt) {
    if (reuseExisting && await fileExists(target)) {
      entry.bytes = (await stat(target)).size
      return
    }
    const encoded = await encodeStoredImage(await readFile(cacheFile))
    await writeFileAtomic(target, encoded)
    entry.bytes = encoded.length
    return
  }
  if (await fileExists(target)) {
    return
  }
  try {
    await link(cacheFile, target)
  }
  catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'EEXIST') {
      return
    }
    await copyFile(cacheFile, target)
  }
}

export async function mediaInventory(entries: Iterable<MediaEntry>): Promise<{ files: number, bytes: number, missing: string[] }> {
  let files = 0
  let bytes = 0
  const missing: string[] = []
  for (const entry of entries) {
    const target = absoluteAsset(entry.path)
    try {
      const info = await stat(target)
      files++
      bytes += info.size
    }
    catch {
      missing.push(entry.path)
    }
  }
  return { files, bytes, missing }
}

export function mediaSummary(entries: Iterable<MediaEntry>): string {
  const files = new Map<string, number>()
  for (const entry of entries) {
    files.set(entry.path, entry.bytes)
  }
  let bytes = 0
  for (const size of files.values()) {
    bytes += size
  }
  return `${files.size} files, ${formatBytes(bytes)}`
}

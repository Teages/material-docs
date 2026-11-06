import type { CacheState, HttpStateEntry } from './types.ts'
import { Buffer } from 'node:buffer'
import { createHash } from 'node:crypto'
import { mkdir, readFile, rename, stat, writeFile } from 'node:fs/promises'
import path from 'node:path'
import process from 'node:process'
import { USER_AGENT } from './config.ts'

export interface FetchOptions extends RequestInit {
  retries?: number
  timeoutMs?: number
}

const DEFAULT_RETRIES = 4
const DEFAULT_TIMEOUT = 60_000

export async function fetchWithRetry(url: string, init: FetchOptions = {}): Promise<Response> {
  const { retries = DEFAULT_RETRIES, timeoutMs = DEFAULT_TIMEOUT, ...requestInit } = init
  let lastError: unknown
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      const response = await fetch(url, {
        ...requestInit,
        headers: {
          'user-agent': USER_AGENT,
          'accept-language': 'en-US,en;q=0.9',
          ...requestInit.headers,
        },
        signal: AbortSignal.timeout(timeoutMs),
      })
      if (response.status === 429 || (response.status >= 500 && response.status < 600)) {
        lastError = new Error(`HTTP ${response.status} for ${url}`)
        if (attempt < retries) {
          await sleep(backoff(attempt))
          continue
        }
      }
      return response
    }
    catch (error) {
      lastError = error
      if (attempt < retries) {
        await sleep(backoff(attempt))
        continue
      }
    }
  }
  throw lastError instanceof Error
    ? lastError
    : new Error(`Request failed: ${url}`)
}

function backoff(attempt: number): number {
  return Math.min(15_000, 500 * 2 ** attempt) + Math.floor(Math.random() * 250)
}

export function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms))
}

export async function fetchText(url: string, init: FetchOptions = {}): Promise<string> {
  const response = await fetchWithRetry(url, init)
  if (!response.ok) {
    throw new Error(`HTTP ${response.status} for ${url}`)
  }
  return response.text()
}

export async function fetchJson<T>(url: string, init: FetchOptions = {}): Promise<T> {
  const response = await fetchWithRetry(url, {
    ...init,
    headers: {
      accept: 'application/json',
      ...init.headers,
    },
  })
  if (!response.ok) {
    throw new Error(`HTTP ${response.status} for ${url}`)
  }
  return response.json() as Promise<T>
}

export interface CachedResponse<T> {
  value: T
  notModified: boolean
  entry: HttpStateEntry
}

export async function fetchJsonCached<T>(
  url: string,
  cacheFile: string,
  state: CacheState,
  options: { force?: boolean } = {},
): Promise<CachedResponse<T>> {
  const previous = state.http[url]
  const cached = await readIfExists(cacheFile)
  const headers: Record<string, string> = { accept: 'application/json' }
  if (!options.force && previous?.etag) {
    headers['if-none-match'] = previous.etag
  }
  if (!options.force && previous?.lastModified) {
    headers['if-modified-since'] = previous.lastModified
  }
  let response: Response
  try {
    response = await fetchWithRetry(url, { headers })
  }
  catch (error) {
    if (cached) {
      const entry = previous ?? {
        fetchedAt: new Date().toISOString(),
      }
      return {
        value: JSON.parse(cached) as T,
        notModified: true,
        entry,
      }
    }
    throw error
  }
  if (response.status === 304 && cached) {
    const entry: HttpStateEntry = {
      ...previous,
      fetchedAt: new Date().toISOString(),
    }
    state.http[url] = entry
    return {
      value: JSON.parse(cached) as T,
      notModified: true,
      entry,
    }
  }
  if (!response.ok) {
    if (cached) {
      const entry = previous ?? {
        fetchedAt: new Date().toISOString(),
      }
      return {
        value: JSON.parse(cached) as T,
        notModified: true,
        entry,
      }
    }
    throw new Error(`HTTP ${response.status} for ${url}`)
  }
  const buffer = Buffer.from(await response.arrayBuffer())
  const value = JSON.parse(buffer.toString('utf8')) as T
  const entry: HttpStateEntry = {
    etag: response.headers.get('etag') ?? undefined,
    lastModified: response.headers.get('last-modified') ?? undefined,
    sha256: sha256(buffer),
    fetchedAt: new Date().toISOString(),
  }
  state.http[url] = entry
  await writeFileAtomic(cacheFile, buffer)
  return { value, notModified: false, entry }
}

export async function downloadBuffer(url: string, init: FetchOptions = {}): Promise<{ buffer: Buffer, contentType: string }> {
  const response = await fetchWithRetry(url, {
    ...init,
    headers: {
      accept: 'image/avif,image/webp,image/png,image/jpeg,image/svg+xml,video/mp4,video/webm,*/*;q=0.8',
      ...init.headers,
    },
  })
  if (!response.ok) {
    throw new Error(`HTTP ${response.status} for ${url}`)
  }
  const contentType = response.headers.get('content-type') ?? ''
  if (contentType.includes('text/html')) {
    throw new Error(`Unexpected HTML response for media: ${url}`)
  }
  const buffer = Buffer.from(await response.arrayBuffer())
  if (buffer.length === 0) {
    throw new Error(`Empty media response: ${url}`)
  }
  return { buffer, contentType }
}

export function sha256(data: string | Buffer): string {
  return createHash('sha256').update(data).digest('hex')
}

export async function readIfExists(file: string): Promise<string | null> {
  try {
    return await readFile(file, 'utf8')
  }
  catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') {
      return null
    }
    throw error
  }
}

export async function fileExists(file: string): Promise<boolean> {
  try {
    await stat(file)
    return true
  }
  catch {
    return false
  }
}

export async function writeFileAtomic(file: string, data: string | Buffer): Promise<void> {
  await mkdir(path.dirname(file), { recursive: true })
  const temporary = `${file}.${process.pid}.${Date.now()}.tmp`
  await writeFile(temporary, data)
  await rename(temporary, file)
}

export async function writeIfChanged(file: string, data: string | Buffer): Promise<boolean> {
  const previous = await readFile(file).catch(() => null)
  const next = typeof data === 'string'
    ? Buffer.from(data)
    : data
  if (previous && previous.equals(next)) {
    return false
  }
  await writeFileAtomic(file, next)
  return true
}

export async function mapLimit<T, R>(
  items: readonly T[],
  limit: number,
  worker: (item: T, index: number) => Promise<R>,
): Promise<R[]> {
  const results = Array.from<R>({ length: items.length })
  let nextIndex = 0
  const runners = Array.from({
    length: Math.max(1, Math.min(limit, items.length)),
  }, async () => {
    while (true) {
      const index = nextIndex++
      if (index >= items.length) {
        return
      }
      results[index] = await worker(items[index]!, index)
    }
  })
  await Promise.all(runners)
  return results
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) {
    return `${bytes} B`
  }
  if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(1)} KB`
  }
  if (bytes < 1024 * 1024 * 1024) {
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
  }
  return `${(bytes / (1024 * 1024 * 1024)).toFixed(2)} GB`
}

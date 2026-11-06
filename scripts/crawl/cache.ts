import type { Buffer } from 'node:buffer'
import type { CacheState } from './types.ts'
import { mkdir, readFile } from 'node:fs/promises'
import path from 'node:path'
import { PATHS } from './config.ts'
import { readIfExists, writeFileAtomic, writeIfChanged } from './http.ts'

export async function loadCacheState(): Promise<CacheState> {
  const raw = await readIfExists(PATHS.state)
  if (!raw) {
    return { http: {}, media: {} }
  }
  try {
    const parsed = JSON.parse(raw) as Partial<CacheState>
    return {
      http: parsed.http ?? {},
      media: parsed.media ?? {},
    }
  }
  catch {
    return { http: {}, media: {} }
  }
}

export async function saveCacheState(state: CacheState): Promise<void> {
  await mkdir(PATHS.cache, { recursive: true })
  const sorted: CacheState = {
    http: Object.fromEntries(Object.entries(state.http).sort(([a], [b]) => a.localeCompare(b))),
    media: Object.fromEntries(Object.entries(state.media).sort(([a], [b]) => a.localeCompare(b))),
  }
  await writeIfChanged(PATHS.state, `${JSON.stringify(sorted, null, 2)}\n`)
}

export async function readJsonFile<T>(file: string): Promise<T | null> {
  const raw = await readIfExists(file)
  if (!raw) {
    return null
  }
  return JSON.parse(raw) as T
}

export async function writeJsonFile(file: string, value: unknown): Promise<boolean> {
  await mkdir(path.dirname(file), { recursive: true })
  return writeIfChanged(file, `${JSON.stringify(value, null, 2)}\n`)
}

export async function writeJsonAtomic(file: string, value: unknown): Promise<void> {
  await mkdir(path.dirname(file), { recursive: true })
  await writeFileAtomic(file, `${JSON.stringify(value, null, 2)}\n`)
}

export async function loadExistingFile(file: string): Promise<Buffer | null> {
  try {
    return await readFile(file)
  }
  catch {
    return null
  }
}

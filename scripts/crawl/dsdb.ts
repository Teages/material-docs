import type { DsdbSystem, TokenTableData } from './tokens.ts'
import type { CacheState, CarbonChunk, DsdbResource } from './types.ts'
import path from 'node:path'
import { PATHS, SITE } from './config.ts'
import { fetchJsonCached, readIfExists } from './http.ts'
import { tokenTableMarkdown } from './markdown/tokens.ts'
import { escapeLinkText, escapeMarkdownText, escapeTableCell } from './markdown/util.ts'
import { normalizeText } from './text.ts'
import { cleanTokenTable, normalizeTokenTable, tokenTableOptions, tokenTableSlug, typeLabel } from './tokens.ts'

export interface ResourceResult {
  markdown: string
  html: string
  warning?: string
  /** Cleaned table, written to `tokens/data/`. */
  tokenTable?: TokenTableData
  /** Table as published upstream, written to `tokens/raws/` and used for the docs. */
  tokenRawTable?: TokenTableData
}

/** Raw token modules are 5–20 MB each; keep only the most recently used ones parsed. */
const SYSTEM_CACHE_SIZE = 2
const systemCache = new Map<string, Promise<DsdbSystem>>()
const tokenTableCache = new Map<string, { raw: TokenTableData, cleaned: TokenTableData }>()

export function resourceKey(chunk: CarbonChunk): string | null {
  const name = chunk.resourceName?.trim()
  const type = chunk.libraryModuleType?.trim()
  if (!name || !type) {
    return null
  }
  if (type === 'STATUS_TABLE') {
    return name.replaceAll('/', '_')
  }
  if (type === 'TOKEN_TABLE') {
    const id = name.split('components/')[1]
    return id
      ? `TOKEN_TABLE.${id}`
      : null
  }
  const systemId = name.split('/')[1]
  return systemId
    ? `${type}.${systemId}`
    : null
}

export function dsdbCacheFile(version: string, key: string): string {
  return path.join(PATHS.dsdb, version, `${key}.json`)
}

export interface ResourceContext {
  carbonVersion: string
  sourceUrl: string
  state: CacheState
  /** Absolute path of the Markdown page being generated, when available. */
  currentFile?: string
  /** Table ids planned per `tokenTableKey(sourceUrl, chunk)`. */
  tokenTableIds?: Map<string, string>
}

/** Whether the chunk renders as a design-token table (not an availability table). */
export function isTokenTableChunk(chunk: CarbonChunk): boolean {
  return resourceKey(chunk) !== null
    && (chunk.libraryModuleType?.trim() ?? '') !== 'STATUS_TABLE'
}

export function tokenTableKey(sourceUrl: string, chunk: CarbonChunk): string {
  return `${sourceUrl}\u0000${chunk.pageContentChunkCanonId}`
}

export async function renderResource(
  chunk: CarbonChunk,
  context: ResourceContext,
): Promise<ResourceResult> {
  const type = chunk.libraryModuleType?.trim() || 'UNKNOWN'
  const key = resourceKey(chunk)
  if (!key) {
    return unknownResource(chunk, context.sourceUrl)
  }
  if (type === 'STATUS_TABLE') {
    const url = `${SITE}/_dsm/data/dsdb-m3/${context.carbonVersion}/${key}.json`
    try {
      const result = await fetchJsonCached<DsdbResource>(url, dsdbCacheFile(context.carbonVersion, key), context.state)
      return {
        markdown: statusTableMarkdown(result.value),
        html: statusTableHtml(result.value),
      }
    }
    catch (error) {
      return {
        markdown: `::: warning Availability table\nCould not download the availability table. [View it on m3.material.io](${context.sourceUrl}).\n:::`,
        html: `<p class="warning">Could not download the availability table: ${escapeHtml((error as Error).message)}</p>`,
        warning: `status table ${key}: ${(error as Error).message}`,
      }
    }
  }
  return renderTokenTable(chunk, key, type, context)
}

async function renderTokenTable(
  chunk: CarbonChunk,
  key: string,
  type: string,
  context: ResourceContext,
): Promise<ResourceResult> {
  const id = context.tokenTableIds?.get(tokenTableKey(context.sourceUrl, chunk))
    ?? tokenTableSlug(context.sourceUrl)
  const options = tokenTableOptions(chunk.moduleConfigurationOverrides, {
    id,
    moduleType: type,
    resourceName: chunk.resourceName?.trim() ?? '',
    dataKey: key,
    source: context.sourceUrl,
  })
  let entry = tokenTableCache.get(id)
  if (!entry) {
    try {
      const system = await loadTokenSystem(key, context)
      const raw = normalizeTokenTable(system, options)
      entry = {
        raw,
        cleaned: cleanTokenTable(raw),
      }
      tokenTableCache.set(id, entry)
    }
    catch (error) {
      const placeholder = tokenPlaceholder(chunk, context.sourceUrl, type === 'TOKEN_TABLE'
        ? 'token table'
        : type, 'could not be loaded from the DSDB data module')
      return {
        ...placeholder,
        warning: `token table ${key}: ${(error as Error).message}`,
      }
    }
  }
  const markdown = tokenTableMarkdown(entry.raw, {
    dataLink: tokenDataLink(entry.raw, context.currentFile),
  })
  return {
    markdown,
    html: tokenTableHtml(entry.raw),
    tokenTable: entry.cleaned,
    tokenRawTable: entry.raw,
  }
}

/** Relative link from the page to `tokens/raws/<id>.json`, the table the docs render. */
function tokenDataLink(data: TokenTableData, currentFile?: string): string | undefined {
  if (!currentFile) {
    return undefined
  }
  const target = path.join(PATHS.tokenRaw, `${data.id}.json`)
  return path.relative(path.dirname(currentFile), target).split(path.sep).join('/')
}

/**
 * Token modules live under a carbonVersion-scoped URL, so a cached copy is treated as
 * immutable; delete `cache/dsdb/<version>/<key>.json` to refetch it.
 */
async function loadTokenSystem(key: string, context: { carbonVersion: string, state: CacheState }): Promise<DsdbSystem> {
  const cacheKey = `${context.carbonVersion}/${key}`
  let pending = systemCache.get(cacheKey)
  if (pending) {
    systemCache.delete(cacheKey)
  }
  else {
    pending = readTokenSystem(key, context)
    pending.catch(() => systemCache.delete(cacheKey))
  }
  systemCache.set(cacheKey, pending)
  while (systemCache.size > SYSTEM_CACHE_SIZE) {
    systemCache.delete(systemCache.keys().next().value!)
  }
  return pending
}

async function readTokenSystem(key: string, context: { carbonVersion: string, state: CacheState }): Promise<DsdbSystem> {
  const file = dsdbCacheFile(context.carbonVersion, key)
  const cached = await readIfExists(file)
  const raw = cached
    ? JSON.parse(cached) as { system?: DsdbSystem }
    : (await fetchJsonCached<{ system?: DsdbSystem }>(`${SITE}/_dsm/data/dsdb-m3/${context.carbonVersion}/${key}.json`, file, context.state)).value
  if (!raw.system) {
    throw new Error('data module has no `system` object')
  }
  return raw.system
}

function tokenTableHtml(data: TokenTableData): string {
  const sets = data.sets.map((set) => {
    const rows = set.groups.flatMap(group => group.tokens.map((token) => {
      const value = token.values[token.byContext[0]!]!
      return `<tr><td>${escapeHtml(group.label)}</td><td><code>${escapeHtml(token.name)}</code></td><td>${escapeHtml(typeLabel(token.type))}</td><td>${escapeHtml(value.refs.join(' → ') || '—')}</td><td>${escapeHtml(value.text)}</td></tr>`
    }))
    return `<h4>${escapeHtml(set.label)} <code>${escapeHtml(set.name)}</code></h4><table class="token-table"><thead><tr><th>Group</th><th>Token</th><th>Type</th><th>Reference chain</th><th>Resolved value (${escapeHtml(data.contexts[0]?.label ?? 'Default')})</th></tr></thead><tbody>${rows.join('')}</tbody></table>`
  })
  return `<div class="token-table" data-id="${escapeHtml(data.id)}">${sets.join('')}</div>`
}

function unknownResource(chunk: CarbonChunk, sourceUrl: string): ResourceResult {
  return tokenPlaceholder(chunk, sourceUrl, chunk.libraryModuleType ?? 'resource')
}

function tokenPlaceholder(chunk: CarbonChunk, sourceUrl: string, label = 'token table', reason = 'is not mirrored yet'): ResourceResult {
  const overrides = chunk.moduleConfigurationOverrides ?? {}
  const tokenSets = Array.isArray(overrides.tokenSets)
    ? overrides.tokenSets.filter((value): value is string => typeof value === 'string' && value.trim().length > 0)
    : []
  const contextTags = Array.isArray(overrides.contextTags)
    ? overrides.contextTags.filter((value): value is string => typeof value === 'string' && value.trim().length > 0)
    : []
  const details: string[] = []
  if (tokenSets.length) {
    details.push(`Token sets: ${tokenSets.join('; ')}`)
  }
  if (contextTags.length) {
    details.push(`Contexts: ${contextTags.join('; ')}`)
  }
  const title = label === 'token table'
    ? 'Interactive token table'
    : `Interactive ${label}`
  const lines = [
    `::: info ${label === 'token table'
      ? 'Token table'
      : title}`,
    `${title} ${reason}. Open the [live ${label}](${sourceUrl}) on m3.material.io.`,
  ]
  for (const detail of details) {
    lines.push('')
    lines.push(detail)
  }
  lines.push(':::')
  return {
    markdown: `${lines.join('\n')}\n`,
    html: `<div class="token-table-placeholder"><p><strong>${escapeHtml(title)}</strong> ${escapeHtml(reason)}. <a href="${escapeHtml(sourceUrl)}">Open the live ${escapeHtml(label)}</a>.</p>${details.map(line => `<p>${escapeHtml(line)}</p>`).join('')}</div>`,
  }
}

export function statusTableMarkdown(resource: DsdbResource): string {
  const connections = (resource.connections ?? []).toSorted(compareConnections)
  if (connections.length === 0) {
    return '::: info Availability\nNo availability information was published for this component.\n:::\n'
  }
  const rows = connections.map(connection => [
    connectionType(connection.resourceType),
    connectionLabel(connection),
    statusLabel(connection.status),
  ])
  return [
    '| Type | Resource | Status |',
    '| --- | --- | --- |',
    ...rows.map(row => `| ${row.map(cell => escapeTableCell(cell)).join(' | ')} |`),
    '',
  ].join('\n')
}

export function statusTableHtml(resource: DsdbResource): string {
  const connections = (resource.connections ?? []).toSorted(compareConnections)
  if (connections.length === 0) {
    return '<p>No availability information.</p>'
  }
  const rows = connections.map((connection) => {
    const label = escapeHtml(normalizeText(connection.displayName) || 'Resource')
    const resourceCell = connection.resourceUrl
      ? `<a href="${escapeHtml(connection.resourceUrl)}">${label}</a>`
      : label
    return `<tr><td>${escapeHtml(connectionType(connection.resourceType))}</td><td>${resourceCell}</td><td>${escapeHtml(statusLabel(connection.status))}</td></tr>`
  })
  return `<table class="availability"><thead><tr><th>Type</th><th>Resource</th><th>Status</th></tr></thead><tbody>${rows.join('')}</tbody></table>`
}

function compareConnections(a: { orderInComponent?: number, displayName?: string }, b: { orderInComponent?: number, displayName?: string }): number {
  const orderA = a.orderInComponent ?? Number.MAX_SAFE_INTEGER
  const orderB = b.orderInComponent ?? Number.MAX_SAFE_INTEGER
  if (orderA !== orderB) {
    return orderA - orderB
  }
  return (a.displayName ?? '').localeCompare(b.displayName ?? '')
}

export function connectionType(resourceType: string | undefined): string {
  if (resourceType === 'FIGMA') {
    return 'Design'
  }
  return 'Implementation'
}

function connectionLabel(connection: { displayName?: string, resourceUrl?: string }): string {
  const label = normalizeText(connection.displayName) || 'Resource'
  if (!connection.resourceUrl) {
    return escapeMarkdownText(label)
  }
  return `[${escapeLinkText(label)}](<${connection.resourceUrl}>)`
}

export function statusLabel(status: string | undefined): string {
  switch (status) {
    case 'AVAILABLE':
      return 'Available'
    case 'UNAVAILABLE':
      return 'Unavailable'
    default:
      return status
        ? status.charAt(0) + status.slice(1).toLowerCase()
        : 'Unknown'
  }
}

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
}

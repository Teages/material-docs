import { normalizeText } from './text.ts'

export const TOKEN_TABLE_SCHEMA = 2
export const TOKEN_INDEX_SCHEMA = 1
export const TOKEN_CLEANUP_SCHEMA = 1

export interface DsdbTokenSet {
  name: string
  tokenSetName?: string
  displayName?: string
  description?: string
  order?: number
}

export interface DsdbToken {
  name: string
  tokenName: string
  displayName?: string
  description?: string
  deprecationMessage?: { message?: string }
  displayGroup?: string
  orderInDisplayGroup?: number
  tokenValueType?: string
}

export interface DsdbDisplayGroup {
  name: string
  displayName?: string
  parentGroup?: string
  orderInParentTokenSet?: number
  orderInParentDisplayGroup?: number
}

export interface DsdbContextTagGroup {
  name: string
  displayName?: string
  contextTagGroupName?: string
  defaultTag?: string
  specificity?: number
}

export interface DsdbTag {
  name: string
  displayName?: string
  tagName?: string
  tagOrder?: number
}

export interface DsdbReferenceNode {
  tokenName?: string
  fieldNames?: string[]
  childNodes?: DsdbReferenceNode[]
}

export interface DsdbContextualReference {
  contextTags?: string[]
  referenceTree?: DsdbReferenceNode
  resolvedValue?: Record<string, unknown>
  resolvedCustomCompositeValue?: {
    properties?: Record<string, { resolvedValue?: Record<string, unknown> }>
  }
}

export interface DsdbSystem {
  name?: string
  displayName?: string
  tokenSets?: DsdbTokenSet[]
  tokens?: DsdbToken[]
  displayGroups?: DsdbDisplayGroup[]
  contextTagGroups?: DsdbContextTagGroup[]
  tags?: DsdbTag[]
  components?: { name: string, displayName?: string, tokenSets?: string[] }[]
  contextualReferenceTrees?: Record<string, { contextualReferenceTree?: DsdbContextualReference[] }>
}

export interface TokenContextOption {
  name: string
  label: string
}

export interface TokenContextGroup {
  name: string
  label: string
  selected: string
  options: TokenContextOption[]
  /** Listed in the module's `contextTags` override, i.e. shown as a filter on m3.material.io. */
  offered: boolean
}

export interface TokenContext {
  /** `group=tag` pairs for the switchable groups, joined with `,`. */
  key: string
  label: string
  tags: Record<string, string>
}

export interface TokenPreview {
  kind: 'color' | 'type' | 'shape'
  color?: string
  fontFamily?: string
  fontWeight?: number
  fontSize?: number
  lineHeight?: number
  radius?: string
}

export interface TokenField {
  field: string
  refs: string[]
}

export interface TokenValue {
  /** Alias chain after the token itself, e.g. `md.sys.color.primary → md.ref.palette.primary40`. */
  refs: string[]
  text: string
  resolved: boolean
  fields?: TokenField[]
  preview?: TokenPreview
}

export interface TokenData {
  name: string
  label: string
  type: string
  description?: string
  deprecated?: string
  values: TokenValue[]
  /** Index into `values` for every entry of `TokenTableData.contexts`. */
  byContext: number[]
}

export interface TokenGroupData {
  label: string
  tokens: TokenData[]
}

export interface TokenSetData {
  name: string
  label: string
  description?: string
  groups: TokenGroupData[]
}

export interface TokenTableData {
  schema: number
  id: string
  title: string
  moduleType: string
  resourceName: string
  source: string
  dataKey: string
  contextGroups: TokenContextGroup[]
  /** Product of the switchable groups; index 0 is the default context. */
  contexts: TokenContext[]
  sets: TokenSetData[]
  unmatchedSets: string[]
  unmatchedContexts: string[]
  stats: { tokens: number, unresolved: number }
  /** Keys dropped or renamed while cleaning, see {@link cleanTokenSets}. */
  cleanup?: TokenCleanupRecord
}

/** A key removed by the cleanup pass, with whatever successors upstream named. */
export interface TokenDropRecord {
  name: string
  /** Token count, for dropped sets. */
  tokens?: number
  /** Names upstream pointed at, if any. */
  successors: string[]
  /** Upstream deprecation text, when no successor was named. */
  reason?: string
}

export interface TokenCleanupRecord {
  droppedSets: TokenDropRecord[]
  droppedTokens: TokenDropRecord[]
  renamed: Record<string, string>
}

/**
 * Baseline sets are the pre-expressive generation. Upstream keeps them next to
 * the expressive sets and points at the replacement in the set description, so
 * the cleanup drops them; `tokens/legacy-map.json` records the per-token mapping.
 */
function baselineSuccessors(set: TokenSetData): string[] {
  if (!set.label.toLowerCase().includes('baseline')) {
    return []
  }
  return successorNames(set.description ?? '')
}

export interface TokenIndexEntry {
  id: string
  title: string
  moduleType: string
  source: string
  dataKey: string
  /** Repo-relative Markdown pages that embed this table. */
  pages: string[]
  sets: string[]
  tokens: number
  contexts: number
}

export interface TokenIndex {
  schema: number
  tables: TokenIndexEntry[]
}

export function tokenIndexEntry(data: TokenTableData, pages: string[]): TokenIndexEntry {
  return {
    id: data.id,
    title: data.title,
    moduleType: data.moduleType,
    source: data.source,
    dataKey: data.dataKey,
    pages: pages.toSorted(),
    sets: data.sets.map(set => set.name),
    tokens: data.stats.tokens,
    contexts: data.contexts.length,
  }
}

export interface TokenTableOptions {
  /** Readable table id, see {@link tokenTableId}. */
  id: string
  moduleType: string
  resourceName: string
  dataKey: string
  source: string
  tokenSets: string[]
  tokenSetOrder: string[]
  contextTags: string[]
}

export function tokenTableOptions(
  overrides: Record<string, unknown> | null | undefined,
  base: Pick<TokenTableOptions, 'id' | 'moduleType' | 'resourceName' | 'dataKey' | 'source'>,
): TokenTableOptions {
  return {
    ...base,
    tokenSets: stringList(overrides?.tokenSets),
    tokenSetOrder: stringList(overrides?.tokenSetOrder),
    contextTags: stringList(overrides?.contextTags),
  }
}

/**
 * Table id for the `ordinal`-th table of a page: `navigation-bar`, then
 * `navigation-bar-2`, `navigation-bar-3`, … Only the page URL and the table's
 * position on the page matter, so the id survives token-set and context edits
 * upstream.
 */
export function tokenTableId(slug: string, ordinal = 0): string {
  return ordinal > 0
    ? `${slug}-${ordinal + 1}`
    : slug
}

/** Sections that only group pages, plus trailing words that carry no meaning. */
const SLUG_SECTIONS = new Set([
  'foundations',
  'styles',
  'components',
  'develop',
])
const SLUG_NOISE = new Set(['specs', 'tokens'])

/** `https://m3.material.io/components/navigation-bar/specs` → `navigation-bar`. */
export function tokenTableSlug(source: string): string {
  const pathname = sourceUrlPath(source)
  const segments = pathname.split('/').filter(Boolean)
  if (segments.length > 1 && SLUG_SECTIONS.has(segments[0]!)) {
    segments.shift()
  }
  while (segments.length > 1 && SLUG_NOISE.has(segments.at(-1)!)) {
    segments.pop()
  }
  const last = segments.at(-1)
  if (segments.length > 1 && last?.endsWith('-tokens')) {
    segments[segments.length - 1] = last.slice(0, -'-tokens'.length)
  }
  const slug = segments.map(segment => slugify(segment)).filter(Boolean).join('-')
  return slug || 'tokens'
}

function sourceUrlPath(source: string): string {
  try {
    return new URL(source).pathname
  }
  catch {
    return source
  }
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .replaceAll(/[^a-z0-9]+/g, '-')
    .replaceAll(/^-+|-+$/g, '')
}

export function normalizeTokenTable(system: DsdbSystem, options: TokenTableOptions): TokenTableData {
  const groups = contextGroups(system, options.contextTags)
  const contexts = enumerateContexts(groups.groups)
  const sets = selectTokenSets(system, options)
  const trees = system.contextualReferenceTrees ?? {}
  const specificity = tagSpecificity(system)
  const tokensBySet = groupTokensBySet(system.tokens ?? [], sets.sets)
  const displayGroups = new Map((system.displayGroups ?? []).map(group => [group.name, group]))

  const setData: TokenSetData[] = sets.sets.map((set) => {
    const tokens = tokensBySet.get(set.name) ?? []
    const grouped = groupTokens(tokens, displayGroups)
    return {
      name: set.tokenSetName ?? set.name,
      label: cleanLabel(set.displayName) || set.tokenSetName || set.name,
      ...(normalizeText(set.description)
        ? {
            description: normalizeText(set.description),
          }
        : {}),
      groups: grouped.map(group => ({
        label: group.label,
        tokens: group.tokens.map((token) => {
          const entries = trees[token.name]?.contextualReferenceTree ?? []
          return resolveToken(token, entries, contexts, groups.groups, specificity)
        }),
      })),
    }
  })

  return {
    schema: TOKEN_TABLE_SCHEMA,
    id: options.id,
    title: tableTitle(system, options),
    moduleType: options.moduleType,
    resourceName: options.resourceName,
    source: options.source,
    dataKey: options.dataKey,
    contextGroups: groups.groups,
    contexts,
    sets: setData,
    unmatchedSets: sets.unmatched,
    unmatchedContexts: groups.unmatched,
    stats: tableStats(setData),
  }
}

/** Applies {@link cleanTokenSets} to a normalized table, keeping the raw one intact. */
export function cleanTokenTable(data: TokenTableData): TokenTableData {
  const cleaned = cleanTokenSets(data.sets)
  return {
    ...data,
    sets: cleaned.sets,
    stats: tableStats(cleaned.sets),
    cleanup: cleaned.cleanup,
  }
}

function tableStats(sets: TokenSetData[]): { tokens: number, unresolved: number } {
  const tokens = sets.flatMap(set => set.groups.flatMap(group => group.tokens))
  return {
    tokens: tokens.length,
    unresolved: tokens.filter(token => !token.values[token.byContext[0]!]?.resolved).length,
  }
}

/**
 * Key names upstream publishes with the wrong prefix. Upstream deprecates the
 * affected tokens, so this mostly keeps successor references readable.
 */
const KEY_RENAMES: [string, string][] = [
  ['md.outlined-icon-button.', 'md.comp.icon-button.outlined.'],
]

function renameKey(name: string): string {
  for (const [from, to] of KEY_RENAMES) {
    if (name.startsWith(from)) {
      return `${to}${name.slice(from.length)}`
    }
  }
  return name
}

/** Names upstream mentions in a deprecation message, with its typos fixed. */
export function successorNames(message: string): string[] {
  const names = new Set<string>()
  for (const match of message.matchAll(/md\.[a-z0-9.-]+/g)) {
    const name = renameKey(match[0].replace(/\.$/, ''))
    names.add(name.replace(/md\.com\./g, 'md.comp.'))
  }
  return [...names].toSorted()
}

/**
 * Drops deprecated tokens and the sets they leave empty, renames upstream typos,
 * and reports what was removed so `tokens/cleanup.json` can record the decisions.
 */
export function cleanTokenSets(sets: TokenSetData[]): { sets: TokenSetData[], cleanup: TokenCleanupRecord, droppedTokens: string[] } {
  const cleanup: TokenCleanupRecord = { droppedSets: [], droppedTokens: [], renamed: {} }
  const droppedTokens: string[] = []
  const keptSets: TokenSetData[] = []
  const seen = new Set<string>()
  for (const set of sets) {
    const all = set.groups.flatMap(group => group.tokens)
    const baseline = baselineSuccessors(set)
    if (baseline.length > 0) {
      cleanup.droppedSets.push({
        name: set.name,
        tokens: all.length,
        successors: baseline,
        reason: set.description,
      })
      droppedTokens.push(...all.map(token => token.name))
      continue
    }
    const live = all.filter(token => !token.deprecated)
    if (live.length === 0) {
      const successors = successorsOf(all.map(token => token.deprecated ?? ''))
      cleanup.droppedSets.push({
        name: set.name,
        tokens: all.length,
        successors,
        ...(successors.length
          ? {}
          : { reason: all.find(token => token.deprecated)?.deprecated }),
      })
      droppedTokens.push(...all.map(token => token.name))
      continue
    }
    const groups: TokenGroupData[] = []
    for (const group of set.groups) {
      const tokens: TokenData[] = []
      for (const token of group.tokens) {
        if (token.deprecated) {
          const successors = successorNames(token.deprecated)
          cleanup.droppedTokens.push({
            name: token.name,
            successors,
            ...(successors.length
              ? {}
              : { reason: token.deprecated }),
          })
          droppedTokens.push(token.name)
          continue
        }
        const name = renameKey(token.name)
        if (seen.has(name)) {
          cleanup.droppedTokens.push({
            name: token.name,
            successors: [name],
          })
          droppedTokens.push(token.name)
          continue
        }
        if (name !== token.name) {
          cleanup.renamed[token.name] = name
        }
        seen.add(name)
        tokens.push(name === token.name
          ? token
          : { ...token, name })
      }
      if (tokens.length) {
        groups.push({ ...group, tokens })
      }
    }
    keptSets.push({
      ...set,
      name: renameKey(set.name),
      groups,
    })
  }
  return { sets: keptSets, cleanup, droppedTokens }
}

function successorsOf(messages: string[]): string[] {
  return [
    ...new Set(messages.flatMap(message => successorNames(message))),
  ].toSorted()
}

/** Merges cleanup records for `tokens/cleanup.json`, dropping tables with nothing to report. */
export function serializeTokenCleanup(records: { id: string, source: string, cleanup: TokenCleanupRecord }[]): string {
  const tables = records
    .filter(record => record.cleanup.droppedSets.length || record.cleanup.droppedTokens.length || Object.keys(record.cleanup.renamed).length)
    .toSorted((a, b) => a.id.localeCompare(b.id))
    .map(record => ({
      id: record.id,
      source: record.source,
      droppedSets: record.cleanup.droppedSets,
      droppedTokens: record.cleanup.droppedTokens,
      renamed: record.cleanup.renamed,
    }))
  return `${JSON.stringify({ schema: TOKEN_CLEANUP_SCHEMA, tables }, null, 2)}\n`
}

/** Stable JSON with one token per line, so regenerated tables produce readable diffs. */
export function serializeTokenTable(data: TokenTableData): string {
  const { cleanup, sets, ...head } = data
  const lines = ['{']
  for (const [key, value] of Object.entries(head)) {
    lines.push(`  ${JSON.stringify(key)}: ${JSON.stringify(value)},`)
  }
  lines.push('  "sets": [')
  sets.forEach((set, setIndex) => {
    const { groups, ...meta } = set
    lines.push(`    ${JSON.stringify(meta).slice(0, -1)},"groups":[`)
    groups.forEach((group, groupIndex) => {
      lines.push(`      {"label":${JSON.stringify(group.label)},"tokens":[`)
      group.tokens.forEach((token, tokenIndex) => {
        lines.push(`        ${JSON.stringify(token)}${trailingComma(tokenIndex, group.tokens.length)}`)
      })
      lines.push(`      ]}${trailingComma(groupIndex, groups.length)}`)
    })
    lines.push(`    ]}${trailingComma(setIndex, sets.length)}`)
  })
  lines.push('  ]', '}', '')
  return lines.join('\n')
}

function trailingComma(index: number, length: number): string {
  return index < length - 1
    ? ','
    : ''
}

function tableTitle(system: DsdbSystem, options: TokenTableOptions): string {
  const component = system.components?.find(item => item.name === options.resourceName)
  if (component?.displayName) {
    return normalizeText(component.displayName)
  }
  if (options.moduleType === 'TOKEN_TYPE_UNSPECIFIED') {
    const label = normalizeText(options.tokenSets[0]) || normalizeText(system.tokenSets?.[0]?.displayName)
    if (label) {
      return label
    }
  }
  if (options.moduleType && options.moduleType !== 'TOKEN_TABLE' && options.moduleType !== 'TOKEN_TYPE_UNSPECIFIED') {
    return titleCase(options.moduleType)
  }
  return normalizeText(system.displayName) || 'Design tokens'
}

function contextGroups(system: DsdbSystem, offeredLabels: string[]): { groups: TokenContextGroup[], unmatched: string[] } {
  const tags = system.tags ?? []
  const offered = new Set<string>()
  const unmatched: string[] = []
  for (const label of offeredLabels) {
    const key = matchKey(label)
    const matches = tags.filter(tag => matchKey(tag.displayName ?? '') === key)
    if (matches.length === 0) {
      unmatched.push(label)
    }
    for (const tag of matches) {
      offered.add(tag.name)
    }
  }
  const groups = (system.contextTagGroups ?? [])
    .toSorted((a, b) => (a.specificity ?? 0) - (b.specificity ?? 0) || (a.name < b.name
      ? -1
      : 1))
    .map((group): TokenContextGroup => {
      const groupTags = tags
        .filter(tag => tag.name.startsWith(`${group.name}/tags/`))
        .toSorted((a, b) => (a.tagOrder ?? 0) - (b.tagOrder ?? 0) || (a.name < b.name
          ? -1
          : 1))
      const offeredTags = groupTags.filter(tag => offered.has(tag.name))
      const options = (offeredTags.length ? offeredTags : groupTags).map(tag => ({
        name: tag.tagName ?? tag.name,
        label: normalizeText(tag.displayName) || tag.tagName || tag.name,
      }))
      const defaultTag = groupTags.find(tag => tag.name === group.defaultTag)
      const selectedTag = offeredTags.length
        ? (offeredTags.find(tag => tag.name === group.defaultTag) ?? offeredTags[0]!)
        : (defaultTag ?? groupTags[0])
      return {
        name: group.contextTagGroupName ?? group.name,
        label: normalizeText(group.displayName) || group.contextTagGroupName || group.name,
        selected: selectedTag?.tagName ?? selectedTag?.name ?? '',
        options: offeredTags.length
          ? options
          : options.filter(option => option.name === (selectedTag?.tagName ?? selectedTag?.name)),
        offered: offeredTags.length > 0,
      }
    })
  return { groups, unmatched }
}

export function switchableGroups(groups: TokenContextGroup[]): TokenContextGroup[] {
  return groups.filter(group => group.options.length > 1)
}

function enumerateContexts(groups: TokenContextGroup[]): TokenContext[] {
  const base = Object.fromEntries(groups.map(group => [group.name, group.selected]))
  let combos: Record<string, string>[] = [{}]
  for (const group of switchableGroups(groups)) {
    const ordered = [
      group.selected,
      ...group.options.map(option => option.name).filter(name => name !== group.selected),
    ]
    combos = combos.flatMap(combo => ordered.map(name => ({ ...combo, [group.name]: name })))
  }
  return combos.map(combo => ({
    key: Object.entries(combo).map(([group, tag]) => `${group}=${tag}`).join(','),
    label: contextLabel(groups, combo),
    tags: {
      ...base,
      ...combo,
    },
  }))
}

function contextLabel(groups: TokenContextGroup[], combo: Record<string, string>): string {
  const parts = switchableGroups(groups).map((group) => {
    const option = group.options.find(item => item.name === combo[group.name])
    return `${group.label}: ${option?.label ?? combo[group.name]}`
  })
  return parts.join(' · ') || 'Default'
}

function tagSpecificity(system: DsdbSystem): Map<string, { group: string, tag: string, weight: number }> {
  const groups = new Map((system.contextTagGroups ?? []).map(group => [group.name, group]))
  const result = new Map<string, { group: string, tag: string, weight: number }>()
  for (const tag of system.tags ?? []) {
    const groupName = tag.name.split('/tags/')[0] ?? ''
    const group = groups.get(groupName)
    if (!group) {
      continue
    }
    result.set(tag.name, {
      group: group.contextTagGroupName ?? group.name,
      tag: tag.tagName ?? tag.name,
      weight: 2 ** (group.specificity ?? 0),
    })
  }
  return result
}

function selectTokenSets(system: DsdbSystem, options: TokenTableOptions): { sets: DsdbTokenSet[], unmatched: string[] } {
  const all = system.tokenSets ?? []
  const byLabel = new Map<string, DsdbTokenSet>()
  for (const set of all) {
    byLabel.set(matchKey(set.displayName ?? ''), set)
    if (set.tokenSetName) {
      byLabel.set(matchKey(set.tokenSetName), set)
    }
  }
  const unmatched: string[] = []
  let selected: DsdbTokenSet[]
  if (options.tokenSets.length) {
    selected = []
    for (const label of options.tokenSets) {
      const set = byLabel.get(matchKey(label))
      if (!set) {
        unmatched.push(label)
      }
      else if (!selected.includes(set)) {
        selected.push(set)
      }
    }
  }
  else {
    const component = system.components?.find(item => item.name === options.resourceName)
    const names = component?.tokenSets
    selected = names?.length
      ? names.map(name => all.find(set => set.name === name)).filter((set): set is DsdbTokenSet => Boolean(set))
      : all.toSorted((a, b) => (a.order ?? 0) - (b.order ?? 0))
  }
  if (options.tokenSetOrder.length) {
    const order = options.tokenSetOrder.map(matchKey)
    const rank = (set: DsdbTokenSet): number => {
      const index = order.indexOf(matchKey(set.displayName ?? ''))
      return index === -1
        ? Number.MAX_SAFE_INTEGER
        : index
    }
    const position = new Map(selected.map((set, index) => [set, index]))
    selected = selected.toSorted((a, b) => rank(a) - rank(b) || position.get(a)! - position.get(b)!)
  }
  return { sets: selected, unmatched }
}

function groupTokensBySet(tokens: DsdbToken[], sets: DsdbTokenSet[]): Map<string, DsdbToken[]> {
  const wanted = new Set(sets.map(set => set.name))
  const result = new Map<string, DsdbToken[]>()
  for (const token of tokens) {
    const setName = token.name.split('/tokens/')[0] ?? ''
    if (!wanted.has(setName)) {
      continue
    }
    const list = result.get(setName) ?? []
    list.push(token)
    result.set(setName, list)
  }
  return result
}

interface GroupNode {
  group: DsdbDisplayGroup
  children: GroupNode[]
  tokens: DsdbToken[]
}

function groupTokens(tokens: DsdbToken[], displayGroups: Map<string, DsdbDisplayGroup>): { label: string, tokens: DsdbToken[] }[] {
  const nodes = new Map<string, GroupNode>()
  const ensure = (name: string): GroupNode | null => {
    const existing = nodes.get(name)
    if (existing) {
      return existing
    }
    const group = displayGroups.get(name)
    if (!group) {
      return null
    }
    const node: GroupNode = { group, children: [], tokens: [] }
    nodes.set(name, node)
    if (group.parentGroup) {
      ensure(group.parentGroup)?.children.push(node)
    }
    return node
  }
  const ungrouped: DsdbToken[] = []
  for (const token of tokens) {
    const node = token.displayGroup
      ? ensure(token.displayGroup)
      : null
    if (node) {
      node.tokens.push(token)
    }
    else {
      ungrouped.push(token)
    }
  }
  const roots = [
    ...nodes.values(),
  ].filter(node => !node.group.parentGroup || !nodes.has(node.group.parentGroup))
  const result: { label: string, tokens: DsdbToken[] }[] = []
  const visit = (node: GroupNode, path: string[]): void => {
    const label = [...path, cleanLabel(node.group.displayName) || 'Tokens']
    if (node.tokens.length) {
      result.push({
        label: label.join(' › '),
        tokens: node.tokens.toSorted(compareTokens),
      })
    }
    for (const child of node.children.toSorted(compareGroups)) {
      visit(child, label)
    }
  }
  for (const root of roots.toSorted(compareGroups)) {
    visit(root, [])
  }
  if (ungrouped.length) {
    result.push({
      label: result.length ? 'Other' : 'All tokens',
      tokens: ungrouped.toSorted(compareTokens),
    })
  }
  return result
}

function compareGroups(a: GroupNode, b: GroupNode): number {
  const orderA = a.group.orderInParentDisplayGroup ?? a.group.orderInParentTokenSet ?? Number.MAX_SAFE_INTEGER
  const orderB = b.group.orderInParentDisplayGroup ?? b.group.orderInParentTokenSet ?? Number.MAX_SAFE_INTEGER
  return orderA - orderB || compareStrings(a.group.displayName ?? '', b.group.displayName ?? '') || compareStrings(a.group.name, b.group.name)
}

function compareTokens(a: DsdbToken, b: DsdbToken): number {
  const orderA = a.orderInDisplayGroup ?? Number.MAX_SAFE_INTEGER
  const orderB = b.orderInDisplayGroup ?? Number.MAX_SAFE_INTEGER
  return orderA - orderB || compareStrings(a.tokenName, b.tokenName)
}

function compareStrings(a: string, b: string): number {
  return a < b
    ? -1
    : a > b
      ? 1
      : 0
}

function resolveToken(
  token: DsdbToken,
  entries: DsdbContextualReference[],
  contexts: TokenContext[],
  groups: TokenContextGroup[],
  specificity: Map<string, { group: string, tag: string, weight: number }>,
): TokenData {
  const values: TokenValue[] = []
  const valueKeys = new Map<string, number>()
  const byContext = contexts.map((context) => {
    const entry = pickEntry(entries, context, specificity)
    const value = entry
      ? entryValue(entry, token)
      : {
          refs: [],
          text: entries.length
            ? `Unresolved: no value for ${contextSummary(groups, context)}`
            : 'Unresolved: no reference tree published',
          resolved: false,
        }
    const key = JSON.stringify(value)
    let index = valueKeys.get(key)
    if (index === undefined) {
      index = values.length
      values.push(value)
      valueKeys.set(key, index)
    }
    return index
  })
  const deprecated = normalizeText(token.deprecationMessage?.message)
  const description = normalizeText(token.description)
  return {
    name: token.tokenName,
    label: normalizeText(token.displayName) || token.tokenName,
    type: token.tokenValueType ?? 'UNKNOWN',
    ...(description
      ? { description }
      : {}),
    ...(token.deprecationMessage
      ? { deprecated: deprecated || 'Deprecated' }
      : {}),
    values,
    byContext,
  }
}

function contextSummary(groups: TokenContextGroup[], context: TokenContext): string {
  return groups
    .filter(group => group.offered)
    .map((group) => {
      const option = group.options.find(item => item.name === context.tags[group.name])
      return `${group.label}: ${option?.label ?? context.tags[group.name]}`
    })
    .join(' · ') || 'the default context'
}

function pickEntry(
  entries: DsdbContextualReference[],
  context: TokenContext,
  specificity: Map<string, { group: string, tag: string, weight: number }>,
): DsdbContextualReference | null {
  let best: DsdbContextualReference | null = null
  let bestScore = -1
  for (const entry of entries) {
    let score = 0
    let matches = true
    for (const tagName of entry.contextTags ?? []) {
      const tag = specificity.get(tagName)
      if (!tag || context.tags[tag.group] !== tag.tag) {
        matches = false
        break
      }
      score += tag.weight
    }
    if (matches && score > bestScore) {
      best = entry
      bestScore = score
    }
  }
  return best
}

function entryValue(entry: DsdbContextualReference, token: DsdbToken): TokenValue {
  const { refs, fields } = referenceChain(entry.referenceTree)
  const formatted = entry.resolvedCustomCompositeValue
    ? formatComposite(entry.resolvedCustomCompositeValue)
    : formatResolvedValue(entry.resolvedValue, token.tokenValueType)
  return {
    refs,
    ...formatted,
    ...(fields.length
      ? { fields }
      : {}),
  }
}

function formatComposite(composite: NonNullable<DsdbContextualReference['resolvedCustomCompositeValue']>): Omit<TokenValue, 'refs' | 'fields'> {
  const properties = Object.entries(composite.properties ?? {})
  if (properties.length === 0) {
    return { text: 'Unresolved: empty composite value', resolved: false }
  }
  const values = properties.map(([name, property]) => ({
    name: name.replaceAll('_', ' '),
    value: formatResolvedValue(property.resolvedValue),
  }))
  const unresolved = values.filter(item => !item.value.resolved)
  if (unresolved.length === values.length && values.every(item => item.value.text.includes('undefined'))) {
    return {
      text: `Unresolved: ${values.map(item => item.name).join(', ')} are undefined in this context`,
      resolved: false,
    }
  }
  const parts = values.map(item => `${item.name} ${item.value.text}`)
  return {
    text: unresolved.length
      ? `Unresolved parts: ${parts.join(' · ')}`
      : parts.join(' · '),
    resolved: unresolved.length === 0,
  }
}

export function referenceChain(root: DsdbReferenceNode | undefined): { refs: string[], fields: TokenField[] } {
  const refs: string[] = []
  let node = root
  while (node?.childNodes?.length === 1 && !node.childNodes[0]!.fieldNames?.length) {
    node = node.childNodes[0]!
    refs.push(node.tokenName ?? '(unnamed token)')
  }
  const fields = (node?.childNodes ?? []).map(child => ({
    field: child.fieldNames?.join('+') || '(field)',
    refs: [
      child.tokenName ?? '(unnamed token)',
      ...referenceChain(child).refs,
    ],
  }))
  return { refs, fields }
}

export function formatResolvedValue(value: Record<string, unknown> | undefined, type?: string): Omit<TokenValue, 'refs' | 'fields'> {
  if (!value || Object.keys(value).length === 0) {
    return { text: 'Unresolved: empty resolved value', resolved: false }
  }
  if (value.undefined === true) {
    return { text: 'Unresolved: value is undefined in this context', resolved: false }
  }
  if (isRecord(value.color)) {
    const color = formatColor(value.color)
    return {
      text: color.text,
      resolved: true,
      preview: { kind: 'color', color: color.css },
    }
  }
  if (typeof value.opacity === 'number') {
    return {
      text: formatNumber(value.opacity),
      resolved: true,
    }
  }
  if (typeof value.durationMs === 'number') {
    return {
      text: `${formatNumber(value.durationMs)}ms`,
      resolved: true,
    }
  }
  if (isRecord(value.cubicBezier)) {
    const curve = value.cubicBezier
    const points = [
      numberOr(curve.x0, 0),
      numberOr(curve.y0, 0),
      numberOr(curve.x1, 0),
      numberOr(curve.y1, 0),
    ].map(point => formatNumber(point))
    return {
      text: `cubic-bezier(${points.join(', ')})`,
      resolved: true,
    }
  }
  if (isRecord(value.motionPath)) {
    const path = Object.entries(value.motionPath)
      .map(([key, item]) => `${key.replace(/([a-z0-9])([A-Z])/g, '$1 $2').replaceAll('_', ' ').toLowerCase()} ${titleCase(String(item))}`)
      .join(' · ')
    return {
      text: path || 'Unresolved: empty motion path',
      resolved: Boolean(path),
    }
  }
  if (typeof value.svgPath === 'string') {
    return {
      text: value.svgPath,
      resolved: true,
    }
  }
  for (const key of [
    'length',
    'elevation',
    'fontSize',
    'lineHeight',
    'fontTracking',
    'duration',
  ] as const) {
    if (isRecord(value[key])) {
      return {
        text: formatMeasure(value[key]),
        resolved: true,
      }
    }
  }
  if (isRecord(value.fontNames)) {
    return { text: fontNames(value.fontNames) || 'Unresolved: no font names', resolved: fontNames(value.fontNames).length > 0 }
  }
  if (typeof value.fontWeight === 'number') {
    return {
      text: String(value.fontWeight),
      resolved: true,
    }
  }
  if (typeof value.numeric === 'number') {
    return {
      text: formatNumber(value.numeric),
      resolved: true,
    }
  }
  if (typeof value.textTransform === 'string') {
    return {
      text: value.textTransform.toLowerCase().replaceAll('_', ' '),
      resolved: true,
    }
  }
  if (isRecord(value.axisValue)) {
    const axis = value.axisValue
    const tag = typeof axis.tag === 'string'
      ? `${axis.tag} `
      : ''
    return { text: `${tag}${formatNumber(numberOr(axis.value, 0))}`, resolved: true }
  }
  if (isRecord(value.shape)) {
    return formatShape(value.shape)
  }
  if (isRecord(value.type)) {
    return formatTypography(value.type)
  }
  return { text: `Unformatted ${titleCase(type ?? 'value')}: ${JSON.stringify(value)}`, resolved: true }
}

function formatColor(color: Record<string, unknown>): { text: string, css: string } {
  const channel = (key: string): number => Math.round(clamp(numberOr(color[key], 0)) * 255)
  const red = channel('red')
  const green = channel('green')
  const blue = channel('blue')
  const alpha = clamp(numberOr(color.alpha, 1))
  const hex = `#${[red, green, blue].map(item => item.toString(16).padStart(2, '0')).join('')}`.toUpperCase()
  if (alpha >= 1) {
    return { text: hex, css: hex }
  }
  const percent = formatNumber(alpha * 100, 1)
  return {
    text: `${hex} at ${percent}% opacity`,
    css: `rgb(${red} ${green} ${blue} / ${formatNumber(alpha, 3)})`,
  }
}

const UNITS: Record<string, string> = {
  DIPS: 'dp',
  POINTS: 'pt',
  PIXELS: 'px',
  SCALED_PIXELS: 'sp',
  MILLISECONDS: 'ms',
  SECONDS: 's',
  PERCENT: '%',
  EMS: 'em',
}

function formatMeasure(measure: Record<string, unknown>): string {
  const unit = typeof measure.unit === 'string'
    ? (UNITS[measure.unit] ?? ` ${measure.unit.toLowerCase()}`)
    : ''
  return `${formatNumber(numberOr(measure.value, 0))}${unit}`
}

function formatShape(shape: Record<string, unknown>): Omit<TokenValue, 'refs' | 'fields'> {
  const family = typeof shape.family === 'string'
    ? shape.family.replace(/^SHAPE_FAMILY_/, '')
    : ''
  if (family === 'CIRCULAR') {
    return {
      text: 'Circular (fully rounded)',
      resolved: true,
      preview: { kind: 'shape', radius: '50%' },
    }
  }
  const corners = [
    ['topLeft', 'top-left'],
    ['topRight', 'top-right'],
    ['bottomRight', 'bottom-right'],
    ['bottomLeft', 'bottom-left'],
  ] as const
  const cornerValues = corners
    .map(([key, label]) => {
      const value = shape[key]
      return isRecord(value)
        ? `${label} ${formatMeasure(value)}`
        : ''
    })
    .filter(Boolean)
  const defaultSize = isRecord(shape.defaultSize)
    ? shape.defaultSize
    : undefined
  const size = defaultSize
    ? formatMeasure(defaultSize)
    : ''
  const label = family === 'ROUNDED_CORNERS'
    ? 'Rounded corners'
    : titleCase(family || 'shape')
  const css = corners
    .map(([key]) => {
      const value = shape[key]
      if (isRecord(value) && typeof value.value === 'number') {
        return `${formatNumber(value.value)}px`
      }
      if (defaultSize && typeof defaultSize.value === 'number') {
        return `${formatNumber(defaultSize.value)}px`
      }
      return '0'
    })
    .join(' ')
  const hasCornerOverrides = cornerValues.length > 0
  const text = hasCornerOverrides
    ? `${label}: ${cornerValues.join(', ')}`
    : size
      ? `${label} ${size}`
      : label
  return {
    text,
    resolved: Boolean(family || hasCornerOverrides || size),
    preview: {
      kind: 'shape',
      radius: hasCornerOverrides
        ? css
        : `${formatNumber(numberOr(defaultSize?.value, 0))}px`,
    },
  }
}

function formatTypography(type: Record<string, unknown>): Omit<TokenValue, 'refs' | 'fields'> {
  const font = isRecord(type.fontNames)
    ? fontNames(type.fontNames)
    : ''
  const weight = typeof type.fontWeight === 'number'
    ? type.fontWeight
    : 0
  const size = isRecord(type.fontSize)
    ? numberOr(type.fontSize.value, 0)
    : 0
  const lineHeight = isRecord(type.lineHeight)
    ? numberOr(type.lineHeight.value, 0)
    : 0
  const parts = [
    font || 'Unknown font',
    `weight ${weight}`,
    `size ${isRecord(type.fontSize)
      ? formatMeasure(type.fontSize)
      : '0'}`,
    `line height ${isRecord(type.lineHeight)
      ? formatMeasure(type.lineHeight)
      : '0'}`,
    `tracking ${isRecord(type.fontTracking)
      ? formatMeasure(type.fontTracking)
      : '0'}`,
  ]
  if (isRecord(type.variationAxes)) {
    const axes = Object.entries(type.variationAxes)
      .map(([axis, item]) => `${axis} ${formatNumber(isRecord(item)
        ? numberOr(item.axisValue, 0)
        : 0)}`)
    if (axes.length) {
      parts.push(`axes ${axes.join(', ')}`)
    }
  }
  return {
    text: parts.join(' · '),
    resolved: Boolean(font),
    preview: {
      kind: 'type',
      fontFamily: font,
      fontWeight: weight,
      fontSize: size,
      lineHeight,
    },
  }
}

function fontNames(value: Record<string, unknown>): string {
  return Array.isArray(value.values)
    ? value.values.filter((item): item is string => typeof item === 'string').join(', ')
    : ''
}

export function typeLabel(type: string): string {
  return titleCase(type)
}

function titleCase(value: string): string {
  const words = value.toLowerCase().split(/[_\s]+/).filter(Boolean)
  return words.map((word, index) => index === 0
    ? word.charAt(0).toUpperCase() + word.slice(1)
    : word).join(' ')
}

function formatNumber(value: number, digits = 4): string {
  return String(Number(value.toFixed(digits)))
}

function numberOr(value: unknown, fallback: number): number {
  return typeof value === 'number' && Number.isFinite(value)
    ? value
    : fallback
}

function clamp(value: number): number {
  return Math.min(1, Math.max(0, value))
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function stringList(value: unknown): string[] {
  return Array.isArray(value)
    ? value.filter((item): item is string => typeof item === 'string' && item.trim().length > 0)
    : []
}

function cleanLabel(value: string | undefined): string {
  return normalizeText(value)
}

function matchKey(value: string): string {
  return normalizeText(value).replace(/[\u2013\u2014]/g, '-').replace(/\s+/g, ' ').toLowerCase()
}

import type { TokenData, TokenSetData, TokenTableData } from './tokens.ts'
import { successorNames } from './tokens.ts'

export const LEGACY_MAP_SCHEMA = 1

/** How a baseline token relates to the expressive token that replaced it. */
export type LegacyStatus = 'same-value' | 'value-differs' | 'no-counterpart'

export interface LegacyTokenMapping {
  name: string
  successor: string | null
  status: LegacyStatus
  /** Default-context value of the baseline token. */
  value: string
  /** Default-context value of the successor, when it differs. */
  successorValue?: string
  /** Upstream deprecation text, when no successor was named. */
  reason?: string
}

export interface LegacyPair {
  table: string
  source: string
  /** Baseline set, e.g. `md.comp.navigation-bar`. */
  baselineSet: string
  /** Expressive sets the baseline set points at. */
  successors: string[]
  tokens: LegacyTokenMapping[]
}

export interface LegacyMap {
  schema: number
  pairs: LegacyPair[]
}

/** State words that were renamed with the expressive generation. */
const WORD_RENAMES: Record<string, string> = {
  hover: 'hovered',
  focus: 'focused',
  drag: 'dragged',
}

function normalizeTail(tail: string): string {
  return tail
    .split('.')
    .filter(segment => segment !== 'with-icon')
    .map(segment => WORD_RENAMES[segment] ?? segment)
    .join('.')
}

/** Baseline sets are labelled `… (baseline)`; expressive sets never are. */
function isBaselineSet(set: TokenSetData): boolean {
  return set.label.toLowerCase().includes('baseline')
}

function liveTokens(set: TokenSetData): TokenData[] {
  return set.groups.flatMap(group => group.tokens).filter(token => !token.deprecated)
}

/**
 * Pairs every baseline token set with the expressive sets its description points
 * at, and reports whether each token has an equivalent under the new naming.
 *
 * Read-only: the result is written to `tokens/legacy-map.json` for review, the
 * token data itself is untouched.
 */
export function buildLegacyMap(tables: TokenTableData[]): LegacyMap {
  const index = new Map<string, TokenData>()
  const bySuffix = new Map<string, string[]>()
  for (const table of tables) {
    for (const set of table.sets) {
      for (const token of liveTokens(set)) {
        index.set(token.name, token)
        const segments = token.name.split('.')
        for (let start = 1; start < segments.length; start++) {
          const suffix = segments.slice(start).join('.')
          const names = bySuffix.get(suffix) ?? []
          names.push(token.name)
          bySuffix.set(suffix, names)
        }
      }
    }
  }
  const pairs: LegacyPair[] = []
  for (const table of tables) {
    for (const set of table.sets) {
      if (!isBaselineSet(set)) {
        continue
      }
      const tokens = liveTokens(set)
      if (tokens.length === 0) {
        continue
      }
      const successors = successorNames(set.description ?? '')
        .filter(name => [
          ...index.keys(),
        ].some(token => token.startsWith(`${name}.`)))
      if (successors.length === 0) {
        continue
      }
      pairs.push({
        table: table.id,
        source: table.source,
        baselineSet: set.name,
        successors,
        tokens: tokens.map(token => mapToken(token, set.name, successors, index, bySuffix)),
      })
    }
  }
  return { schema: LEGACY_MAP_SCHEMA, pairs }
}

function mapToken(
  token: TokenData,
  setName: string,
  successors: string[],
  index: Map<string, TokenData>,
  bySuffix: Map<string, string[]>,
): LegacyTokenMapping {
  const value = token.values[token.byContext[0]!]?.text ?? ''
  const tail = token.name.startsWith(`${setName}.`)
    ? token.name.slice(setName.length + 1)
    : token.name
  const normalized = normalizeTail(tail)
  const prefixes = [
    ...successors,
    ...successorNames(token.deprecated ?? ''),
  ]
  // Expressive moved item tokens under `item.` and renamed the indicator color.
  const suffixes = [
    normalized,
    `item.${normalized}`,
    normalized.replace('active-indicator', 'indicator'),
    `item.${normalized.replace('active-indicator', 'indicator')}`,
  ]
  for (const suffix of suffixes) {
    const candidates = (bySuffix.get(suffix) ?? [])
      .filter(name => prefixes.some(prefix => name.startsWith(`${prefix}.`)))
      .toSorted((a, b) => a.length - b.length || a.localeCompare(b))
    const candidate = candidates[0]
    if (!candidate) {
      continue
    }
    const match = index.get(candidate)!
    const successorValue = match.values[match.byContext[0]!]?.text ?? ''
    return {
      name: token.name,
      successor: candidate,
      status: successorValue === value
        ? 'same-value'
        : 'value-differs',
      value,
      ...(successorValue === value
        ? {}
        : { successorValue }),
    }
  }
  return {
    name: token.name,
    successor: null,
    status: 'no-counterpart',
    value,
    ...(token.deprecated
      ? { reason: token.deprecated }
      : {}),
  }
}

export function legacyMapSummary(map: LegacyMap): string {
  const tokens = map.pairs.flatMap(pair => pair.tokens)
  const count = (status: LegacyStatus): number => tokens.filter(token => token.status === status).length
  return `${map.pairs.length} baseline sets, ${tokens.length} tokens: ${count('same-value')} same value, ${count('value-differs')} value differs, ${count('no-counterpart')} no counterpart`
}

export function serializeLegacyMap(map: LegacyMap): string {
  const pairs = map.pairs.toSorted((a, b) => a.table.localeCompare(b.table) || a.baselineSet.localeCompare(b.baselineSet))
  return `${JSON.stringify({ schema: LEGACY_MAP_SCHEMA, pairs }, null, 2)}\n`
}

import type { TokenContextGroup, TokenData, TokenTableData, TokenValue } from '../tokens.ts'
import { switchableGroups, typeLabel } from '../tokens.ts'
import { markdownLink } from './util.ts'

export const TOKEN_TABLE_CONTAINER = 'token-table'

const PRIMARY_FIELDS = new Set([
  'font_names',
  'font_weight',
  'font_size',
  'line_height',
  'font_tracking',
])

interface Variant {
  label: string
  index: number
}

export interface TokenTableMarkdownOptions {
  /** Relative link from the current page to the full token JSON. */
  dataLink?: string
}

export function tokenTableMarkdown(data: TokenTableData, options: TokenTableMarkdownOptions = {}): string {
  const switchable = switchableGroups(data.contextGroups)
  const variants = singleAxisVariants(data)
  const dataLink = options.dataLink
    ? ` · ${markdownLink('full token data', options.dataLink)}`
    : ''
  const lines: string[] = [
    `::: ${TOKEN_TABLE_CONTAINER} ${data.id}`,
    `**${inline(data.title)} tokens** · ${count(data.sets.length, 'token set')} · ${count(data.stats.tokens, 'token')} · ${markdownLink('live token table', data.source)}${dataLink} · DSDB \`${data.dataKey}\``,
    '',
    `- Default context: ${contextList(data.contextGroups.filter(group => group.offered))}`,
  ]
  const fixed = data.contextGroups.filter(group => !group.offered)
  if (fixed.length) {
    lines.push(`- Not configurable here (group default used): ${contextList(fixed)}`)
  }
  if (switchable.length) {
    lines.push(`- Other contexts: ${switchable.map(group => `${inline(group.label)}: ${group.options.filter(option => option.name !== group.selected).map(option => inline(option.label)).join(', ')}`).join(' · ')}. "Other contexts" lists values that differ from the default when only that one context changes.`)
  }
  lines.push('- Reference chain: aliases from the token to its source value (`token → alias → … → value`). "—" means the token holds a literal value.')
  if (data.stats.unresolved) {
    lines.push(`- Unresolved in the default context: ${count(data.stats.unresolved, 'token')}. Their reference chain is kept; the value is marked "Unresolved".`)
  }
  if (data.unmatchedSets.length) {
    lines.push(`- Token sets requested by the page but missing from the data module: ${data.unmatchedSets.map(inline).join('; ')}`)
  }
  if (data.unmatchedContexts.length) {
    lines.push(`- Context filters that did not match any context tag: ${data.unmatchedContexts.map(inline).join('; ')}`)
  }

  for (const set of data.sets) {
    lines.push('', `**${inline(set.label)}** · ${codeSpan(set.name)} · ${count(set.groups.reduce((sum, group) => sum + group.tokens.length, 0), 'token')}`)
    if (set.description) {
      lines.push('', inline(set.description))
    }
    if (set.groups.length === 0) {
      lines.push('', '*No tokens published in this set.*')
      continue
    }
    const header = [
      'Group',
      'Token',
      'Type',
      'Reference chain',
      'Resolved value',
    ]
    if (variants.length) {
      header.push('Other contexts')
    }
    lines.push('', row(header), row(header.map(() => '---')))
    for (const group of set.groups) {
      for (const token of group.tokens) {
        const value = token.values[token.byContext[0]!]!
        const cells = [
          inline(group.label),
          tokenCell(token),
          typeLabel(token.type),
          chainCell(value),
          valueCell(value),
        ]
        if (variants.length) {
          cells.push(variantCell(token, variants))
        }
        lines.push(row(cells))
      }
    }
  }
  lines.push(':::')
  return `${lines.join('\n')}\n`
}

function singleAxisVariants(data: TokenTableData): Variant[] {
  const switchable = switchableGroups(data.contextGroups)
  const labels = switchable.flatMap(group => group.options.map(option => option.label))
  const result: Variant[] = []
  for (const group of switchable) {
    for (const option of group.options) {
      if (option.name === group.selected) {
        continue
      }
      const key = switchable
        .map(item => `${item.name}=${item === group
          ? option.name
          : item.selected}`)
        .join(',')
      const index = data.contexts.findIndex(context => context.key === key)
      if (index === -1) {
        continue
      }
      const unique = labels.filter(label => label === option.label).length === 1
      result.push({
        label: unique
          ? option.label
          : `${group.label}: ${option.label}`,
        index,
      })
    }
  }
  return result
}

function tokenCell(token: TokenData): string {
  const name = codeSpan(token.name)
  return token.deprecated
    ? `${name} (deprecated)`
    : name
}

function chainCell(value: TokenValue): string {
  const chain = value.refs.map(ref => codeSpan(ref)).join(' → ')
  if (!value.fields?.length) {
    return chain || '—'
  }
  const primary = value.fields.filter(field => PRIMARY_FIELDS.has(field.field))
  const extra = value.fields.length - primary.length
  const fields = primary.map(field => `${field.field.replaceAll('_', ' ')}: ${field.refs.map(ref => codeSpan(ref)).join(' → ')}`)
  if (extra > 0) {
    fields.push(`+${count(extra, 'variation axis', 'variation axes')}`)
  }
  return [
    chain
      ? `${chain} → composite`
      : 'composite',
    ...fields,
  ].join('<br>')
}

function valueCell(value: TokenValue): string {
  return value.resolved
    ? codeSpan(value.text)
    : `**${inline(value.text)}**`
}

function variantCell(token: TokenData, variants: Variant[]): string {
  const base = token.byContext[0]
  const parts = variants
    .filter(variant => token.byContext[variant.index] !== base)
    .map((variant) => {
      const value = token.values[token.byContext[variant.index]!]!
      const source = value.refs.at(-1)
      const via = source
        ? ` via ${codeSpan(source)}`
        : ''
      return `${inline(variant.label)}: ${valueCell(value)}${via}`
    })
  return parts.join('<br>') || '—'
}

function contextList(groups: TokenContextGroup[]): string {
  if (groups.length === 0) {
    return 'none'
  }
  return groups.map((group) => {
    const option = group.options.find(item => item.name === group.selected)
    return `${inline(group.label)}: ${inline(option?.label ?? group.selected)}`
  }).join(' · ')
}

function row(cells: string[]): string {
  return `| ${cells.map(cell => cell.replaceAll('|', '\\|').replace(/\s*\n\s*/g, '<br>').trim()).join(' | ')} |`
}

function count(value: number, singular: string, plural = `${singular}s`): string {
  return `${value} ${value === 1
    ? singular
    : plural}`
}

function inline(value: string): string {
  return value
    .replace(/([\\`*_[\]<>])/g, '\\$1')
    .replace(/\s+/g, ' ')
    .trim()
}

function codeSpan(value: string): string {
  const text = value.replace(/\s+/g, ' ').trim()
  if (!text.includes('`')) {
    return `\`${text}\``
  }
  const longest = Math.max(...(text.match(/`+/g) ?? []).map(run => run.length))
  const fence = '`'.repeat(longest + 1)
  return `${fence} ${text} ${fence}`
}

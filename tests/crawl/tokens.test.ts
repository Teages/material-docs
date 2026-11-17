import type { DsdbSystem, TokenData, TokenSetData, TokenTableData, TokenTableOptions } from '../../scripts/crawl/tokens.ts'
import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { buildLegacyMap } from '../../scripts/crawl/legacy.ts'
import {
  cleanTokenSets,
  cleanTokenTable,
  formatResolvedValue,
  normalizeTokenTable,
  referenceChain,
  serializeTokenTable,
  successorNames,
  tokenTableId,
  tokenTableOptions,
  tokenTableSlug,
} from '../../scripts/crawl/tokens.ts'

/**
 * Trimmed from the real `TOKEN_TABLE.1c4257f8804f9478.json` (Buttons, carbonVersion
 * 2026-10-13_06-10-19): two token sets, six tokens, Android/iOS × 3P reference-tree
 * entries only, revision metadata stripped.
 */
const system = (JSON.parse(readFileSync(new URL('../fixtures/dsdb-token-table-buttons.trimmed.json', import.meta.url), 'utf8')) as { system: DsdbSystem }).system

const base = {
  id: 'buttons',
  moduleType: 'TOKEN_TABLE',
  resourceName: 'designSystems/20543ce18892f7d9/components/1c4257f8804f9478',
  dataKey: 'TOKEN_TABLE.1c4257f8804f9478',
  source: 'https://m3.material.io/components/buttons/specs',
}

function buttons(overrides: Record<string, unknown> = {}): TokenTableData {
  return normalizeTokenTable(system, tokenTableOptions({
    tokenSets: ['Button - Color - Filled', 'Button - Size - Small'],
    contextTags: [
      'None',
      'Medium contrast',
      'Default',
      'High contrast',
      '3P',
      'Android',
      'Dark',
      'Light',
    ],
    ...overrides,
  }, base))
}

function token(data: TokenTableData, name: string): TokenData {
  const found = data.sets.flatMap(set => set.groups.flatMap(group => group.tokens)).find(item => item.name === name)
  if (!found) {
    throw new Error(`missing token ${name}`)
  }
  return found
}

function valueIn(data: TokenTableData, item: TokenData, key: string) {
  const index = data.contexts.findIndex(context => context.key === key)
  return item.values[item.byContext[index]!]!
}

describe('token table normalizer', () => {
  it('selects a deterministic default context from the module filters', () => {
    const data = buttons()
    const selected = Object.fromEntries(data.contextGroups.map(group => [group.name, group.selected]))
    expect(selected).toMatchObject({
      'theme': 'light',
      'platform': 'android',
      'audience': '3p',
      'contrast': 'default',
      'ios.dark.theme.elevation': 'none',
      'font': 'static',
    })
    expect(data.contexts[0]!.key).toBe('theme=light,contrast=default')
    expect(data.contexts.map(context => context.label)).toContain('Theme: Dark · Contrast: High contrast')
    expect(data.contexts).toHaveLength(6)
  })

  it('orders token sets and keeps their display names', () => {
    const data = buttons()
    expect(data.title).toBe('Buttons')
    expect(data.sets.map(set => [set.name, set.label])).toEqual([
      ['md.comp.button.filled', 'Button - Color - Filled'],
      ['md.comp.button.small', 'Button - Size - Small'],
    ])
    expect(data.unmatchedSets).toEqual([])
  })

  it('resolves alias chains and colors per context', () => {
    const data = buttons()
    const container = token(data, 'md.comp.button.filled.container.color')
    expect(container.type).toBe('COLOR')
    expect(container.values[container.byContext[0]!]).toEqual({
      refs: ['md.sys.color.primary', 'md.ref.palette.primary40'],
      text: '#6750A4',
      resolved: true,
      preview: { kind: 'color', color: '#6750A4' },
    })
    expect(valueIn(data, container, 'theme=dark,contrast=default')).toMatchObject({
      refs: ['md.sys.color.primary', 'md.ref.palette.primary80'],
      text: '#D0BCFF',
    })
    expect(valueIn(data, container, 'theme=dark,contrast=high.contrast').refs.at(-1)).toBe('md.ref.palette.primary95')
  })

  it('formats literals, shapes and composite typography', () => {
    const data = buttons()
    expect(token(data, 'md.comp.button.filled.disabled.container.opacity').values[0]).toMatchObject({ refs: [], text: '0.1' })
    expect(token(data, 'md.comp.button.small.container.height').values[0]).toMatchObject({ text: '40dp' })
    expect(token(data, 'md.comp.button.small.container.shape.round').values[0]).toMatchObject({
      refs: ['md.sys.shape.corner.full'],
      text: 'Circular (fully rounded)',
    })
    const label = token(data, 'md.comp.button.small.label-text')
    const value = label.values[label.byContext[0]!]!
    expect(value.refs).toEqual(['md.sys.typescale.label-large'])
    expect(value.text).toBe('Roboto · weight 500 · size 14pt · line height 20pt · tracking 0.1pt')
    expect(value.fields).toContainEqual({
      field: 'font_names',
      refs: ['md.sys.typescale.label-large.font', 'md.ref.typeface.plain'],
    })
    expect(value.preview).toMatchObject({
      kind: 'type',
      fontFamily: 'Roboto',
      fontWeight: 500,
      fontSize: 14,
    })
  })

  it('marks values the data module leaves undefined as unresolved and keeps the chain', () => {
    const data = buttons({
      contextTags: ['iOS', '3P', 'Light'],
    })
    expect(data.contextGroups.find(group => group.name === 'platform')?.selected).toBe('ios')
    const container = token(data, 'md.comp.button.filled.container.color')
    expect(container.values[container.byContext[0]!]).toEqual({
      refs: ['md.sys.color.primary'],
      text: 'Unresolved: value is undefined in this context',
      resolved: false,
    })
    expect(data.stats.unresolved).toBeGreaterThan(0)
  })

  it('reports token sets and context filters it cannot find instead of inventing them', () => {
    const data = buttons({
      tokenSets: ['Button - Color - Filled', 'Button - Color - Missing'],
      contextTags: ['Light', 'Sepia'],
    })
    expect(data.sets.map(set => set.name)).toEqual(['md.comp.button.filled'])
    expect(data.unmatchedSets).toEqual(['Button - Color - Missing'])
    expect(data.unmatchedContexts).toEqual(['Sepia'])
  })

  it('formats custom composite values and their per-context values', () => {
    const composite = normalizeTokenTable({
      tokenSets: [
        { name: 'set', tokenSetName: 'md.comp.test', displayName: 'Test' },
      ],
      tokens: [
        {
          name: 'set/tokens/spring',
          tokenName: 'md.comp.test.spring',
          tokenValueType: 'CUSTOM_COMPOSITE',
          displayName: 'Spring',
        },
      ],
      contextualReferenceTrees: {
        'set/tokens/spring': {
          contextualReferenceTree: [
            {
              contextTags: [],
              referenceTree: {
                tokenName: 'md.comp.test.spring',
                childNodes: [
                  {
                    tokenName: 'md.comp.test.spring.damping',
                    fieldNames: ['damping'],
                  },
                  {
                    tokenName: 'md.comp.test.spring.stiffness',
                    fieldNames: ['stiffness'],
                  },
                ],
              },
              resolvedCustomCompositeValue: {
                properties: {
                  damping: {
                    resolvedValue: { numeric: 0.6 },
                  },
                  stiffness: {
                    resolvedValue: { numeric: 800 },
                  },
                },
              },
            },
          ],
        },
      },
    }, tokenTableOptions({
      tokenSets: ['Test'],
    }, base))
    const spring = token(composite, 'md.comp.test.spring')
    expect(spring.values[spring.byContext[0]!]).toMatchObject({
      text: 'damping 0.6 · stiffness 800',
      resolved: true,
    })
  })

  it('reports tokens without a matching reference tree entry', () => {
    const data = normalizeTokenTable({
      ...system,
      contextualReferenceTrees: {},
    }, tokenTableOptions({
      tokenSets: ['Button - Color - Filled'],
    }, base))
    expect(token(data, 'md.comp.button.filled.container.color').values[0]).toEqual({
      refs: [],
      text: 'Unresolved: no reference tree published',
      resolved: false,
    })
  })
})

describe('resolved value formatting', () => {
  it('treats omitted proto3 fields as zero', () => {
    expect(formatResolvedValue({
      color: { alpha: 1 },
    }).text).toBe('#000000')
    expect(formatResolvedValue({ fontTracking: {} }).text).toBe('0')
    expect(formatResolvedValue({
      elevation: { unit: 'DIPS' },
    }).text).toBe('0dp')
  })

  it('formats translucent colors with an explicit opacity', () => {
    expect(formatResolvedValue({
      color: { red: 1, alpha: 0.38 },
    })).toEqual({
      text: '#FF0000 at 38% opacity',
      resolved: true,
      preview: { kind: 'color', color: 'rgb(255 0 0 / 0.38)' },
    })
  })

  it('formats per-corner shapes instead of treating them as zero', () => {
    expect(formatResolvedValue({
      shape: {
        family: 'SHAPE_FAMILY_ROUNDED_CORNERS',
        topLeft: { value: 28, unit: 'DIPS' },
        topRight: { value: 28, unit: 'DIPS' },
        defaultSize: { unit: 'DIPS' },
      },
    }, 'SHAPE')).toEqual({
      text: 'Rounded corners: top-left 28dp, top-right 28dp',
      resolved: true,
      preview: { kind: 'shape', radius: '28px 28px 0 0' },
    })
    expect(formatResolvedValue({
      shape: {
        family: 'SHAPE_FAMILY_ROUNDED_CORNERS',
        topRight: { value: 16, unit: 'DIPS' },
        bottomRight: { value: 16, unit: 'DIPS' },
        defaultSize: { unit: 'DIPS' },
      },
    }, 'SHAPE')).toMatchObject({
      text: 'Rounded corners: top-right 16dp, bottom-right 16dp',
      preview: { kind: 'shape', radius: '0 16px 16px 0' },
    })
  })

  it('formats motion durations, easing curves and paths', () => {
    expect(formatResolvedValue({ durationMs: 300 }, 'DURATION')).toMatchObject({ text: '300ms', resolved: true })
    expect(formatResolvedValue({
      cubicBezier: { x0: 0.2, y1: 1 },
    }, 'CUBIC_BEZIER')).toMatchObject({
      text: 'cubic-bezier(0.2, 0, 0, 1)',
      resolved: true,
    })
    expect(formatResolvedValue({
      cubicBezier: { x1: 1, y1: 1 },
    }, 'CUBIC_BEZIER')).toMatchObject({
      text: 'cubic-bezier(0, 0, 1, 1)',
    })
    expect(formatResolvedValue({
      motionPath: { standardPath: 'LINEAR' },
    }, 'MOTION_PATH')).toMatchObject({
      text: 'standard path Linear',
      resolved: true,
    })
    expect(formatResolvedValue({ svgPath: 'M 0,0 L 1,1' }, 'SVG_PATH')).toMatchObject({
      text: 'M 0,0 L 1,1',
      resolved: true,
    })
  })

  it('keeps unknown shapes visible instead of dropping them', () => {
    expect(formatResolvedValue({
      gradient: { stops: 2 },
    }, 'GRADIENT')).toEqual({
      text: 'Unformatted Gradient: {"gradient":{"stops":2}}',
      resolved: true,
    })
    expect(formatResolvedValue({}).resolved).toBe(false)
  })

  it('splits alias chains from composite fields', () => {
    expect(referenceChain({
      tokenName: 'a',
      childNodes: [
        {
          tokenName: 'b',
          childNodes: [
            { tokenName: 'c' },
          ],
        },
      ],
    })).toEqual({
      refs: ['b', 'c'],
      fields: [],
    })
    expect(referenceChain({
      tokenName: 'type',
      childNodes: [
        {
          tokenName: 'type.font',
          fieldNames: ['font_names'],
          childNodes: [
            { tokenName: 'brand' },
          ],
        },
        {
          tokenName: 'type.size',
          fieldNames: ['font_size'],
        },
      ],
    })).toEqual({
      refs: [],
      fields: [
        {
          field: 'font_names',
          refs: ['type.font', 'brand'],
        },
        {
          field: 'font_size',
          refs: ['type.size'],
        },
      ],
    })
  })
})

function tableToken(name: string, deprecated?: string): TokenData {
  return {
    name,
    label: name,
    type: 'COLOR',
    ...(deprecated
      ? { deprecated }
      : {}),
    values: [
      { refs: [], text: '#000000', resolved: true },
    ],
    byContext: [0],
  }
}

describe('legacy map', () => {
  const table = (sets: TokenSetData[]): TokenTableData => ({
    schema: 2,
    id: 'navigation-bar-2',
    title: 'Navigation bar',
    moduleType: 'TOKEN_TABLE',
    resourceName: 'designSystems/x/components/y',
    source: 'https://m3.material.io/components/navigation-bar/specs',
    dataKey: 'TOKEN_TABLE.y',
    contextGroups: [],
    contexts: [
      { key: '', label: 'Default', tags: {} },
    ],
    sets,
    unmatchedSets: [],
    unmatchedContexts: [],
    stats: { tokens: 0, unresolved: 0 },
  })

  it('pairs baseline tokens with the expressive sets named in the description', () => {
    const map = buildLegacyMap([
      table([
        {
          name: 'md.comp.navigation-bar',
          label: 'Navigation bar (baseline)',
          description: 'For baseline navigation bar. For expressive, use `md.comp.nav-bar` instead.',
          groups: [
            {
              label: 'Enabled',
              tokens: [
                tableToken('md.comp.navigation-bar.container.color'),
                tableToken('md.comp.navigation-bar.active.hover.state-layer.color'),
                tableToken('md.comp.navigation-bar.focus.indicator.color'),
              ],
            },
          ],
        },
        {
          name: 'md.comp.nav-bar',
          label: 'Nav bar - Common',
          groups: [
            {
              label: 'Enabled',
              tokens: [
                tableToken('md.comp.nav-bar.container.color'),
                tableToken('md.comp.nav-bar.item.active.hovered.state-layer.color'),
              ],
            },
          ],
        },
      ]),
    ])
    expect(map.pairs).toHaveLength(1)
    expect(map.pairs[0]!.successors).toEqual(['md.comp.nav-bar'])
    expect(map.pairs[0]!.tokens.map(token => [
      token.name.split('.').slice(3).join('.'),
      token.status,
      token.successor,
    ])).toEqual([
      ['container.color', 'same-value', 'md.comp.nav-bar.container.color'],
      ['active.hover.state-layer.color', 'same-value', 'md.comp.nav-bar.item.active.hovered.state-layer.color'],
      ['focus.indicator.color', 'no-counterpart', null],
    ])
  })

  it('drops baseline sets during cleanup and keeps the expressive ones', () => {
    const { sets, cleanup } = cleanTokenSets([
      {
        name: 'md.comp.navigation-bar',
        label: 'Navigation bar (baseline)',
        description: 'For baseline navigation bar. For expressive, use `md.comp.nav-bar` instead.',
        groups: [
          {
            label: 'Enabled',
            tokens: [
              tableToken('md.comp.navigation-bar.container.color'),
            ],
          },
        ],
      },
      {
        name: 'md.comp.nav-bar',
        label: 'Nav bar - Common',
        groups: [
          {
            label: 'Enabled',
            tokens: [
              tableToken('md.comp.nav-bar.container.color'),
            ],
          },
        ],
      },
    ])
    expect(sets.map(set => set.name)).toEqual(['md.comp.nav-bar'])
    expect(cleanup.droppedSets).toEqual([
      {
        name: 'md.comp.navigation-bar',
        tokens: 1,
        successors: ['md.comp.nav-bar'],
        reason: 'For baseline navigation bar. For expressive, use `md.comp.nav-bar` instead.',
      },
    ])
  })
})

describe('key cleanup', () => {
  it('drops deprecated tokens and the groups they leave empty', () => {
    const { sets, cleanup } = cleanTokenSets([
      {
        name: 'md.comp.button',
        label: 'Button',
        groups: [
          {
            label: 'Enabled',
            tokens: [
              tableToken('md.comp.button.container.color'),
              tableToken('md.comp.button.container.size', 'Use width and height tokens'),
            ],
          },
          {
            label: 'Only deprecated',
            tokens: [
              tableToken('md.comp.button.old.one', 'Token is deprecated.'),
            ],
          },
        ],
      },
    ])
    expect(sets[0]!.groups).toHaveLength(1)
    expect(sets[0]!.groups[0]!.tokens.map(entry => entry.name)).toEqual(['md.comp.button.container.color'])
    expect(cleanup.droppedTokens).toEqual([
      { name: 'md.comp.button.container.size', successors: [], reason: 'Use width and height tokens' },
      { name: 'md.comp.button.old.one', successors: [], reason: 'Token is deprecated.' },
    ])
  })

  it('drops fully deprecated sets and records their successors', () => {
    const { sets, cleanup } = cleanTokenSets([
      {
        name: 'md.comp.elevated-button',
        label: '[Deprecated] Button - Elevated',
        groups: [
          {
            label: 'Enabled',
            tokens: [
              tableToken('md.comp.elevated-button.container.color', 'This token is deprecated. Use the corresponding token from either the md.comp.button.elevated or md.comp.button.(size) set instead.'),
            ],
          },
        ],
      },
    ])
    expect(sets).toEqual([])
    expect(cleanup.droppedSets).toEqual([
      {
        name: 'md.comp.elevated-button',
        tokens: 1,
        successors: ['md.comp.button', 'md.comp.button.elevated'],
      },
    ])
  })

  it('merges keys renamed onto an existing name and reports the loser', () => {
    const { sets, cleanup } = cleanTokenSets([
      {
        name: 'md.comp.icon-button.outlined',
        label: 'Icon button - Outlined',
        groups: [
          {
            label: 'Enabled',
            tokens: [
              tableToken('md.comp.icon-button.outlined.icon.color'),
              tableToken('md.outlined-icon-button.icon.color'),
            ],
          },
        ],
      },
    ])
    expect(sets[0]!.groups[0]!.tokens.map(entry => entry.name)).toEqual(['md.comp.icon-button.outlined.icon.color'])
    expect(cleanup.droppedTokens).toEqual([
      {
        name: 'md.outlined-icon-button.icon.color',
        successors: ['md.comp.icon-button.outlined.icon.color'],
      },
    ])
  })

  it('fixes upstream typos in deprecation messages', () => {
    expect(successorNames('Use the corresponding token from the md.com.progress-indicator set instead.'))
      .toEqual(['md.comp.progress-indicator'])
    expect(successorNames('Use the \'md.comp.app-bar\' and \'md.comp.app-bar.small\' tokens instead.'))
      .toEqual(['md.comp.app-bar', 'md.comp.app-bar.small'])
  })
})

describe('token table ids', () => {
  it('builds readable ids from the page url and the table position', () => {
    const slug = tokenTableSlug('https://m3.material.io/components/navigation-bar/specs')
    expect(slug).toBe('navigation-bar')
    expect(tokenTableId(slug)).toBe('navigation-bar')
    expect(tokenTableId(slug, 1)).toBe('navigation-bar-2')
  })

  it('keeps meaningful path segments and drops grouping sections', () => {
    const slug = (path: string): string => tokenTableSlug(`https://m3.material.io/${path}`)
    expect(slug('components/buttons/specs')).toBe('buttons')
    expect(slug('styles/color/static/baseline')).toBe('color-static-baseline')
    expect(slug('styles/spacing/tokens')).toBe('spacing')
    expect(slug('styles/typography/type-scale-tokens')).toBe('typography-type-scale')
    expect(slug('components/app-bars/specs')).toBe('app-bars')
  })

  it('does not depend on the module configuration', () => {
    const options: TokenTableOptions = tokenTableOptions({
      tokenSets: ['A'],
      contextTags: ['Light'],
    }, base)
    expect(options.id).toBe('buttons')
    expect(normalizeTokenTable(system, options).id).toBe('buttons')
    expect(normalizeTokenTable(system, {
      ...options,
      contextTags: ['Dark'],
    }).id).toBe('buttons')
  })

  it('cleans a normalized table without touching the raw one', () => {
    const raw = buttons()
    const cleaned = cleanTokenTable(raw)
    expect(raw.cleanup).toBeUndefined()
    expect(cleaned.cleanup).toEqual({ droppedSets: [], droppedTokens: [], renamed: {} })
    expect(cleaned.sets).toEqual(raw.sets)
    expect(cleaned.stats).toEqual(raw.stats)
  })

  it('serializes one token per line and round-trips', () => {
    const data = buttons()
    const json = serializeTokenTable(data)
    expect(JSON.parse(json)).toEqual(data)
    expect(json.split('\n').filter(line => line.startsWith('        {"name":"md.comp.button.'))).toHaveLength(6)
  })
})

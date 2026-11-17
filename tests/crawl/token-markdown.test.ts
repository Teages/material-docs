import type { DsdbSystem, TokenTableData } from '../../scripts/crawl/tokens.ts'
import { readFileSync } from 'node:fs'
import { createMarkdownRenderer } from 'vitepress'
import { describe, expect, it } from 'vitest'
import { parseTokenTableParams, tokenTablePlugin } from '../../.vitepress/markdown/token-table.ts'
import { tokenTableMarkdown } from '../../scripts/crawl/markdown/tokens.ts'
import { normalizeTokenTable, tokenTableOptions } from '../../scripts/crawl/tokens.ts'

const system = (JSON.parse(readFileSync(new URL('../fixtures/dsdb-token-table-buttons.trimmed.json', import.meta.url), 'utf8')) as { system: DsdbSystem }).system

const data = normalizeTokenTable(system, tokenTableOptions({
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
}, {
  id: 'buttons',
  moduleType: 'TOKEN_TABLE',
  resourceName: 'designSystems/20543ce18892f7d9/components/1c4257f8804f9478',
  dataKey: 'TOKEN_TABLE.1c4257f8804f9478',
  source: 'https://m3.material.io/components/buttons/specs',
}))

function synthetic(overrides: Partial<TokenTableData['sets'][number]['groups'][number]['tokens'][number]>): TokenTableData {
  return {
    ...data,
    id: 'token-table-test-00000000',
    contextGroups: [],
    contexts: [
      { key: '', label: 'Default', tags: {} },
    ],
    stats: { tokens: 1, unresolved: 0 },
    sets: [
      {
        name: 'md.comp.test',
        label: 'Test | set',
        groups: [
          {
            label: 'State [a]',
            tokens: [
              {
                name: 'md.comp.test.token',
                label: 'Test',
                type: 'COLOR',
                values: [
                  { refs: [], text: '#000000', resolved: true },
                ],
                byContext: [0],
                ...overrides,
              },
            ],
          },
        ],
      },
    ],
  }
}

describe('token table markdown', () => {
  const markdown = tokenTableMarkdown(data)

  it('wraps the tables in a token-table container', () => {
    expect(markdown.startsWith(`::: token-table ${data.id}\n`)).toBe(true)
    expect(markdown.trimEnd().endsWith('\n:::')).toBe(true)
  })

  it('links to the full token JSON when a path is provided', () => {
    const output = tokenTableMarkdown(data, { dataLink: '../../../tokens/raws/example.json' })
    expect(output).toContain('[full token data](../../../tokens/raws/example.json)')
  })

  it('states the default context and the compared contexts', () => {
    expect(markdown).toContain('- Default context: Theme: Light · Platform: Android · Audience: 3P · Contrast: Default · iOS dark theme elevation: None · iOS weight setting: Default')
    expect(markdown).toContain('- Not configurable here (group default used): Motion scheme: Standard · Font: Static · Language height: Small')
    expect(markdown).toContain('- Other contexts: Theme: Dark · Contrast: Medium contrast, High contrast.')
  })

  it('encodes token → alias → value relationships as GFM rows', () => {
    expect(markdown).toContain('| Group | Token | Type | Reference chain | Resolved value | Other contexts |')
    expect(markdown).toContain('| Enabled | `md.comp.button.filled.container.color` | Color | `md.sys.color.primary` → `md.ref.palette.primary40` | `#6750A4` | Dark: `#D0BCFF` via `md.ref.palette.primary80`<br>Medium contrast: `#4F378B` via `md.ref.palette.primary30`<br>High contrast: `#381E72` via `md.ref.palette.primary20` |')
    expect(markdown).toContain('| `md.comp.button.filled.disabled.container.opacity` | Opacity | — | `0.1` | — |')
  })

  it('lists composite typography fields next to the alias', () => {
    expect(markdown).toContain('`md.sys.typescale.label-large` → composite<br>font names: `md.sys.typescale.label-large.font` → `md.ref.typeface.plain`<br>font weight: `md.sys.typescale.label-large.weight` → `md.ref.typeface.weight-medium`')
    expect(markdown).toContain('`Roboto · weight 500 · size 14pt · line height 20pt · tracking 0.1pt`')
  })

  it('renders unresolved values explicitly and keeps their chain', () => {
    const ios = normalizeTokenTable(system, tokenTableOptions({
      tokenSets: ['Button - Color - Filled'],
      contextTags: ['iOS', '3P', 'Light'],
    }, {
      id: data.id,
      moduleType: 'TOKEN_TABLE',
      resourceName: data.resourceName,
      dataKey: data.dataKey,
      source: data.source,
    }))
    const output = tokenTableMarkdown(ios)
    expect(output).toContain('| `md.comp.button.filled.container.color` | Color | `md.sys.color.primary` | **Unresolved: value is undefined in this context** |')
    expect(output).toMatch(/- Unresolved in the default context: \d+ tokens?\./)
  })

  it('escapes pipes, backticks and brackets in cells', () => {
    const output = tokenTableMarkdown(synthetic({
      name: 'md.comp.test.a|b',
      values: [
        {
          refs: ['md.ref.`odd`'],
          text: 'x | y',
          resolved: true,
        },
      ],
    }))
    expect(output).toContain('**Test | set** · `md.comp.test`')
    expect(output).toContain('| State \\[a\\] | `md.comp.test.a\\|b` | Color | `` md.ref.`odd` `` | `x \\| y` |')
  })
})

describe('token-table container', () => {
  it('parses container params', () => {
    expect(parseTokenTableParams('token-table token-table-1c4257f8804f9478-7b51de42')).toBe('token-table-1c4257f8804f9478-7b51de42')
    expect(parseTokenTableParams(' token-table  abc ')).toBe('abc')
    expect(parseTokenTableParams('token-table')).toBeNull()
    expect(parseTokenTableParams('token-table a"b')).toBeNull()
    expect(parseTokenTableParams('info Token table')).toBeNull()
  })

  it('renders through VitePress markdown as a TokenTable component around the GFM table', async () => {
    const md = await createMarkdownRenderer(process.cwd(), {
      config: (instance) => {
        instance.use(tokenTablePlugin)
      },
    })
    const html = await md.renderAsync(tokenTableMarkdown(data))
    expect(html.startsWith(`<TokenTable table-id="${data.id}">`)).toBe(true)
    expect(html.trimEnd().endsWith('</TokenTable>')).toBe(true)
    expect(html).toContain('<th>Reference chain</th>')
    expect(html).toContain('<code>md.sys.color.primary</code> → <code>md.ref.palette.primary40</code>')
    expect(html).not.toContain('custom-block')
  })
})

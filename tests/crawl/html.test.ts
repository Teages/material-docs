import type { BuildContext } from '../../scripts/crawl/types.ts'
import { describe, expect, it } from 'vitest'
import { createHtmlProcessor } from '../../scripts/crawl/markdown/html.ts'

function context(): BuildContext {
  const map = new Map<string, string>([
    ['m3/pages/design-tokens', '/repo/docs/foundations/design-tokens/overview.md'],
    ['components/buttons', '/repo/docs/components/buttons/overview.md'],
  ])
  return {
    site: 'https://m3.material.io',
    root: '/repo',
    docsDir: '/repo/docs',
    assetsDir: '/repo/assets',
    carbonVersion: 'test',
    state: { http: {}, media: {} },
    linkMap: map,
    anchors: new Set(),
    media: new Map(),
    videos: 'link',
    warnings: [],
    brokenLinks: new Set(),
    rewriteHref: (href) => {
      if (href === '/m3/pages/design-tokens/overview') {
        return '../../foundations/design-tokens/overview.md'
      }
      if (href === '/m3/pages/common-buttons/specs#abc') {
        return '../../components/buttons/specs.md#abc'
      }
      return href
    },
    resolveMedia: source => source,
  }
}

async function convert(html: string): Promise<string> {
  const processor = createHtmlProcessor(context(), '/repo/docs/components/buttons/specs.md')
  return String(await processor.process(html)).trim()
}

describe('htmlToMarkdown', () => {
  it('converts Froala tooltip elements into titled links', async () => {
    const output = await convert('<p>Use <app-froala-tooltip-element description="Tokens are building blocks." link-url="/m3/pages/design-tokens/overview">design tokens</app-froala-tooltip-element>.</p>')
    expect(output).toContain('[design tokens](../../foundations/design-tokens/overview.md "Tokens are building blocks.")')
  })

  it('converts banners into labelled blockquotes', async () => {
    const output = await convert('<div class="fr-banner note"><div class="fr-banner-icon">star</div><div class="fr-banner-content note"><div class="fr-banner-label">Note:</div><div class="fr-banner-description">Use <strong>sentence case</strong>.</div></div></div>')
    expect(output).toBe('> **Note:** Use **sentence case**.')
  })

  it('turns inline-code spans into code', async () => {
    const output = await convert('<p>Use <span class="inline-code">md.sys.foo</span>.</p>')
    expect(output).toBe('Use `md.sys.foo`.')
  })

  it('expands rowspans and flattens block content in table cells', async () => {
    const html = `<div class="table-wrapper"><table><thead><tr><th>Category</th><th>M3</th></tr></thead><tbody>
      <tr><td rowspan="2"><p>Size</p><p><strong>two</strong></p></td><td><p>Available</p><p>yes</p></td></tr>
      <tr><td><ul><li>XS</li><li>Large <a href="/m3/pages/common-buttons/specs#abc">link</a></li></ul></td></tr>
    </tbody></table></div>`
    const output = await convert(html)
    expect(output).toMatch(/\| Size<br>\*\*two\*\* +\| Available<br>yes +\|/)
    expect(output).toMatch(/\| Size<br>\*\*two\*\* +\| • XS<br>• Large \[link\]\(..\/..\/components\/buttons\/specs.md#abc\) +\|/)
  })

  it('removes trailing hard breaks from list items', async () => {
    const output = await convert('<ol><li><span>One<br></span></li><li><span>Two<br></span></li></ol>')
    expect(output).toBe('1. One\n2. Two')
  })

  it('keeps simple tables as GFM tables', async () => {
    const output = await convert('<table><thead><tr><th>Variant</th><th>Status</th></tr></thead><tbody><tr><td>Default</td><td>Available</td></tr></tbody></table>')
    expect(output).toContain('| Variant | Status    |')
    expect(output).toContain('| Default | Available |')
  })
})

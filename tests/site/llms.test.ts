import { describe, expect, it } from 'vitest'
import {
  buildAssetMap,
  rewriteAssetLinks,
  rewriteTokenLinks,
  splitFrontmatter,
  toMarkdownSource,
} from '../../.vitepress/llms.ts'

describe('llms markdown source', () => {
  it('splits crawl frontmatter from the body', () => {
    const { data, body } = splitFrontmatter('---\ntitle: Buttons\nslug: components/buttons/overview\n---\n\n# Buttons\n')
    expect(data.title).toBe('Buttons')
    expect(body).toBe('\n# Buttons\n')
  })

  it('keeps files without frontmatter intact', () => {
    expect(splitFrontmatter('# Attribution\n').body).toBe('# Attribution\n')
  })

  it('exposes the raw page URL and description', () => {
    const source = toMarkdownSource(
      '---\ntitle: Buttons\nslug: components/buttons/overview\nsource: https://m3.material.io/components/buttons/overview\ndescription: Buttons help people take action.\n---\n\n# Buttons\n',
      '/components/buttons/overview.md',
      name => `/assets/${name}`,
    )
    expect(source).toBe('---\nurl: /components/buttons/overview.md\ndescription: Buttons help people take action.\n---\n\n# Buttons\n')
  })

  it('maps emitted hashed assets back to their source names', () => {
    const assets = buildAssetMap([
      '26e051f0-mrokw4sd-buttons.DJXDrmst.webp',
      'app.CcuMTIG3.js',
      'style.Bx1y2z3a.css',
    ])
    expect(assets.get('26e051f0-mrokw4sd-buttons.webp')).toBe('26e051f0-mrokw4sd-buttons.DJXDrmst.webp')
    expect(assets.size).toBe(1)
  })

  it('rewrites relative image links to the resolved asset URL', () => {
    const assets = buildAssetMap(['image.DJXDrmst.webp'])
    const resolve = (name: string): string => {
      const emitted = assets.get(name)
      if (!emitted) {
        return name
      }
      return `/assets/${emitted}`
    }
    expect(rewriteAssetLinks('![Buttons](../../../assets/images/image.webp)', resolve))
      .toBe('![Buttons](/assets/image.DJXDrmst.webp)')
    expect(rewriteAssetLinks('[![](../assets/images/image.webp)](overview.md)', resolve))
      .toBe('[![](/assets/image.DJXDrmst.webp)](overview.md)')
  })

  it('leaves remote and unrelated links alone', () => {
    const markdown = '[video](https://example.com/assets/images/clip.webp)'
    expect(rewriteAssetLinks(markdown, name => `/assets/${name}`)).toBe(markdown)
  })

  it('keeps the original link when the asset was not emitted', () => {
    const markdown = '![Missing](../../../assets/images/missing.webp)'
    expect(rewriteAssetLinks(markdown, () => undefined)).toBe(markdown)
  })

  it('rewrites relative token links to the published path', () => {
    expect(rewriteTokenLinks('[full token data](../../../tokens/tables/token-table-a-12345678.json)'))
      .toBe('[full token data](/tokens/tables/token-table-a-12345678.json)')
    expect(rewriteTokenLinks('[full token data](../tokens/tables/a.json)', '/base/'))
      .toBe('[full token data](/base/tokens/tables/a.json)')
  })

  it('leaves remote token links alone', () => {
    const markdown = '[data](https://example.com/tokens/tables/a.json)'
    expect(rewriteTokenLinks(markdown)).toBe(markdown)
  })
})

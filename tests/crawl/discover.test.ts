import { describe, expect, it } from 'vitest'
import { extractJsonArray, parseRouteMetadata, parseRoutes, unescapeJsString } from '../../scripts/crawl/discover.ts'

describe('manifest extraction', () => {
  it('extracts nested JSON arrays', () => {
    const source = 'x=[{"slug":"a","tabs":[{"label":"One"}]}]y'
    const raw = extractJsonArray(source, source.indexOf('['))
    expect(raw).toBe('[{"slug":"a","tabs":[{"label":"One"}]}]')
  })

  it('unescapes JavaScript string literals', () => {
    expect(unescapeJsString('a\\n\\"b\\"\\\'c\\\'')).toBe('a\n"b"\'c\'')
  })

  it('parses docs and blog route arrays and route metadata', () => {
    const docs = [
      { slug: '', exportedCarbonFileId: 'home.json', carbonPath: 'm3/pages/material-design' },
    ]
    const blog = [
      { slug: 'post', exportedCarbonFileId: 'post.json', carbonPath: 'm3/pages/post' },
      { slug: 'old', document_id: '123' },
    ]
    const metadata = [
      {
        slug: 'components/buttons',
        description: 'Buttons description',
        metadata: { share_title: 'Buttons', share_description: 'Buttons description' },
      },
    ]
    const metadataLiteral = JSON.stringify(metadata)
      .replaceAll('\\', '\\\\')
      .replaceAll('\'', '\\\'')
    const source = `A=${JSON.stringify(docs)};B=${JSON.stringify(blog)};C=JSON.parse('${metadataLiteral}')`
    const parsed = parseRoutes(source)
    expect(parsed.routes).toHaveLength(1)
    expect(parsed.blogRoutes).toHaveLength(1)
    const meta = parseRouteMetadata(source)
    expect(meta.get('components/buttons')?.description).toBe('Buttons description')
  })
})

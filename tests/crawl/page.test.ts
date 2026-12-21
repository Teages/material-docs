import type { BuildContext, CarbonPage, CarbonSection, OutputTab } from '../../scripts/crawl/types.ts'
import { describe, expect, it } from 'vitest'
import { createHtmlProcessor } from '../../scripts/crawl/markdown/html.ts'
import { pageToMarkdown } from '../../scripts/crawl/markdown/page.ts'

const section: CarbonSection = {
  pageSectionId: 'section',
  pageSectionCanonId: 'section-canon',
  name: 'Overview',
  position: 0,
  pageId: 'page',
  pageCanonId: 'page-canon',
  isVisible: true,
  contentBlocks: [
    {
      pageContentBlockId: 'block',
      pageContentBlockCanonId: 'block-canon',
      isHidden: false,
      isSqueezed: false,
      title: null,
      pageSectionId: 'section',
      pageSectionCanonId: 'section-canon',
      contentChunks: [
        {
          pageContentChunkId: 'text',
          pageContentChunkCanonId: 'text-canon',
          contentChunkType: 'TEXT',
          htmlValue: '<p>Use <a href="/m3/pages/design-tokens/overview">tokens</a>.</p>',
          footer: null,
          imageUrl: null,
          imageUrlFife: null,
          imageHeight: null,
          imageWidth: null,
          altText: null,
          videoUrl: null,
          videoHeight: null,
          videoWidth: null,
          codeUrl: null,
          prototypeUrl: null,
          resourceName: null,
          libraryModuleType: null,
          moduleConfigurationOverrides: null,
          crbHeight: null,
          linkUrl: null,
          openLinkUrlInNewWindow: true,
          showBorderAroundMedia: false,
          useSolidBackgroundOnMedia: false,
          isControl: false,
          captionModifier: null,
          captionModifierCustomName: null,
          autoplayVideo: false,
          flex: null,
        },
        {
          pageContentChunkId: 'image',
          pageContentChunkCanonId: 'image-canon',
          contentChunkType: 'IMAGE',
          htmlValue: null,
          footer: '<p>Use buttons for discrete actions</p>',
          imageUrl: 'https://example.com/do.png',
          imageUrlFife: null,
          imageHeight: null,
          imageWidth: null,
          altText: 'A button',
          videoUrl: null,
          videoHeight: null,
          videoWidth: null,
          codeUrl: null,
          prototypeUrl: null,
          resourceName: null,
          libraryModuleType: null,
          moduleConfigurationOverrides: null,
          crbHeight: null,
          linkUrl: null,
          openLinkUrlInNewWindow: true,
          showBorderAroundMedia: false,
          useSolidBackgroundOnMedia: false,
          isControl: false,
          captionModifier: 'DO',
          captionModifierCustomName: null,
          autoplayVideo: false,
          flex: null,
        },
      ],
    },
  ],
}

const page: CarbonPage = {
  pageId: 'page',
  pageCanonId: 'page-canon',
  title: 'Buttons',
  slug: 'common-buttons',
  headerTitle: null,
  description: null,
  headerAlignment: 'LEFT',
  isDescriptionVisible: true,
  updatedTimestamp: '2026-01-01T00:00:00Z',
  headerImageUrl: null,
  sections: [section],
}

const context: BuildContext = {
  site: 'https://m3.material.io',
  root: '/repo',
  docsDir: '/repo/docs',
  assetsDir: '/repo/assets',
  carbonVersion: 'test',
  state: { http: {}, media: {} },
  linkMap: new Map(),
  anchors: new Set(['block-canon']),
  media: new Map([
    [
      'https://example.com/do.png',
      {
        source: 'https://example.com/do.png',
        path: 'assets/images/do.png',
        sha256: 'x',
        bytes: 1,
        kind: 'image',
        ext: 'png',
      },
    ],
  ]),
  videos: 'link',
  warnings: [],
  brokenLinks: new Set(),
  rewriteHref: href => href === '/m3/pages/design-tokens/overview'
    ? '../../foundations/design-tokens/overview.md'
    : href,
  resolveMedia: () => '../../../assets/images/do.png',
}

const tab: OutputTab = {
  label: 'Overview',
  slug: 'overview',
  file: '/repo/docs/components/buttons/overview.md',
  sourceUrl: 'https://m3.material.io/components/buttons/overview',
}

describe('pageToMarkdown', () => {
  it('renders frontmatter, anchors, links, images, and do captions', async () => {
    const processor = createHtmlProcessor(context, tab.file)
    const markdown = await pageToMarkdown({
      page,
      slug: 'components/buttons',
      description: 'Buttons prompt actions.',
      section,
      tabs: [tab],
      tab,
      hasTabs: true,
      isFirstTab: true,
      currentFile: tab.file,
      processor,
    }, context)
    expect(markdown).toContain('slug: components/buttons/overview')
    expect(markdown).toContain('# Buttons')
    expect(markdown).toContain('Buttons prompt actions.')
    expect(markdown).toContain('<a id="block-canon"></a>')
    expect(markdown).toContain('[tokens](../../foundations/design-tokens/overview.md)')
    expect(markdown).toContain('![A button](../../../assets/images/do.png)')
    expect(markdown).toContain('::: tip Do')
    expect(markdown).toContain('![A button](../../../assets/images/do.png)')
    expect(markdown).toContain('Use buttons for discrete actions')
    expect(markdown).toContain(':::')
  })

  it('treats chunks with an empty contentChunkType as empty', async () => {
    const processor = createHtmlProcessor(context, tab.file)
    const emptySection: CarbonSection = {
      ...section,
      contentBlocks: [
        {
          ...section.contentBlocks[0],
          contentChunks: [
            {
              ...section.contentBlocks[0].contentChunks[0],
              pageContentChunkId: 'empty',
              pageContentChunkCanonId: 'empty-canon',
              contentChunkType: '',
              htmlValue: null,
            },
          ],
        },
      ],
    }
    const markdown = await pageToMarkdown({
      page,
      slug: 'components/buttons',
      description: 'Buttons prompt actions.',
      section: emptySection,
      tabs: [tab],
      tab,
      hasTabs: true,
      isFirstTab: true,
      currentFile: tab.file,
      processor,
    }, context)
    expect(markdown).not.toContain('unsupported content chunk')
    expect(context.warnings).toEqual([])
  })

  it('records the original page URL in frontmatter', async () => {
    const processor = createHtmlProcessor(context, tab.file)
    const markdown = await pageToMarkdown({
      page,
      slug: 'components/buttons',
      description: 'Buttons prompt actions.',
      section,
      tabs: [tab],
      tab,
      hasTabs: true,
      isFirstTab: true,
      currentFile: tab.file,
      processor,
    }, context)
    expect(markdown).toContain('source: https://m3.material.io/components/buttons/overview')
    expect(markdown).not.toContain('::: source')
  })
})

import type { CarbonRoute, OutputPage } from '../../scripts/crawl/types.ts'
import { describe, expect, it } from 'vitest'
import { tabSlug } from '../../scripts/crawl/discover.ts'
import { buildLinkMap, buildSiteUrlMap, normalizeKey, relativeDocLink, resolveInternalPath } from '../../scripts/crawl/markdown/links.ts'

const routes: CarbonRoute[] = [
  {
    slug: 'components/buttons',
    exportedCarbonFileId: 'buttons.json',
    carbonPath: 'm3/pages/common-buttons',
    tabs: [
      { label: 'Overview' },
      { label: 'Specs' },
    ],
  },
  {
    slug: 'styles/color/roles',
    exportedCarbonFileId: 'roles.json',
    carbonPath: 'm3/pages/color-roles',
    alternateSlugs: ['styles/color/the-color-system'],
  },
]

const pages: OutputPage[] = [
  {
    slug: 'components/buttons',
    carbonPath: 'm3/pages/common-buttons',
    fileId: 'buttons.json',
    title: 'Buttons',
    headerTitle: 'Buttons',
    description: '',
    section: 'components',
    sourceUrl: 'https://m3.material.io/components/buttons',
    updated: '',
    pageCanonId: '',
    headerImage: null,
    tabs: [
      {
        label: 'Overview',
        slug: 'overview',
        file: '/repo/docs/components/buttons/overview.md',
        sourceUrl: 'https://m3.material.io/components/buttons/overview',
      },
      {
        label: 'Specs',
        slug: 'specs',
        file: '/repo/docs/components/buttons/specs.md',
        sourceUrl: 'https://m3.material.io/components/buttons/specs',
      },
    ],
    files: ['/repo/docs/components/buttons/overview.md', '/repo/docs/components/buttons/specs.md'],
    hidden: false,
  },
  {
    slug: 'styles/color/roles',
    carbonPath: 'm3/pages/color-roles',
    fileId: 'roles.json',
    title: 'Color roles',
    headerTitle: 'Color roles',
    description: '',
    section: 'styles',
    sourceUrl: 'https://m3.material.io/styles/color/roles',
    updated: '',
    pageCanonId: '',
    headerImage: null,
    tabs: [
      {
        label: 'Overview',
        slug: '',
        file: '/repo/docs/styles/color/roles.md',
        sourceUrl: 'https://m3.material.io/styles/color/roles',
      },
    ],
    files: ['/repo/docs/styles/color/roles.md'],
    hidden: false,
  },
]

describe('links', () => {
  it('computes sitemap-compatible tab slugs', () => {
    expect(tabSlug('Large & extra-large')).toBe('large-extra-large')
    expect(tabSlug('Type scale & tokens')).toBe('type-scale-tokens')
  })

  it('normalizes internal paths', () => {
    expect(normalizeKey('/m3/pages/common-buttons/')).toBe('m3/pages/common-buttons')
  })

  it('resolves CMS, public, alternate, and google-material-3 paths', () => {
    const map = buildLinkMap({ pages, routes, docsIndex: '/repo/docs/index.md' })
    expect(resolveInternalPath(map, '/m3/pages/common-buttons/specs')?.file).toBe('/repo/docs/components/buttons/specs.md')
    expect(resolveInternalPath(map, '/components/buttons/specs')?.file).toBe('/repo/docs/components/buttons/specs.md')
    expect(resolveInternalPath(map, '/google-material-3/pages/common-buttons/overview')?.file).toBe('/repo/docs/components/buttons/overview.md')
    expect(resolveInternalPath(map, '/styles/color/the-color-system')?.file).toBe('/repo/docs/styles/color/roles.md')
  })

  it('falls back to the first tab for unknown tabs of a known page', () => {
    const map = buildLinkMap({ pages, routes, docsIndex: '/repo/docs/index.md' })
    expect(resolveInternalPath(map, '/m3/pages/color-roles/tab-1')?.file).toBe('/repo/docs/styles/color/roles.md')
  })

  it('builds public site URLs for pages that were not built', () => {
    const map = buildSiteUrlMap(routes)
    expect(map.get('m3/pages/common-buttons/specs')).toBe('https://m3.material.io/components/buttons/specs')
  })

  it('computes relative doc links and keeps same-file hashes', () => {
    expect(relativeDocLink('/repo/docs/components/buttons/overview.md', '/repo/docs/components/buttons/specs.md', '#abc'))
      .toBe('specs.md#abc')
    expect(relativeDocLink('/repo/docs/components/buttons/overview.md', '/repo/docs/components/buttons/overview.md', '#abc'))
      .toBe('#abc')
  })
})

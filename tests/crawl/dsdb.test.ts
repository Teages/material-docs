import type { CarbonChunk } from '../../scripts/crawl/types.ts'
import { describe, expect, it } from 'vitest'
import { connectionType, resourceKey, statusLabel, statusTableMarkdown } from '../../scripts/crawl/dsdb.ts'

describe('dsdb', () => {
  it('derives data-module cache keys', () => {
    expect(resourceKey({ resourceName: 'designSystems/030656e0a1083ef1/components/4c66f2c4b2f2cb18', libraryModuleType: 'STATUS_TABLE' } as CarbonChunk))
      .toBe('designSystems_030656e0a1083ef1_components_4c66f2c4b2f2cb18')
    expect(resourceKey({ resourceName: 'designSystems/20543ce18892f7d9/components/1c4257f8804f9478', libraryModuleType: 'TOKEN_TABLE' } as CarbonChunk))
      .toBe('TOKEN_TABLE.1c4257f8804f9478')
  })

  it('renders a GFM availability table', () => {
    const markdown = statusTableMarkdown({
      connections: [
        {
          displayName: 'Web',
          resourceType: 'LIT_IMPLEMENTATION',
          status: 'UNAVAILABLE',
          orderInComponent: 2,
        },
        {
          displayName: 'Design Kit (Figma)',
          resourceType: 'FIGMA',
          status: 'AVAILABLE',
          resourceUrl: 'https://figma.com/x',
          orderInComponent: 1,
        },
      ],
    })
    expect(markdown).toContain('| Design | [Design Kit (Figma)](<https://figma.com/x>) | Available |')
    expect(markdown).toContain('| Implementation | Web | Unavailable |')
  })

  it('maps resource types and statuses', () => {
    expect(connectionType('FIGMA')).toBe('Design')
    expect(connectionType('LIT_IMPLEMENTATION')).toBe('Implementation')
    expect(statusLabel('UNAVAILABLE')).toBe('Unavailable')
  })
})

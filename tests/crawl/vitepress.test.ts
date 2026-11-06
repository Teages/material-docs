import type { CarbonChunk } from '../../scripts/crawl/types.ts'
import { describe, expect, it } from 'vitest'
import { captionCallout, convertBlockquoteCallouts, wrapCallout } from '../../scripts/crawl/markdown/vitepress.ts'

describe('vitepress markdown', () => {
  it('maps caption modifiers to callouts', () => {
    expect(captionCallout({ captionModifier: 'DO' } as CarbonChunk)).toEqual({ type: 'tip', title: 'Do' })
    expect(captionCallout({ captionModifier: 'DON\'T' } as CarbonChunk)).toEqual({ type: 'danger', title: 'Don\'t' })
    expect(captionCallout({ captionModifier: 'CAUTION' } as CarbonChunk)).toEqual({ type: 'warning', title: 'Caution' })
  })

  it('wraps content in a VitePress container', () => {
    expect(wrapCallout({ type: 'tip', title: 'Do' }, 'Use buttons.')).toBe('::: tip Do\nUse buttons.\n:::')
  })

  it('converts banner blockquotes into callouts', () => {
    expect(convertBlockquoteCallouts('> **Note:** Keep contrast high.')).toBe('::: info Note\nKeep contrast high.\n:::')
    expect(convertBlockquoteCallouts('> **Caution:** Be careful.\n> Second line.')).toBe('::: warning Caution\nBe careful.\nSecond line.\n:::')
  })

  it('converts GitHub-style alert blockquotes', () => {
    expect(convertBlockquoteCallouts('> [!NOTE]\n> Token table is not mirrored yet.')).toBe('::: info\nToken table is not mirrored yet.\n:::')
  })

  it('does not touch blockquotes inside code fences', () => {
    const markdown = '```md\n> **Note:** example\n```\n\n> **Note:** real'
    expect(convertBlockquoteCallouts(markdown)).toContain('> **Note:** example')
    expect(convertBlockquoteCallouts(markdown)).toContain('::: info Note\nreal\n:::')
  })
})

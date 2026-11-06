import path from 'node:path'
import { describe, expect, it } from 'vitest'
import { linkEscapes } from '../../scripts/crawl/skill-links.ts'

const skill = path.resolve('/tmp/skill')

function file(relative: string): string {
  return path.join(skill, relative)
}

describe('skill link invariant', () => {
  it('keeps file-relative page and image links inside the skill', () => {
    const page = file('references/components/buttons/overview.md')
    expect(linkEscapes(skill, page, 'specs.md')).toBe(false)
    expect(linkEscapes(skill, page, '../dialogs/overview.md')).toBe(false)
    expect(linkEscapes(skill, page, '../../../assets/images/button.webp')).toBe(false)
    expect(linkEscapes(skill, page, 'https://m3.material.io/components/buttons/overview')).toBe(false)
    expect(linkEscapes(skill, page, '<https://www.figma.com/community/file/1>')).toBe(false)
  })

  it('rejects links that leave the skill directory', () => {
    const page = file('references/components/buttons/overview.md')
    expect(linkEscapes(skill, page, '../../../../assets/images/button.webp')).toBe(true)
    expect(linkEscapes(skill, page, '/components/buttons/specs')).toBe(true)
  })

  it('allows site routes only on the website homepage', () => {
    expect(linkEscapes(skill, file('references/index.md'), '/foundations/overview/principles')).toBe(false)
    expect(linkEscapes(skill, file('references/README.md'), '/foundations')).toBe(true)
  })
})

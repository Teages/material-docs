import sharp from 'sharp'
import { describe, expect, it } from 'vitest'
import { assetPath, encodeStoredImage, outputExtension, targetLongEdge } from '../../scripts/crawl/media.ts'

describe('stored images', () => {
  it('stores png, jpeg, and gif as webp and leaves video alone', () => {
    expect(outputExtension('image', 'png')).toBe('webp')
    expect(outputExtension('image', 'jpg')).toBe('webp')
    expect(outputExtension('image', 'gif')).toBe('webp')
    expect(outputExtension('video', 'mp4')).toBe('mp4')
  })

  it('names the file from the original hash and the stored extension', () => {
    expect(assetPath('image', '0123456789abcdef', 'https://example.com/buttons/Hero.PNG', 'webp'))
      .toBe('assets/images/01234567-hero.webp')
  })

  it('shrinks mid-size edges on a curve and keeps tiny images', () => {
    expect(targetLongEdge(320)).toBe(320)
    expect(targetLongEdge(800)).toBe(582)
    expect(targetLongEdge(1600)).toBe(800)
    expect(targetLongEdge(4096)).toBe(1037)
  })

  it('encodes the curved long edge and does not resample tiny images', async () => {
    const wide = await sharp({
      create: {
        width: 3200,
        height: 10,
        channels: 4,
        background: { r: 0, g: 0, b: 0, alpha: 1 },
      },
    }).png().toBuffer()
    const wideMeta = await sharp(await encodeStoredImage(wide)).metadata()
    const target = targetLongEdge(3200)
    expect(wideMeta.format).toBe('webp')
    expect(wideMeta.width).toBe(target)
    expect(wideMeta.height).toBe(Math.max(1, Math.round(10 * target / 3200)))

    const small = await sharp({
      create: {
        width: 20,
        height: 10,
        channels: 4,
        background: { r: 255, g: 0, b: 0, alpha: 0.5 },
      },
    }).png().toBuffer()
    const smallMeta = await sharp(await encodeStoredImage(small)).metadata()
    expect(smallMeta.width).toBe(20)
    expect(smallMeta.height).toBe(10)
  })
})

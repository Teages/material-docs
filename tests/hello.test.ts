import { describe, expect, it, vi } from 'vitest'
import hello from '../scripts/hello'

describe('main', () => {
  it('should log "Hello, world!"', () => {
    const consoleSpy = vi.spyOn(console, 'log')
    hello()
    expect(consoleSpy).toHaveBeenCalledWith('Hello, world!')
    consoleSpy.mockRestore()
  })
})

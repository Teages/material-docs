import { readdir, readFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import { parse } from 'yaml'

const root = path.resolve(fileURLToPath(new URL('..', import.meta.url)))

async function findSkillFiles(): Promise<string[]> {
  const found: string[] = []
  for (const directory of [
    'skills',
    path.join('.agents', 'skills'),
  ]) {
    const entries = await readdir(path.join(root, directory), { withFileTypes: true }).catch(() => [])
    for (const entry of entries) {
      if (!entry.isDirectory()) {
        continue
      }
      const file = path.join(root, directory, entry.name, 'SKILL.md')
      const content = await readFile(file, 'utf8').catch(() => null)
      if (content) {
        found.push(file)
      }
    }
  }
  return found.sort()
}

function frontmatter(content: string): string {
  const match = content.match(/^---\n([\s\S]*?)\n---\n/)
  expect(match, 'SKILL.md must open with a frontmatter block').not.toBeNull()
  return match?.[1] ?? ''
}

describe('skill frontmatter', () => {
  // A colon inside a plain scalar turns the value into a nested mapping, which
  // the skills CLI rejects with "Nested mappings are not allowed in compact
  // mappings" — the skill is then silently skipped at install time.
  it('parses as YAML and declares a name and a description', async () => {
    const files = await findSkillFiles()
    expect(files.length).toBeGreaterThanOrEqual(3)
    for (const file of files) {
      const data = parse(frontmatter(await readFile(file, 'utf8'))) as Record<string, unknown>
      expect(data.name, file).toBe(path.basename(path.dirname(file)))
      expect(typeof data.description, file).toBe('string')
      expect((data.description as string).length, file).toBeLessThanOrEqual(1024)
    }
  })

  it('keeps every scalar a plain string, not a nested mapping', async () => {
    for (const file of await findSkillFiles()) {
      const data = parse(frontmatter(await readFile(file, 'utf8'))) as Record<string, unknown>
      for (const [key, value] of Object.entries(data)) {
        expect(typeof value === 'object' && value !== null, `${file} → ${key}`).toBe(false)
      }
    }
  })
})

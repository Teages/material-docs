import { readdir, readFile, stat } from 'node:fs/promises'
import path from 'node:path'

const SITE_HOME = 'references/index.md'

export function linkEscapes(skillRoot: string, file: string, rawTarget: string): boolean {
  const target = rawTarget.trim().replace(/^<|>$/g, '')
  if (!target || target.startsWith('#') || /^(?:https?:|mailto:|tel:)/i.test(target)) {
    return false
  }
  const pathname = target.split(/\s+/)[0]?.split('#')[0]?.split('?')[0] ?? ''
  if (!pathname) {
    return false
  }
  if (pathname.startsWith('/')) {
    const relativeFile = path.relative(skillRoot, file).split(path.sep).join('/')
    return relativeFile !== SITE_HOME
  }
  const resolved = path.resolve(path.dirname(file), pathname)
  const relative = path.relative(skillRoot, resolved)
  return relative.startsWith('..') || path.isAbsolute(relative)
}

export async function findEscapingLinks(skillRoot: string, referencesDir: string): Promise<string[]> {
  const escapes: string[] = []
  if (!(await directoryExists(referencesDir))) {
    return escapes
  }
  for (const file of await readdir(referencesDir, { recursive: true })) {
    if (!file.endsWith('.md')) {
      continue
    }
    const absolute = path.join(referencesDir, file)
    const content = await readFile(absolute, 'utf8')
    for (const target of linkTargets(content)) {
      if (linkEscapes(skillRoot, absolute, target)) {
        escapes.push(`${file}: ${target}`)
      }
    }
  }
  return escapes
}

export function linkTargets(content: string): string[] {
  const targets: string[] = []
  const patterns = [
    /!\[[^\]]*\]\((<[^>]+>|[^)\s]+)(?:\s+"[^"]*")?\)/g,
    /(?<!!)\[[^\]]*\]\((<[^>]+>|[^)\s]+)(?:\s+"[^"]*")?\)/g,
    /\b(?:src|href)="([^"]+)"/g,
    /(?:^|\n)link:\s*(\S+)/g,
  ]
  for (const pattern of patterns) {
    for (const match of content.matchAll(pattern)) {
      const target = match[1]
      if (target) {
        targets.push(target)
      }
    }
  }
  return targets
}

async function directoryExists(directory: string): Promise<boolean> {
  try {
    return (await stat(directory)).isDirectory()
  }
  catch {
    return false
  }
}

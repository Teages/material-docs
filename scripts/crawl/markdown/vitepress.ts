import type { CarbonChunk } from '../types.ts'

export type CalloutType = 'info' | 'tip' | 'warning' | 'danger'

export interface Callout {
  type: CalloutType
  title?: string
}

export function captionCallout(chunk: CarbonChunk): Callout | null {
  const modifier = chunk.captionModifier?.trim().toUpperCase()
  if (!modifier) {
    return null
  }
  if (modifier === 'DO') {
    return { type: 'tip', title: 'Do' }
  }
  if (modifier === 'DON\'T') {
    return { type: 'danger', title: 'Don\'t' }
  }
  if (modifier === 'CAUTION') {
    return { type: 'warning', title: 'Caution' }
  }
  return {
    type: 'info',
    title: chunk.captionModifierCustomName?.trim() || toTitleCase(chunk.captionModifier!.trim()),
  }
}

export function wrapCallout(callout: Callout, body: string): string {
  const title = callout.title
    ? ` ${callout.title}`
    : ''
  return `::: ${callout.type}${title}\n${body.trim()}\n:::`
}

export function convertBlockquoteCallouts(markdown: string): string {
  const lines = markdown.split('\n')
  const output: string[] = []
  let index = 0
  let inFence = false
  while (index < lines.length) {
    const line = lines[index]!
    if (/^(?:```|~~~)/.test(line)) {
      inFence = !inFence
      output.push(line)
      index++
      continue
    }
    if (inFence || !line.startsWith('>')) {
      output.push(line)
      index++
      continue
    }
    const block: string[] = []
    while (index < lines.length && lines[index]!.startsWith('>')) {
      block.push(lines[index]!)
      index++
    }
    const callout = blockquoteToCallout(block)
    if (callout) {
      output.push(...callout.split('\n'))
    }
    else {
      output.push(...block)
    }
  }
  return output.join('\n')
}

function blockquoteToCallout(lines: string[]): string | null {
  const content = lines.map((line) => {
    const stripped = line.replace(/^>\s?/, '')
    return stripped
  })
  const first = content[0] ?? ''
  const bold = first.match(/^\*\*(Note|Tip|Important|Caution|Warning|Danger):?\*\*/i)
  if (bold) {
    const label = bold[1]!
    const remainder = first.slice(bold[0].length).trimStart()
    const body = [
      remainder,
      ...content.slice(1),
    ]
    return renderCallout(labelToCallout(label), body)
  }
  const alert = first.match(/^\[!(NOTE|TIP|IMPORTANT|CAUTION|WARNING|DANGER)\]/i)
  if (alert) {
    const label = alert[1]!
    const remainder = first.slice(alert[0].length).trimStart()
    const body = [
      remainder,
      ...content.slice(1),
    ]
    return renderCallout(labelToCallout(label, true), body)
  }
  return null
}

function labelToCallout(label: string, isAlert = false): Callout {
  const normalized = label.toLowerCase()
  if (normalized === 'tip') {
    return {
      type: 'tip',
      title: isAlert ? undefined : 'Tip',
    }
  }
  if (normalized === 'caution') {
    return { type: 'warning', title: 'Caution' }
  }
  if (normalized === 'warning') {
    return {
      type: 'warning',
      title: isAlert ? undefined : 'Warning',
    }
  }
  if (normalized === 'danger') {
    return {
      type: 'danger',
      title: isAlert ? undefined : 'Danger',
    }
  }
  if (normalized === 'important') {
    return {
      type: 'info',
      title: isAlert ? undefined : 'Important',
    }
  }
  return {
    type: 'info',
    title: isAlert ? undefined : 'Note',
  }
}

function renderCallout(callout: Callout, body: string[]): string {
  const cleaned = body.join('\n').replace(/^\n+|\n+$/g, '')
  const title = callout.title
    ? ` ${callout.title}`
    : ''
  return `::: ${callout.type}${title}\n${cleaned}\n:::`
}

function toTitleCase(value: string): string {
  return value
    .toLowerCase()
    .replace(/\b\w/g, char => char.toUpperCase())
}

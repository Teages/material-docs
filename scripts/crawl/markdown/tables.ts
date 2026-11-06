import type { Element, ElementContent, Root, RootContent } from 'hast'
import { visit } from 'unist-util-visit'

const INLINE_TAGS = new Set([
  'a',
  'abbr',
  'b',
  'code',
  'del',
  'em',
  'i',
  'img',
  'kbd',
  'mark',
  'q',
  's',
  'samp',
  'small',
  'span',
  'strong',
  'sub',
  'sup',
  'u',
  'var',
])

const BLOCK_TAGS = new Set([
  'p',
  'div',
  'section',
  'article',
  'header',
  'footer',
  'h1',
  'h2',
  'h3',
  'h4',
  'h5',
  'h6',
])

function br(): Element {
  return {
    type: 'element',
    tagName: 'br',
    properties: {},
    children: [],
  }
}

function isBr(node: ElementContent | undefined): boolean {
  return Boolean(node && node.type === 'element' && node.tagName === 'br')
}

export function normalizeTables(tree: Root): void {
  visit(tree, 'element', (node) => {
    if (node.tagName === 'table') {
      normalizeTable(node)
    }
  })
}

function normalizeTable(table: Element): void {
  const rows = tableRows(table)
  if (rows.length === 0) {
    return
  }
  const grid: Array<Array<CellData | undefined>> = []
  const occupied = new Set<string>()
  rows.forEach((row, rowIndex) => {
    let column = 0
    for (const cell of row.cells) {
      while (occupied.has(`${rowIndex},${column}`)) {
        column++
      }
      const rowspan = Math.max(1, Number(cell.properties?.rowSpan) || 1)
      const colspan = Math.max(1, Number(cell.properties?.colSpan) || 1)
      const content = flattenCell(cell.children)
      const header = cell.tagName === 'th'
      const align = cellAlignment(cell)
      for (let rowOffset = 0; rowOffset < rowspan; rowOffset++) {
        for (let columnOffset = 0; columnOffset < colspan; columnOffset++) {
          occupied.add(`${rowIndex + rowOffset},${column + columnOffset}`)
          grid[rowIndex + rowOffset] ??= []
          grid[rowIndex + rowOffset]![column + columnOffset] = {
            content: cloneInline(content),
            header,
            align,
          }
        }
      }
      column += colspan
    }
  })
  const maxColumns = Math.max(...grid.map(row => row.length), 1)
  for (const row of grid) {
    for (let index = 0; index < maxColumns; index++) {
      row[index] ??= { content: [], header: false }
    }
  }
  const headerRow = grid[0] ?? []
  const bodyRows = grid.slice(1)
  const thead: Element = {
    type: 'element',
    tagName: 'thead',
    properties: {},
    children: [
      {
        type: 'element',
        tagName: 'tr',
        properties: {},
        children: headerRow.map(cell => makeCell(cell, 'th')),
      },
    ],
  }
  const tbody: Element = {
    type: 'element',
    tagName: 'tbody',
    properties: {},
    children: bodyRows.map(row => ({
      type: 'element' as const,
      tagName: 'tr',
      properties: {},
      children: row.map(cell => makeCell(cell, 'td')),
    })),
  }
  table.properties = {}
  table.children = [thead, tbody]
}

interface CellData {
  content: ElementContent[]
  header: boolean
  align?: string
}

function makeCell(cell: CellData | undefined, tagName: 'th' | 'td'): Element {
  return {
    type: 'element',
    tagName,
    properties: cell?.align
      ? { align: cell.align }
      : {},
    children: cell?.content ?? [],
  }
}

function tableRows(table: Element): Array<{ cells: Element[], header: boolean }> {
  const rows: Array<{ cells: Element[], header: boolean }> = []
  const collect = (node: Element, header: boolean): void => {
    if (node.tagName === 'tr') {
      rows.push({
        header,
        cells: node.children.filter(
          (child): child is Element => child.type === 'element' && (child.tagName === 'td' || child.tagName === 'th'),
        ),
      })
      return
    }
    for (const child of node.children) {
      if (child.type === 'element') {
        collect(child, header || child.tagName === 'thead')
      }
    }
  }
  collect(table, false)
  return rows
}

function cellAlignment(cell: Element): string | undefined {
  const align = cell.properties?.align
  if (typeof align === 'string') {
    return align
  }
  const style = cell.properties?.style
  if (typeof style === 'string') {
    const match = style.match(/text-align\s*:\s*(left|center|right|justify)/i)
    return match?.[1]?.toLowerCase()
  }
  return undefined
}

export function flattenCell(nodes: ElementContent[]): ElementContent[] {
  const output: ElementContent[] = []
  const pushBreak = (): void => {
    if (output.length > 0 && !isBr(output.at(-1))) {
      output.push(br())
    }
  }
  const walk = (children: ElementContent[]): void => {
    for (const child of children) {
      if (child.type === 'text') {
        if (child.value.trim().length > 0) {
          output.push({
            type: 'text',
            value: child.value.replace(/\s+/g, ' '),
          })
        }
        continue
      }
      if (child.type !== 'element') {
        continue
      }
      const tag = child.tagName
      if (tag === 'br') {
        output.push(br())
        continue
      }
      if (BLOCK_TAGS.has(tag)) {
        const inner: ElementContent[] = []
        const before = output.length
        walk(child.children)
        inner.push(...output.splice(before))
        if (inner.length > 0) {
          pushBreak()
          output.push(...inner)
        }
        continue
      }
      if (tag === 'ul' || tag === 'ol') {
        const items = child.children.filter((item): item is Element => item.type === 'element' && item.tagName === 'li')
        for (const item of items) {
          const inner: ElementContent[] = []
          const before = output.length
          walk(item.children)
          inner.push(...output.splice(before))
          if (inner.length === 0) {
            continue
          }
          pushBreak()
          output.push({
            type: 'text',
            value: tag === 'ol'
              ? '· '
              : '• ',
          })
          output.push(...inner)
        }
        continue
      }
      if (tag === 'table') {
        const lines = tableRows(child).map(row => row.cells.map(cell => toPlainText(cell)).join(' / '))
        if (lines.length > 0) {
          pushBreak()
          output.push({
            type: 'text',
            value: lines.join(' / '),
          })
        }
        continue
      }
      if (INLINE_TAGS.has(tag) || !child.children) {
        output.push({
          ...child,
          properties: { ...child.properties },
          children: cloneInline(child.children),
        })
        continue
      }
      const before = output.length
      walk(child.children)
      if (output.length > before) {
        pushBreak()
      }
    }
  }
  walk(nodes)
  while (output.length > 0 && isBr(output[0])) {
    output.shift()
  }
  while (output.length > 0 && isBr(output.at(-1))) {
    output.pop()
  }
  return output
}

function cloneInline(nodes: ElementContent[]): ElementContent[] {
  return nodes.map((node) => {
    if (node.type === 'text') {
      return { ...node }
    }
    if (node.type === 'element') {
      return {
        ...node,
        properties: { ...node.properties },
        children: cloneInline(node.children),
      }
    }
    return node
  })
}

function toPlainText(node: Element): string {
  if (node.type !== 'element') {
    return ''
  }
  const parts: string[] = []
  for (const child of node.children) {
    if (child.type === 'text') {
      parts.push(child.value)
    }
    else if (child.type === 'element') {
      if (child.tagName === 'br') {
        parts.push(' ')
      }
      else {
        parts.push(toPlainText(child))
      }
    }
  }
  return parts.join('').replace(/\s+/g, ' ').trim()
}

export function isTableNode(node: RootContent): node is Element {
  return node.type === 'element' && node.tagName === 'table'
}

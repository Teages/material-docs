import type { Element, ElementContent, Root } from 'hast'
import type { BuildContext } from '../types.ts'
import { toString } from 'hast-util-to-string'
import rehypeParse from 'rehype-parse'
import rehypeRemark from 'rehype-remark'
import remarkGfm from 'remark-gfm'
import remarkStringify from 'remark-stringify'
import { unified } from 'unified'
import { absoluteUrl } from '../content.ts'
import { normalizeTables } from './tables.ts'

export interface HtmlMarkdownOptions {
  context: BuildContext
  currentFile: string
}

export function createHtmlProcessor(context: BuildContext, currentFile: string) {
  return unified()
    .use(rehypeParse, { fragment: true })
    .use(() => (tree: Root) => {
      transformHast(tree, context, currentFile)
      normalizeTables(tree)
    })
    .use(rehypeRemark, {
      handlers: {
        br: () => ({ type: 'html', value: '<br>' }),
      },
    })
    .use(remarkGfm)
    .use(remarkStringify, {
      bullet: '-',
      emphasis: '*',
      strong: '*',
      fences: true,
      rule: '-',
      listItemIndent: 'one',
      incrementListMarker: true,
    })
}

export type HtmlProcessor = ReturnType<typeof createHtmlProcessor>

export async function htmlToMarkdown(
  html: string | null | undefined,
  context: BuildContext,
  currentFile: string,
  processor?: ReturnType<typeof createHtmlProcessor>,
): Promise<string> {
  if (!html || html.trim().length === 0) {
    return ''
  }
  const activeProcessor = processor ?? createHtmlProcessor(context, currentFile)
  const result = await activeProcessor.process(html)
  return String(result).trim()
}

function transformHast(tree: Root, context: BuildContext, currentFile: string): void {
  walk(tree, context, currentFile)
}

function walk(parent: Root | Element, context: BuildContext, currentFile: string): void {
  const children = parent.children
  for (let index = 0; index < children.length; index++) {
    const child = children[index]
    if (child?.type !== 'element') {
      continue
    }
    const replacement = transformElement(child, context, currentFile)
    if (replacement === null) {
      children.splice(index, 1)
      index--
      continue
    }
    if (Array.isArray(replacement)) {
      children.splice(index, 1, ...replacement)
      index += replacement.length - 1
      continue
    }
    if (replacement !== child) {
      children[index] = replacement
      index--
      continue
    }
    walk(child, context, currentFile)
    removeEmptyChildren(child)
    if (child.tagName === 'li') {
      trimTrailingBreak(child)
      unwrapSingleParagraph(child)
      removeEmptyChildren(child)
    }
  }
}

function transformElement(element: Element, context: BuildContext, currentFile: string): Element | ElementContent[] | null {
  delete element.properties?.id
  if (element.tagName === 'app-froala-tooltip-element') {
    const href = stringProperty(element, 'link-url')
    const description = stringProperty(element, 'description')
    const rewritten = href
      ? context.rewriteHref(href, currentFile)
      : ''
    if (rewritten) {
      element.tagName = 'a'
      element.properties = {
        href: rewritten,
        ...(description
          ? { title: description }
          : {}),
      }
    }
    else {
      element.tagName = 'span'
      element.properties = {}
    }
    return element
  }
  if (element.tagName === 'span' && hasClass(element, 'inline-code')) {
    element.tagName = 'code'
    element.properties = {}
    element.children = [
      {
        type: 'text',
        value: toString(element),
      },
    ]
    return element
  }
  if (element.tagName === 'div' && hasClass(element, 'fr-banner')) {
    return bannerToBlockquote(element)
  }
  if (element.tagName === 'a') {
    const href = stringProperty(element, 'href')
    if (href) {
      const rewritten = context.rewriteHref(href, currentFile)
      if (!rewritten) {
        // Rejected target (e.g. an unsafe scheme): keep the text, drop the link.
        return element.children
      }
      element.properties = {
        ...element.properties,
        href: rewritten,
      }
    }
    return element
  }
  if (element.tagName === 'img') {
    const source = stringProperty(element, 'src')
    if (source) {
      element.properties = {
        ...element.properties,
        src: context.resolveMedia(absoluteUrl(source), currentFile),
      }
    }
    return element
  }
  return element
}

function bannerToBlockquote(element: Element): Element {
  const label = findClassText(element, 'fr-banner-label') || 'Note:'
  const description = findClass(element, 'fr-banner-description')
  const children: ElementContent[] = description
    ? flattenInlineContent(description.children)
    : flattenInlineContent(element.children)
  const paragraph: Element = {
    type: 'element',
    tagName: 'p',
    properties: {},
    children: [
      {
        type: 'element',
        tagName: 'strong',
        properties: {},
        children: [
          { type: 'text', value: label },
        ],
      },
      { type: 'text', value: ' ' },
      ...children,
    ],
  }
  return {
    type: 'element',
    tagName: 'blockquote',
    properties: {},
    children: [paragraph],
  }
}

function flattenInlineContent(nodes: ElementContent[]): ElementContent[] {
  const output: ElementContent[] = []
  for (const node of nodes) {
    if (node.type === 'text') {
      output.push({ type: 'text', value: node.value })
    }
    else if (node.type === 'element') {
      if (node.tagName === 'p' || node.tagName === 'div') {
        if (output.length > 0) {
          output.push({
            type: 'element',
            tagName: 'br',
            properties: {},
            children: [],
          })
        }
        output.push(...flattenInlineContent(node.children))
      }
      else if (node.tagName === 'br') {
        output.push({
          type: 'element',
          tagName: 'br',
          properties: {},
          children: [],
        })
      }
      else {
        output.push({
          ...node,
          properties: { ...node.properties },
          children: flattenInlineContent(node.children),
        })
      }
    }
  }
  return output
}

function findClass(element: Element, className: string): Element | null {
  if (hasClass(element, className)) {
    return element
  }
  for (const child of element.children) {
    if (child.type === 'element') {
      const found = findClass(child, className)
      if (found) {
        return found
      }
    }
  }
  return null
}

function findClassText(element: Element, className: string): string {
  const found = findClass(element, className)
  return found
    ? toString(found).trim()
    : ''
}

function hasClass(element: Element, className: string): boolean {
  const value = element.properties?.className
  if (Array.isArray(value)) {
    return value.map(String).includes(className)
  }
  return false
}

function stringProperty(element: Element, name: string): string {
  const value = element.properties?.[name]
  return typeof value === 'string'
    ? value.trim()
    : ''
}

function unwrapSingleParagraph(element: Element): void {
  const meaningful = element.children.filter(child => child.type === 'element' || (child.type === 'text' && child.value.trim().length > 0))
  if (meaningful.length === 1 && meaningful[0]?.type === 'element' && meaningful[0].tagName === 'p') {
    element.children = meaningful[0].children
  }
}

function trimTrailingBreak(element: Element): void {
  const last = element.children.at(-1)
  if (!last || last.type !== 'element') {
    return
  }
  if (last.tagName === 'br') {
    element.children.pop()
    const trailing = element.children.at(-1)
    if (trailing?.type === 'text' && trailing.value.trim() === '') {
      element.children.pop()
    }
    return
  }
  if (last.children.length > 0) {
    trimTrailingBreak(last)
  }
  const updated = element.children.at(-1)
  if (updated?.type === 'element' && updated.children.length === 0 && ['span', 'p'].includes(updated.tagName)) {
    element.children.pop()
  }
}

function removeEmptyChildren(element: Element): void {
  element.children = element.children.filter((child) => {
    if (child.type === 'element') {
      return !['span', 'p'].includes(child.tagName) || child.children.length > 0
    }
    return true
  })
}

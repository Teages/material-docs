import type { BuildContext, CarbonBlock, CarbonChunk, CarbonPage, CarbonSection, OutputTab } from '../types.ts'
import type { HtmlProcessor } from './html.ts'
import path from 'node:path'
import { stringify as yamlStringify } from 'yaml'
import { pageTitle, visibleBlocks } from '../content.ts'
import { renderResource } from '../dsdb.ts'
import { normalizeText } from '../text.ts'
import { htmlToMarkdown } from './html.ts'
import { escapeImageAlt, markdownLink } from './util.ts'
import { captionCallout, convertBlockquoteCallouts, wrapCallout } from './vitepress.ts'

export interface PageMarkdownInput {
  page: CarbonPage
  slug: string
  description: string
  section: CarbonSection
  tabs: OutputTab[]
  tab: OutputTab
  hasTabs: boolean
  isFirstTab: boolean
  currentFile: string
  processor: HtmlProcessor
}

export async function pageToMarkdown(input: PageMarkdownInput, context: BuildContext): Promise<string> {
  const { page, slug, description, section, tabs, tab, hasTabs, isFirstTab, currentFile, processor } = input
  const title = pageTitle(page)
  const frontmatter: Record<string, unknown> = {
    title,
    slug: tab.slug
      ? `${slug}/${tab.slug}`
      : slug,
    section: slug.split('/')[0] || 'home',
    source: tab.sourceUrl,
    updated: page.updatedTimestamp,
  }
  if (hasTabs) {
    frontmatter.tab = section.name
  }
  if (description) {
    frontmatter.description = description
  }
  if (page.headerImageUrl?.trim()) {
    frontmatter.header_image = context.resolveMedia(page.headerImageUrl.trim(), currentFile)
  }

  const parts: string[] = []
  parts.push(`# ${title}`)
  if (description) {
    parts.push(description)
  }
  if (hasTabs) {
    parts.push(renderTabNav(tabs, tab))
  }
  if (isFirstTab && page.headerImageUrl?.trim()) {
    const image = context.resolveMedia(page.headerImageUrl.trim(), currentFile)
    parts.push(`![${escapeImageAlt(title)}](${image})`)
  }

  for (const block of visibleBlocks(section)) {
    const blockMarkdown = await blockToMarkdown(block, page, tab, currentFile, processor, context)
    if (blockMarkdown) {
      const anchor = context.anchors.has(block.pageContentBlockCanonId)
        ? `<a id="${block.pageContentBlockCanonId}"></a>\n\n`
        : ''
      parts.push(`${anchor}${blockMarkdown}`)
    }
  }

  const body = convertBlockquoteCallouts(normalizeBlankLines(parts.join('\n\n')))
  const yaml = yamlStringify(frontmatter, { lineWidth: 0 }).trimEnd()
  return `---\n${yaml}\n---\n\n${body}\n`
}

async function blockToMarkdown(
  block: CarbonBlock,
  page: CarbonPage,
  tab: OutputTab,
  currentFile: string,
  processor: HtmlProcessor,
  context: BuildContext,
): Promise<string> {
  const parts: string[] = []
  if (block.title?.trim()) {
    parts.push(`## ${block.title.trim()}`)
  }
  for (const chunk of block.contentChunks) {
    const chunkMarkdown = await chunkToMarkdown(chunk, page, tab, currentFile, processor, context)
    if (chunkMarkdown) {
      parts.push(chunkMarkdown)
    }
  }
  return parts.join('\n\n').trim()
}

async function chunkToMarkdown(
  chunk: CarbonChunk,
  page: CarbonPage,
  tab: OutputTab,
  currentFile: string,
  processor: HtmlProcessor,
  context: BuildContext,
): Promise<string> {
  switch (chunk.contentChunkType) {
    case 'TEXT':
      return htmlToMarkdown(chunk.htmlValue, context, currentFile, processor)
    case 'IMAGE':
      return imageMarkdown(chunk, currentFile, processor, context)
    case 'VIDEO':
      return videoMarkdown(chunk, page, currentFile, processor, context)
    case 'RESOURCE':
      return resourceMarkdown(chunk, tab, currentFile, context)
    case 'SNIPPET':
      return snippetMarkdown(chunk)
    case 'EMPTY':
    case 'NULL':
      return ''
    case '':
      return chunk.htmlValue
        ? htmlToMarkdown(chunk.htmlValue, context, currentFile, processor)
        : ''
    default:
      if (chunk.htmlValue) {
        return htmlToMarkdown(chunk.htmlValue, context, currentFile, processor)
      }
      context.warnings.push(`Unsupported chunk type ${chunk.contentChunkType} (${chunk.pageContentChunkCanonId})`)
      return `<!-- unsupported content chunk: ${chunk.contentChunkType} -->`
  }
}

async function imageMarkdown(
  chunk: CarbonChunk,
  currentFile: string,
  processor: HtmlProcessor,
  context: BuildContext,
): Promise<string> {
  const source = chunk.imageUrl?.trim() || chunk.imageUrlFife?.trim()
  if (!source) {
    return ''
  }
  const local = context.resolveMedia(source, currentFile)
  const alt = escapeImageAlt(normalizeText(chunk.altText))
  let image = `![${alt}](${local})`
  const link = chunk.linkUrl?.trim()
  if (link) {
    const rewritten = context.rewriteHref(link, currentFile)
    if (rewritten) {
      image = `[${image}](${rewritten})`
    }
  }
  const callout = captionCallout(chunk)
  const caption = await captionMarkdown(chunk, currentFile, processor, context, !callout)
  const body = [image, caption].filter(Boolean).join('\n\n')
  return callout
    ? wrapCallout(callout, body)
    : body
}

async function videoMarkdown(
  chunk: CarbonChunk,
  page: CarbonPage,
  currentFile: string,
  processor: HtmlProcessor,
  context: BuildContext,
): Promise<string> {
  const source = chunk.videoUrl?.trim()
  if (!source) {
    return ''
  }
  const alt = chunk.altText?.trim() || `${pageTitle(page)} video`
  let video: string
  if (context.videos === 'skip') {
    video = markdownLink(`Video: ${alt}`, source)
  }
  else {
    const media = context.media.get(source)
    const target = context.videos === 'download' && media
      ? context.resolveMedia(source, currentFile)
      : source
    video = `<video controls src="${escapeAttribute(target)}" aria-label="${escapeAttribute(alt)}"></video>`
  }
  const callout = captionCallout(chunk)
  const caption = await captionMarkdown(chunk, currentFile, processor, context, !callout)
  const body = [video, caption].filter(Boolean).join('\n\n')
  return callout
    ? wrapCallout(callout, body)
    : body
}

async function captionMarkdown(
  chunk: CarbonChunk,
  currentFile: string,
  processor: HtmlProcessor,
  context: BuildContext,
  includeLabel = true,
): Promise<string> {
  const caption = await htmlToMarkdown(chunk.footer, context, currentFile, processor)
  if (!includeLabel) {
    return caption
  }
  const label = captionLabel(chunk)
  if (!label && !caption) {
    return ''
  }
  if (!label) {
    return caption
  }
  if (!caption) {
    return `**${label}**`
  }
  if (caption.includes('\n')) {
    return `**${label}**\n\n${caption}`
  }
  return `**${label}:** ${caption}`
}

function captionLabel(chunk: CarbonChunk): string {
  const modifier = chunk.captionModifier?.trim().toUpperCase()
  if (!modifier) {
    return ''
  }
  if (modifier === 'DO') {
    return 'Do'
  }
  if (modifier === 'DON\'T') {
    return 'Don\'t'
  }
  if (modifier === 'CAUTION') {
    return 'Caution'
  }
  return chunk.captionModifierCustomName?.trim() || toTitleCase(chunk.captionModifier!.trim())
}

async function resourceMarkdown(chunk: CarbonChunk, tab: OutputTab, currentFile: string, context: BuildContext): Promise<string> {
  const result = await renderResource(chunk, {
    carbonVersion: context.carbonVersion,
    sourceUrl: tab.sourceUrl,
    state: context.state,
    currentFile,
    tokenTableIds: context.tokenTableIds,
  })
  if (result.warning) {
    context.warnings.push(result.warning)
  }
  if (result.tokenRawTable) {
    context.tokenRawTables?.set(result.tokenRawTable.id, result.tokenRawTable)
  }
  if (result.tokenTable) {
    context.tokenTables?.set(result.tokenTable.id, result.tokenTable)
    const pages = context.tokenTablePages?.get(result.tokenTable.id) ?? new Set<string>()
    pages.add(currentFile)
    context.tokenTablePages?.set(result.tokenTable.id, pages)
  }
  return result.markdown.trim()
}

function snippetMarkdown(chunk: CarbonChunk): string {
  const code = chunk.snippetCode?.trim() || chunk.htmlValue?.trim()
  if (!code) {
    return ''
  }
  const language = chunk.snippetLanguage?.trim().toLowerCase() || ''
  const fence = code.includes('```')
    ? '````'
    : '```'
  return `${fence}${language}\n${code}\n${fence}`
}

export async function pageToRawHtml(input: PageMarkdownInput, context: BuildContext): Promise<string> {
  const { page, description, section, tab, currentFile } = input
  const title = pageTitle(page)
  const blocks: string[] = []
  for (const block of visibleBlocks(section)) {
    const chunks: string[] = []
    for (const chunk of block.contentChunks) {
      chunks.push(await rawChunkHtml(chunk, tab, currentFile, context))
    }
    blocks.push(`<section class="block" id="${block.pageContentBlockCanonId}">${block.title?.trim()
      ? `<h2>${escapeHtml(block.title)}</h2>`
      : ''}${chunks.join('\n')}</section>`)
  }
  return [
    '<!doctype html>',
    '<html lang="en">',
    '<head>',
    '<meta charset="utf-8">',
    `<title>${escapeHtml(title)} — ${escapeHtml(section.name)}</title>`,
    `<meta name="source" content="${escapeHtml(tab.sourceUrl)}">`,
    '<style>body{font-family:system-ui,sans-serif;max-width:960px;margin:2rem auto;padding:0 1rem;line-height:1.5}img,video{max-width:100%;height:auto}table{border-collapse:collapse}td,th{border:1px solid #ccc;padding:4px 8px}.block{margin:2rem 0}</style>',
    '</head>',
    '<body>',
    `<header><h1>${escapeHtml(title)}</h1>${description
      ? `<p>${escapeHtml(description)}</p>`
      : ''}${page.headerImageUrl
      ? `<img src="${escapeHtml(page.headerImageUrl)}" alt="">`
      : ''}</header>`,
    ...blocks,
    '</body>',
    '</html>',
  ].join('\n')
}

async function rawChunkHtml(chunk: CarbonChunk, tab: OutputTab, currentFile: string, context: BuildContext): Promise<string> {
  switch (chunk.contentChunkType) {
    case 'TEXT':
      return `<div class="text">${chunk.htmlValue ?? ''}</div>`
    case 'IMAGE': {
      const source = chunk.imageUrl || chunk.imageUrlFife
      if (!source) {
        return ''
      }
      const image = `<img src="${escapeHtml(source)}" alt="${escapeHtml(chunk.altText ?? '')}">`
      const linked = chunk.linkUrl
        ? `<a href="${escapeHtml(chunk.linkUrl)}">${image}</a>`
        : image
      return `<figure>${linked}${chunk.footer
        ? `<figcaption>${chunk.footer}</figcaption>`
        : ''}</figure>`
    }
    case 'VIDEO':
      return chunk.videoUrl
        ? `<video controls src="${escapeHtml(chunk.videoUrl)}" aria-label="${escapeHtml(chunk.altText ?? '')}"></video>${chunk.footer
          ? `<p class="caption">${chunk.footer}</p>`
          : ''}`
        : ''
    case 'RESOURCE': {
      const result = await renderResource(chunk, {
        carbonVersion: context.carbonVersion,
        sourceUrl: tab.sourceUrl,
        state: context.state,
        currentFile,
        tokenTableIds: context.tokenTableIds,
      })
      return `<div class="resource" data-type="${escapeHtml(chunk.libraryModuleType ?? '')}">${result.html}</div>`
    }
    case 'SNIPPET':
      return `<pre><code>${escapeHtml(chunk.snippetCode ?? '')}</code></pre>`
    case 'EMPTY':
    case 'NULL':
      return ''
    case '':
      return chunk.htmlValue
        ? `<div class="text">${chunk.htmlValue}</div>`
        : ''
    default:
      return `<!-- unsupported chunk: ${escapeHtml(chunk.contentChunkType)} -->`
  }
}

function renderTabNav(tabs: OutputTab[], current: OutputTab): string {
  return tabs
    .map((tab) => {
      const label = normalizeText(tab.label)
      return tab.file === current.file
        ? `**${label}**`
        : `[${label}](${path.basename(tab.file)})`
    })
    .join(' · ')
}

function normalizeBlankLines(value: string): string {
  return value
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
}

function escapeAttribute(value: string | number): string {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
}

function escapeHtml(value: string): string {
  return escapeAttribute(value).replaceAll('\'', '&#39;')
}

function toTitleCase(value: string): string {
  return value
    .toLowerCase()
    .replace(/\b\w/g, char => char.toUpperCase())
}

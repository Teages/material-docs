export function escapeTableCell(value: string): string {
  return value
    .replaceAll('\\', '\\\\')
    .replaceAll('|', '\\|')
    .replace(/\s*\n\s*/g, '<br>')
    .trim()
}

export function escapeMarkdownText(value: string): string {
  return value
    .replace(/([\\`*_[\]<>])/g, '\\$1')
    .replace(/\s+/g, ' ')
    .trim()
}

export function escapeLinkText(value: string): string {
  return value
    .replaceAll('\\', '\\\\')
    .replaceAll('[', '\\[')
    .replaceAll(']', '\\]')
    .replace(/\s+/g, ' ')
    .trim()
}

export function escapeImageAlt(value: string): string {
  return value
    .replaceAll('\\', '\\\\')
    .replaceAll('[', '\\[')
    .replaceAll(']', '\\]')
    .replace(/\s+/g, ' ')
    .trim()
}

export function markdownLink(label: string, url: string): string {
  if (!url) {
    return escapeMarkdownText(label)
  }
  const safeUrl = /[\s()<>]/.test(url)
    ? `<${url}>`
    : url
  return `[${escapeLinkText(label)}](${safeUrl})`
}

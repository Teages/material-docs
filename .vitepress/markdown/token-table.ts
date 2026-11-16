import { container } from '@mdit/plugin-container'

type MarkdownIt = Parameters<typeof container>[0]

export const TOKEN_TABLE_CONTAINER = 'token-table'

const ID_PATTERN = /^[\w-]+$/

/**
 * `::: token-table <id>` … `:::`
 *
 * The body stays plain Markdown (summary list + GFM relationship tables) so the
 * `.md` source is readable on its own; the container wraps it in `<TokenTable>`,
 * which renders the interactive viewer from `skills/material-design/tokens/tables/<id>.json` and
 * keeps the Markdown body as the no-JS / machine-readable fallback.
 */
export function tokenTablePlugin(md: MarkdownIt): void {
  md.use(container, {
    name: TOKEN_TABLE_CONTAINER,
    validate: params => parseTokenTableParams(params) !== null,
    openRenderer: (tokens, index) => {
      const id = parseTokenTableParams(tokens[index]!.info) ?? ''
      return `<TokenTable table-id="${md.utils.escapeHtml(id)}">\n`
    },
    closeRenderer: () => '</TokenTable>\n',
  })
}

export function parseTokenTableParams(params: string): string | null {
  const [name, id, ...rest] = params.trim().split(/\s+/)
  if (name !== TOKEN_TABLE_CONTAINER || !id || rest.length > 0 || !ID_PATTERN.test(id)) {
    return null
  }
  return id
}

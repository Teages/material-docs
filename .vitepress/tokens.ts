import type { SiteConfig } from 'vitepress'
import type { Plugin } from 'vite'
import { cp } from 'node:fs/promises'
import { createReadStream, statSync } from 'node:fs'
import path from 'node:path'

const MIME_TYPES: Record<string, string> = {
  '.json': 'application/json; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
}

/**
 * Serves `skills/material-design/tokens/` at `/tokens/*` in dev.
 *
 * The directory is outside VitePress's `srcDir`, so VitePress neither serves nor
 * copies it. The same URLs are written to `dist/` by `copyTokenData()`.
 */
export function serveTokenData(tokensDir: string): Plugin {
  return {
    name: 'material-docs:token-data',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use('/tokens', (request, response, next) => {
        let rawPath: string
        try {
          rawPath = decodeURIComponent((request.url ?? '').split('?')[0] ?? '')
        }
        catch {
          // Malformed percent-encoding: let Vite answer with its own 404.
          next()
          return
        }
        const file = path.resolve(tokensDir, `.${rawPath}`)
        if (!file.startsWith(`${tokensDir}${path.sep}`)) {
          next()
          return
        }
        try {
          if (!statSync(file).isFile()) {
            next()
            return
          }
        }
        catch {
          next()
          return
        }
        const type = MIME_TYPES[path.extname(file).toLowerCase()] ?? 'application/octet-stream'
        response.statusCode = 200
        response.setHeader('Content-Type', type)
        response.setHeader('Cache-Control', 'no-cache')
        if (request.method === 'HEAD') {
          response.end()
          return
        }
        createReadStream(file).pipe(response)
      })
    },
  }
}

/** Copies the token data into the build output so `/tokens/*` works in production. */
export async function copyTokenData(siteConfig: SiteConfig, tokensDir: string): Promise<void> {
  await cp(tokensDir, path.join(siteConfig.outDir, 'tokens'), { recursive: true })
}

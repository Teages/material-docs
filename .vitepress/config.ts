import { createReadStream, statSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitepress'
import type { Plugin } from 'vite'
import llmstxt from 'vitepress-plugin-llms'
import { captureBuildAssets, rewriteGeneratedMarkdown, serveMarkdownSources } from './llms.ts'
import { tokenTablePlugin } from './markdown/token-table.ts'
import { buildSidebar } from './sidebar.ts'
import { copyTokenData, serveTokenData } from './tokens.ts'

const repoRoot = fileURLToPath(new URL('../', import.meta.url))
const sitePublicDir = path.join(repoRoot, '.vitepress', 'public')
const skillAssetsDir = path.join(repoRoot, 'skills', 'material-design', 'assets')
const skillTokensDir = path.join(repoRoot, 'skills', 'material-design', 'tokens')

const MIME_TYPES: Record<string, string> = {
  '.avif': 'image/avif',
  '.gif': 'image/gif',
  '.jpeg': 'image/jpeg',
  '.jpg': 'image/jpeg',
  '.mov': 'video/quicktime',
  '.mp4': 'video/mp4',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.webm': 'video/webm',
  '.webp': 'image/webp',
}

function serveRootAssets(): Plugin {
  const assetsDir = skillAssetsDir
  return {
    name: 'serve-root-assets',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use('/assets', (request, response, next) => {
        let rawPath: string
        try {
          rawPath = decodeURIComponent((request.url ?? '').split('?')[0] ?? '')
        }
        catch {
          // Malformed percent-encoding: let Vite answer with its own 404.
          next()
          return
        }
        const file = path.resolve(assetsDir, `.${rawPath}`)
        if (!file.startsWith(`${assetsDir}${path.sep}`)) {
          next()
          return
        }
        try {
          const info = statSync(file)
          if (!info.isFile()) {
            next()
            return
          }
          response.setHeader('Content-Type', MIME_TYPES[path.extname(file).toLowerCase()] ?? 'application/octet-stream')
          response.setHeader('Content-Length', String(info.size))
          response.setHeader('Cache-Control', 'no-cache')
          createReadStream(file).pipe(response)
        }
        catch {
          next()
        }
      })
    },
  }
}

export default defineConfig({
  title: 'Material Design 3',
  description: 'An offline Markdown mirror of the Material Design 3 documentation.',
  lang: 'en-US',
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
  ],
  srcDir: 'skills/material-design/references',
  srcExclude: ['README.md'],
  // Extensionless page URLs (`/components/buttons/overview`). The build still
  // writes `overview.html`, so hosts that map `/foo` to `foo.html` (Netlify,
  // Cloudflare Pages, Vercel, `vitepress preview`) serve both forms.
  cleanUrls: true,
  markdown: {
    image: {
      lazyLoad: true,
    },
    config: (md) => {
      md.use(tokenTablePlugin)
    },
  },
  async buildEnd(siteConfig) {
    // `vitepress-plugin-llms` copies image URLs verbatim; point them at the
    // hashed assets Vite emitted so the raw Markdown works offline too.
    await rewriteGeneratedMarkdown(siteConfig)
    // `tokens/` lives outside `srcDir`, so publish it explicitly.
    await copyTokenData(siteConfig, skillTokensDir)
  },
  vite: {
    publicDir: sitePublicDir,
    plugins: [
      serveMarkdownSources(),
      llmstxt({
        // The site excludes README.md too; the hidden hint is redundant here.
        ignoreFiles: ['README.md'],
        injectLLMHint: false,
        // Keep `<video>` embeds and `<br>` line breaks: the crawl keeps videos
        // as links to the source site, so stripping HTML would drop them.
        stripHTML: false,
      }),
      serveRootAssets(),
      serveTokenData(skillTokensDir),
      captureBuildAssets(),
    ],
    build: {
      assetsInlineLimit: 0,
      chunkSizeWarningLimit: 1000,
    },
    server: {
      fs: {
        allow: [repoRoot],
      },
      watch: {
        ignored: ['**/cache/**', '**/.tmp/**', '**/.vitepress/cache/**', '**/.vitepress/dist/**'],
      },
    },
  },
  themeConfig: {
    logo: {
      light: '/logo-light.svg',
      dark: '/logo-dark.svg',
      alt: 'Material Design 3',
    },
    nav: [
      { text: 'Foundations', link: '/foundations' },
      { text: 'Styles', link: '/styles' },
      { text: 'Components', link: '/components' },
      { text: 'Develop', link: '/develop' },
      { text: 'Blog', link: 'https://m3.material.io/blog' },
    ],
    sidebar: buildSidebar(),
    search: {
      provider: 'local',
    },
    outline: {
      level: [2, 3],
      label: 'On this page',
    },
    docFooter: {
      prev: 'Previous',
      next: 'Next',
    },
    footer: {
      message: 'Unofficial offline mirror. Content © Google, licensed under CC BY 4.0.',
      copyright: 'Material Design is a trademark of Google LLC.',
    },
  },
})

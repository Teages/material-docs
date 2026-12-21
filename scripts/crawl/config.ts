import path from 'node:path'
import { fileURLToPath } from 'node:url'

export const SITE = 'https://m3.material.io'
export const USER_AGENT = 'material-docs-crawler/0.1 (offline reference mirror; https://github.com/Teages/material-docs)'

export const ROOT = path.resolve(fileURLToPath(new URL('../..', import.meta.url)))

const SKILL = path.join(ROOT, 'skills', 'material-design')
const IMPLEMENTATION = path.join(ROOT, 'skills', 'material-implementation')

/**
 * The AndroidX snapshot the `material-implementation` skill vendors. Bump `ref`
 * by running `pnpm crawl source --ref=<sha>` and committing the result: the
 * generated Markdown, `snapshot.json`, and the vendored tree move together.
 */
export const UPSTREAM_SOURCE = {
  repository: 'androidx/androidx',
  ref: 'f8cc0e8d7ded801cd5a85bbd527eeb80f5944e13',
  license: 'Apache-2.0',
  licenses: ['LICENSE.txt'],
  trees: [
    {
      dest: 'androidx-material3',
      path: 'compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3',
    },
    {
      dest: 'androidx-graphics-shapes',
      path: 'graphics/graphics-shapes/src/commonMain/kotlin/androidx/graphics/shapes',
    },
  ],
} as const

export const PATHS = {
  root: ROOT,
  cache: path.join(ROOT, 'cache'),
  content: path.join(ROOT, 'cache', 'content'),
  dsdb: path.join(ROOT, 'cache', 'dsdb'),
  mediaCache: path.join(ROOT, 'cache', 'media'),
  htmlCache: path.join(ROOT, 'cache', 'html'),
  manifest: path.join(ROOT, 'cache', 'manifest.json'),
  state: path.join(ROOT, 'cache', 'state.json'),
  mediaManifest: path.join(ROOT, 'cache', 'media-manifest.json'),
  skill: SKILL,
  docs: path.join(SKILL, 'references'),
  tokenData: path.join(SKILL, 'tokens', 'data'),
  tokenRaw: path.join(SKILL, 'tokens', 'raws'),
  tokenIndex: path.join(SKILL, 'tokens', 'index.json'),
  tokenReadme: path.join(SKILL, 'tokens', 'README.md'),
  tokenCleanup: path.join(SKILL, 'tokens', 'cleanup.json'),
  tokenLegacyMap: path.join(SKILL, 'tokens', 'legacy-map.json'),
  assets: path.join(SKILL, 'assets'),
  images: path.join(SKILL, 'assets', 'images'),
  videos: path.join(SKILL, 'assets', 'videos'),
  meta: path.join(ROOT, 'meta'),
  outputManifest: path.join(ROOT, 'meta', 'pages.json'),
  assetManifest: path.join(SKILL, 'assets', 'manifest.json'),
  implementation: IMPLEMENTATION,
  sourceTree: path.join(IMPLEMENTATION, 'source'),
  sourceIndex: path.join(IMPLEMENTATION, 'INDEX.md'),
  sourceCache: path.join(ROOT, 'cache', 'source'),
  sourceManifest: path.join(IMPLEMENTATION, 'snapshot.json'),
  pageManifest: path.join(ROOT, 'meta', 'pages.json'),
}

/** `assets/images/...` is relative to the skill directory, which is the copy unit. */
export function absoluteAsset(assetPath: string): string {
  return path.join(PATHS.skill, assetPath)
}

export function repoRelative(file: string): string {
  return path.relative(PATHS.root, file).split(path.sep).join('/')
}

export function publicUrl(slug: string): string {
  return slug
    ? `${SITE}/${slug}`
    : `${SITE}/`
}

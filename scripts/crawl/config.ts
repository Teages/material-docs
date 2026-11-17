import path from 'node:path'
import { fileURLToPath } from 'node:url'

export const SITE = 'https://m3.material.io'
export const USER_AGENT = 'material-docs-crawler/0.1 (offline reference mirror; contact: local)'

export const ROOT = path.resolve(fileURLToPath(new URL('../..', import.meta.url)))

const SKILL = path.join(ROOT, 'skills', 'material-design')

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

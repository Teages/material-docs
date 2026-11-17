import type { TokenTableData } from './tokens.ts'

export interface CarbonRouteTab {
  label: string
  icon?: string
}

export interface CarbonRoute {
  slug: string
  exportedCarbonFileId: string | null
  carbonPath?: string
  alternateSlugs?: string[]
  tabs?: CarbonRouteTab[]
  description?: string
  metadata?: {
    share_title?: string
    share_description?: string
    share_image?: string
    keywords?: string
    meta_robots?: string | null
  }
}

export interface CarbonManifest {
  fetchedAt: string
  site: string
  mainScript: string
  carbonVersion: string
  dataModuleVersion: string
  routes: CarbonRoute[]
  blogRoutes: CarbonRoute[]
  sitemapUrls: string[]
  sitemapImageUrls: string[]
}

export interface CarbonChunk {
  pageContentChunkId: string
  pageContentChunkCanonId: string
  contentChunkType: string
  htmlValue: string | null
  footer: string | null
  imageUrl: string | null
  imageUrlFife: string | null
  imageHeight: string | null
  imageWidth: string | null
  altText: string | null
  videoUrl: string | null
  videoHeight: string | null
  videoWidth: string | null
  codeUrl: string | null
  prototypeUrl: string | null
  resourceName: string | null
  libraryModuleType: string | null
  moduleConfigurationOverrides: Record<string, unknown> | null
  crbHeight: number | null
  linkUrl: string | null
  openLinkUrlInNewWindow: boolean
  showBorderAroundMedia: boolean
  useSolidBackgroundOnMedia: boolean
  isControl: boolean
  captionModifier: string | null
  captionModifierCustomName: string | null
  autoplayVideo: boolean
  flex: number | null
  snippetCode?: string | null
  snippetLanguage?: string | null
  snippetLineNumbers?: boolean | null
  updatedTimestamp?: string | null
}

export interface CarbonBlock {
  pageContentBlockId: string
  pageContentBlockCanonId: string
  isHidden: boolean
  isSqueezed: boolean
  title: string | null
  pageSectionId: string
  pageSectionCanonId: string
  contentChunks: CarbonChunk[]
  authors?: unknown[]
  isCardRow?: boolean
}

export interface CarbonSection {
  pageSectionId: string
  pageSectionCanonId: string
  name: string
  position: number
  pageId: string
  pageCanonId: string
  isVisible: boolean
  contentBlocks: CarbonBlock[]
}

export interface CarbonPage {
  pageId: string
  pageCanonId: string
  title: string
  slug: string
  headerTitle: string | null
  description: string | null
  headerAlignment: string
  isDescriptionVisible: boolean
  updatedTimestamp: string
  headerImageUrl: string | null
  sections: CarbonSection[]
}

export interface SitemapEntry {
  url: string
  lastmod?: string
}

export interface DsdbConnection {
  name?: string
  displayName?: string
  resourceType?: string
  resourceUrl?: string
  status?: string
  orderInComponent?: number
}

export interface DsdbResource {
  name?: string
  displayName?: string
  state?: string
  definition?: string
  componentImage?: { imageUrl?: string }
  tokenData?: unknown[]
  connections?: DsdbConnection[]
}

export interface MediaEntry {
  source: string
  path: string
  sha256: string
  bytes: number
  kind: 'image' | 'video'
  ext: string
}

export interface MediaPlan {
  entries: Map<string, MediaEntry>
  warnings: string[]
}

export interface OutputTab {
  label: string
  slug: string
  file: string
  sourceUrl: string
}

export interface OutputPage {
  slug: string
  carbonPath: string | null
  fileId: string
  title: string
  headerTitle: string
  description: string
  section: string
  sourceUrl: string
  updated: string
  pageCanonId: string
  headerImage: string | null
  tabs: OutputTab[]
  files: string[]
  hidden: boolean
}

export interface OutputManifest {
  site: string
  carbonVersion: string
  dataModuleVersion: string
  pages: OutputPage[]
}

export interface HttpStateEntry {
  etag?: string
  lastModified?: string
  sha256?: string
  fetchedAt: string
}

export interface CacheState {
  http: Record<string, HttpStateEntry>
  media: Record<string, { sha256: string, ext: string, bytes: number, fetchedAt: string }>
}

export interface BuildContext {
  site: string
  root: string
  docsDir: string
  assetsDir: string
  carbonVersion: string
  state: CacheState
  linkMap: Map<string, string>
  anchors: Set<string>
  media: Map<string, MediaEntry>
  videos: 'link' | 'download' | 'skip'
  warnings: string[]
  brokenLinks: Set<string>
  /** Cleaned token tables, keyed by table id. */
  tokenTables?: Map<string, TokenTableData>
  /** Token tables as published upstream, keyed by table id. */
  tokenRawTables?: Map<string, TokenTableData>
  /** Markdown pages that embed each token table, keyed by table id. */
  tokenTablePages?: Map<string, Set<string>>
  /** Table ids planned per `tokenTableKey(sourceUrl, chunk)`. */
  tokenTableIds?: Map<string, string>
  rewriteHref: (href: string, currentFile: string) => string
  resolveMedia: (source: string, currentFile: string) => string
}

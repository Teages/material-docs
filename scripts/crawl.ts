import type { RunOptions } from './crawl/build.ts'
import process from 'node:process'
import { parseArgs } from 'node:util'
import { fetchPages, loadManifest, rebuild, selectRoutes, sync } from './crawl/build.ts'
import { discover } from './crawl/discover.ts'
import { vendorSource } from './crawl/source.ts'

const HELP = `material-docs crawler

Usage:
  pnpm crawl [sync] [options]
  pnpm crawl discover
  pnpm crawl fetch [options]
  pnpm crawl build [options]
  pnpm crawl source [options]

Commands:
  sync       Discover the site, fetch content/media, then build markdown (default)
  discover   Fetch the Angular manifest and sitemap into cache/manifest.json
  fetch      Fetch page JSON into cache/ (status tables are fetched during build)
  build      Rebuild markdown from the local cache (no discovery)
  source     Vendor the pinned AndroidX source into skills/material-implementation/

Options:
  --only=<slugs>       Comma-separated route slugs, prefixes, or glob patterns
  --no-media           Do not download images; keep remote URLs in markdown
  --videos=<mode>      link (default) | download | skip
  --concurrency=<n>    Parallel requests (default: 4)
  --force              Re-download content/media even when cached
  --prune              Remove generated docs/assets that are no longer referenced
  --dry-run            Convert without writing files
  --ref=<sha>          Source snapshot commit (default: the pin in scripts/crawl/config.ts)
  -h, --help           Show this help
`

interface CliOptions {
  command: string
  only: string[]
  media: boolean
  videos: 'link' | 'download' | 'skip'
  concurrency: number
  force: boolean
  prune: boolean
  dryRun: boolean
  ref: string | undefined
}

async function main(): Promise<void> {
  const { values, positionals } = parseArgs({
    args: process.argv.slice(2),
    allowPositionals: true,
    allowNegative: true,
    options: {
      'only': { type: 'string' },
      'media': { type: 'boolean', default: true },
      'videos': { type: 'string', default: 'link' },
      'concurrency': { type: 'string', default: '4' },
      'force': { type: 'boolean', default: false },
      'prune': { type: 'boolean', default: false },
      'dry-run': { type: 'boolean', default: false },
      'ref': { type: 'string' },
      'help': { type: 'boolean', short: 'h', default: false },
    },
  })
  if (values.help) {
    console.log(HELP)
    return
  }
  const videos = values.videos as CliOptions['videos']
  if (!['link', 'download', 'skip'].includes(videos)) {
    throw new Error(`Invalid --videos value: ${values.videos}`)
  }
  const concurrency = Number.parseInt(values.concurrency ?? '4', 10)
  if (!Number.isFinite(concurrency) || concurrency < 1) {
    throw new Error(`Invalid --concurrency value: ${values.concurrency}`)
  }
  const options: CliOptions = {
    command: positionals[0] ?? 'sync',
    only: (values.only ?? '').split(',').map(value => value.trim()).filter(Boolean),
    media: values.media !== false,
    videos,
    concurrency,
    force: values.force === true,
    prune: values.prune === true,
    dryRun: values['dry-run'] === true,
    ref: values.ref,
  }
  const runOptions: RunOptions = {
    only: options.only,
    media: options.media,
    videos: options.videos,
    concurrency: options.concurrency,
    force: options.force,
    prune: options.prune,
    dryRun: options.dryRun,
    onLog: message => console.log(message),
  }

  switch (options.command) {
    case 'sync': {
      await sync(runOptions)
      break
    }
    case 'discover': {
      const manifest = await discover()
      console.log(`discovered ${manifest.routes.length} routes (carbonVersion=${manifest.carbonVersion}, dataModuleVersion=${manifest.dataModuleVersion})`)
      break
    }
    case 'fetch': {
      const manifest = await discover()
      const routes = selectRoutes(manifest.routes, options.only)
      console.log(`discover: ${manifest.routes.length} routes, ${routes.length} selected, carbonVersion=${manifest.carbonVersion}`)
      const pages = await fetchPages(routes, manifest, {
        concurrency: options.concurrency,
        onLog: message => console.log(message),
        force: options.force,
      })
      console.log(`fetched ${pages.length} pages into cache/content/${manifest.carbonVersion}/`)
      break
    }
    case 'build': {
      await loadManifest()
      await rebuild(runOptions)
      break
    }
    case 'source': {
      await vendorSource({
        ref: options.ref,
        force: options.force,
        dryRun: options.dryRun,
        onLog: message => console.log(message),
      })
      break
    }
    default:
      console.error(`Unknown command: ${options.command}\n`)
      console.log(HELP)
      process.exitCode = 2
  }
}

if (import.meta.main) {
  main().catch((error) => {
    console.error(error instanceof Error
      ? error.stack ?? error.message
      : error)
    process.exitCode = 1
  })
}

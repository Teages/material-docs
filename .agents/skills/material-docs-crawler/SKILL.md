---
name: material-docs-crawler
description: Maintain and operate the Material Design 3 offline mirror in this repository. Use when refreshing m3.material.io content, changing crawl/convert/link/media logic, regenerating token tables or VitePress docs, or debugging generated Markdown and links.
license: Apache-2.0 OR CC-BY-4.0
compatibility: Node.js >=24, pnpm, network access to m3.material.io for refreshes
---

# Material Design 3 mirror crawler

This repository mirrors m3.material.io into committed Markdown, images, and VitePress data. Read `references/pipeline.md` before changing the crawler or converter; it contains the API details, cache layout, token-normalization rules, and known limitations.

## Repository map

- `scripts/crawl.ts` — CLI (`sync`, `discover`, `fetch`, `build`)
- `scripts/crawl/` — discovery, HTTP cache, media, DSDB/token normalization, Markdown conversion
- `skills/material-design/` — external skill. `SKILL.md` is handwritten. `references/` is the only generated Markdown and the VitePress source. `tokens/` holds the committed token data (`data/<id>.json` cleaned, `raws/<id>.json` as published, `index.json`, `README.md`, `cleanup.json`). `assets/` is committed WebP, including animated WebP, beside `references/`
- `skills/material-implementation/` — external skill. `SKILL.md` and `ATTRIBUTION.md` are handwritten; `source/` is the vendored AndroidX Material3 + `androidx.graphics.shapes` Kotlin tree, `INDEX.md` and `snapshot.json` are generated, and `scripts/crawl/source-map.ts` is the hand-written page → file mapping
- `.vitepress/` — VitePress config, sidebar, and theme. `.vitepress/tokens.ts` serves/publishes `skills/material-design/tokens/`
- `meta/pages.json` — page/tab/source mapping; `meta/broken-links.json` — link check
- `cache/` — ignored raw JSON and original media
- `.agents/skills/material-docs-crawler/references/pipeline.md` — full pipeline design

## Commands

```bash
pnpm crawl                 # full sync: discover, fetch, download media, build docs
pnpm crawl build           # rebuild skill references from cache only
pnpm crawl --only=components/buttons
pnpm crawl --no-media       # keep remote image URLs
pnpm crawl --prune          # remove unreferenced references and assets on full runs
pnpm crawl source           # vendor/refresh the pinned AndroidX source (cache-first)
pnpm docs:dev               # VitePress dev preview
pnpm docs:build             # production build
pnpm docs:preview           # preview built site
pnpm test
pnpm lint
pnpm exec tsc --noEmit
```

## Non-negotiable rules

- **Never commit `cache/`.** Raw CMS/DSDB JSON, media originals, aggregated HTML, and `.vitepress/cache|dist` are regenerable and ignored.
- m3.material.io is an Angular SPA. Do not scrape rendered page HTML; the source is the Carbon CMS JSON endpoint discovered from `main.<hash>.js`.
- **Do not invent token values.** Missing, empty, or `undefined` values must remain explicit `Unresolved` with the alias chain preserved.
- Keep generated data deterministic: no timestamps in Markdown or token JSON, sort/order explicitly.
- Use `pnpm` and the existing `.ts` import style. VitePress is pinned to `2.0.0-alpha.21`.
- Preserve the dual license: `Apache-2.0 OR CC-BY-4.0`. New third-party assets need compatible terms; see `LICENSE` and `skills/material-design/references/ATTRIBUTION.md`.
- Generated Markdown stays inside `skills/material-design/`. Page bodies use file-relative links. Site routes stay in the VitePress sidebar and in `references/index.md`.
- **Never hand-edit `skills/material-implementation/source/`.** It mirrors one upstream commit; change the pin in `scripts/crawl/config.ts` and rerun `pnpm crawl source`. A mapping entry that no longer resolves is an upstream rename: fix `scripts/crawl/source-map.ts`.
- Do not commit or push unless the user asks.

## Workflows

### Refresh the mirrored content

1. Run `pnpm crawl`. If discovery fails, the site bundle structure changed; update `scripts/crawl/discover.ts` and its tests instead of adding fragile regexes.
2. Inspect `meta/broken-links.json`. It should normally be `[]`.
3. Run `pnpm docs:build`, then check a component page, a token-table page, and the VitePress sidebar.
4. If token modules changed, verify `skills/material-design/tokens/data/`, `tokens/raws/`, `tokens/cleanup.json`, `tokens/index.json`, and the generated `::: token-table` blocks.

### Change HTML → Markdown conversion

- Main files: `scripts/crawl/markdown/html.ts`, `tables.ts`, `page.ts`, `vitepress.ts`.
- Add a focused case to `tests/crawl/html.test.ts` or `page.test.ts`.
- Convert one representative page with `pnpm crawl build --only=<slug>` and inspect both the Markdown and built VitePress page.
- `--no-media` intentionally replaces local image paths with remote URLs; do not run it before committing unless that is the intended output.

### Change token tables

- Data fetch/normalization: `scripts/crawl/dsdb.ts`, `scripts/crawl/tokens.ts`.
- Markdown representation: `scripts/crawl/markdown/tokens.ts`.
- VitePress rendering: `.vitepress/markdown/token-table.ts`, `.vitepress/theme/components/TokenTable.vue` (imports `tokens/raws/*.json`), `.vitepress/tokens.ts` (serves/copies the directory).
- Run `pnpm crawl build` (full) so all 60 tables/data files are regenerated, then `pnpm docs:build`.
- Check aliases, contexts, shape/composite motion values, and that every `.md` table remains readable without Vue.
- Do not edit generated token JSON by hand; change the normalizer and rebuild.

### Change sidebar or theme

- Sidebar data: `.vitepress/sidebar.ts`; theme: `.vitepress/theme/`.
- Component categories come from the original m3 navigation tree and are intentionally hardcoded. Add a fallback for new pages rather than losing them.
- Multi-tab pages keep hidden tab children for active-route matching; CSS hides them. Do not display Overview/Specs/Guidelines/Accessibility as sidebar nodes.
- Only the active page's ancestor chain should be expanded.

### Add a new data module or endpoint

1. Extend the resource-key mapping in `scripts/crawl/dsdb.ts`.
2. Normalize it into a deterministic structure in `scripts/crawl/tokens.ts`.
3. Emit a Markdown fallback before the visual component; never make Vue/JSON the only representation.
4. Add tests for missing/undefined values and add the new data to the committed VitePress data if needed.

### Human-in-the-loop files

- Handwritten, never generated: `skills/material-design/SKILL.md`, `skills/material-implementation/SKILL.md`, `skills/material-implementation/ATTRIBUTION.md`, `scripts/crawl/source-map.ts`.
- `skills/material-implementation/snapshot.json`, `skills/material-implementation/INDEX.md`, and every file under `skills/material-implementation/source/` come from `pnpm crawl source`.

### Refresh the vendored implementation source

1. Pick the commit (`git log` on the upstream repository, or a release tag).
2. `pnpm crawl source --ref=<sha> --dry-run` to see the tree sizes, then `pnpm crawl source --ref=<sha>`.
3. Update `UPSTREAM_SOURCE.ref` in `scripts/crawl/config.ts` so the snapshot stays reproducible, and rerun `pnpm crawl source`.
4. Review the diff: a renamed component or token breaks `renderIndex` through `SOURCE_FILES`; fix the mapping instead of deleting the entry.
5. `pnpm test`, then commit `source/`, `INDEX.md`, and `snapshot.json` together.

## Validation checklist

```bash
pnpm test
pnpm lint
pnpm exec tsc --noEmit
pnpm docs:build
```

Also check:

- `meta/broken-links.json` has no unexpected entries.
- No `cache/` or `.vitepress/dist` files are staged.
- Every `::: token-table <id>` has a matching JSON file and no generated table is orphaned.
- Relative image/link targets exist.
- A clean VitePress build does not need the 174 MB raw token cache because normalized JSON is committed.

## Common pitfalls

- `--only` preserves `skills/material-design/references/README.md`, `references/index.md`, and `meta/pages.json`; it is not a full publication build.
- The Carbon JSON endpoint does not return ETags, so a full sync refetches the 86 page JSONs; media/token raw files are cache-first.
- Raw token modules are 5–20 MB each. Fetching all of them is expected on a full build, but do not commit them.
- The VitePress custom container is not CommonMark; `skills/material-design/references/README.md` is GitHub-oriented and excluded from the VitePress build.
- The source page footer/license says Material 3 content and imagery are available under Apache 2.0 or CC BY 4.0; keep attribution and change notes current.

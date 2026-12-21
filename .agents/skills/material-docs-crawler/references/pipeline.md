# Crawl and conversion pipeline

This document records the mirror's crawl flow, cache strategy, Markdown conversion rules, and future extension points. The goal is not to "save web pages", but to produce **readable, diffable, offline-referenceable** Markdown documents.

## 1. Understand the site first

m3.material.io is not a static site; it is an Angular SPA:

```html
<body>
  <mio-root></mio-root>
  <noscript>This website requires JavaScript.</noscript>
  <script src="/static/angular/main.<hash>.js" type="module"></script>
</body>
```

A direct request for a page's HTML returns only that shell and `<title>`. The body is rendered by the frontend after it requests content from the Carbon CMS. This project therefore uses **CMS JSON as the content source**, not the rendered DOM.

### 1.1 Discovering data sources

The crawl starts from the home page and Angular's `main.<hash>.js`:

1. `GET https://m3.material.io/` → find `main.<hash>.js` in `<script src>`
2. `GET main.<hash>.js` → extract:
   - `environment.carbonVersion` (currently `2026-12-17_12-20-16`)
   - `environment.dataModuleVersion`
   - page route array: `[{"slug":"components/buttons","exportedCarbonFileId":"...","carbonPath":"m3/pages/common-buttons","tabs":[...]}]`
   - route metadata JSON (`description` / `share_title` / `share_image` / `keywords` in `JSON.parse('[...]')`)
3. `GET /sitemap.xml` → use the sitemap URLs as a coverage check and confirm the kebab-case tab URLs (for example `Large & extra-large` → `large-extra-large`)

> The route list and metadata are JSON literals inside the frontend bundle. `scripts/crawl/discover.ts` extracts them with a bracket- and string-aware scanner rather than fragile regex truncation. This is the most likely point to break when the site changes; the command fails loudly instead of silently producing empty documents.

### 1.2 Page content API

Every page with content has an `exportedCarbonFileId` in the route table:

```text
GET https://m3.material.io/_dsm/content/m3/{carbonVersion}/{fileId}
```

Response shape (excerpt):

```text
{
  "pageId": "...",
  "pageCanonId": "...",
  "title": "Buttons",
  "slug": "common-buttons",          // Carbon-internal slug, not the public URL
  "headerTitle": "Buttons",
  "description": "...",
  "updatedTimestamp": "2026-07-24T06:19:49.216Z",
  "headerImageUrl": "https://firebasestorage.googleapis.com/...",
  "sections": [{
    "name": "Overview",              // one-to-one with route tabs[].label
    "position": 0,
    "isVisible": true,
    "contentBlocks": [{
      "pageContentBlockCanonId": "uuid",  // inline anchor target
      "isHidden": false,
      "title": null,
      "contentChunks": [{
        "contentChunkType": "TEXT | IMAGE | VIDEO | RESOURCE | EMPTY | NULL",
        "htmlValue": "<h2>...</h2><p>...</p>", // raw HTML for TEXT
        "imageUrl": "https://firebasestorage.googleapis.com/...", // original image
        "footer": "<ol>...</ol>",       // image/video caption
        "altText": "...",
        "captionModifier": "DO | DON'T | CAUTION | null",
        "linkUrl": "...",               // image click-through link
        "videoUrl": "...",
        "resourceName": "designSystems/.../components/...",
        "libraryModuleType": "STATUS_TABLE | TOKEN_TABLE | TYPOGRAPHY",
        "moduleConfigurationOverrides": { "tokenSets": [...], "contextTags": [...] }
      }]
    }]
  }]
}
```

Key facts:

- **`sections` are tabs.** Visible sections match the route `tabs` labels exactly; hidden sections (such as the XR tabs on some components) are not emitted.
- All tabs of a page come from the same JSON, not four separate endpoints.
- `slug` is the Carbon-internal slug (`common-buttons`); the public URL is `components/buttons`. Conversion uses the route-table `slug`.
- `htmlValue` contains the actual original HTML fragment, so caching the JSON also caches the original HTML.
- Hidden content is represented by `section.isVisible === false` and `block.isHidden === true`; both must be filtered out.

### 1.3 DSDB data modules

The "Availability & resources" tables and token tables in Specs / Overview come from another endpoint:

```text
GET https://m3.material.io/_dsm/data/dsdb-m3/{carbonVersion}/{resourceKey}
```

The `resourceKey` rules are:

| `libraryModuleType` | Example `resourceName` | Request key |
| --- | --- | --- |
| `STATUS_TABLE` | `designSystems/030656e0a1083ef1/components/4c66f2c4b2f2cb18` | `designSystems_030656e0a1083ef1_components_4c66f2c4b2f2cb18` |
| `TOKEN_TABLE` | `designSystems/20543ce18892f7d9/components/1c4257f8804f9478` | `TOKEN_TABLE.1c4257f8804f9478` |
| `TYPOGRAPHY` | `designSystems/20543ce18892f7d9` | `TYPOGRAPHY.20543ce18892f7d9` |

Note: status-table URLs have **no** `STATUS_TABLE.` prefix; other modules do. Status tables are small (a few KB) and are fetched and converted to GFM tables. Token-table files are multi-megabyte design-system dumps (the largest are about 24 MB; Buttons is about 20 MB, Typography about 8 MB). They are downloaded on demand only when a visible tab references them; conversion is described in 4.5.

## 2. Cache strategy (raw layer)

All raw data lives under `cache/`, which is ignored by `.gitignore` and never committed:

```text
cache/
  manifest.json                  # carbonVersion, routes, tabs, sitemap, metadata
  sitemap.json
  content/<carbonVersion>/
    <fileId>.json                # page CMS JSON (including htmlValue)
  dsdb/<carbonVersion>/
    <resourceKey>.json           # status tables, TOKEN_TABLE.*, TYPOGRAPHY.*, etc. (raw JSON)
  html/<slug>/<tab>.html         # aggregated HTML snapshot per tab (debugging)
  media/<sha256>.<ext>           # original image/video
  state.json                     # ETag, Last-Modified, media sha/size, fetch time
```

Why `cache/html/` exists:

- The site has no SSR HTML, but `htmlValue` plus images, videos, and resource modules form the equivalent of the final body HTML.
- Saving that per tab makes it easy to compare "original HTML → Markdown" in a browser and locate conversion bugs.
- It does not participate in Markdown generation and can be deleted and rebuilt.

Incremental behavior:

- Content JSON and status tables implement `ETag` / `If-None-Match` and `If-Modified-Since` conditional requests; if the server returns validators, a 304 reuses the cache.
- The current Carbon JSON endpoint returns no `ETag`/`Last-Modified`, so every `sync` still refetches the page JSONs (about 10 MB, roughly a minute); media is not downloaded again.
- `state.json` records the sha256 for each URL, media shas, and fetch times.
- Token data modules (`TOKEN_TABLE.*` / `TYPOGRAPHY.*`, etc.) are **cache-first**: their URLs include `carbonVersion` and are treated as immutable snapshots. If the cache exists, they are not requested again. To force a refresh, delete `cache/dsdb/<version>/<key>.json`.
- When `carbonVersion` changes, content-cache paths switch to the new version automatically; old versions remain (and can be cleaned up manually).
- Markdown is generated and compared before writing: unchanged files are not touched, avoiding meaningless diffs.
- Images are **content-addressed by sha256**: if a URL remains the same but its content changes, a new file appears; duplicate images are deduplicated automatically.

## 3. Media handling

### 3.1 Images

Sources:

- Page `headerImageUrl`
- `IMAGE` chunk `imageUrl` (prefer the original; fall back to `imageUrlFife` when absent)
- `<img src>` inside `htmlValue` (rare in the current content, but supported)

Flow:

```text
download original → sha256 → cache/media/<sha>.<ext>
                 → skills/material-design/assets/images/<sha8>-<safe-name>.webp
                 → skills/material-design/assets/manifest.json
```

- PNG, JPEG, and GIF long edges follow `1280 × edge / (edge + 960)`. Edges of 320px and below stay unchanged, and larger edges shrink toward 1280 instead of sharing one hard cap. Files are stored as WebP quality 75 with alpha quality 90. GIF sources become animated WebP; repeated hold frames may merge, and the total duration stays the same. The filename hash is the original bytes. `assets/encode.json` records the encoder settings; a settings change rewrites derived images.
- Filenames use the first 8 characters of the original content hash plus the original filename, for example `caa57584-mmm1qv5u-01.webp`.
- Identical originals are stored once. Markdown links are relative to the page, such as `../../../assets/images/...`, and stay inside `skills/material-design/`.
- Manifest paths are relative to the skill directory (`assets/images/...`). Downloaded video files are hard-linked from `cache/media` when the filesystem allows it.
- `captionModifier` values `DO` / `DON'T` / `CAUTION` render as VitePress callouts (`::: tip Do`, `::: danger Don't`, `::: warning Caution`).
- When `linkUrl` exists, the image is rendered as `[![alt](img)](url)`.

### 3.2 Videos

- Default `--videos=link`: Markdown keeps a remote `<video controls src="...">`; nothing is downloaded.
- `--videos=download`: download through the same hash flow into `skills/material-design/assets/videos/` and reference the local file from Markdown.
- `--videos=skip`: emit only a `[Video: alt](url)` text link.
- Why not download by default: the content references hundreds of videos (about 2 GB in total), while images carry most of the reading value. Download only when full offline use is needed.

## 4. Markdown conversion

### 4.1 File granularity

- Pages with tabs: **one file per tab**, aligned with the site URL:
  `skills/material-design/references/components/buttons/{overview,specs,guidelines,accessibility}.md`
- Pages without tabs: `skills/material-design/references/styles/color/roles.md`
- Every file starts with YAML frontmatter:

```yaml
---
title: Buttons
slug: components/buttons/specs
section: components
source: https://m3.material.io/components/buttons/specs
updated: 2026-07-24T06:19:49.216Z
tab: Specs
description: ...
header_image: ../../../assets/images/<file>.webp
---
```

Body structure:

```markdown
# Buttons

Page description

[Overview](overview.md) · [Specs](specs.md) · **Guidelines** · [Accessibility](accessibility.md)

![header image]          <!-- first tab only -->

## Variants               <!-- h2 inside htmlValue is preserved -->
...
```

`#` is the page title; `h2/h3/h4/h5` inside `htmlValue` keep their original levels. The converter does not add another heading level for tabs, avoiding a page-wide heading-level shift.

Multi-tab pages generate a compact tab navigation line after the description:

```markdown
[Overview](overview.md) · [Specs](specs.md) · **Guidelines** · [Accessibility](accessibility.md)
```

The current tab is bold; the others are relative `.md` links in the same directory. VitePress turns these into `.html` routes; they also work directly on GitHub.

The original URL is not written into the body; it lives in the frontmatter `source` field (one URL per tab). The VitePress theme reads that field and renders a "View original on m3.material.io" link in the footer, aligned with VitePress's "Edit this page" area.

### 4.2 HTML → Markdown pipeline

The pipeline is `unified + rehype-parse + rehype-remark + remark-gfm + remark-stringify`, with custom transforms at the HAST stage:

| Input | Output |
| --- | --- |
| `<app-froala-tooltip-element description link-url>text</...>` | `[text](local link "description")` |
| `<div class="fr-banner note"><div class="fr-banner-label">Note:</div>...` | `> **Note:** ...` (then converted to a VitePress container) |
| `<span class="inline-code">md.sys.foo</span>` | `` `md.sys.foo` `` |
| `<ol><li><p>...</p></li></ol>` | compact list (single-paragraph `li` unwrapped) |
| `<br>` | `<br>` inside table cells; trailing `<br>` removed from list items |
| `fr-banner` Note/Caution/Warning | VitePress custom containers `::: info` / `::: warning` / `::: danger` |
| Image/video `DO` / `DON'T` / `CAUTION` | whole group wrapped in `::: tip Do` / `::: danger Don't` / `::: warning Caution` |
| Table `rowspan` / `colspan` | expanded into a rectangular grid with repeated cell content; multi-paragraph/list cells flattened with `<br>` / `•` |
| Elements with `id` | keep UUID anchors only; editor junk such as `isPasted` is dropped |

Tables are the important part: GFM does not support `rowspan`, and feeding Froala's complex tables directly to the converter produces empty cells or broken rows. `markdown/tables.ts` computes the grid, expands row/column spans, flattens block-level cell content into inline content, then hands the result to GFM serialization. Simple tables remain plain Markdown tables.

### 4.3 Anchors

Internal links reference block UUIDs, for example:

```text
/m3/pages/common-buttons/specs#c305d304-a6c0-466a-a48c-8d0718a29ae2
```

During conversion:

1. Scan internal links in all visible blocks and collect the referenced UUIDs.
2. If a block's `pageContentBlockCanonId` appears in that set, insert `<a id="uuid"></a>` at the start of the block.
3. Keep `#uuid` on the link.

This preserves working jumps after rendering on GitHub / Obsidian without filling every file with useless hidden anchors.

### 4.4 Link rewriting

Carbon links use internal paths and must be mapped to local files:

```text
/m3/pages/common-buttons/specs#anchor
  → ../../components/buttons/specs.md#anchor
```

The mapping includes:

- `carbonPath` (`m3/pages/common-buttons`)
- public slug (`components/buttons`)
- every tab: `{carbonPath|slug}/{tabSlug}`
- `alternateSlugs` (old links such as `m3/pages/interaction-states`, `styles/color/the-color-system`)
- the legacy `google-material-3/pages/...` prefix (normalized to `m3/pages/...`)
- when a page is known but no local file exists, fall back to the public `https://m3.material.io/...` URL

Unknown internal links are written to `meta/broken-links.json`, and the build log reports the count. The current full build has 0 broken links.

### 4.5 Data modules

- `STATUS_TABLE`: fetch the DSDB JSON and render:

  ```markdown
  | Type | Resource | Status |
  | --- | --- | --- |
  | Design | [Design Kit (Figma)](...) | Available |
  | Implementation | [Web](...) | Available |
  ```

  `resourceUrl` goes through the link rewriter; `AVAILABLE/UNAVAILABLE` becomes `Available/Unavailable`.
- `TOKEN_TABLE` / `TYPOGRAPHY` (and other `{type}.{systemId}` token modules): emit a `::: token-table <id>` custom container, described in 4.5.1. If the data module cannot be downloaded or parsed, fall back to a `::: info Token table` placeholder and log a warning.

#### 4.5.1 Token tables

The top level of a DSDB JSON file is `{ system: {...} }`. Token-table fields include:

| Field | Contents |
| --- | --- |
| `tokenSets[]` | `tokenSetName` (`md.comp.button.filled`), `displayName` (`Button - Color - Filled`), `description` |
| `tokens[]` | `name` belongs to a set when it starts with `<tokenSet.name>/tokens/`; also `tokenName`, `displayName`, `tokenValueType`, `displayGroup`, `orderInDisplayGroup`, `deprecationMessage` |
| `displayGroups[]` | Nestable (`parentGroup`); order uses `orderInParentTokenSet` / `orderInParentDisplayGroup` |
| `contextTagGroups[]` / `tags[]` | Context dimensions (Theme, Contrast, Platform, Audience, ...), each group with `defaultTag` and `specificity` |
| `contextualReferenceTrees[tokenResourceName]` | Per token: `[{ contextTags, referenceTree, resolvedValue }]`; one record = partial context assignment + alias tree + resolved value |
| `values[]` | Raw values/aliases (`tokenName`); not needed during resolution because `contextualReferenceTrees` is already expanded |

A page chunk's `moduleConfigurationOverrides` specifies token sets by **display name** (`tokenSets`, which may contain odd whitespace or en dashes and is matched after normalization), ordering (`tokenSetOrder`), and context filters (`contextTags`, such as `Light`, `Dark`, `3P`).

Resolution rules (`scripts/crawl/tokens.ts`):

1. **Default context**: for each context group, if the overrides offer options for that group, use the group's default (`defaultTag`, i.e. Light / Default / None / Static ...); otherwise use the first offered option. Groups not offered by the page use their own defaults. For example, Buttons is Theme: Light · Platform: Android · Audience: 3P · Contrast: Default.
2. **Switchable contexts**: groups with two or more offered options (Buttons is Theme × Contrast, six combinations). Resolve the full Cartesian product, with the default context first.
3. **Matching**: a `contextualReferenceTree` record matches when all of its `contextTags` fall within the current context; among multiple matches, choose the highest specificity (`Σ 2^group.specificity`). In current data, every Buttons / Typography token matches exactly one record for a complete context.
4. **Alias chains**: walk single-child `referenceTree.childNodes` to get `md.comp… → md.sys… → md.ref…`; children with `fieldNames` are composite values (Typography), and each field records its own chain.
5. **Value formatting**: proto3 JSON omits zero-valued fields (`{color:{alpha:1}}` is black, `fontTracking:{}` is 0); resolution fills zeroes. Colors → `#RRGGBB` (with `at N% opacity` for translucent values); length/elevation → `dp`; font size/line height/tracking → `pt` (DSDB units are `POINTS`); shapes → `Circular` / `Rounded corners 12dp`; Typography → `Roboto · weight 500 · size 14pt · line height 20pt · tracking 0.1pt`.
6. **No invention**: `resolvedValue: {undefined: true}` (for example dynamic colors on iOS), missing matches, missing reference trees, and empty values all emit `Unresolved: …` while preserving any alias chain. Missing token sets / context names are listed in the table header. Unknown value shapes are emitted as `Unformatted <type>: <json>`.

**Markdown output** (for humans and LLMs; the `.md` file itself contains the complete relationships):

```markdown
::: token-table token-table-1c4257f8804f9478-7b51de42
**Buttons tokens** · 10 token sets · 295 tokens · [live token table](https://m3.material.io/components/buttons/specs) · DSDB `TOKEN_TABLE.1c4257f8804f9478`

- Default context: Theme: Light · Platform: Android · Audience: 3P · Contrast: Default · …
- Not configurable here (group default used): Motion scheme: Standard · Font: Static · Language height: Small
- Other contexts: Theme: Dark · Contrast: Medium contrast, High contrast. …

**Button - Color - Filled** · `md.comp.button.filled` · 51 tokens

| Group | Token | Type | Reference chain | Resolved value | Other contexts |
| --- | --- | --- | --- | --- | --- |
| Enabled | `md.comp.button.filled.container.color` | Color | `md.sys.color.primary` → `md.ref.palette.primary40` | `#6750A4` | Dark: `#D0BCFF` via `md.ref.palette.primary80`<br>… |
:::
```

- One GFM table per token set; the `Group` column is the display-group path (`Display styles › Display Large`) rather than headings, keeping the outline and search sections clean.
- `Other contexts` lists only values that differ when a single context dimension changes (not the full matrix; the full matrix lives in the JSON and interactive view).
- Cells escape `|`, `\`, `*`, `[`, `]`, and so on; values containing backticks use a longer backtick fence. Output contains no timestamps and is deterministic across rebuilds.

**VitePress display**:

- `.vitepress/markdown/token-table.ts` registers the `token-table` container through `@mdit/plugin-container` (the same container plugin VitePress uses internally) and renders `<TokenTable table-id="…">` around the content. The parameter must be a single `[\w-]+` id; otherwise it is not recognized as this container.
- `.vitepress/theme/components/TokenTable.vue`: during SSR and without JavaScript, the Markdown table inside the container is shown directly. After mount, the component lazily loads `skills/material-design/tokens/raws/<id>.json` by id (`import.meta.glob`, one chunk per table), renders the interactive view, and moves the original Markdown table into a collapsed "Machine-readable relationship table" section.
- The `::: token-table` header line also links to the table's JSON (`full token data`), using a path relative to the current page. Because `tokens/` sits outside VitePress's `srcDir`, `.vitepress/tokens.ts` serves it at `/tokens/*` in dev and copies it into `dist/` in `buildEnd`; `.vitepress/llms.ts` rewrites the link to `/tokens/raws/<id>.json` in generated Markdown and `llms-full.txt`.
- Interactive view: token-set picker (including "All token sets"), filter by name/alias/value, context segmented controls (radio buttons, keyboard accessible), fixed-context chips; each token row shows a preview (color swatch/opacity/shape/font `Aa`/elevation shadow), name, token name, alias chain, and current context value. Expanding a row shows every value → alias chain → applicable contexts plus composite fields. On narrow screens the value moves to a second line.

**Why the data files are committed**: `skills/material-design/tokens/raws/<id>.json` is compact normalized data (the main Buttons table is about 190 KB versus 20 MB raw) and is committed with the Markdown, so a clean clone can run `pnpm docs:build` without downloading the raw DSDB cache (currently about 180 MB). Each JSON token is on one line, keeping diffs readable and `rg`-friendly. `<id>` is derived from the page URL plus the table's position on that page (`navigation-bar`, `navigation-bar-2`, …), so upstream token-set or context edits do not rename it. `tokens/data/<id>.json` is the cleaned copy: `cleanTokenSets()` drops every key upstream marks deprecated (and the sets they empty), drops the baseline (pre-expressive) sets whose description names an expressive replacement, renames upstream typos, and records the decisions in `tokens/cleanup.json`; the docs keep rendering `raws/`. `tokens/legacy-map.json` (`scripts/crawl/legacy.ts`) pairs each baseline token with its expressive successor and marks it `same-value`, `value-differs`, or `no-counterpart`. `--only` builds write only the tables they touch; a full `--prune` removes data files that are no longer referenced. `tokens/index.json` and `tokens/README.md` are regenerated from the files on disk after each build (the page mapping for untouched tables is carried over from the previous index).

### 4.6 Images / videos / code snippets

- Images: `![alt](local path)`; a caption is emitted on the following line when present.
- `DO` / `DON'T` / `CAUTION`: wrap the image or video plus caption in a VitePress container, for example:

  ```markdown
  ::: tip Do
  ![alt](../../../assets/images/<file>.webp)

  Use buttons for discrete actions
  :::
  ```

  This renders as a titled, color-coded block in the preview instead of bare bold text.
- Videos: by default a remote `<video controls src=... aria-label=...>`; with `--videos=skip`, degrade to a text link.
- `SNIPPET` (not present in the current content): emit a fenced code block using `snippetLanguage`.
- `EMPTY` / `NULL`: skip.

## 5. Output and VitePress preview

- `skills/material-design/references/index.md`: VitePress home page (`layout: home`). Its frontmatter links are site routes. Every other generated Markdown file uses file-relative links so the skill directory can be copied on its own.
- `.vitepress/config.ts`: VitePress configuration using `2.0.0-alpha.21`, with local full-text search, outline, and lazy-loaded images.
- `.vitepress/sidebar.ts`: dynamically generated from `meta/pages.json`. All collapsible nodes default to `collapsed: true`, and VitePress opens the active page's ancestor chain automatically. Components follow the original site's navigation categories (Buttons, Date & time pickers, Loading & progress, Navigation, Sheets, etc.); other sections are grouped by their second-level directory. Multi-tab pages keep hidden tab children for active-tab matching (CSS hides the list and caret, showing one page node), so Overview/Specs/Guidelines/Accessibility never appear in the sidebar.
- `.vitepress/theme/`: extends the default theme with max-width for `<video>`, rounded images, horizontally scrollable tables, and the global `TokenTable` component.
- `.vitepress/theme/Layout.vue`: places `PageLinks` in the default theme's `doc-footer-before` slot, aligned with VitePress's "Edit this page".
- `.vitepress/theme/components/PageLinks.vue`: reads frontmatter `source` and renders a "View original on <host>" link (m3.material.io for mirrored pages); pages without `source` omit it. It also renders a "View as Markdown" link to the page's generated raw Markdown (skipped on the home page `index.md` and 404 pages).
- `.vitepress/markdown/token-table.ts`: the `::: token-table <id>` container plugin, registered in `config.ts` under `markdown.config`.
- `skills/material-design/tokens/data/`: cleaned token-table JSON (generated and committed). `tokens/raws/` keeps the upstream version the docs render; `tokens/index.json` and `tokens/README.md` index `data/`.
- `.vitepress/tokens.ts`: dev middleware for `/tokens/*` and `buildEnd` copy of `tokens/` into `dist/`.
- `skills/material-design/references/README.md`: catalog for GitHub and for the external skill. VitePress excludes it via `srcExclude`. It links only inside the skill directory.
- `skills/material-design/SKILL.md`: handwritten lookup instructions for the external skill. The crawler does not overwrite it.
- `skills/material-design/references/ATTRIBUTION.md`: generated by `build.ts` on full runs; source, license, and trademark statements. Public license URLs only.
- `meta/pages.json`: routes, tabs, source URLs, local files, header images, timestamps; used by rebuilds and tooling.
- `meta/broken-links.json`: internal link-check results.
- `skills/material-design/assets/manifest.json`: source-to-local media mapping. Paths are relative to the skill directory.
- `skills/material-implementation/`: the second external skill — the vendored implementation source. `SKILL.md` and `ATTRIBUTION.md` are handwritten; `source/`, `INDEX.md`, and `snapshot.json` are generated by `pnpm crawl source` (section 5.1).

### 5.1 Vendored implementation source

The design pages say what a component should be; the AndroidX sources say how the published implementation builds it. `pnpm crawl source` snapshots two AndroidX subtrees at one commit into `skills/material-implementation/source/`:

| Upstream path | Destination |
| --- | --- |
| `compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3` | `source/androidx-material3/` |
| `graphics/graphics-shapes/src/commonMain/kotlin/androidx/graphics/shapes` | `source/androidx-graphics-shapes/` |
| `LICENSE.txt` (repository root) | `source/LICENSE.txt` |

- The pin is `UPSTREAM_SOURCE.ref` in `scripts/crawl/config.ts`; `--ref=<sha>` previews another commit and prints a reminder to move the pin.
- Directory listings come from the GitHub contents API and are cached per commit in `cache/source/<ref>/*.tree.json`; file bodies come from `raw.githubusercontent.com` and are cached in `cache/source/<ref>/blob/<path>`. A rerun is offline once the commit is cached.
- Every download is verified against the blob sha1 the contents API reports (`sha1("blob <size>\0" + content)`), so a truncated or rewritten file fails the run instead of landing in git. `LICENSE.txt` sits outside the vendored subtrees and has no tree entry; it is checked for being non-empty and recorded by sha256 like everything else.
- Unauthenticated GitHub allows 60 API requests per hour; `GITHUB_TOKEN` raises that. Only directory listings use the API, so a refresh costs a handful of requests.
- `skills/material-implementation/snapshot.json` records the repository, commit, commit URL, commit date, license, per-tree counts with tree URLs, and a sha256 per file. It holds no generation timestamp: the commit identifies the snapshot. The record lives inside the skill, not in `meta/`, because the skill is installed as a directory on its own — an installed copy must be able to state its commit without the generating repository.
- `skills/material-implementation/INDEX.md` is generated from `scripts/crawl/source-map.ts` (design page slug → file paths, `*` allowed within a segment) walked in `meta/pages.json` order. A slug that the mirror no longer emits, or a pattern that matches nothing, fails the run: both are upstream renames to fix, not entries to delete.
- The vendored tree mirrors one commit, so files that are no longer in the commit are pruned on every run; the subtree is Apache-2.0 only, unlike the dual-licensed mirror.

## 6. Commands and flags

```bash
pnpm crawl                        # discover → fetch content → fetch status → media → build
pnpm crawl discover               # update cache/manifest.json only
pnpm crawl fetch                  # fetch page JSON into cache (status tables are fetched on demand during build)
pnpm crawl build                  # rebuild docs from cache
pnpm crawl --only=components/buttons,styles/typography
pnpm crawl --only='components/*'
pnpm crawl --no-media             # do not download images; keep remote URLs
pnpm crawl --videos=download      # download videos (about 2 GB)
pnpm crawl --videos=skip          # keep only text links for videos
pnpm crawl --concurrency=8        # default 4
pnpm crawl --force                # ignore cache and re-download
pnpm crawl --prune                # remove unreferenced references and assets (full builds only)
pnpm crawl --dry-run              # convert without writing files
pnpm crawl source                  # vendor/refresh the pinned AndroidX source
pnpm crawl source --ref=<sha>      # preview another commit before moving the pin
pnpm crawl source --dry-run        # report the snapshot size without writing
pnpm crawl source --force          # ignore cache/source/ and re-download

pnpm docs:dev                     # VitePress dev preview (root: repo root, srcDir: skills/material-design/references)
pnpm docs:build                   # production build into .vitepress/dist
pnpm docs:preview                 # preview the built site
```

Image strategy: Markdown keeps file-relative paths so GitHub and a copied skill can display them. VitePress runs from the repo root (config in `.vitepress/`) with `srcDir` set to `skills/material-design/references`, and Vite bundles those relative images into the production build. The dev server also maps `/assets/*` to `skills/material-design/assets/`. `.vitepress/dist` is not committed. A full build rejects any generated link that resolves outside the skill directory; `references/index.md` may use site routes.

- Requests default to concurrency 4 with exponential backoff and an explicit User-Agent; `/archive` and `/search.html`, which robots.txt disallows, are not crawled.
- With `--only`, links to pages that were not built fall back to their public online URLs; the build also leaves the full `references/README.md`, `references/index.md`, and `meta/pages.json` untouched so a partial build cannot shrink global navigation.
- `--prune` runs only on full builds, preventing a subset build from deleting images used by other pages.

## 7. Tests

```bash
pnpm test
pnpm lint
pnpm exec tsc --noEmit
```

Existing coverage includes:

- HTML conversion: tooltips, banners, inline code, rowspan/colspan tables, cell lists, trailing list `<br>`, simple tables
- Route manifest: JSON array extraction, JS string unescaping, docs/blog array separation, metadata extraction
- Links: tab slugs, internal/public/legacy paths, `google-material-3` prefix, fallback for unknown tabs on known pages, online URL fallback
- Pages: frontmatter, block anchors, link rewriting, images, VitePress Do callouts
- DSDB: resource keys, status tables as GFM
- Token tables (the 38 KB `tests/fixtures/dsdb-token-table-buttons.trimmed.json` is a trimmed real Buttons module): default-context selection, alias chains, per-context colors, composite Typography fields, `undefined` → Unresolved, missing set/context reporting, proto3 omitted fields, JSON round-trip, stable ids
- Token Markdown: container wrapping, context descriptions, relationship rows, composite fields, Unresolved, cell escaping; the VitePress `createMarkdownRenderer` verifies the container renders `<TokenTable>` around the GFM table
- Implementation source: the committed snapshot matches its manifest (bytes and sha256 per file, no stray files), every `source-map.ts` pattern resolves against it, every mapped slug exists in `meta/pages.json`, `INDEX.md` indexes each mapped page, and `renderIndex` is deterministic and fails on a stale page or file

## 8. Known limitations and extension points

1. **Token tables**
   - Mirrored: a full build converts every visible `TOKEN_TABLE` / `TYPOGRAPHY` / `COLOR` / `ELEVATION` / `MEASUREMENT` / `TOKEN_TYPE_UNSPECIFIED` module into `::: token-table`. The current run produces **64 tables (58 with cleaned data) / 45 pages**, with about 14 MB of normalized JSON (`skills/material-design/tokens/data/` and `raws/`, committed); the raw DSDB modules in `cache/dsdb/` (not committed) are about 180 MB for the current `carbonVersion`.
   - `COLOR` / `ELEVATION` / `MEASUREMENT` / `TOKEN_TYPE_UNSPECIFIED` also generate successfully through the `{type}.{systemId}` rule (covered by the current full build); missing or unparsable modules still fall back to a placeholder with a warning.
   - Markdown writes only the default context plus single-dimension differences; multi-dimensional combinations (for example Dark + High contrast) live only in the JSON and interactive view.
   - Units are preserved from DSDB (`POINTS` → `pt`) and are not converted to Android `sp`.
   - Shapes support per-corner `topLeft/topRight/bottomRight/bottomLeft` values (for example `top-left 28dp, top-right 28dp`); the preview uses the corresponding CSS radius.
   - Many colors on iOS and similar platforms are `undefined` (dynamic colors) and are reported honestly as Unresolved.
2. **Blog**: the route manifest contains a handful of blog posts (`blogRoutes`), while older posts use a different `document_id`/search API; the sitemap lists over a hundred blog URLs. Blogs are not mirrored yet and links point to the live site.
3. **Special pages**: `get-started` and `search.html` are Angular-only pages without Carbon JSON; the index keeps online links to them.
4. **Image optimization**: `media.ts` downloads originals into `cache/media/` (content-addressed by sha256, not committed; about 500 MB for the current run) and encodes the committed copies under `skills/material-design/assets/images/` with `sharp`: PNG, JPEG, and GIF become WebP (GIFs become animated WebP, loop 0); long edges follow `1280 × edge / (edge + 960)` with edges of 320px and below unchanged; quality 75, alpha quality 90, effort 6. Encoder settings are recorded in `skills/material-design/assets/encode.json`, and each asset's source URL, path, sha256, and byte size are recorded in `skills/material-design/assets/manifest.json`. A change to `IMAGE_ENCODE` in `media.ts` makes the stamp mismatch and re-encodes derived images.
5. **Site changes**: the `main.<hash>.js` route array and metadata are internal bundle structures. When extraction fails, update `discover.ts`; do not patch it with fragile regexes.
6. **VitePress syntax**: Do/Don't and Note use `::: tip` / `::: danger` / `::: info` custom containers, and token tables use `::: token-table <id>`. These are VitePress extensions, not CommonMark; GitHub renders them as literal text (the README keeps a GitHub-friendly format). To render callouts on GitHub too, switch to `> [!TIP]`, which VitePress does not recognize by default.
7. **Copyright**: the source site states that Material 3 content/guidelines/imagery/resources are available under Apache 2.0 or CC BY 4.0; this repository uses the same `Apache-2.0 OR CC-BY-4.0` dual license (see the root `LICENSE`). Reuse under CC BY 4.0 requires attribution and a note about changes; keep the attribution and change notes in `skills/material-design/references/ATTRIBUTION.md` current. Observe the additional image/trademark restrictions: Material Design, Material Symbols, and Google are trademarks of Google LLC, and the mirror is not affiliated with or endorsed by Google. The vendored AndroidX source under `skills/material-implementation/source/` is Apache-2.0 only and keeps its upstream headers; `ATTRIBUTION.md` in that skill states the source, commit, and that only the layout changed.
8. **Implementation snapshot drift**: the vendored source has its own date. A design page and the commit can disagree; the page wins, and `snapshot.json` carries the commit date so a reviewer can tell which one is older.

## 9. Practical cost of a full crawl

Approximate footprint of a full crawl (at concurrency 8):

- 88 page JSONs: about 10 MB
- Status tables: small (a few KB each)
- Images: about 2,500 unique WebP files, about 34 MB committed under `skills/material-design/assets/images/`; originals cached in `cache/media/` are about 500 MB; first download takes roughly 5 minutes (Firebase CDN dependent)
- Conversion/writing: seconds to tens of seconds (unchanged files are not written)
- VitePress production build: `.vitepress/dist` is about 120 MB (hashed image copies, not committed)
- Token tables: 64 raw tables (58 cleaned), about 14 MB normalized JSON; raw DSDB modules about 180 MB for the current `carbonVersion` (cached, not committed)
- No extra cost when videos are not downloaded; downloading all videos takes about 2 GB

Caches and outputs are reproducible; delete `cache/` and rerun `pnpm crawl`.

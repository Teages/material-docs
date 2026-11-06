## Preview

```bash
pnpm install
pnpm docs:dev        # http://localhost:5173
pnpm docs:build      # production build
pnpm docs:preview    # preview the production build
```

## Re-crawl

```bash
pnpm crawl                              # full run: discover, fetch, download images, generate Markdown
pnpm crawl build                        # rebuild the skill references from the local cache only
pnpm crawl --only=components/buttons    # update only the selected page
pnpm crawl --no-media                   # keep remote image URLs; do not download media
pnpm crawl --prune                      # remove unreferenced references and assets
pnpm test && pnpm lint                  # validate
```

Raw JSON, DSDB data, and original images are cached in `cache/`, which is ignored by `.gitignore`. Generated skill pages, WebP images, and token data are committed.

## Structure

```text
skills/material-design/   external skill: SKILL.md, references/, assets/
.vitepress/               VitePress config, theme, sidebar, and token JSON
meta/                     page / tab / source URL mappings
scripts/                  crawler, converter, media, and CLI
cache/                    raw JSON, HTML snapshots, original images (not committed)
.agents/skills/material-docs-crawler/  crawler skill and pipeline reference
```

## Notes

- `get-started`, `search.html`, and the blog are not mirrored yet; links point to the live site.
- Token-table Markdown includes the default context, alias chains, and single-dimension context differences; the full matrix is available in the interactive view and JSON.
- Front-end changes to the site may break route-manifest extraction; `discover` will fail with a clear error.
- Every built page also ships as raw Markdown (`/components/buttons/overview.md`), next to `llms.txt` and `llms-full.txt`. `vitepress-plugin-llms` generates them; `.vitepress/llms.ts` serves the source files in dev and rewrites image links to the hashed build assets.

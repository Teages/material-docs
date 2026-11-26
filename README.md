# Material Design 3 — Offline Docs

An unofficial offline mirror of [m3.material.io](https://m3.material.io).

## License

- Repository: **Apache-2.0 OR CC-BY-4.0**, see [LICENSE](LICENSE)
- Mirrored content and images: © Google; see [skills/material-design/references/ATTRIBUTION.md](skills/material-design/references/ATTRIBUTION.md) for source, attribution, and change notes
- Offline pages, token data, and images ship as the [Material Design skill](skills/material-design/SKILL.md). The website is built from `skills/material-design/references/`
- The reference implementation ships as the [Material implementation skill](skills/material-implementation/SKILL.md): AndroidX Material3 Compose and `androidx.graphics.shapes` sources at a pinned commit, with `INDEX.md` mapping each design page to the files behind it. That subtree is Apache-2.0, see [its attribution](skills/material-implementation/ATTRIBUTION.md)
- Material Design, Material Symbols, and Google are trademarks of Google LLC. This project is not affiliated with Google.

## Machine-readable output

The production build also emits an LLM-friendly copy of every page: append `.md` to a page URL (for example `/components/buttons/overview.md`), or start from `llms.txt` (an index) and `llms-full.txt` (the whole mirror in one file). `pnpm docs:dev` serves the same Markdown straight from `skills/material-design/references/`.

Design-token tables are also published as JSON under `/tokens/`: `tokens/index.json` indexes the tables, `tokens/data/<id>.json` holds the cleaned full context matrix (deprecated keys removed, upstream typos fixed), and `tokens/raws/<id>.json` keeps the table as published upstream. Both are one token per line. The source files live in [`skills/material-design/tokens/`](skills/material-design/tokens/README.md).

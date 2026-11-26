---
name: material-design
description: Apply Material Design 3 guidelines, component selection, accessibility requirements, color, typography, shape, motion, and design tokens from this offline mirror. Use when designing or implementing UI that should follow Material 3 or M3 Expressive, or when the user mentions a Material component, color role, or design token.
license: Apache-2.0 OR CC-BY-4.0
---

# Material Design 3

Pages and images in this directory are the offline Material Design 3 reference. Read the page that answers the question. Measurements, color values, and token names come from that page.

## Find a page

1. Open `references/README.md`.
2. Choose a section: Foundations, Styles, Components, or Develop.
3. Open the linked file. Paths in the catalog are relative to `references/`.

Skip `references/index.md`. That file is the website homepage, and its links are site routes.

## Which file to open

- Choosing a component: the catalog description, then `overview`
- Usage, placement, and Do / Don't: `guidelines`
- Size, shape, color, spacing, and tokens: `specs`
- Accessibility requirements: `accessibility`, then the relevant Foundations page for contrast, structure, or focus
- Platform implementation: `references/develop/` after the design decision

## Figures

`::: tip Do`, `::: danger Don't`, and `::: warning Caution` often contain an image and a short caption. Open the image when the caption does not state the rule. Image links are relative to the page and point at `assets/` next to `references/`.

## Tokens

Each `::: token-table <id>` block in a page links to `tokens/raws/<id>.json`, the table as published upstream. `tokens/data/<id>.json` is the same table with deprecated keys and the baseline (pre-expressive) generation removed and upstream typos fixed; `tokens/legacy-map.json` maps each removed baseline token to its expressive replacement. `tokens/index.json` maps table ids to pages, token sets, and counts; `tokens/README.md` is the same index for humans.

- Use the Markdown table in the page for the default context, the alias chain, and values that change when one context differs.
- Open the JSON when you need another context, the full matrix, or a machine-readable value. Each token is one line, so `rg "md.sys.color.primary" tokens/data/` works.
- Keep `Unresolved` as unresolved.

Videos stay at their remote URL unless this copy was built with videos downloaded.

## Implementation

This skill says what the design is. When you need the code behind it — the concrete value of a component token, how hover/focus/pressed/disabled compose, shape construction, elevation and motion schemes — read the `material-implementation` skill (`../material-implementation/`): `INDEX.md` maps each design page to the AndroidX Material3 and `androidx.graphics.shapes` files that implement it.

## Cite

Quote the `source` URL from the page frontmatter.

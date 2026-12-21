---
name: material-implementation
description: Pinned reference implementation source for Material 3 and M3 Expressive — the AndroidX Material3 Compose library and androidx.graphics.shapes, vendored as readable Kotlin. Use when you need the code behind a Material component or token, the exact value of a component token, how enabled/hovered/focused/pressed/disabled states compose, shape construction, elevation and motion schemes, or a concrete reference while implementing Material in another framework.
license: Apache-2.0
---

# Material 3 reference implementation

This directory vendors one snapshot of the AndroidX implementation that
m3.material.io describes: the `androidx.compose.material3` common source and the
`androidx.graphics.shapes` library. It answers *how the values are built*; the
`material-design` skill answers *what the design should be* (read that one first
for guidelines, Do/Don't, specs, and accessibility requirements).

Read the source, do not copy it. Compose is one platform's expression of the
tokens: Kotlin inline accessors, `Modifier` chains, and `internal object`
tokens are implementation details, not an API to port verbatim.

## Layout

| Path | Contents |
|------|----------|
| `INDEX.md` | Generated map: design page → the source files behind it. Start here. |
| `source/androidx-material3/` | `compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3` — component renderers, `tokens/`, `internal/`, `carousel/`, `pulltorefresh/` |
| `source/androidx-material3/tokens/` | Generated token objects: color roles, type scale, shape, elevation, motion, and one `*Tokens.kt` per component |
| `source/androidx-material3/internal/` | Shared helpers the components are built from (`TextFieldImpl`, `MenuPosition`, `BasicTooltip`, `AnimatedShape`, …) |
| `source/androidx-graphics-shapes/` | `androidx.graphics.shapes` — `RoundedPolygon`, `Cubic`, `Morph`, `Features`, the shape language `MaterialShapes.kt` builds M3 Expressive shapes from |
| `source/LICENSE.txt` | Upstream Apache License 2.0; every file above carries the same terms |
| `snapshot.json` | The record that travels with this skill: `upstream.ref` is the commit this copy was taken from, `upstream.commitUrl` links to it, `upstream.commitDate` says how old it is, `upstream.trees[]` links each subtree, and `files[]` carries a sha256 per file. The same commit is printed at the top of `INDEX.md` |

## Find the code for a question

1. `INDEX.md`: the mirrored page → source files table. Component pages list the
   component file plus its `tokens/` files.
2. Search by token or value: `rg "md.comp.filled-button.container.color"` in the
   design pages, then the Kotlin property in `source/androidx-material3/tokens/`.
   Token objects use PascalCase (`FilledButtonTokens.ContainerColor`), the design
   pages use dot-separated ids (`md.comp.filled-button.container.color`).
3. Search by value: `rg "0.38" source/androidx-material3/tokens/` for a state
   opacity, `rg "Level2" …/ElevationTokens.kt` for an elevation row.

## How to read the token files

Every `tokens/*Tokens.kt` file is generated (`GENERATED CODE - DO NOT MODIFY`)
and `internal`, and its header carries the upstream token-version tag
(`// VERSION: v0_11_0`). Two consequences:

- Values are authoritative for the commit in `snapshot.json`, and they move
  between versions. If a value contradicts a design page, the page wins; if the
  page is silent, this file is the concrete answer.
- Read the accessor, not the keyword: `inline val ContainerColor: ColorToken
  get() = ColorSchemeKeyTokens.Primary` is an alias into the color scheme, so the
  resolved color comes from the active `ColorScheme`, not from the token file.

State-dependent values are separate properties with a state prefix
(`HoveredLabelTextColor`, `FocusedContainerElevation`, `DisabledContainerOpacity`)
or plain constants in `tokens/StateLayerTokens.kt` (pressed 0.10, hovered 0.08,
focused 0.10, dragged 0.16). This is where the state-layer numbers in the design
pages come from, and it is the quickest way to check a state the page does not
tabulate.

## Component files

A family file (`Button.kt`, `Chip.kt`, `AppBar.kt`, …) contains the public
composables, their `*Defaults` values, and the shared internal composable that
draws the container for every state. Read it in that order:

1. the composable signature — which token rows and slots the component exposes;
2. the `*Defaults` object — the values a caller can override;
3. the private container composable — how states compose: state layer, ripple,
   focus indicator, elevation, and the transition between them.

Expressive and experimental APIs are marked with `@ExperimentalMaterial3Api` /
`@ExperimentalMaterial3ExpressiveApi`; behavior gated behind
`ComposeMaterial3Flags` is not part of the shipped spec yet. Baseline M3 and
Expressive variants of the same component can coexist in one file (for example
the classic and expressive `ButtonGroup` shapes) — name which one a value
belongs to when you cite it.

## Precedence

1. The `material-design` page for the component or foundation (`specs`,
   `guidelines`, `accessibility`) — the requirement.
2. This snapshot — the concrete value or mechanism behind that requirement.
3. Platform documents (`develop/`) — how another platform expresses the same
   thing; useful for adapting rather than copying.

Base a compliance claim on the two references above and state the platform
adaptation explicitly. When this snapshot and a design page differ, follow the
page and note the divergence, because the page and this commit have different
dates (see `snapshot.json`).

## Tracking the pinned commit

Everything here is one upstream commit, named in `snapshot.json` (machine) and at
the top of `INDEX.md` (human). Those two files travel with the skill, so an
installed copy always states where it came from without reading the repository
that generates it. To see whether a refresh is due, open
`upstream.commitUrl` and compare it with the tip of
`androidx-main`, or diff the tree link `snapshot.json` keeps per subtree.

## Updating the snapshot

The snapshot is regenerated, never hand-edited:

```bash
pnpm crawl source                    # from this repository, reuses cache/source/
pnpm crawl source --ref=<sha>        # preview another commit, then bump the pin
pnpm crawl source --dry-run          # report the diff without writing
```

After bumping, update `UPSTREAM_SOURCE.ref` in `scripts/crawl/config.ts`, run
`pnpm crawl source` again, and commit `source/`, `INDEX.md`, and
`snapshot.json` together. A file or token property that moved upstream breaks
`pnpm crawl source` through `scripts/crawl/source-map.ts`; fix the mapping rather
than deleting the entry.

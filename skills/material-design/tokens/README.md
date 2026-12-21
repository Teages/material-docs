# Token data

Normalized design-token tables from m3.material.io, one JSON file per table.

- `data/<id>.json` — cleaned table: deprecated keys removed, upstream typos fixed. One token per line, so `rg` works.
- `raws/<id>.json` — the same table as published upstream, including deprecated keys. The docs render these.
- `cleanup.json` — keys dropped or renamed by the cleanup pass, with the successors upstream named.
- `legacy-map.json` — baseline (pre-expressive) tokens mapped to their expressive replacements.
- `index.json` — machine-readable index of tables, pages, and token counts.

Tables whose sets are all deprecated or baseline are omitted from `data/` (they stay in `raws/`), so this index only lists tables with tokens.

The Markdown tables in `../references/` show the default context plus values that change when a single context differs. Use these files for the full matrix.

Tables: 58 · Tokens: 5581

| Table | Tokens | Contexts | Page | Source |
| --- | ---: | ---: | --- | --- |
| [App bars](data/app-bars.json) | 33 | 1 | [page](../references/components/app-bars/specs.md) | [source](https://m3.material.io/components/app-bars/specs) |
| [Badges](data/badges.json) | 13 | 6 | [page](../references/components/badges/specs.md) | [source](https://m3.material.io/components/badges/specs) |
| [Bottom sheets](data/bottom-sheets.json) | 11 | 6 | [page](../references/components/bottom-sheets/specs.md) | [source](https://m3.material.io/components/bottom-sheets/specs) |
| [Button groups](data/button-groups.json) | 55 | 1 | [page](../references/components/button-groups/specs.md) | [source](https://m3.material.io/components/button-groups/specs) |
| [Buttons](data/buttons.json) | 292 | 6 | [page](../references/components/buttons/specs.md) | [source](https://m3.material.io/components/buttons/specs) |
| [Cards](data/cards.json) | 78 | 6 | [page](../references/components/cards/specs.md) | [source](https://m3.material.io/components/cards/specs) |
| [Carousel](data/carousel.json) | 26 | 6 | [page](../references/components/carousel/specs.md) | [source](https://m3.material.io/components/carousel/specs) |
| [Checkbox](data/checkbox.json) | 65 | 6 | [page](../references/components/checkbox/specs.md) | [source](https://m3.material.io/components/checkbox/specs) |
| [Chips](data/chips.json) | 58 | 288 | [page](../references/components/chips/specs.md) | [source](https://m3.material.io/components/chips/specs) |
| [Chips](data/chips-2.json) | 270 | 6 | [page](../references/components/chips/specs.md) | [source](https://m3.material.io/components/chips/specs) |
| [Color](data/color-static-baseline.json) | 287 | 6 | [page](../references/styles/color/static/baseline.md) | [source](https://m3.material.io/styles/color/static/baseline) |
| [Date pickers](data/date-pickers.json) | 223 | 6 | [page](../references/components/date-pickers/specs.md) | [source](https://m3.material.io/components/date-pickers/specs) |
| [Dialogs](data/dialogs.json) | 68 | 6 | [page](../references/components/dialogs/specs.md) | [source](https://m3.material.io/components/dialogs/specs) |
| [Divider](data/divider.json) | 2 | 6 | [page](../references/components/divider/specs.md) | [source](https://m3.material.io/components/divider/specs) |
| [Elevation](data/elevation.json) | 6 | 6 | [page](../references/styles/elevation/tokens.md) | [source](https://m3.material.io/styles/elevation/tokens) |
| [Extended FAB](data/extended-fab.json) | 141 | 6 | [page](../references/components/extended-fab/specs.md) | [source](https://m3.material.io/components/extended-fab/specs) |
| [Extended FAB](data/extended-fab-2.json) | 211 | 1 | [page](../references/components/extended-fab/specs.md) | [source](https://m3.material.io/components/extended-fab/specs) |
| [FAB menu](data/fab-menu.json) | 117 | 6 | [page](../references/components/fab-menu/specs.md) | [source](https://m3.material.io/components/fab-menu/specs) |
| [Floating action buttons (FABs)](data/floating-action-button.json) | 108 | 6 | [page](../references/components/floating-action-button/specs.md) | [source](https://m3.material.io/components/floating-action-button/specs) |
| [Floating action buttons (FABs)](data/floating-action-button-2.json) | 28 | 6 | [page](../references/components/floating-action-button/specs.md) | [source](https://m3.material.io/components/floating-action-button/specs) |
| [Icon buttons](data/icon-buttons.json) | 201 | 12 | [page](../references/components/icon-buttons/specs.md) | [source](https://m3.material.io/components/icon-buttons/specs) |
| [Lists](data/lists.json) | 173 | 6 | [page](../references/components/lists/specs.md) | [source](https://m3.material.io/components/lists/specs) |
| [Lists](data/lists-2.json) | 165 | 6 | [page](../references/components/lists/specs.md) | [source](https://m3.material.io/components/lists/specs) |
| [Loading indicator](data/loading-indicator.json) | 7 | 6 | [page](../references/components/loading-indicator/specs.md) | [source](https://m3.material.io/components/loading-indicator/specs) |
| [Measurement](data/spacing.json) | 18 | 1 | [page](../references/styles/spacing/tokens.md) | [source](https://m3.material.io/styles/spacing/tokens) |
| [Menus](data/menus.json) | 213 | 6 | [page](../references/components/menus/specs.md) | [source](https://m3.material.io/components/menus/specs) |
| [Motion](data/motion-easing-and-duration-tokens-specs.json) | 45 | 6 | [page](../references/styles/motion/easing-and-duration/tokens-specs.md) | [source](https://m3.material.io/styles/motion/easing-and-duration/tokens-specs) |
| [Motion](data/motion-overview.json) | 45 | 6 | [page](../references/styles/motion/overview/specs.md) | [source](https://m3.material.io/styles/motion/overview/specs) |
| [Navigation bar](data/navigation-bar.json) | 33 | 6 | [page](../references/components/navigation-bar/specs.md) | [source](https://m3.material.io/components/navigation-bar/specs) |
| [Navigation bar](data/navigation-bar-2.json) | 33 | 6 | [page](../references/components/navigation-bar/specs.md) | [source](https://m3.material.io/components/navigation-bar/specs) |
| [Navigation rail](data/navigation-rail.json) | 51 | 6 | [page](../references/components/navigation-rail/specs.md) | [source](https://m3.material.io/components/navigation-rail/specs) |
| [Navigation rail](data/navigation-rail-2.json) | 51 | 1 | [page](../references/components/navigation-rail/specs.md) | [source](https://m3.material.io/components/navigation-rail/specs) |
| [Progress indicators](data/progress-indicators.json) | 23 | 6 | [page](../references/components/progress-indicators/specs.md) | [source](https://m3.material.io/components/progress-indicators/specs) |
| [Radio button](data/radio-button.json) | 26 | 6 | [page](../references/components/radio-button/specs.md) | [source](https://m3.material.io/components/radio-button/specs) |
| [Scroll fields](data/scroll-fields.json) | 28 | 72 | [page](../references/components/scroll-fields/specs.md) | [source](https://m3.material.io/components/scroll-fields/specs) |
| [Search](data/app-bars-2.json) | 83 | 6 | [page](../references/components/app-bars/specs.md) | [source](https://m3.material.io/components/app-bars/specs) |
| [Search](data/search.json) | 83 | 18 | [page](../references/components/search/specs.md) | [source](https://m3.material.io/components/search/specs) |
| [Segmented buttons](data/segmented-buttons.json) | 46 | 6 | [page](../references/components/segmented-buttons/specs.md) | [source](https://m3.material.io/components/segmented-buttons/specs) |
| [Shape](data/shape-corner-radius-scale.json) | 24 | 1 | [page](../references/styles/shape/corner-radius-scale.md) | [source](https://m3.material.io/styles/shape/corner-radius-scale) |
| [Side sheets](data/side-sheets.json) | 29 | 6 | [page](../references/components/side-sheets/specs.md) | [source](https://m3.material.io/components/side-sheets/specs) |
| [Sliders](data/sliders.json) | 84 | 6 | [page](../references/components/sliders/specs.md) | [source](https://m3.material.io/components/sliders/specs) |
| [Snackbar](data/snackbar.json) | 40 | 6 | [page](../references/components/snackbar/specs.md) | [source](https://m3.material.io/components/snackbar/specs) |
| [Split buttons](data/split-button.json) | 61 | 18 | [page](../references/components/split-button/specs.md) | [source](https://m3.material.io/components/split-button/specs) |
| [Split buttons](data/split-button-2.json) | 202 | 6 | [page](../references/components/split-button/specs.md) | [source](https://m3.material.io/components/split-button/specs) |
| [State opacities](data/interaction-states-state-layers.json) | 5 | 1 | [page](../references/foundations/interaction/states/state-layers.md) | [source](https://m3.material.io/foundations/interaction/states/state-layers) |
| [Switch](data/switch.json) | 72 | 6 | [page](../references/components/switch/specs.md) | [source](https://m3.material.io/components/switch/specs) |
| [Tabs](data/tabs.json) | 79 | 6 | [page](../references/components/tabs/specs.md) | [source](https://m3.material.io/components/tabs/specs) |
| [Text fields](data/text-fields.json) | 50 | 4608 | [page](../references/components/text-fields/specs.md) | [source](https://m3.material.io/components/text-fields/specs) |
| [Text fields](data/text-fields-2.json) | 550 | 6 | [page](../references/components/text-fields/specs.md) | [source](https://m3.material.io/components/text-fields/specs) |
| [Time pickers](data/time-pickers.json) | 56 | 72 | [page](../references/components/time-pickers/specs.md) | [source](https://m3.material.io/components/time-pickers/specs) |
| [Time pickers](data/time-pickers-2.json) | 170 | 24 | [page](../references/components/time-pickers/specs.md) | [source](https://m3.material.io/components/time-pickers/specs) |
| [Toolbars](data/toolbars.json) | 96 | 6 | [page](../references/components/toolbars/specs.md) | [source](https://m3.material.io/components/toolbars/specs) |
| [Toolbars](data/toolbars-2.json) | 96 | 1 | [page](../references/components/toolbars/specs.md) | [source](https://m3.material.io/components/toolbars/specs) |
| [Tooltips](data/tooltips.json) | 45 | 6 | [page](../references/components/tooltips/specs.md) | [source](https://m3.material.io/components/tooltips/specs) |
| [Typography](data/typography-type-scale.json) | 225 | 1 | [page](../references/styles/typography/type-scale-tokens.md) | [source](https://m3.material.io/styles/typography/type-scale-tokens) |
| [Typography](data/typography-type-scale-2.json) | 225 | 1 | [page](../references/styles/typography/type-scale-tokens.md) | [source](https://m3.material.io/styles/typography/type-scale-tokens) |
| [Typography](data/typography-type-scale-3.json) | 28 | 1 | [page](../references/styles/typography/type-scale-tokens.md) | [source](https://m3.material.io/styles/typography/type-scale-tokens) |
| [Typography](data/typography-type-scale-4.json) | 28 | 4 | [page](../references/styles/typography/type-scale-tokens.md) | [source](https://m3.material.io/styles/typography/type-scale-tokens) |

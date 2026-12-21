---
title: Time pickers
slug: components/time-pickers/specs
section: components
source: https://m3.material.io/components/time-pickers/specs
updated: 2026-11-23T18:36:53.462Z
tab: Specs
description: "Time pickers help users select and set a specific time. There are two types of time pickers: dial and input."
header_image: ../../../assets/images/6a357959-mwbqx8uz-time-pickers.webp
---

# Time pickers

Time pickers help users select and set a specific time. There are two types of time pickers: dial and input.

[Overview](overview.md) · **Specs** · [Guidelines](guidelines.md) · [Accessibility](accessibility.md)

## Expressive variants

Scroll time picker was added in the expressive update. Input and dial time pickers have updated visuals.

![Three expressive variants: scroll, input, and dial time pickers.](../../../assets/images/bee7dcd3-mwadk1zg-01-3p.webp)

1. Scroll time picker
2. Input time picker
3. Dial time picker

## Baseline variants

Baseline variants for input time picker and dial time picker are no longer recommended. [Jump to baseline time picker specs](#298a79d2-01ae-42ac-bbf0-ec89cecd7d6e)

![Baseline versions of input and dial time picker.](../../../assets/images/7b7db974-mwado8sn-02-3p.webp)

Baseline time pickers are no longer recommended:<br>1. Input time picker<br>2. Dial time picker

| Variant            |     M3    | M3 Expressive |
| :----------------- | :-------: | :-----------: |
| Scroll time picker |     --    |   Available   |
| Input time picker  | Available |   Available   |
| Dial time picker   | Available |   Available   |

## Configurations

### Behavior: Inline or modal

Expressive scroll and input time pickers can be placed inline with page content. Baseline input time pickers are only available as modal.

#### Scroll time picker

![Inline and modal scroll time pickers. Modal has text buttons for OK and Cancel.](../../../assets/images/1c17a69d-mwdrrp2g-03-3p.webp)

1. Inline
2. Modal

#### Input time picker

![Inline and modal input time pickers. Modal has text buttons for OK and Cancel.](../../../assets/images/227bfe00-mwdrs50m-04-3p.webp)

1. Inline
2. Modal

#### Dial orientation: horizontal or vertical

![Comparing vertical and horizontal dial time pickers.](../../../assets/images/889357e9-mwdrsgtr-05-3p.webp)

1. Vertical layout (default on mobile)
2. Horizontal layout

#### Time length: 12-hour or 24-hour

24-hour time pickers don’t have the AM or PM buttons, so are have a smaller width when modal. Dial time pickers have an outer dial for 0 to 11, and an inner dial for 12 to 23.

##### Scroll time picker

![2 24-hour scroll time pickers with vertical and horizontal layouts.](../../../assets/images/43305a66-mwaect5w-06-3p.webp)

1. Inline
2. Modal

##### Dial time picker

![2 24-hour dial time pickers with vertical and horizontal layouts.](../../../assets/images/4a134ac3-mwaedllu-07-3p.webp)

1. 24h dial in vertical layout (default on mobile)
2. 24h dial in horizontal layout

##### Input time picker

![12-hour and 24-hour input time pickers.](../../../assets/images/79979fbf-mwaehvr9-08-3p.webp)

1. Inline
2. Modal

| Category         | Configuration        |           M3           |          M3 Expressive          |
| ---------------- | -------------------- | :--------------------: | :-----------------------------: |
| Behavior         | Inline               | Available (input only) | Available (input & scroll only) |
|                  | Modal                |        Available       |            Available            |
| Time length      | 12-hour, 24-hour     |        Available       |            Available            |
| Dial orientation | Horizontal, vertical |        Available       |            Available            |

<a id="2ccd9809-9246-4667-85fa-7747f4ac7349"></a>

## Tokens & specs

Select a component variant below to see its elements, attributes, tokens, and their values. [Learn more about design tokens](../../foundations/design-tokens/overview.md)

::: token-table time-pickers
**Time pickers tokens** · 1 token set · 56 tokens · [live token table](https://m3.material.io/components/time-pickers/specs) · [full token data](../../../tokens/raws/time-pickers.json) · DSDB `TOKEN_TABLE.39f4b152dd9bd292`

- Default context: Theme: Light · Platform: Android · Audience: 3P · Motion scheme: Standard · Font: Static · Contrast: Default · iOS dark theme elevation: None · iOS weight setting: Default
- Not configurable here (group default used): Language height: Small · Device: Mobile
- Other contexts: Theme: Dark · Platform: Web, Compose · Motion scheme: Expressive · Contrast: Medium contrast, High contrast · iOS weight setting: Bold. "Other contexts" lists values that differ from the default when only that one context changes.
- Reference chain: aliases from the token to its source value (`token → alias → … → value`). "—" means the token holds a literal value.

**Time pickers** · `md.comp.time-pickers` · 56 tokens

| Group | Token | Type | Reference chain | Resolved value | Other contexts |
| --- | --- | --- | --- | --- | --- |
| Enabled | `md.comp.time-pickers.dial.horizontal.padding.horizontal` | Length | `md.sys.measurement.space300` | `24dp` | — |
| Enabled | `md.comp.time-pickers.dial.horizontal.padding.vertical` | Length | `md.sys.measurement.space300` | `24dp` | — |
| Enabled | `md.comp.time-pickers.dial.gap.vertical` | Length | `md.sys.measurement.space150` | `12dp` | — |
| Enabled | `md.comp.time-pickers.dial.horizontal.gap.vertical` | Length | `md.sys.measurement.space300` | `24dp` | — |
| Enabled | `md.comp.time-pickers.dial.horizontal.gap.horizontal` | Length | — | `52dp` | — |
| Enabled | `md.comp.time-pickers.gap.fields-periods` | Length | `md.sys.measurement.space100` | `8dp` | — |
| Enabled | `md.comp.time-pickers.dial.horizontal.gap.fields-periods` | Length | `md.sys.measurement.space200` | `16dp` | — |
| Enabled | `md.comp.time-pickers.period-selector.gap` | Length | `md.sys.measurement.space100` | `8dp` | — |
| Enabled | `md.comp.time-pickers.dial.horizontal.period-selector.gap` | Length | `md.sys.measurement.space200` | `16dp` | — |
| Enabled | `md.comp.time-pickers.gap.actions` | Length | `md.sys.measurement.space100` | `8dp` | — |
| Enabled | `md.comp.time-pickers.inline.gap.periods-input-toggle` | Length | `md.sys.measurement.space100` | `8dp` | — |
| Enabled | `md.comp.time-pickers.modal.container.color` | Color | `md.sys.color.surface-container` → `md.ref.palette.neutral94` | `#F3EDF7` | Dark: `#211F26` via `md.ref.palette.neutral12` |
| Enabled | `md.comp.time-pickers.modal.container.shape` | Shape | `md.sys.shape.corner.extra-large` | `Rounded corners 28dp` | — |
| Enabled | `md.comp.time-pickers.separator.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Enabled | `md.comp.time-pickers.separator.width` | Length | — | `16dp` | — |
| Enabled | `md.comp.time-pickers.separator.label-text.type` | Typography | `md.sys.typescale.emphasized.display-large` → composite<br>font names: `md.sys.typescale.emphasized.display-large.font` → `md.ref.typeface.brand`<br>font weight: `md.sys.typescale.emphasized.display-large.weight` → `md.ref.typeface.weight-medium`<br>font size: `md.sys.typescale.emphasized.display-large.size`<br>line height: `md.sys.typescale.emphasized.display-large.line-height`<br>font tracking: `md.sys.typescale.emphasized.display-large.tracking` | `Roboto · weight 500 · size 57pt · line height 64pt · tracking -0.25pt` | — |
| Enabled | `md.comp.time-pickers.period-selector.unselected.container.color` | Color | `md.sys.color.surface-container-lowest` → `md.ref.palette.neutral100` | `#FFFFFF` | Dark: `#0F0D13` via `md.ref.palette.neutral4` |
| Enabled | `md.comp.time-pickers.period-selector.selected.container.color` | Color | `md.sys.color.primary-container` → `md.ref.palette.primary90` | `#EADDFF` | Dark: `#4F378B` via `md.ref.palette.primary30`<br>Medium contrast: `#6750A4` via `md.ref.palette.primary40`<br>High contrast: `#4F378B` via `md.ref.palette.primary30` |
| Enabled | `md.comp.time-pickers.period-selector.unselected.label-text.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Enabled | `md.comp.time-pickers.period-selector.selected.label-text.color` | Color | `md.sys.color.on-primary-container` → `md.ref.palette.primary30` | `#4F378B` | Dark: `#EADDFF` via `md.ref.palette.primary90`<br>Medium contrast: `#FFFFFF` via `md.ref.palette.primary100`<br>High contrast: `#FFFFFF` via `md.ref.palette.primary100` |
| Enabled | `md.comp.time-pickers.period-selector.unselected.label-text.type` | Typography | `md.sys.typescale.title-medium` → composite<br>font names: `md.sys.typescale.title-medium.font` → `md.ref.typeface.plain`<br>font weight: `md.sys.typescale.title-medium.weight` → `md.ref.typeface.weight-medium`<br>font size: `md.sys.typescale.title-medium.size`<br>line height: `md.sys.typescale.title-medium.line-height`<br>font tracking: `md.sys.typescale.title-medium.tracking` | `Roboto · weight 500 · size 16pt · line height 24pt · tracking 0.15pt` | — |
| Enabled | `md.comp.time-pickers.period-selector.selected.label-text.type` | Typography | `md.sys.typescale.emphasized.title-medium` → composite<br>font names: `md.sys.typescale.emphasized.title-medium.font` → `md.ref.typeface.plain`<br>font weight: `md.sys.typescale.emphasized.title-medium.weight` → `md.ref.typeface.weight-bold`<br>font size: `md.sys.typescale.emphasized.title-medium.size`<br>line height: `md.sys.typescale.emphasized.title-medium.line-height`<br>font tracking: `md.sys.typescale.emphasized.title-medium.tracking` | `Roboto · weight 700 · size 16pt · line height 24pt · tracking 0.15pt` | — |
| Enabled | `md.comp.time-pickers.modal.period-selector.unselected.shape` | Shape | `md.sys.shape.corner.full` | `Circular (fully rounded)` | — |
| Enabled | `md.comp.time-pickers.modal.period-selector.selected.shape` | Shape | `md.sys.shape.corner.large` | `Rounded corners 16dp` | — |
| Enabled | `md.comp.time-pickers.modal.period-selector.width` | Length | — | `56dp` | — |
| Enabled | `md.comp.time-pickers.modal.period-selector.unselected.state-layer.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Enabled | `md.comp.time-pickers.modal.period-selector.selected.state-layer.color` | Color | `md.sys.color.on-primary-container` → `md.ref.palette.primary30` | `#4F378B` | Dark: `#EADDFF` via `md.ref.palette.primary90`<br>Medium contrast: `#FFFFFF` via `md.ref.palette.primary100`<br>High contrast: `#FFFFFF` via `md.ref.palette.primary100` |
| Enabled | `md.comp.time-pickers.inline.period-selector.width` | Length | — | `40dp` | — |
| Enabled | `md.comp.time-pickers.inline.period-selector.selected.shape` | Shape | `md.sys.shape.corner.medium` | `Rounded corners 12dp` | — |
| Enabled | `md.comp.time-pickers.dial.horizontal.period-selector.width` | Length | — | `100dp` | — |
| Enabled | `md.comp.time-pickers.dial.horizontal.period-selector.selected.shape` | Shape | `md.sys.shape.corner.medium` | `Rounded corners 12dp` | — |
| Enabled | `md.comp.time-pickers.scroll-field.container.height` | Length | — | `120dp` | — |
| Enabled | `md.comp.time-pickers.scroll-field.container.width` | Length | — | `100dp` | — |
| Enabled | `md.comp.time-pickers.inline.scroll-field.items.gap` | Length | `md.sys.measurement.space300` | `24dp` | — |
| Enabled | `md.comp.time-pickers.dial.vertical.scroll-field.container.width` | Length | — | `132dp` | — |
| Enabled | `md.comp.time-pickers.dial.face.container.size` | Length | — | `256dp` | — |
| Enabled | `md.comp.time-pickers.dial.face.container.color` | Color | `md.sys.color.surface-container-lowest` → `md.ref.palette.neutral100` | `#FFFFFF` | Dark: `#0F0D13` via `md.ref.palette.neutral4` |
| Enabled | `md.comp.time-pickers.dial.hour.unselected.label-text.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Enabled | `md.comp.time-pickers.dial.hour.selected.label-text.color` | Color | `md.sys.color.on-primary` → `md.ref.palette.primary100` | `#FFFFFF` | Dark: `#381E72` via `md.ref.palette.primary20` |
| Enabled | `md.comp.time-pickers.dial.hour.label-text.type` | Typography | `md.sys.typescale.body-large` → composite<br>font names: `md.sys.typescale.body-large.font` → `md.ref.typeface.plain`<br>font weight: `md.sys.typescale.body-large.weight` → `md.ref.typeface.weight-regular`<br>font size: `md.sys.typescale.body-large.size`<br>line height: `md.sys.typescale.body-large.line-height`<br>font tracking: `md.sys.typescale.body-large.tracking` | `Roboto · weight 400 · size 16pt · line height 24pt · tracking 0.5pt` | — |
| Enabled | `md.comp.time-pickers.dial.selector.handle.container.size` | Length | — | `48dp` | — |
| Enabled | `md.comp.time-pickers.dial.selector.center.container.size` | Length | — | `8dp` | — |
| Enabled | `md.comp.time-pickers.dial.selector.track.width` | Length | — | `2dp` | — |
| Enabled | `md.comp.time-pickers.dial.selector.handle.container.color` | Color | `md.sys.color.primary` → `md.ref.palette.primary40` | `#6750A4` | Dark: `#D0BCFF` via `md.ref.palette.primary80`<br>Medium contrast: `#4F378B` via `md.ref.palette.primary30`<br>High contrast: `#381E72` via `md.ref.palette.primary20` |
| Enabled | `md.comp.time-pickers.dial.selector.center.container.color` | Color | `md.sys.color.primary` → `md.ref.palette.primary40` | `#6750A4` | Dark: `#D0BCFF` via `md.ref.palette.primary80`<br>Medium contrast: `#4F378B` via `md.ref.palette.primary30`<br>High contrast: `#381E72` via `md.ref.palette.primary20` |
| Enabled | `md.comp.time-pickers.dial.selector.track.color` | Color | `md.sys.color.primary` → `md.ref.palette.primary40` | `#6750A4` | Dark: `#D0BCFF` via `md.ref.palette.primary80`<br>Medium contrast: `#4F378B` via `md.ref.palette.primary30`<br>High contrast: `#381E72` via `md.ref.palette.primary20` |
| Enabled | `md.comp.time-pickers.dial.selector.transition` | Custom composite | `md.sys.motion.spring.fast.spatial` → composite<br>+2 variation axes | `damping 0.9 · stiffness 1400` | Expressive: `damping 0.6 · stiffness 800` via `md.sys.motion.spring.fast.spatial` |
| Enabled | `md.comp.time-pickers.dial.selector.selected.state-layer.color` | Color | `md.sys.color.on-primary` → `md.ref.palette.primary100` | `#FFFFFF` | Dark: `#381E72` via `md.ref.palette.primary20` |
| Enabled | `md.comp.time-pickers.padding.horizontal` | Length | `md.sys.measurement.space150` | `12dp` | — |
| Enabled | `md.comp.time-pickers.padding.vertical` | Length | `md.sys.measurement.space150` | `12dp` | — |
| Hovered | `md.comp.time-pickers.hovered.state-layer.opacity` | Opacity | `md.sys.state.hover.state-layer-opacity` | `0.08` | — |
| Focused | `md.comp.time-pickers.focused.indicator.color` | Color | `md.sys.color.secondary` → `md.ref.palette.secondary40` | `#625B71` | Dark: `#CCC2DC` via `md.ref.palette.secondary80`<br>Medium contrast: `#4A4458` via `md.ref.palette.secondary30`<br>High contrast: `#332D41` via `md.ref.palette.secondary20` |
| Focused | `md.comp.time-pickers.focused.indicator.thickness` | Length | `md.sys.state.focus-indicator.thickness` | `3dp` | — |
| Focused | `md.comp.time-pickers.focused.indicator.outline.offset` | Length | `md.sys.state.focus-indicator.outer-offset` | `2dp` | — |
| Focused | `md.comp.time-pickers.focused.state-layer.opacity` | Opacity | `md.sys.state.focus.state-layer-opacity` | `0.1` | — |
| Pressed | `md.comp.time-pickers.pressed.state-layer.opacity` | Opacity | `md.sys.state.pressed.state-layer-opacity` | `0.1` | — |
:::

## Anatomy

### Scroll time picker

![Diagram identifying the 4 elements of a scroll time picker.](../../../assets/images/2d4ebe9d-mwag29x4-09-3p.webp)

1. Scroll field
2. Separator
3. Period selector
4. Input mode toggle

### Input & dial time picker

![Diagram identifying the 13 elements of a dial and input time picker.](../../../assets/images/deb86ba7-mwag63s1-10-3p.webp)

1. Scroll field
2. Selected active value
3. Separator
4. Container
5. Toggle label button
6. Period selector label text
7. Clock dial selector center
8. Clock dial selector track
9. Text buttons
10. Icon button
11. Clock dial selector container
12. Clock dial label text
13. Clock dial container

## Color

Color values are implemented through [design tokens](../../foundations/design-tokens/overview.md "Design tokens are the building blocks of all UI elements. The same tokens are used in designs, tools, and code."). For design, this means working with color values that correspond with tokens. For implementation, a color value will be a token that references a value. [Learn more about design tokens](../../foundations/design-tokens/overview.md)

### Scroll time picker color

![Side-by-side light and dark diagrams identifying the 9 different color elements of a scroll time picker.](../../../assets/images/e865a8cc-mwagarlr-11-3p.webp)

Scroll time picker color roles used for light and dark themes:

1. Surface container lowest
2. On surface
3. On surface
4. Outline
5. Primary container
6. On primary container
7. Surface container lowest
8. On surface variant
9. On surface variant

### Dial & input time picker color

![Side-by-side light and dark themed diagrams identifying the 13 different color elements of a dial and input time picker.](../../../assets/images/fadfc15c-mwagfk1v-12-3p.webp)

Dial and input time picker color roles used for light and dark themes:

1. Primary
2. Primary
3. On surface
4. Surface container lowest
5. Primary container
6. On primary container
7. Surface container lowest
8. On surface variant
9. Surface container lowest
10. On surface
11. Primary
12. On surface variant
13. Primary

## States

![Digram showing the 4 interactive states of a time picker, in both light theme and dark theme.](../../../assets/images/0ec32195-mwah3fls-13-3p.webp)

States for scroll (default), text input, and AM/PM buttons:

1. Enabled
2. Hovered
3. Focused
4. Pressed
5. Disabled
6. Error

![Digram showing the 3 interactive states of a time picker’s clock dials, in both light and dark theme.](../../../assets/images/486db4e3-mwah4qb5-14-3p.webp)

States for clock dials:

1. Enabled
2. Hovered
3. Focused

## Measurements

### Inline time picker (input & scroll)

![Diagram of scroll time picker measurements.](../../../assets/images/446a4845-mwahxsq8-15-3p.webp)

Scroll time picker padding and size measurements

### Modal time picker (input & scroll)

![Diagram of input time picker measurements.](../../../assets/images/8c9f51e3-mwai24qa-16-3p.webp)

Input time picker padding and size measurements

### Dial time picker (vertical)

![Diagram of vertical dial time picker measurements.](../../../assets/images/9d41b1ba-mwaidlwl-17-3p.webp)

Vertical dial time picker padding and size measurements

### Dial time picker (horizontal)

![Diagram of horizontal dial time picker measurements.](../../../assets/images/912a485d-mwaieqex-18-3p.webp)

Horizontal dial time picker padding and size measurements

<a id="298a79d2-01ae-42ac-bbf0-ec89cecd7d6e"></a>

## Baseline

### Tokens & specs

Select a token set to view in the table's menu. Baseline time picker token sets are organized into dial and input sets. [Learn more about design tokens](../../foundations/design-tokens/overview.md)

::: token-table time-pickers-2
**Time pickers tokens** · 2 token sets · 174 tokens · [live token table](https://m3.material.io/components/time-pickers/specs) · [full token data](../../../tokens/raws/time-pickers-2.json) · DSDB `TOKEN_TABLE.39f4b152dd9bd292`

- Default context: Theme: Light · Platform: Android · Audience: 3P · Motion scheme: Standard · Font: Static · Contrast: Default · iOS dark theme elevation: None · iOS weight setting: Default
- Not configurable here (group default used): Language height: Small · Device: Mobile
- Other contexts: Theme: Dark · Motion scheme: Expressive · Contrast: Medium contrast, High contrast · iOS weight setting: Bold. "Other contexts" lists values that differ from the default when only that one context changes.
- Reference chain: aliases from the token to its source value (`token → alias → … → value`). "—" means the token holds a literal value.

**Time picker - Input** · `md.comp.time-input` · 75 tokens

For input time pickers.

| Group | Token | Type | Reference chain | Resolved value | Other contexts |
| --- | --- | --- | --- | --- | --- |
| Enabled › Container | `md.comp.time-input.container.color` | Color | `md.sys.color.surface-container-high` → `md.ref.palette.neutral92` | `#ECE6F0` | Dark: `#2B2930` via `md.ref.palette.neutral17` |
| Enabled › Container | `md.comp.time-input.container.elevation` | Elevation | `md.sys.elevation.level3` | `6dp` | — |
| Enabled › Container | `md.comp.time-input.surface-tint-layer.color` (deprecated) | Color | `md.sys.color.surface-tint` → `md.sys.color.primary` → `md.ref.palette.primary40` | `#6750A4` | Dark: `#D0BCFF` via `md.ref.palette.primary80`<br>Medium contrast: `#4F378B` via `md.ref.palette.primary30`<br>High contrast: `#381E72` via `md.ref.palette.primary20` |
| Enabled › Container | `md.comp.time-input.container.shape` | Shape | `md.sys.shape.corner.extra-large` | `Rounded corners 28dp` | — |
| Enabled › Container | `md.comp.time-input.time-input-field.container.color` | Color | `md.sys.color.surface-container-highest` → `md.ref.palette.neutral90` | `#E6E0E9` | Dark: `#36343B` via `md.ref.palette.neutral22` |
| Enabled › Container | `md.comp.time-input.time-input-field.container.shape` | Shape | `md.sys.shape.corner.small` | `Rounded corners 8dp` | — |
| Enabled › Container | `md.comp.time-input.period-selector.selected.container.color` | Color | `md.sys.color.tertiary-container` → `md.ref.palette.tertiary90` | `#FFD8E4` | Dark: `#633B48` via `md.ref.palette.tertiary30`<br>Medium contrast: `#7D5260` via `md.ref.palette.tertiary40`<br>High contrast: `#633B48` via `md.ref.palette.tertiary30` |
| Enabled › Container | `md.comp.time-input.period-selector.container.shape` | Shape | `md.sys.shape.corner.small` | `Rounded corners 8dp` | — |
| Enabled › Container | `md.comp.time-input.period-selector.outline.color` | Color | `md.sys.color.outline` → `md.ref.palette.neutral-variant50` | `#79747E` | Dark: `#938F99` via `md.ref.palette.neutral-variant60`<br>Medium contrast: `#49454F` via `md.ref.palette.neutral-variant30`<br>High contrast: `#322F37` via `md.ref.palette.neutral-variant20` |
| Enabled › Container | `md.comp.time-input.period-selector.outline.width` | Length | — | `1dp` | — |
| Enabled › Container | `md.comp.time-input.time-input-field.container.width` | Length | — | `96dp` | — |
| Enabled › Container | `md.comp.time-input.time-input-field.container.height` | Length | — | `72dp` | — |
| Enabled › Container | `md.comp.time-input.period-selector.container.width` | Length | — | `52dp` | — |
| Enabled › Container | `md.comp.time-input.period-selector.container.height` | Length | — | `72dp` | — |
| Enabled › Label text | `md.comp.time-input.time-input-field.label-text.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Enabled › Label text | `md.comp.time-input.time-input-field.label-text.font` | Font names | `md.sys.typescale.display-medium.font` → `md.ref.typeface.brand` | `Roboto` | — |
| Enabled › Label text | `md.comp.time-input.time-input-field.label-text.line-height` | Line height | `md.sys.typescale.display-medium.line-height` | `52pt` | — |
| Enabled › Label text | `md.comp.time-input.time-input-field.label-text.size` | Font size | `md.sys.typescale.display-medium.size` | `45pt` | — |
| Enabled › Label text | `md.comp.time-input.time-input-field.label-text.weight` | Font weight | `md.sys.typescale.display-medium.weight` → `md.ref.typeface.weight-regular` | `400` | — |
| Enabled › Label text | `md.comp.time-input.time-input-field.label-text.tracking` | Font tracking | `md.sys.typescale.display-medium.tracking` | `0pt` | — |
| Enabled › Label text | `md.comp.time-input.time-input-field.label-text.type` | Typography | composite<br>font names: `md.comp.time-input.time-input-field.label-text.font` → `md.sys.typescale.display-medium.font` → `md.ref.typeface.brand`<br>font weight: `md.comp.time-input.time-input-field.label-text.weight` → `md.sys.typescale.display-medium.weight` → `md.ref.typeface.weight-regular`<br>font size: `md.comp.time-input.time-input-field.label-text.size` → `md.sys.typescale.display-medium.size`<br>line height: `md.comp.time-input.time-input-field.label-text.line-height` → `md.sys.typescale.display-medium.line-height`<br>font tracking: `md.comp.time-input.time-input-field.label-text.tracking` → `md.sys.typescale.display-medium.tracking` | `Roboto · weight 400 · size 45pt · line height 52pt · tracking 0pt` | — |
| Enabled › Label text | `md.comp.time-input.period-selector.selected.label-text.color` | Color | `md.sys.color.on-tertiary-container` → `md.ref.palette.tertiary30` | `#633B48` | Dark: `#FFD8E4` via `md.ref.palette.tertiary90`<br>Medium contrast: `#FFFFFF` via `md.ref.palette.tertiary100`<br>High contrast: `#FFFFFF` via `md.ref.palette.tertiary100` |
| Enabled › Label text | `md.comp.time-input.period-selector.unselected.label-text.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Enabled › Label text | `md.comp.time-input.period-selector.label-text.font` | Font names | `md.sys.typescale.title-medium.font` → `md.ref.typeface.plain` | `Roboto` | — |
| Enabled › Label text | `md.comp.time-input.period-selector.label-text.line-height` | Line height | `md.sys.typescale.title-medium.line-height` | `24pt` | — |
| Enabled › Label text | `md.comp.time-input.period-selector.label-text.size` | Font size | `md.sys.typescale.title-medium.size` | `16pt` | — |
| Enabled › Label text | `md.comp.time-input.period-selector.label-text.weight` | Font weight | `md.sys.typescale.title-medium.weight` → `md.ref.typeface.weight-medium` | `500` | — |
| Enabled › Label text | `md.comp.time-input.period-selector.label-text.tracking` | Font tracking | `md.sys.typescale.title-medium.tracking` | `0.15pt` | — |
| Enabled › Label text | `md.comp.time-input.period-selector.label-text.type` | Typography | composite<br>font names: `md.comp.time-input.period-selector.label-text.font` → `md.sys.typescale.title-medium.font` → `md.ref.typeface.plain`<br>font weight: `md.comp.time-input.period-selector.label-text.weight` → `md.sys.typescale.title-medium.weight` → `md.ref.typeface.weight-medium`<br>font size: `md.comp.time-input.period-selector.label-text.size` → `md.sys.typescale.title-medium.size`<br>line height: `md.comp.time-input.period-selector.label-text.line-height` → `md.sys.typescale.title-medium.line-height`<br>font tracking: `md.comp.time-input.period-selector.label-text.tracking` → `md.sys.typescale.title-medium.tracking` | `Roboto · weight 500 · size 16pt · line height 24pt · tracking 0.15pt` | — |
| Enabled › Headline | `md.comp.time-input.headline.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Enabled › Headline | `md.comp.time-input.headline.font` | Font names | `md.sys.typescale.label-medium.font` → `md.ref.typeface.plain` | `Roboto` | — |
| Enabled › Headline | `md.comp.time-input.headline.line-height` | Line height | `md.sys.typescale.label-medium.line-height` | `16pt` | — |
| Enabled › Headline | `md.comp.time-input.headline.size` | Font size | `md.sys.typescale.label-medium.size` | `12pt` | — |
| Enabled › Headline | `md.comp.time-input.headline.weight` | Font weight | `md.sys.typescale.label-medium.weight` → `md.ref.typeface.weight-medium` | `500` | — |
| Enabled › Headline | `md.comp.time-input.headline.tracking` | Font tracking | `md.sys.typescale.label-medium.tracking` | `0.5pt` | — |
| Enabled › Headline | `md.comp.time-input.headline.type` | Typography | composite<br>font names: `md.comp.time-input.headline.font` → `md.sys.typescale.label-medium.font` → `md.ref.typeface.plain`<br>font weight: `md.comp.time-input.headline.weight` → `md.sys.typescale.label-medium.weight` → `md.ref.typeface.weight-medium`<br>font size: `md.comp.time-input.headline.size` → `md.sys.typescale.label-medium.size`<br>line height: `md.comp.time-input.headline.line-height` → `md.sys.typescale.label-medium.line-height`<br>font tracking: `md.comp.time-input.headline.tracking` → `md.sys.typescale.label-medium.tracking` | `Roboto · weight 500 · size 12pt · line height 16pt · tracking 0.5pt` | — |
| Enabled › Supporting text | `md.comp.time-input.time-input-field.supporting-text.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Enabled › Supporting text | `md.comp.time-input.time-input-field.supporting-text.font` | Font names | `md.sys.typescale.body-small.font` → `md.ref.typeface.plain` | `Roboto` | — |
| Enabled › Supporting text | `md.comp.time-input.time-input-field.supporting-text.line-height` | Line height | `md.sys.typescale.body-small.line-height` | `16pt` | — |
| Enabled › Supporting text | `md.comp.time-input.time-input-field.supporting-text.size` | Font size | `md.sys.typescale.body-small.size` | `12pt` | — |
| Enabled › Supporting text | `md.comp.time-input.time-input-field.supporting-text.weight` | Font weight | `md.sys.typescale.body-small.weight` → `md.ref.typeface.weight-regular` | `400` | — |
| Enabled › Supporting text | `md.comp.time-input.time-input-field.supporting-text.tracking` | Font tracking | `md.sys.typescale.body-small.tracking` | `0.4pt` | — |
| Enabled › Supporting text | `md.comp.time-input.time-input-field.supporting-text.type` | Typography | composite<br>font names: `md.comp.time-input.time-input-field.supporting-text.font` → `md.sys.typescale.body-small.font` → `md.ref.typeface.plain`<br>font weight: `md.comp.time-input.time-input-field.supporting-text.weight` → `md.sys.typescale.body-small.weight` → `md.ref.typeface.weight-regular`<br>font size: `md.comp.time-input.time-input-field.supporting-text.size` → `md.sys.typescale.body-small.size`<br>line height: `md.comp.time-input.time-input-field.supporting-text.line-height` → `md.sys.typescale.body-small.line-height`<br>font tracking: `md.comp.time-input.time-input-field.supporting-text.tracking` → `md.sys.typescale.body-small.tracking` | `Roboto · weight 400 · size 12pt · line height 16pt · tracking 0.4pt` | — |
| Enabled › Separator | `md.comp.time-input.time-input-field.separator.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Enabled › Separator | `md.comp.time-input.time-input-field.separator.font` | Font names | `md.sys.typescale.display-large.font` → `md.ref.typeface.brand` | `Roboto` | — |
| Enabled › Separator | `md.comp.time-input.time-input-field.separator.line-height` | Line height | `md.sys.typescale.display-large.line-height` | `64pt` | — |
| Enabled › Separator | `md.comp.time-input.time-input-field.separator.size` | Font size | `md.sys.typescale.display-large.size` | `57pt` | — |
| Enabled › Separator | `md.comp.time-input.time-input-field.separator.weight` | Font weight | `md.sys.typescale.display-large.weight` → `md.ref.typeface.weight-regular` | `400` | — |
| Enabled › Separator | `md.comp.time-input.time-input-field.separator.tracking` | Font tracking | `md.sys.typescale.display-large.tracking` | `-0.25pt` | — |
| Enabled › Separator | `md.comp.time-input.time-input-field.separator.type` | Typography | composite<br>font names: `md.comp.time-input.time-input-field.separator.font` → `md.sys.typescale.display-large.font` → `md.ref.typeface.brand`<br>font weight: `md.comp.time-input.time-input-field.separator.weight` → `md.sys.typescale.display-large.weight` → `md.ref.typeface.weight-regular`<br>font size: `md.comp.time-input.time-input-field.separator.size` → `md.sys.typescale.display-large.size`<br>line height: `md.comp.time-input.time-input-field.separator.line-height` → `md.sys.typescale.display-large.line-height`<br>font tracking: `md.comp.time-input.time-input-field.separator.tracking` → `md.sys.typescale.display-large.tracking` | `Roboto · weight 400 · size 57pt · line height 64pt · tracking -0.25pt` | — |
| Hovered › Label text | `md.comp.time-input.time-input-field.hover.label-text.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Hovered › Label text | `md.comp.time-input.period-selector.selected.hover.label-text.color` | Color | `md.sys.color.on-tertiary-container` → `md.ref.palette.tertiary30` | `#633B48` | Dark: `#FFD8E4` via `md.ref.palette.tertiary90`<br>Medium contrast: `#FFFFFF` via `md.ref.palette.tertiary100`<br>High contrast: `#FFFFFF` via `md.ref.palette.tertiary100` |
| Hovered › Label text | `md.comp.time-input.period-selector.unselected.hover.label-text.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Hovered › State layer | `md.comp.time-input.time-input-field.hover.state-layer.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Hovered › State layer | `md.comp.time-input.time-input-field.hover.state-layer.opacity` | Opacity | `md.sys.state.hover.state-layer-opacity` | `0.08` | — |
| Hovered › State layer | `md.comp.time-input.period-selector.selected.hover.state-layer.color` | Color | `md.sys.color.on-tertiary-container` → `md.ref.palette.tertiary30` | `#633B48` | Dark: `#FFD8E4` via `md.ref.palette.tertiary90`<br>Medium contrast: `#FFFFFF` via `md.ref.palette.tertiary100`<br>High contrast: `#FFFFFF` via `md.ref.palette.tertiary100` |
| Hovered › State layer | `md.comp.time-input.period-selector.unselected.hover.state-layer.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Hovered › State layer | `md.comp.time-input.period-selector.hover.state-layer.opacity` | Opacity | `md.sys.state.hover.state-layer-opacity` | `0.08` | — |
| Focused › Container | `md.comp.time-input.time-input-field.focus.container.color` | Color | `md.sys.color.primary-container` → `md.ref.palette.primary90` | `#EADDFF` | Dark: `#4F378B` via `md.ref.palette.primary30`<br>Medium contrast: `#6750A4` via `md.ref.palette.primary40`<br>High contrast: `#4F378B` via `md.ref.palette.primary30` |
| Focused › Container | `md.comp.time-input.time-input-field.focus.outline.color` | Color | `md.sys.color.primary` → `md.ref.palette.primary40` | `#6750A4` | Dark: `#D0BCFF` via `md.ref.palette.primary80`<br>Medium contrast: `#4F378B` via `md.ref.palette.primary30`<br>High contrast: `#381E72` via `md.ref.palette.primary20` |
| Focused › Container | `md.comp.time-input.time-input-field.focus.outline.width` | Length | — | `2dp` | — |
| Focused › Label text | `md.comp.time-input.time-input-field.focus.label-text.color` | Color | `md.sys.color.on-primary-container` → `md.ref.palette.primary30` | `#4F378B` | Dark: `#EADDFF` via `md.ref.palette.primary90`<br>Medium contrast: `#FFFFFF` via `md.ref.palette.primary100`<br>High contrast: `#FFFFFF` via `md.ref.palette.primary100` |
| Focused › Label text | `md.comp.time-input.period-selector.selected.focus.label-text.color` | Color | `md.sys.color.on-tertiary-container` → `md.ref.palette.tertiary30` | `#633B48` | Dark: `#FFD8E4` via `md.ref.palette.tertiary90`<br>Medium contrast: `#FFFFFF` via `md.ref.palette.tertiary100`<br>High contrast: `#FFFFFF` via `md.ref.palette.tertiary100` |
| Focused › Label text | `md.comp.time-input.period-selector.unselected.focus.label-text.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Focused › State layer | `md.comp.time-input.period-selector.selected.focus.state-layer.color` | Color | `md.sys.color.on-tertiary-container` → `md.ref.palette.tertiary30` | `#633B48` | Dark: `#FFD8E4` via `md.ref.palette.tertiary90`<br>Medium contrast: `#FFFFFF` via `md.ref.palette.tertiary100`<br>High contrast: `#FFFFFF` via `md.ref.palette.tertiary100` |
| Focused › State layer | `md.comp.time-input.period-selector.unselected.focus.state-layer.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Focused › State layer | `md.comp.time-input.period-selector.focus.state-layer.opacity` | Opacity | `md.sys.state.focus.state-layer-opacity` | `0.1` | — |
| Focused › Focus indicator | `md.comp.time-input.focus.indicator.color` | Color | `md.sys.color.secondary` → `md.ref.palette.secondary40` | `#625B71` | Dark: `#CCC2DC` via `md.ref.palette.secondary80`<br>Medium contrast: `#4A4458` via `md.ref.palette.secondary30`<br>High contrast: `#332D41` via `md.ref.palette.secondary20` |
| Focused › Focus indicator | `md.comp.time-input.focus.indicator.thickness` | Length | `md.sys.state.focus-indicator.thickness` | `3dp` | — |
| Focused › Focus indicator | `md.comp.time-input.focus.indicator.outline.offset` | Length | `md.sys.state.focus-indicator.outer-offset` | `2dp` | — |
| Pressed (ripple) › Label text | `md.comp.time-input.period-selector.selected.pressed.label-text.color` | Color | `md.sys.color.on-tertiary-container` → `md.ref.palette.tertiary30` | `#633B48` | Dark: `#FFD8E4` via `md.ref.palette.tertiary90`<br>Medium contrast: `#FFFFFF` via `md.ref.palette.tertiary100`<br>High contrast: `#FFFFFF` via `md.ref.palette.tertiary100` |
| Pressed (ripple) › Label text | `md.comp.time-input.period-selector.unselected.pressed.label-text.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Pressed (ripple) › State layer | `md.comp.time-input.period-selector.selected.pressed.state-layer.color` | Color | `md.sys.color.on-tertiary-container` → `md.ref.palette.tertiary30` | `#633B48` | Dark: `#FFD8E4` via `md.ref.palette.tertiary90`<br>Medium contrast: `#FFFFFF` via `md.ref.palette.tertiary100`<br>High contrast: `#FFFFFF` via `md.ref.palette.tertiary100` |
| Pressed (ripple) › State layer | `md.comp.time-input.period-selector.unselected.pressed.state-layer.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Pressed (ripple) › State layer | `md.comp.time-input.period-selector.pressed.state-layer.opacity` | Opacity | `md.sys.state.pressed.state-layer-opacity` | `0.1` | — |

**Time picker - Dial** · `md.comp.time-picker` · 99 tokens

For dial time pickers.

| Group | Token | Type | Reference chain | Resolved value | Other contexts |
| --- | --- | --- | --- | --- | --- |
| Enabled › Container | `md.comp.time-picker.container.color` | Color | `md.sys.color.surface-container-high` → `md.ref.palette.neutral92` | `#ECE6F0` | Dark: `#2B2930` via `md.ref.palette.neutral17` |
| Enabled › Container | `md.comp.time-picker.container.elevation` | Elevation | `md.sys.elevation.level3` | `6dp` | — |
| Enabled › Container | `md.comp.time-picker.surface-tint-layer.color` (deprecated) | Color | `md.sys.color.surface-tint` → `md.sys.color.primary` → `md.ref.palette.primary40` | `#6750A4` | Dark: `#D0BCFF` via `md.ref.palette.primary80`<br>Medium contrast: `#4F378B` via `md.ref.palette.primary30`<br>High contrast: `#381E72` via `md.ref.palette.primary20` |
| Enabled › Container | `md.comp.time-picker.container.shape` | Shape | `md.sys.shape.corner.extra-large` | `Rounded corners 28dp` | — |
| Enabled › Container | `md.comp.time-picker.time-selector.selected.container.color` | Color | `md.sys.color.primary-container` → `md.ref.palette.primary90` | `#EADDFF` | Dark: `#4F378B` via `md.ref.palette.primary30`<br>Medium contrast: `#6750A4` via `md.ref.palette.primary40`<br>High contrast: `#4F378B` via `md.ref.palette.primary30` |
| Enabled › Container | `md.comp.time-picker.time-selector.unselected.container.color` | Color | `md.sys.color.surface-container-highest` → `md.ref.palette.neutral90` | `#E6E0E9` | Dark: `#36343B` via `md.ref.palette.neutral22` |
| Enabled › Container | `md.comp.time-picker.time-selector.container.shape` | Shape | `md.sys.shape.corner.small` | `Rounded corners 8dp` | — |
| Enabled › Container | `md.comp.time-picker.period-selector.selected.container.color` | Color | `md.sys.color.tertiary-container` → `md.ref.palette.tertiary90` | `#FFD8E4` | Dark: `#633B48` via `md.ref.palette.tertiary30`<br>Medium contrast: `#7D5260` via `md.ref.palette.tertiary40`<br>High contrast: `#633B48` via `md.ref.palette.tertiary30` |
| Enabled › Container | `md.comp.time-picker.period-selector.container.shape` | Shape | `md.sys.shape.corner.small` | `Rounded corners 8dp` | — |
| Enabled › Container | `md.comp.time-picker.period-selector.outline.color` | Color | `md.sys.color.outline` → `md.ref.palette.neutral-variant50` | `#79747E` | Dark: `#938F99` via `md.ref.palette.neutral-variant60`<br>Medium contrast: `#49454F` via `md.ref.palette.neutral-variant30`<br>High contrast: `#322F37` via `md.ref.palette.neutral-variant20` |
| Enabled › Container | `md.comp.time-picker.period-selector.outline.width` | Length | — | `1dp` | — |
| Enabled › Container | `md.comp.time-picker.clock-dial.color.ignore` (deprecated) | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Enabled › Container | `md.comp.time-picker.clock-dial.shape.ignore` (deprecated) | Shape | `md.sys.shape.corner.full` | `Circular (fully rounded)` | — |
| Enabled › Container | `md.comp.time-picker.clock-dial.selector.handle.container.color` | Color | `md.sys.color.primary` → `md.ref.palette.primary40` | `#6750A4` | Dark: `#D0BCFF` via `md.ref.palette.primary80`<br>Medium contrast: `#4F378B` via `md.ref.palette.primary30`<br>High contrast: `#381E72` via `md.ref.palette.primary20` |
| Enabled › Container | `md.comp.time-picker.clock-dial.selector.handle.container.shape` | Shape | `md.sys.shape.corner.full` | `Circular (fully rounded)` | — |
| Enabled › Container | `md.comp.time-picker.clock-dial.selector.center.container.color` | Color | `md.sys.color.primary` → `md.ref.palette.primary40` | `#6750A4` | Dark: `#D0BCFF` via `md.ref.palette.primary80`<br>Medium contrast: `#4F378B` via `md.ref.palette.primary30`<br>High contrast: `#381E72` via `md.ref.palette.primary20` |
| Enabled › Container | `md.comp.time-picker.clock-dial.selector.center.container.shape` | Shape | `md.sys.shape.corner.full` | `Circular (fully rounded)` | — |
| Enabled › Container | `md.comp.time-picker.clock-dial.selector.track.container.color` | Color | `md.sys.color.primary` → `md.ref.palette.primary40` | `#6750A4` | Dark: `#D0BCFF` via `md.ref.palette.primary80`<br>Medium contrast: `#4F378B` via `md.ref.palette.primary30`<br>High contrast: `#381E72` via `md.ref.palette.primary20` |
| Enabled › Container | `md.comp.time-picker.time-selector.container.width` | Length | — | `96dp` | — |
| Enabled › Container | `md.comp.time-picker.time-selector.24h-vertical.container.width` | Length | — | `114dp` | — |
| Enabled › Container | `md.comp.time-picker.time-selector.container.height` | Length | — | `80dp` | — |
| Enabled › Container | `md.comp.time-picker.period-selector.vertical.container.width` | Length | — | `52dp` | — |
| Enabled › Container | `md.comp.time-picker.period-selector.vertical.container.height` | Length | — | `80dp` | — |
| Enabled › Container | `md.comp.time-picker.period-selector.horizontal.container.width` | Length | — | `216dp` | — |
| Enabled › Container | `md.comp.time-picker.period-selector.horizontal.container.height` | Length | — | `38dp` | — |
| Enabled › Container | `md.comp.time-picker.clock-dial.container.size` | Length | — | `256dp` | — |
| Enabled › Container | `md.comp.time-picker.clock-dial.selector.handle.container.size` | Length | — | `48dp` | — |
| Enabled › Container | `md.comp.time-picker.clock-dial.selector.center.container.size` | Length | — | `8dp` | — |
| Enabled › Container | `md.comp.time-picker.clock-dial.selector.track.container.width` | Length | — | `2dp` | — |
| Enabled › Container | `md.comp.time-picker.clock-dial.color` | Color | `md.sys.color.surface-container-highest` → `md.ref.palette.neutral90` | `#E6E0E9` | Dark: `#36343B` via `md.ref.palette.neutral22` |
| Enabled › Container | `md.comp.time-picker.clock-dial.shape` | Shape | `md.sys.shape.corner.full` | `Circular (fully rounded)` | — |
| Enabled › Label text | `md.comp.time-picker.time-selector.selected.label-text.color` | Color | `md.sys.color.on-primary-container` → `md.ref.palette.primary30` | `#4F378B` | Dark: `#EADDFF` via `md.ref.palette.primary90`<br>Medium contrast: `#FFFFFF` via `md.ref.palette.primary100`<br>High contrast: `#FFFFFF` via `md.ref.palette.primary100` |
| Enabled › Label text | `md.comp.time-picker.time-selector.unselected.label-text.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Enabled › Label text | `md.comp.time-picker.time-selector.label-text.font` | Font names | `md.sys.typescale.display-large.font` → `md.ref.typeface.brand` | `Roboto` | — |
| Enabled › Label text | `md.comp.time-picker.time-selector.label-text.line-height` | Line height | `md.sys.typescale.display-large.line-height` | `64pt` | — |
| Enabled › Label text | `md.comp.time-picker.time-selector.label-text.size` | Font size | `md.sys.typescale.display-large.size` | `57pt` | — |
| Enabled › Label text | `md.comp.time-picker.time-selector.label-text.weight` | Font weight | `md.sys.typescale.display-large.weight` → `md.ref.typeface.weight-regular` | `400` | — |
| Enabled › Label text | `md.comp.time-picker.time-selector.label-text.tracking` | Font tracking | `md.sys.typescale.display-large.tracking` | `-0.25pt` | — |
| Enabled › Label text | `md.comp.time-picker.time-selector.label-text.type` | Typography | composite<br>font names: `md.comp.time-picker.time-selector.label-text.font` → `md.sys.typescale.display-large.font` → `md.ref.typeface.brand`<br>font weight: `md.comp.time-picker.time-selector.label-text.weight` → `md.sys.typescale.display-large.weight` → `md.ref.typeface.weight-regular`<br>font size: `md.comp.time-picker.time-selector.label-text.size` → `md.sys.typescale.display-large.size`<br>line height: `md.comp.time-picker.time-selector.label-text.line-height` → `md.sys.typescale.display-large.line-height`<br>font tracking: `md.comp.time-picker.time-selector.label-text.tracking` → `md.sys.typescale.display-large.tracking` | `Roboto · weight 400 · size 57pt · line height 64pt · tracking -0.25pt` | — |
| Enabled › Label text | `md.comp.time-picker.period-selector.selected.label-text.color` | Color | `md.sys.color.on-tertiary-container` → `md.ref.palette.tertiary30` | `#633B48` | Dark: `#FFD8E4` via `md.ref.palette.tertiary90`<br>Medium contrast: `#FFFFFF` via `md.ref.palette.tertiary100`<br>High contrast: `#FFFFFF` via `md.ref.palette.tertiary100` |
| Enabled › Label text | `md.comp.time-picker.period-selector.unselected.label-text.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Enabled › Label text | `md.comp.time-picker.period-selector.label-text.font` | Font names | `md.sys.typescale.title-medium.font` → `md.ref.typeface.plain` | `Roboto` | — |
| Enabled › Label text | `md.comp.time-picker.period-selector.label-text.line-height` | Line height | `md.sys.typescale.title-medium.line-height` | `24pt` | — |
| Enabled › Label text | `md.comp.time-picker.period-selector.label-text.size` | Font size | `md.sys.typescale.title-medium.size` | `16pt` | — |
| Enabled › Label text | `md.comp.time-picker.period-selector.label-text.weight` | Font weight | `md.sys.typescale.title-medium.weight` → `md.ref.typeface.weight-medium` | `500` | — |
| Enabled › Label text | `md.comp.time-picker.period-selector.label-text.tracking` | Font tracking | `md.sys.typescale.title-medium.tracking` | `0.15pt` | — |
| Enabled › Label text | `md.comp.time-picker.period-selector.label-text.type` | Typography | composite<br>font names: `md.comp.time-picker.period-selector.label-text.font` → `md.sys.typescale.title-medium.font` → `md.ref.typeface.plain`<br>font weight: `md.comp.time-picker.period-selector.label-text.weight` → `md.sys.typescale.title-medium.weight` → `md.ref.typeface.weight-medium`<br>font size: `md.comp.time-picker.period-selector.label-text.size` → `md.sys.typescale.title-medium.size`<br>line height: `md.comp.time-picker.period-selector.label-text.line-height` → `md.sys.typescale.title-medium.line-height`<br>font tracking: `md.comp.time-picker.period-selector.label-text.tracking` → `md.sys.typescale.title-medium.tracking` | `Roboto · weight 500 · size 16pt · line height 24pt · tracking 0.15pt` | — |
| Enabled › Label text | `md.comp.time-picker.clock-dial.selected.label-text.color` | Color | `md.sys.color.on-primary` → `md.ref.palette.primary100` | `#FFFFFF` | Dark: `#381E72` via `md.ref.palette.primary20` |
| Enabled › Label text | `md.comp.time-picker.clock-dial.unselected.label-text.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Enabled › Label text | `md.comp.time-picker.clock-dial.label-text.font` | Font names | `md.sys.typescale.body-large.font` → `md.ref.typeface.plain` | `Roboto` | — |
| Enabled › Label text | `md.comp.time-picker.clock-dial.label-text.line-height` | Line height | `md.sys.typescale.body-large.line-height` | `24pt` | — |
| Enabled › Label text | `md.comp.time-picker.clock-dial.label-text.size` | Font size | `md.sys.typescale.body-large.size` | `16pt` | — |
| Enabled › Label text | `md.comp.time-picker.clock-dial.label-text.weight` | Font weight | `md.sys.typescale.body-large.weight` → `md.ref.typeface.weight-regular` | `400` | — |
| Enabled › Label text | `md.comp.time-picker.clock-dial.label-text.tracking` | Font tracking | `md.sys.typescale.body-large.tracking` | `0.5pt` | — |
| Enabled › Label text | `md.comp.time-picker.clock-dial.label-text.type` | Typography | composite<br>font names: `md.comp.time-picker.clock-dial.label-text.font` → `md.sys.typescale.body-large.font` → `md.ref.typeface.plain`<br>font weight: `md.comp.time-picker.clock-dial.label-text.weight` → `md.sys.typescale.body-large.weight` → `md.ref.typeface.weight-regular`<br>font size: `md.comp.time-picker.clock-dial.label-text.size` → `md.sys.typescale.body-large.size`<br>line height: `md.comp.time-picker.clock-dial.label-text.line-height` → `md.sys.typescale.body-large.line-height`<br>font tracking: `md.comp.time-picker.clock-dial.label-text.tracking` → `md.sys.typescale.body-large.tracking` | `Roboto · weight 400 · size 16pt · line height 24pt · tracking 0.5pt` | — |
| Enabled › Headline | `md.comp.time-picker.headline.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Enabled › Headline | `md.comp.time-picker.headline.font` | Font names | `md.sys.typescale.label-medium.font` → `md.ref.typeface.plain` | `Roboto` | — |
| Enabled › Headline | `md.comp.time-picker.headline.line-height` | Line height | `md.sys.typescale.label-medium.line-height` | `16pt` | — |
| Enabled › Headline | `md.comp.time-picker.headline.size` | Font size | `md.sys.typescale.label-medium.size` | `12pt` | — |
| Enabled › Headline | `md.comp.time-picker.headline.weight` | Font weight | `md.sys.typescale.label-medium.weight` → `md.ref.typeface.weight-medium` | `500` | — |
| Enabled › Headline | `md.comp.time-picker.headline.tracking` | Font tracking | `md.sys.typescale.label-medium.tracking` | `0.5pt` | — |
| Enabled › Headline | `md.comp.time-picker.headline.type` | Typography | composite<br>font names: `md.comp.time-picker.headline.font` → `md.sys.typescale.label-medium.font` → `md.ref.typeface.plain`<br>font weight: `md.comp.time-picker.headline.weight` → `md.sys.typescale.label-medium.weight` → `md.ref.typeface.weight-medium`<br>font size: `md.comp.time-picker.headline.size` → `md.sys.typescale.label-medium.size`<br>line height: `md.comp.time-picker.headline.line-height` → `md.sys.typescale.label-medium.line-height`<br>font tracking: `md.comp.time-picker.headline.tracking` → `md.sys.typescale.label-medium.tracking` | `Roboto · weight 500 · size 12pt · line height 16pt · tracking 0.5pt` | — |
| Enabled › Separator | `md.comp.time-picker.time-selector.separator.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Enabled › Separator | `md.comp.time-picker.time-selector.separator.font` | Font names | `md.sys.typescale.display-large.font` → `md.ref.typeface.brand` | `Roboto` | — |
| Enabled › Separator | `md.comp.time-picker.time-selector.separator.line-height` | Line height | `md.sys.typescale.display-large.line-height` | `64pt` | — |
| Enabled › Separator | `md.comp.time-picker.time-selector.separator.size` | Font size | `md.sys.typescale.display-large.size` | `57pt` | — |
| Enabled › Separator | `md.comp.time-picker.time-selector.separator.weight` | Font weight | `md.sys.typescale.display-large.weight` → `md.ref.typeface.weight-regular` | `400` | — |
| Enabled › Separator | `md.comp.time-picker.time-selector.separator.tracking` | Font tracking | `md.sys.typescale.display-large.tracking` | `-0.25pt` | — |
| Enabled › Separator | `md.comp.time-picker.time-selector.separator.type` | Typography | composite<br>font names: `md.comp.time-picker.time-selector.separator.font` → `md.sys.typescale.display-large.font` → `md.ref.typeface.brand`<br>font weight: `md.comp.time-picker.time-selector.separator.weight` → `md.sys.typescale.display-large.weight` → `md.ref.typeface.weight-regular`<br>font size: `md.comp.time-picker.time-selector.separator.size` → `md.sys.typescale.display-large.size`<br>line height: `md.comp.time-picker.time-selector.separator.line-height` → `md.sys.typescale.display-large.line-height`<br>font tracking: `md.comp.time-picker.time-selector.separator.tracking` → `md.sys.typescale.display-large.tracking` | `Roboto · weight 400 · size 57pt · line height 64pt · tracking -0.25pt` | — |
| Hovered › Label text | `md.comp.time-picker.time-selector.selected.hover.label-text.color` | Color | `md.sys.color.on-primary-container` → `md.ref.palette.primary30` | `#4F378B` | Dark: `#EADDFF` via `md.ref.palette.primary90`<br>Medium contrast: `#FFFFFF` via `md.ref.palette.primary100`<br>High contrast: `#FFFFFF` via `md.ref.palette.primary100` |
| Hovered › Label text | `md.comp.time-picker.time-selector.unselected.hover.label-text.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Hovered › Label text | `md.comp.time-picker.period-selector.selected.hover.label-text.color` | Color | `md.sys.color.on-tertiary-container` → `md.ref.palette.tertiary30` | `#633B48` | Dark: `#FFD8E4` via `md.ref.palette.tertiary90`<br>Medium contrast: `#FFFFFF` via `md.ref.palette.tertiary100`<br>High contrast: `#FFFFFF` via `md.ref.palette.tertiary100` |
| Hovered › Label text | `md.comp.time-picker.period-selector.unselected.hover.label-text.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Hovered › State layer | `md.comp.time-picker.time-selector.selected.hover.state-layer.color` | Color | `md.sys.color.on-primary-container` → `md.ref.palette.primary30` | `#4F378B` | Dark: `#EADDFF` via `md.ref.palette.primary90`<br>Medium contrast: `#FFFFFF` via `md.ref.palette.primary100`<br>High contrast: `#FFFFFF` via `md.ref.palette.primary100` |
| Hovered › State layer | `md.comp.time-picker.time-selector.unselected.hover.state-layer.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Hovered › State layer | `md.comp.time-picker.time-selector.hover.state-layer.opacity` | Opacity | `md.sys.state.hover.state-layer-opacity` | `0.08` | — |
| Hovered › State layer | `md.comp.time-picker.period-selector.selected.hover.state-layer.color` | Color | `md.sys.color.on-tertiary-container` → `md.ref.palette.tertiary30` | `#633B48` | Dark: `#FFD8E4` via `md.ref.palette.tertiary90`<br>Medium contrast: `#FFFFFF` via `md.ref.palette.tertiary100`<br>High contrast: `#FFFFFF` via `md.ref.palette.tertiary100` |
| Hovered › State layer | `md.comp.time-picker.period-selector.unselected.hover.state-layer.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Hovered › State layer | `md.comp.time-picker.period-selector.hover.state-layer.opacity` | Opacity | `md.sys.state.hover.state-layer-opacity` | `0.08` | — |
| Focused › Label text | `md.comp.time-picker.time-selector.selected.focus.label-text.color` | Color | `md.sys.color.on-primary-container` → `md.ref.palette.primary30` | `#4F378B` | Dark: `#EADDFF` via `md.ref.palette.primary90`<br>Medium contrast: `#FFFFFF` via `md.ref.palette.primary100`<br>High contrast: `#FFFFFF` via `md.ref.palette.primary100` |
| Focused › Label text | `md.comp.time-picker.time-selector.unselected.focus.label-text.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Focused › Label text | `md.comp.time-picker.period-selector.selected.focus.label-text.color` | Color | `md.sys.color.on-tertiary-container` → `md.ref.palette.tertiary30` | `#633B48` | Dark: `#FFD8E4` via `md.ref.palette.tertiary90`<br>Medium contrast: `#FFFFFF` via `md.ref.palette.tertiary100`<br>High contrast: `#FFFFFF` via `md.ref.palette.tertiary100` |
| Focused › Label text | `md.comp.time-picker.period-selector.unselected.focus.label-text.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Focused › State layer | `md.comp.time-picker.time-selector.selected.focus.state-layer.color` | Color | `md.sys.color.on-primary-container` → `md.ref.palette.primary30` | `#4F378B` | Dark: `#EADDFF` via `md.ref.palette.primary90`<br>Medium contrast: `#FFFFFF` via `md.ref.palette.primary100`<br>High contrast: `#FFFFFF` via `md.ref.palette.primary100` |
| Focused › State layer | `md.comp.time-picker.time-selector.unselected.focus.state-layer.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Focused › State layer | `md.comp.time-picker.time-selector.focus.state-layer.opacity` | Opacity | `md.sys.state.focus.state-layer-opacity` | `0.1` | — |
| Focused › State layer | `md.comp.time-picker.period-selector.selected.focus.state-layer.color` | Color | `md.sys.color.on-tertiary-container` → `md.ref.palette.tertiary30` | `#633B48` | Dark: `#FFD8E4` via `md.ref.palette.tertiary90`<br>Medium contrast: `#FFFFFF` via `md.ref.palette.tertiary100`<br>High contrast: `#FFFFFF` via `md.ref.palette.tertiary100` |
| Focused › State layer | `md.comp.time-picker.period-selector.unselected.focus.state-layer.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Focused › State layer | `md.comp.time-picker.period-selector.focus.state-layer.opacity` | Opacity | `md.sys.state.focus.state-layer-opacity` | `0.1` | — |
| Pressed (ripple) › Label text | `md.comp.time-picker.time-selector.selected.pressed.label-text.color` | Color | `md.sys.color.on-primary-container` → `md.ref.palette.primary30` | `#4F378B` | Dark: `#EADDFF` via `md.ref.palette.primary90`<br>Medium contrast: `#FFFFFF` via `md.ref.palette.primary100`<br>High contrast: `#FFFFFF` via `md.ref.palette.primary100` |
| Pressed (ripple) › Label text | `md.comp.time-picker.time-selector.unselected.pressed.label-text.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Pressed (ripple) › Label text | `md.comp.time-picker.period-selector.selected.pressed.label-text.color` | Color | `md.sys.color.on-tertiary-container` → `md.ref.palette.tertiary30` | `#633B48` | Dark: `#FFD8E4` via `md.ref.palette.tertiary90`<br>Medium contrast: `#FFFFFF` via `md.ref.palette.tertiary100`<br>High contrast: `#FFFFFF` via `md.ref.palette.tertiary100` |
| Pressed (ripple) › Label text | `md.comp.time-picker.period-selector.unselected.pressed.label-text.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Pressed (ripple) › State layer | `md.comp.time-picker.time-selector.selected.pressed.state-layer.color` | Color | `md.sys.color.on-primary-container` → `md.ref.palette.primary30` | `#4F378B` | Dark: `#EADDFF` via `md.ref.palette.primary90`<br>Medium contrast: `#FFFFFF` via `md.ref.palette.primary100`<br>High contrast: `#FFFFFF` via `md.ref.palette.primary100` |
| Pressed (ripple) › State layer | `md.comp.time-picker.time-selector.unselected.pressed.state-layer.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Pressed (ripple) › State layer | `md.comp.time-picker.time-selector.pressed.state-layer.opacity` | Opacity | `md.sys.state.pressed.state-layer-opacity` | `0.1` | — |
| Pressed (ripple) › State layer | `md.comp.time-picker.period-selector.selected.pressed.state-layer.color` | Color | `md.sys.color.on-tertiary-container` → `md.ref.palette.tertiary30` | `#633B48` | Dark: `#FFD8E4` via `md.ref.palette.tertiary90`<br>Medium contrast: `#FFFFFF` via `md.ref.palette.tertiary100`<br>High contrast: `#FFFFFF` via `md.ref.palette.tertiary100` |
| Pressed (ripple) › State layer | `md.comp.time-picker.period-selector.unselected.pressed.state-layer.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Pressed (ripple) › State layer | `md.comp.time-picker.period-selector.pressed.state-layer.opacity` | Opacity | `md.sys.state.pressed.state-layer-opacity` | `0.1` | — |
:::

## Configurations

Vertical and horizontal orientation for dial time picker is the same for expressive and baseline.

#### 24-hour dial time picker

![2 24-hour baseline time picker dials with vertical and horizontal layouts.](../../../assets/images/c8a93311-mwaloe9n-27-3p.webp)

1. 24h dial in vertical layout (default on mobile)
2. 24h dial in horizontal layout

#### 12-hour and 24-hour input time pickers

![Compare 12-hour and 24-hour baseline time picker inputs.](../../../assets/images/d8596a6b-mwalw0bp-28-3p.webp)

1. 12h input
2. 24h input

### Anatomy

#### Input time picker

![Diagram identifying the 10 elements of a baseline input time picker.](../../../assets/images/5e23f743-mwam5qzc-19-3p.webp)

1. Headline
2. Time input field separator
3. Container
4. Period selector container
5. Period selector label text
6. Text buttons
7. Icon button
8. Time input field supporting text
9. Time input field label text
10. Time input field container

#### Dial time picker

![Diagram identifying the 14 elements of a baseline dial time picker.](../../../assets/images/fdb241a1-mwam724l-20-3p.webp)

1. Headline
2. Time selector separator
3. Container
4. Period selector container
5. Period selector label text
6. Clock dial selector center
7. Clock dial selector track
8. Text buttons
9. Icon button
10. Clock dial selector container
11. Clock dial label text
12. Clock dial container
13. Time selector label text
14. Time selector container

### Color

Color values are implemented through [design tokens](../../foundations/design-tokens/overview.md "Design tokens are the building blocks of all UI elements. The same tokens are used in designs, tools, and code."). For design, this means working with color values that correspond with tokens. For implementation, a color value will be a token that references a value. [Learn more about design tokens](../../foundations/design-tokens/overview.md)

#### Input time picker color

![Side-by-side light and dark diagrams indicating the 13 different color elements of a time picker input.](../../../assets/images/5f7bbcc5-mwam8wa5-22-3p.webp)

Input time picker color roles used for light and dark themes:

1. On surface variant
2. On surface
3. Surface container highest
4. On surface
5. Tertiary container
6. On tertiary container
7. Surface container high
8. Outline
9. On surface
10. Primary
11. On surface variant
12. On primary container
13. Primary container

#### Dial time picker color

![Side-by-side light and dark diagrams identifying the 17 different color elements of a baseline dial time picker.](../../../assets/images/be39b900-mwamacq4-21-3p.webp)

Dial time picker color roles used for light and dark themes:

1. On surface variant
2. On surface
3. Surface container highest
4. On surface
5. Tertiary container
6. On tertiary container
7. Surface container high
8. Outline
9. On surface
10. Primary
11. On primary
12. Primary
13. On surface variant
14. On surface
15. Surface container highest
16. On primary container
17. Primary container

### States

![Digram showing the 4 interactive states of a time picker, in both light theme and dark theme.](../../../assets/images/ff269c5e-mwamogug-23-3p.webp)

1. Enabled
2. Hover
3. Focus
4. Pressed

[States specs can be found in the token module above](#2ccd9809-9246-4667-85fa-7747f4ac7349)

### Measurements

#### Input time picker

![Diagram of time picker input measurements.](../../../assets/images/ebaa39e4-mwampvhe-26-3p.webp)

Time picker input padding and size measurements

|           Element          |      Attribute     |  Value  |
| :------------------------: | :----------------: | :-----: |
|          Container         |        Width       | Dynamic |
|          Container         |       Height       | Dynamic |
|          Container         | Headline alignment |   Left  |
|          Container         | Top/bottom padding |   24dp  |
|          Container         | Left/right padding |   24dp  |
| Time input field container |        Width       |   96dp  |
| Time input field container |       Height       |   72dp  |
|  Period selector container |        Width       |   52dp  |
|  Period selector container |       Height       |   72dp  |

#### Dial time picker (vertical)

![Diagram of baseline vertical dial time picker measurements.](../../../assets/images/b46d0912-mwamriue-24-3p.webp)

Vertical dial time picker padding and size measurements

|           Element          |          Attribute         |  Value  |
| :------------------------: | :------------------------: | :-----: |
|          Container         |            Width           | Dynamic |
|          Container         |           Height           | Dynamic |
|          Container         |     Headline alignment     |   Left  |
|          Container         |     Top/bottom padding     |   24dp  |
|          Container         |     Left/right padding     |   24dp  |
|   Time selector container  |            Width           |   96dp  |
|   Time selector container  |    Width (24h vertical)    |  114dp  |
|   Time selector container  |           Height           |   80dp  |
|  Period selector container |   Width (vertical layout)  |   52dp  |
|  Period selector container |  Height (vertical layout)  |   80dp  |
|  Period selector container |  Width (horizontal layout) |  216dp  |
|  Period selector container | Height (horizontal layout) |   38dp  |
|    Clock dial container    |            Size            |  256dp  |
| Clock dial selector handle |            Size            |   48dp  |
| Clock dial selector center |            Size            |   8dp   |
|  Clock dial selector track |            Width           |   2dp   |

#### Dial time picker (horizontal)

![Diagram of baseline horizontal dial time picker measurements.](../../../assets/images/3cd49fd5-mwamtacw-25-3p.webp)

Horizontal dial time picker padding and size measurements

|           Element          |          Attribute         |  Value  |
| :------------------------: | :------------------------: | :-----: |
|          Container         |            Width           | Dynamic |
|          Container         |           Height           | Dynamic |
|          Container         |     Headline alignment     |   Left  |
|          Container         |     Top/bottom padding     |   24dp  |
|          Container         |     Left/right padding     |   24dp  |
|   Time selector container  |            Width           |   96dp  |
|   Time selector container  |    Width (24h vertical)    |  114dp  |
|   Time selector container  |           Height           |   80dp  |
|  Period selector container |   Width (vertical layout)  |   52dp  |
|  Period selector container |  Height (vertical layout)  |   80dp  |
|  Period selector container |  Width (horizontal layout) |  216dp  |
|  Period selector container | Height (horizontal layout) |   38dp  |
|    Clock dial container    |            Size            |  256dp  |
| Clock dial selector handle |            Size            |   48dp  |
| Clock dial selector center |            Size            |   8dp   |
|  Clock dial selector track |            Width           |   2dp   |

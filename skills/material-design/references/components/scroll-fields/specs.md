---
title: Scroll fields
slug: components/scroll-fields/specs
section: components
source: https://m3.material.io/components/scroll-fields/specs
updated: 2026-11-17T22:18:50.735Z
tab: Specs
description: Scroll fields select different units of measurement
header_image: ../../../assets/images/a872af55-mwbr0x5f-scroll-field.webp
---

# Scroll fields

Scroll fields select different units of measurement

[Overview](overview.md) · **Specs** · [Guidelines](guidelines.md) · [Accessibility](accessibility.md)

## Tokens & specs

Select a component variant below to see its elements, attributes, tokens, and their values. [Learn more about design tokens](../../foundations/design-tokens/overview.md)

::: token-table scroll-fields
**Scroll fields tokens** · 1 token set · 28 tokens · [live token table](https://m3.material.io/components/scroll-fields/specs) · [full token data](../../../tokens/raws/scroll-fields.json) · DSDB `TOKEN_TABLE.42f95ef205743188`

- Default context: Theme: Light · Platform: Android · Audience: 3P · Motion scheme: Standard · Font: Static · Contrast: Default · iOS dark theme elevation: None · iOS weight setting: Default
- Not configurable here (group default used): Language height: Small · Device: Mobile
- Other contexts: Theme: Dark · Platform: Web, Compose · Motion scheme: Expressive · Contrast: Medium contrast, High contrast · iOS weight setting: Bold. "Other contexts" lists values that differ from the default when only that one context changes.
- Reference chain: aliases from the token to its source value (`token → alias → … → value`). "—" means the token holds a literal value.

**Scroll field** · `md.comp.scroll-field` · 28 tokens

| Group | Token | Type | Reference chain | Resolved value | Other contexts |
| --- | --- | --- | --- | --- | --- |
| Enabled | `md.comp.scroll-field.container.min-height` | Length | — | `120dp` | — |
| Enabled | `md.comp.scroll-field.container-2-digits.min-width` | Length | — | `100dp` | — |
| Enabled | `md.comp.scroll-field.container-3-digits.min-width` | Length | — | `120dp` | — |
| Enabled | `md.comp.scroll-field.container-4-digits.min-width` | Length | — | `186dp` | — |
| Enabled | `md.comp.scroll-field.items.gap` | Length | `md.sys.measurement.space200` | `16dp` | — |
| Enabled | `md.comp.scroll-field.container.shape` | Shape | `md.sys.shape.corner.large` | `Rounded corners 16dp` | — |
| Enabled | `md.comp.scroll-field.container.color` | Color | `md.sys.color.surface-container-lowest` → `md.ref.palette.neutral100` | `#FFFFFF` | Dark: `#0F0D13` via `md.ref.palette.neutral4` |
| Enabled | `md.comp.scroll-field.item.unselected.color` | Color | `md.sys.color.outline` → `md.ref.palette.neutral-variant50` | `#79747E` | Dark: `#938F99` via `md.ref.palette.neutral-variant60`<br>Medium contrast: `#49454F` via `md.ref.palette.neutral-variant30`<br>High contrast: `#322F37` via `md.ref.palette.neutral-variant20` |
| Enabled | `md.comp.scroll-field.item.unselected.label-text.type` | Typography | `md.sys.typescale.display-medium` → composite<br>font names: `md.sys.typescale.display-medium.font` → `md.ref.typeface.brand`<br>font weight: `md.sys.typescale.display-medium.weight` → `md.ref.typeface.weight-regular`<br>font size: `md.sys.typescale.display-medium.size`<br>line height: `md.sys.typescale.display-medium.line-height`<br>font tracking: `md.sys.typescale.display-medium.tracking` | `Roboto · weight 400 · size 45pt · line height 52pt · tracking 0pt` | — |
| Enabled | `md.comp.scroll-field.item.selected.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Enabled | `md.comp.scroll-field.item.selected.label-text.type` | Typography | `md.sys.typescale.emphasized.display-large` → composite<br>font names: `md.sys.typescale.emphasized.display-large.font` → `md.ref.typeface.brand`<br>font weight: `md.sys.typescale.emphasized.display-large.weight` → `md.ref.typeface.weight-medium`<br>font size: `md.sys.typescale.emphasized.display-large.size`<br>line height: `md.sys.typescale.emphasized.display-large.line-height`<br>font tracking: `md.sys.typescale.emphasized.display-large.tracking` | `Roboto · weight 500 · size 57pt · line height 64pt · tracking -0.25pt` | — |
| Enabled | `md.comp.scroll-field.selection.transition` | Custom composite | `md.sys.motion.spring.fast.spatial` → composite<br>+2 variation axes | `damping 0.9 · stiffness 1400` | Expressive: `damping 0.6 · stiffness 800` via `md.sys.motion.spring.fast.spatial` |
| Enabled | `md.comp.scroll-field.state-layer.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Enabled | `md.comp.scroll-field.active.container.outline.color` | Color | `md.sys.color.primary` → `md.ref.palette.primary40` | `#6750A4` | Dark: `#D0BCFF` via `md.ref.palette.primary80`<br>Medium contrast: `#4F378B` via `md.ref.palette.primary30`<br>High contrast: `#381E72` via `md.ref.palette.primary20` |
| Enabled | `md.comp.scroll-field.active.container.outline.width` | Length | — | `2dp` | — |
| Enabled | `md.comp.scroll-field.active.item.selected.color` | Color | `md.sys.color.primary` → `md.ref.palette.primary40` | `#6750A4` | Dark: `#D0BCFF` via `md.ref.palette.primary80`<br>Medium contrast: `#4F378B` via `md.ref.palette.primary30`<br>High contrast: `#381E72` via `md.ref.palette.primary20` |
| Enabled | `md.comp.scroll-field.active.caret.color` | Color | `md.sys.color.primary` → `md.ref.palette.primary40` | `#6750A4` | Dark: `#D0BCFF` via `md.ref.palette.primary80`<br>Medium contrast: `#4F378B` via `md.ref.palette.primary30`<br>High contrast: `#381E72` via `md.ref.palette.primary20` |
| Enabled | `md.comp.scroll-field.container.height` | Length | — | `200dp` | — |
| Disabled | `md.comp.scroll-field.item.disabled.opacity` | Opacity | `md.sys.state.disabled.state-layer-opacity` | `0.38` | — |
| Disabled | `md.comp.scroll-field.active.container.disabled.outline.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Disabled | `md.comp.scroll-field.active.container.disabled.outline.opacity` | Opacity | `md.sys.state.disabled.state-layer-opacity` | `0.38` | — |
| Disabled | `md.comp.scroll-field.active.item.selected.disabled.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Disabled | `md.comp.scroll-field.container.disabled.opacity` | Opacity | `md.sys.state.disabled.state-layer-opacity` | `0.38` | — |
| Hovered | `md.comp.scroll-field.hovered.state-layer.opacity` | Opacity | `md.sys.state.hover.state-layer-opacity` | `0.08` | — |
| Focused | `md.comp.scroll-field.focused.indicator.color` | Color | `md.sys.color.secondary` → `md.ref.palette.secondary40` | `#625B71` | Dark: `#CCC2DC` via `md.ref.palette.secondary80`<br>Medium contrast: `#4A4458` via `md.ref.palette.secondary30`<br>High contrast: `#332D41` via `md.ref.palette.secondary20` |
| Focused | `md.comp.scroll-field.focused.indicator.thickness` | Length | `md.sys.state.focus-indicator.thickness` | `3dp` | — |
| Focused | `md.comp.scroll-field.focused.indicator.outline.outer-offset` | Length | `md.sys.state.focus-indicator.outer-offset` | `2dp` | — |
| Focused | `md.comp.scroll-field.focused.state-layer.opacity` | Opacity | `md.sys.state.focus.state-layer-opacity` | `0.1` | — |
:::

## Anatomy

![Diagram identifying the 6 elements of a scroll field.](../../../assets/images/0b914ffe-mwbncawf-01-3p.webp)

1. Scroll field container
2. Inactive number
3. Active number
4. Selected scroll field container
5. Selected active number
6. Cursor

## Color

Color values are implemented through [design tokens](../../foundations/design-tokens/overview.md "Design tokens are the building blocks of all UI elements. The same tokens are used in designs, tools, and code."). For design, this means working with color values that correspond with tokens. For implementation, a color value will be a token that references a value. [Learn more about design tokens](../../foundations/design-tokens/overview.md)

![Side-by-side light and dark diagrams indicating the 6 different color elements of a scroll field.](../../../assets/images/71dc289e-mwbnddfl-02-3p.webp)

Scroll field color roles used for light and dark themes:

1. Surface container lowest
2. Outline
3. On surface
4. Primary
5. Primary
6. Primary

## States

![Side-by-side light and dark diagram showing the 8 interactive states of scroll fields.](../../../assets/images/c8c79586-mwbneeji-03-3p.webp)

1. Enabled (inactive)
2. Hovered (inactive)
3. Focused (inactive)
4. Disabled (inactive)
5. Enabled (active)
6. Hovered (active)
7. Focused (active)
8. Disabled (active)

## Measurements

Scroll fields hug the contents by default, down to a minimum width and height per size. In larger windows, the fields can fill the container instead, or have a custom fixed size.

![Diagram of width and height measurements for scroll fields, by number of digits.](../../../assets/images/1356bd24-mwbnf8lc-04-3p.webp)

1. Small (1-2 digits)
2. Medium (3 digits)
3. Large (4 digits)

## High contrast

High contrast mode is an accessibility feature that aims to maximize legibility by using a limited color palette, like black and white. [Learn more about high contrast](../../styles/color/system/how-the-system-works.md#0207ef40-7f0d-4da8-9280-f062aa6b3e04)

![Two fields, one with scroll and one with direct input, using high-contrast mode.](../../../assets/images/5282be0c-mwbng1dh-05-3p.webp)

Scroll field in high-contrast mode

---
title: Text fields
slug: components/text-fields/specs
section: components
source: https://m3.material.io/components/text-fields/specs
updated: 2026-12-09T22:00:41.776Z
tab: Specs
description: Text fields let users enter text into a UI. They typically appear in forms and dialogs.
header_image: ../../../assets/images/5eb7d58a-mxdnze3k-hero-1x1.webp
---

# Text fields

Text fields let users enter text into a UI. They typically appear in forms and dialogs.

[Overview](overview.md) · **Specs** · [Guidelines](guidelines.md) · [Accessibility](accessibility.md)

<a id="754056c9-0f97-4c82-bf13-6cc475a4c831"></a>

## Variants

Filled and outlined text fields have an expressive style with rounded corners, updated colors, and a compact design.

![Empty and populated filled and outlined expressive text fields.](../../../assets/images/8c4fab51-mxf4qfgh-01-3p.webp)

1. Filled
2. Outlined

## Baseline variants

Baseline filled and outlined text field variants are still available to use, but don’t have the latest visual style and shape. [See baseline text field specs](#2eefa57b-bf5f-4018-a0b3-68cce9b1f2be)

![Baseline variants for filled and outlined text fields.](../../../assets/images/0cca8894-mwxl6ot8-02-3p.webp)

Baseline filled text field (1) and outlined text field (2) are supported, but the new expressive text field is recommended for new designs

| **Variant**         |   **M3**  | **M3 Expressive** |
| ------------------- | :-------: | :---------------: |
| Filled text field   | Available |     Available     |
| Outlined text field | Available |     Available     |

## Tokens & specs

Select a component variant below to see its elements, attributes, tokens, and their values. [Learn about design tokens](../../foundations/design-tokens/overview.md)

::: token-table text-fields
**Text fields tokens** · 1 token set · 50 tokens · [live token table](https://m3.material.io/components/text-fields/specs) · [full token data](../../../tokens/raws/text-fields.json) · DSDB `TOKEN_TABLE.60990dd98dea0998`

- Default context: Theme: Light · Platform: Android · Audience: 3P · Motion scheme: Standard · Font: Static · Contrast: Default · iOS dark theme elevation: None · iOS weight setting: Default · Language height: Small · Device: Mobile
- Other contexts: Theme: Dark · Platform: iOS · Motion scheme: Expressive · Font: Variable, iOS bold · Contrast: Medium contrast, High contrast · iOS dark theme elevation: Elevated · iOS weight setting: Bold · Language height: Medium, Large, Extra large · Device: Desktop, Auto, TV. "Other contexts" lists values that differ from the default when only that one context changes.
- Reference chain: aliases from the token to its source value (`token → alias → … → value`). "—" means the token holds a literal value.

**Text fields** · `md.comp.text-fields` · 50 tokens

| Group | Token | Type | Reference chain | Resolved value | Other contexts |
| --- | --- | --- | --- | --- | --- |
| Enabled | `md.comp.text-fields.filled.container.color` | Color | `md.sys.color.surface-container` → `md.ref.palette.neutral94` | `#F3EDF7` | Dark: `#211F26` via `md.ref.palette.neutral12`<br>iOS: **Unresolved: value is undefined in this context** via `md.sys.color.surface-container` |
| Enabled | `md.comp.text-fields.outline.color` | Color | `md.sys.color.outline-variant` → `md.ref.palette.neutral-variant80` | `#CAC4D0` | Dark: `#49454F` via `md.ref.palette.neutral-variant30`<br>iOS: **Unresolved: value is undefined in this context** via `md.sys.color.outline-variant`<br>Medium contrast: `#79747E` via `md.ref.palette.neutral-variant50`<br>High contrast: `#49454F` via `md.ref.palette.neutral-variant30` |
| Enabled | `md.comp.text-fields.outline.width` | Length | — | `1dp` | — |
| Enabled | `md.comp.text-fields.container.shape` | Shape | `md.sys.shape.corner.medium` | `Rounded corners 12dp` | — |
| Enabled | `md.comp.text-fields.input-text.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>iOS: **Unresolved: value is undefined in this context** via `md.sys.color.on-surface`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Enabled | `md.comp.text-fields.input-text.placeholder.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>iOS: **Unresolved: value is undefined in this context** via `md.sys.color.on-surface-variant`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Enabled | `md.comp.text-fields.input-text.prefix.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>iOS: **Unresolved: value is undefined in this context** via `md.sys.color.on-surface`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Enabled | `md.comp.text-fields.input-text.suffix.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>iOS: **Unresolved: value is undefined in this context** via `md.sys.color.on-surface`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Enabled | `md.comp.text-fields.label-text.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>iOS: **Unresolved: value is undefined in this context** via `md.sys.color.on-surface-variant`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Enabled | `md.comp.text-fields.supporting-text.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>iOS: **Unresolved: value is undefined in this context** via `md.sys.color.on-surface-variant`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Enabled | `md.comp.text-fields.leading-icon.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>iOS: **Unresolved: value is undefined in this context** via `md.sys.color.on-surface-variant`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Enabled | `md.comp.text-fields.trailing-icon.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>iOS: **Unresolved: value is undefined in this context** via `md.sys.color.on-surface-variant`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Enabled | `md.comp.text-fields.caret.color` | Color | `md.sys.color.primary` → `md.ref.palette.primary40` | `#6750A4` | Dark: `#D0BCFF` via `md.ref.palette.primary80`<br>iOS: **Unresolved: value is undefined in this context** via `md.sys.color.primary`<br>Medium contrast: `#4F378B` via `md.ref.palette.primary30`<br>High contrast: `#381E72` via `md.ref.palette.primary20` |
| Enabled | `md.comp.text-fields.state-layer.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>iOS: **Unresolved: value is undefined in this context** via `md.sys.color.on-surface`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Disabled | `md.comp.text-fields.disabled.active-indicator.opacity` | Opacity | `md.sys.state.disabled.state-layer-opacity` | `0.38` | — |
| Disabled | `md.comp.text-fields.disabled.label-text.opacity` | Opacity | `md.sys.state.disabled.state-layer-opacity` | `0.38` | — |
| Disabled | `md.comp.text-fields.disabled.input-text.opacity` | Opacity | `md.sys.state.disabled.state-layer-opacity` | `0.38` | — |
| Disabled | `md.comp.text-fields.disabled.supporting-text.opacity` | Opacity | `md.sys.state.disabled.state-layer-opacity` | `0.38` | — |
| Disabled | `md.comp.text-fields.disabled.leading-icon.opacity` | Opacity | `md.sys.state.disabled.state-layer-opacity` | `0.38` | — |
| Disabled | `md.comp.text-fields.disabled.trailing-icon.opacity` | Opacity | `md.sys.state.disabled.state-layer-opacity` | `0.38` | — |
| Disabled | `md.comp.text-fields.disabled.container.opacity` | Opacity | — | `0.1` | — |
| Focused | `md.comp.text-fields.focused.state-layer.opacity` | Opacity | `md.sys.state.focus.state-layer-opacity` | `0.1` | — |
| Focused | `md.comp.text-fields.focused.indicator.color` | Color | `md.sys.color.primary` → `md.ref.palette.primary40` | `#6750A4` | Dark: `#D0BCFF` via `md.ref.palette.primary80`<br>iOS: **Unresolved: value is undefined in this context** via `md.sys.color.primary`<br>Medium contrast: `#4F378B` via `md.ref.palette.primary30`<br>High contrast: `#381E72` via `md.ref.palette.primary20` |
| Focused | `md.comp.text-fields.focused.indicator.thickness` | Length | `md.sys.state.focus-indicator.thickness` | `3dp` | — |
| Focused | `md.comp.text-fields.focused.indicator.outline.offset` | Length | `md.sys.state.focus-indicator.inner-offset` | `-3dp` | — |
| Hovered | `md.comp.text-fields.hovered.state-layer.opacity` | Opacity | `md.sys.state.hover.state-layer-opacity` | `0.08` | — |
| Error | `md.comp.text-fields.error.container.color` | Color | `md.sys.color.error-container` → `md.ref.palette.error90` | `#F9DEDC` | Dark: `#8C1D18` via `md.ref.palette.error30`<br>iOS: **Unresolved: value is undefined in this context** via `md.sys.color.error-container`<br>Medium contrast: `#B3261E` via `md.ref.palette.error40`<br>High contrast: `#8C1D18` via `md.ref.palette.error30` |
| Error | `md.comp.text-fields.error.container.outline` | Color | `md.sys.color.error` → `md.ref.palette.error40` | `#B3261E` | Dark: `#F2B8B5` via `md.ref.palette.error80`<br>iOS: **Unresolved: value is undefined in this context** via `md.sys.color.error`<br>Medium contrast: `#8C1D18` via `md.ref.palette.error30`<br>High contrast: `#601410` via `md.ref.palette.error20` |
| Error | `md.comp.text-fields.error.label-text.color` | Color | `md.sys.color.error` → `md.ref.palette.error40` | `#B3261E` | Dark: `#F2B8B5` via `md.ref.palette.error80`<br>iOS: **Unresolved: value is undefined in this context** via `md.sys.color.error`<br>Medium contrast: `#8C1D18` via `md.ref.palette.error30`<br>High contrast: `#601410` via `md.ref.palette.error20` |
| Error | `md.comp.text-fields.error.input-text.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>iOS: **Unresolved: value is undefined in this context** via `md.sys.color.on-surface`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Error | `md.comp.text-fields.error.input-text.placeholder.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>iOS: **Unresolved: value is undefined in this context** via `md.sys.color.on-surface-variant`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Error | `md.comp.text-fields.error.supporting-text.color` | Color | `md.sys.color.error` → `md.ref.palette.error40` | `#B3261E` | Dark: `#F2B8B5` via `md.ref.palette.error80`<br>iOS: **Unresolved: value is undefined in this context** via `md.sys.color.error`<br>Medium contrast: `#8C1D18` via `md.ref.palette.error30`<br>High contrast: `#601410` via `md.ref.palette.error20` |
| Error | `md.comp.text-fields.error.leading-icon.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>iOS: **Unresolved: value is undefined in this context** via `md.sys.color.on-surface-variant`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Error | `md.comp.text-fields.error.trailing-icon.color` | Color | `md.sys.color.error` → `md.ref.palette.error40` | `#B3261E` | Dark: `#F2B8B5` via `md.ref.palette.error80`<br>iOS: **Unresolved: value is undefined in this context** via `md.sys.color.error`<br>Medium contrast: `#8C1D18` via `md.ref.palette.error30`<br>High contrast: `#601410` via `md.ref.palette.error20` |
| Error | `md.comp.text-fields.error.caret.color` | Color | `md.sys.color.error` → `md.ref.palette.error40` | `#B3261E` | Dark: `#F2B8B5` via `md.ref.palette.error80`<br>iOS: **Unresolved: value is undefined in this context** via `md.sys.color.error`<br>Medium contrast: `#8C1D18` via `md.ref.palette.error30`<br>High contrast: `#601410` via `md.ref.palette.error20` |
| Error | `md.comp.text-fields.error.state-layer.color` | Color | `md.sys.color.on-error` → `md.ref.palette.error100` | `#FFFFFF` | Dark: `#601410` via `md.ref.palette.error20`<br>iOS: **Unresolved: value is undefined in this context** via `md.sys.color.on-error` |
| Layout & typography › Container | `md.comp.text-fields.with-input-text.padding.vertical` | Length | `md.sys.measurement.space200` | `16dp` | — |
| Layout & typography › Container | `md.comp.text-fields.padding.horizontal` | Length | `md.sys.measurement.space200` | `16dp` | — |
| Layout & typography › Container | `md.comp.text-fields.gap.horizontal` | Length | `md.sys.measurement.space200` | `16dp` | — |
| Layout & typography › Container | `md.comp.text-fields.supporting-text.padding.horizontal` | Length | `md.sys.measurement.space200` | `16dp` | — |
| Layout & typography › Container | `md.comp.text-fields.supporting-text.gap.horizontal` | Length | `md.sys.measurement.space200` | `16dp` | — |
| Layout & typography › Container | `md.comp.text-fields.gap.container-supporting-text` | Length | `md.sys.measurement.space25` | `2dp` | — |
| Layout & typography › Container | `md.comp.text-fields.padding.vertical` | Length | `md.sys.measurement.space100` | `8dp` | — |
| Layout & typography › Leading icon | `md.comp.text-fields.leading-icon.size` | Length | — | `24dp` | — |
| Layout & typography › Trailing icon button | `md.comp.text-fields.container.min-height` | Length | — | `56dp` | — |
| Layout & typography › Trailing icon button | `md.comp.text-fields.label-text.type` | Typography | `md.sys.typescale.label-small` → composite<br>font names: `md.sys.typescale.label-small.font` → `md.ref.typeface.plain`<br>font weight: `md.sys.typescale.label-small.weight` → `md.ref.typeface.weight-medium`<br>font size: `md.sys.typescale.label-small.size`<br>line height: `md.sys.typescale.label-small.line-height`<br>font tracking: `md.sys.typescale.label-small.tracking` | `Roboto · weight 500 · size 11pt · line height 16pt · tracking 0.5pt` | Variable: `Roboto Flex · weight 500 · size 11pt · line height 16pt · tracking 0pt · axes wdth 100, wght 500, slnt 0, opsz 11, GRAD 0, ROND 0, CRSV 0, HEXP 0, FILL 0` via `md.sys.typescale.label-small` |
| Layout & typography › Trailing icon button | `md.comp.text-fields.label-text.without-placeholder.type` | Typography | `md.sys.typescale.body-large` → composite<br>font names: `md.sys.typescale.body-large.font` → `md.ref.typeface.plain`<br>font weight: `md.sys.typescale.body-large.weight` → `md.ref.typeface.weight-regular`<br>font size: `md.sys.typescale.body-large.size`<br>line height: `md.sys.typescale.body-large.line-height`<br>font tracking: `md.sys.typescale.body-large.tracking` | `Roboto · weight 400 · size 16pt · line height 24pt · tracking 0.5pt` | Variable: `Roboto Flex · weight 400 · size 16pt · line height 24pt · tracking 0pt · axes wdth 100, wght 400, slnt 0, opsz 16, GRAD 0, ROND 0, CRSV 0, HEXP 0, FILL 0` via `md.sys.typescale.body-large` |
| Layout & typography › Trailing icon button | `md.comp.text-fields.input-text.type` | Typography | `md.sys.typescale.body-large` → composite<br>font names: `md.sys.typescale.body-large.font` → `md.ref.typeface.plain`<br>font weight: `md.sys.typescale.body-large.weight` → `md.ref.typeface.weight-regular`<br>font size: `md.sys.typescale.body-large.size`<br>line height: `md.sys.typescale.body-large.line-height`<br>font tracking: `md.sys.typescale.body-large.tracking` | `Roboto · weight 400 · size 16pt · line height 24pt · tracking 0.5pt` | Variable: `Roboto Flex · weight 400 · size 16pt · line height 24pt · tracking 0pt · axes wdth 100, wght 400, slnt 0, opsz 16, GRAD 0, ROND 0, CRSV 0, HEXP 0, FILL 0` via `md.sys.typescale.body-large` |
| Layout & typography › Trailing icon button | `md.comp.text-fields.supporting-text.type` | Typography | `md.sys.typescale.label-small` → composite<br>font names: `md.sys.typescale.label-small.font` → `md.ref.typeface.plain`<br>font weight: `md.sys.typescale.label-small.weight` → `md.ref.typeface.weight-medium`<br>font size: `md.sys.typescale.label-small.size`<br>line height: `md.sys.typescale.label-small.line-height`<br>font tracking: `md.sys.typescale.label-small.tracking` | `Roboto · weight 500 · size 11pt · line height 16pt · tracking 0.5pt` | Variable: `Roboto Flex · weight 500 · size 11pt · line height 16pt · tracking 0pt · axes wdth 100, wght 500, slnt 0, opsz 11, GRAD 0, ROND 0, CRSV 0, HEXP 0, FILL 0` via `md.sys.typescale.label-small` |
| Layout & typography › Trailing icon button | `md.comp.text-fields.trailing-icon.size` | Length | — | `24dp` | — |
:::

## Anatomy

![Diagram labeling the 10 parts of a filled expressive text field’s anatomy.](../../../assets/images/dace5e50-mwxl73xf-03-3p.webp)

1. Container
2. Leading icon (optional)
3. Label text in empty field
4. Trailing icon (optional)
5. Supporting text (optional)
6. Suffix (optional)
7. Input text in populated field
8. Caret
9. Label text in populated field
10. Prefix (optional)

![Diagram labeling the 10 parts of an outlined expressive text field’s anatomy.](../../../assets/images/6726c6eb-mwxl7efm-04-3p.webp)

1. Outline
2. Leading icon (optional)
3. Label text in empty field
4. Trailing icon (optional)
5. Supporting text (optional)
6. Suffix (optional)
7. Input text in populated field
8. Caret
9. Label text in populated field
10. Prefix (optional)

### Optional anatomy & layout

![7 different arrangements of optional anatomy and layouts for empty and populated filled text fields, expressive version.](../../../assets/images/bf866e6e-mwxl8szc-05-3p.webp)

Empty and populated filled text fields with:

1. Supporting text
2. Trailing icon
3. Leading icon
4. Leading and trailing icons
5. Prefix
6. Suffix
7. Multi-line text field

## Color

Color values are implemented through [design tokens](../../foundations/design-tokens/overview.md "Design tokens are the building blocks of all UI elements. The same tokens are used in designs, tools, and code."). For design, this means working with color values that correspond with tokens. For implementation, a color value will be a token that references a value. [Learn more about design tokens](../../foundations/design-tokens/overview.md)

![Diagrams of empty and populated expressive text fields, filled and outlined variants, showing 9 color mappings in light and dark themes.](../../../assets/images/75b84de2-mxf4seow-06-3p.webp)

Filled and outlined text field color roles used for light and dark themes:

1. Surface container
2. On surface variant
3. On surface variant
4. On surface variant
5. On surface variant
6. On surface variant
7. On surface
8. Outline
9. Primary

## States

States are visual representations used to communicate the status of a component or interactive element. [Learn more about interaction states](../../foundations/interaction/states/overview.md)

### Filled text field

![Empty and populated expressive, filled text fields showing enabled, focused, hovered, error, and disabled states.](../../../assets/images/9f69de07-mxgbznt8-07-3p.webp)

1. Enabled (empty)
2. Focused (empty)
3. Hovered (empty)
4. Error (empty)
5. Disabled (empty)
6. Enabled (populated)
7. Focused (populated)
8. Hovered (populated)
9. Error (populated)
10. Disabled (populated)

### Outlined text field

![Empty and populated expressive, outlined text fields, showing enabled, focused, hovered, error, and disabled states.](../../../assets/images/bd288e53-mxgbeb2d-08-3p-1.webp)

1. Enabled (empty)
2. Focused (empty)
3. Hovered (empty)
4. Error (empty)
5. Disabled (empty)
6. Enabled (populated)
7. Focused (populated)
8. Hovered (populated)
9. Error (populated)
10. Disabled (populated)

## Measurements

![2 diagrams showing layout values and padding for filled and outlined expressive text fields.](../../../assets/images/f95d69fe-mxf4yoea-09-3p.webp)

1. Padding and size measurements for filled expressive text fields
2. Padding and size measurements for outlined expressive text fields

### Customizing text fields

Grouping together related fields can be achieved by adjusting text field corner radius and reducing spacing between text fields.

![2 diagrams showing corner radii and spacing for standard and connected layouts for filled text fields.](../../../assets/images/644852a0-mwxlbp4o-10-3p.webp)

1. Corner radius specifications and spacing for connected fields
2. Corner radius specifications and spacing for standard fields

<a id="2eefa57b-bf5f-4018-a0b3-68cce9b1f2be"></a>

## Baseline text fields

Baseline text fields provide Material's core functionality. Use expressive text fields for an updated visual style and shape. [Learn more about expressive text fields](#754056c9-0f97-4c82-bf13-6cc475a4c831)

### Tokens & specs

Select a token set to view in the table's menu. Baseline time picker token sets are organized into filled and outlined sets. [Learn more about design tokens](../../foundations/design-tokens/overview.md)

::: token-table text-fields-2
**Text fields tokens** · 6 token sets · 589 tokens · [live token table](https://m3.material.io/components/text-fields/specs) · [full token data](../../../tokens/raws/text-fields-2.json) · DSDB `TOKEN_TABLE.60990dd98dea0998`

- Default context: Theme: Light · Platform: Android · Audience: 3P · Font: Static · Contrast: Default · iOS dark theme elevation: None · iOS weight setting: Default
- Not configurable here (group default used): Motion scheme: Standard · Language height: Small · Device: Mobile
- Other contexts: Theme: Dark · Contrast: Medium contrast, High contrast. "Other contexts" lists values that differ from the default when only that one context changes.
- Reference chain: aliases from the token to its source value (`token → alias → … → value`). "—" means the token holds a literal value.

**Text field - Outlined** · `md.comp.outlined-text-field` · 84 tokens

For outlined text fields.

| Group | Token | Type | Reference chain | Resolved value | Other contexts |
| --- | --- | --- | --- | --- | --- |
| Enabled › Container | `md.comp.outlined-text-field.container.height` (deprecated) | Length | — | `56dp` | — |
| Enabled › Container | `md.comp.outlined-text-field.container.shape` | Shape | `md.sys.shape.corner.extra-small` | `Rounded corners 4dp` | — |
| Enabled › Outline | `md.comp.outlined-text-field.outline.width` | Length | — | `1dp` | — |
| Enabled › Outline | `md.comp.outlined-text-field.outline.color` | Color | `md.sys.color.outline` → `md.ref.palette.neutral-variant50` | `#79747E` | Dark: `#938F99` via `md.ref.palette.neutral-variant60`<br>Medium contrast: `#49454F` via `md.ref.palette.neutral-variant30`<br>High contrast: `#322F37` via `md.ref.palette.neutral-variant20` |
| Enabled › Label text | `md.comp.outlined-text-field.label-text.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Enabled › Label text | `md.comp.outlined-text-field.label-text.font` | Font names | `md.sys.typescale.body-large.font` → `md.ref.typeface.plain` | `Roboto` | — |
| Enabled › Label text | `md.comp.outlined-text-field.label-text.line-height` | Line height | `md.sys.typescale.body-large.line-height` | `24pt` | — |
| Enabled › Label text | `md.comp.outlined-text-field.label-text.size` | Font size | `md.sys.typescale.body-large.size` | `16pt` | — |
| Enabled › Label text | `md.comp.outlined-text-field.label-text.weight` | Font weight | `md.sys.typescale.body-large.weight` → `md.ref.typeface.weight-regular` | `400` | — |
| Enabled › Label text | `md.comp.outlined-text-field.label-text.tracking` | Font tracking | `md.sys.typescale.body-large.tracking` | `0.5pt` | — |
| Enabled › Label text | `md.comp.outlined-text-field.label-text.type` | Typography | composite<br>font names: `md.comp.outlined-text-field.label-text.font` → `md.sys.typescale.body-large.font` → `md.ref.typeface.plain`<br>font weight: `md.comp.outlined-text-field.label-text.weight` → `md.sys.typescale.body-large.weight` → `md.ref.typeface.weight-regular`<br>font size: `md.comp.outlined-text-field.label-text.size` → `md.sys.typescale.body-large.size`<br>line height: `md.comp.outlined-text-field.label-text.line-height` → `md.sys.typescale.body-large.line-height`<br>font tracking: `md.comp.outlined-text-field.label-text.tracking` → `md.sys.typescale.body-large.tracking` | `Roboto · weight 400 · size 16pt · line height 24pt · tracking 0.5pt` | — |
| Enabled › Label text | `md.comp.outlined-text-field.label-text.populated.line-height` | Line height | `md.sys.typescale.body-small.line-height` | `16pt` | — |
| Enabled › Label text | `md.comp.outlined-text-field.label-text.populated.size` | Font size | `md.sys.typescale.body-small.size` | `12pt` | — |
| Enabled › Leading icon | `md.comp.outlined-text-field.leading-icon.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Enabled › Leading icon | `md.comp.outlined-text-field.leading-icon.size` | Length | — | `24dp` | — |
| Enabled › Trailing icon | `md.comp.outlined-text-field.trailing-icon.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Enabled › Trailing icon | `md.comp.outlined-text-field.trailing-icon.size` | Length | — | `24dp` | — |
| Enabled › Supporting text | `md.comp.outlined-text-field.supporting-text.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Enabled › Supporting text | `md.comp.outlined-text-field.supporting-text.font` | Font names | `md.sys.typescale.body-small.font` → `md.ref.typeface.plain` | `Roboto` | — |
| Enabled › Supporting text | `md.comp.outlined-text-field.supporting-text.line-height` | Line height | `md.sys.typescale.body-small.line-height` | `16pt` | — |
| Enabled › Supporting text | `md.comp.outlined-text-field.supporting-text.size` | Font size | `md.sys.typescale.body-small.size` | `12pt` | — |
| Enabled › Supporting text | `md.comp.outlined-text-field.supporting-text.weight` | Font weight | `md.sys.typescale.body-small.weight` → `md.ref.typeface.weight-regular` | `400` | — |
| Enabled › Supporting text | `md.comp.outlined-text-field.supporting-text.tracking` | Font tracking | `md.sys.typescale.body-small.tracking` | `0.4pt` | — |
| Enabled › Supporting text | `md.comp.outlined-text-field.supporting-text.type` | Typography | composite<br>font names: `md.comp.outlined-text-field.supporting-text.font` → `md.sys.typescale.body-small.font` → `md.ref.typeface.plain`<br>font weight: `md.comp.outlined-text-field.supporting-text.weight` → `md.sys.typescale.body-small.weight` → `md.ref.typeface.weight-regular`<br>font size: `md.comp.outlined-text-field.supporting-text.size` → `md.sys.typescale.body-small.size`<br>line height: `md.comp.outlined-text-field.supporting-text.line-height` → `md.sys.typescale.body-small.line-height`<br>font tracking: `md.comp.outlined-text-field.supporting-text.tracking` → `md.sys.typescale.body-small.tracking` | `Roboto · weight 400 · size 12pt · line height 16pt · tracking 0.4pt` | — |
| Enabled › Input text | `md.comp.outlined-text-field.input-text.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Enabled › Input text | `md.comp.outlined-text-field.input-text.font` | Font names | `md.sys.typescale.body-large.font` → `md.ref.typeface.plain` | `Roboto` | — |
| Enabled › Input text | `md.comp.outlined-text-field.input-text.line-height` | Line height | `md.sys.typescale.body-large.line-height` | `24pt` | — |
| Enabled › Input text | `md.comp.outlined-text-field.input-text.size` | Font size | `md.sys.typescale.body-large.size` | `16pt` | — |
| Enabled › Input text | `md.comp.outlined-text-field.input-text.weight` | Font weight | `md.sys.typescale.body-large.weight` → `md.ref.typeface.weight-regular` | `400` | — |
| Enabled › Input text | `md.comp.outlined-text-field.input-text.tracking` | Font tracking | `md.sys.typescale.body-large.tracking` | `0.5pt` | — |
| Enabled › Input text | `md.comp.outlined-text-field.input-text.type` | Typography | composite<br>font names: `md.comp.outlined-text-field.input-text.font` → `md.sys.typescale.body-large.font` → `md.ref.typeface.plain`<br>font weight: `md.comp.outlined-text-field.input-text.weight` → `md.sys.typescale.body-large.weight` → `md.ref.typeface.weight-regular`<br>font size: `md.comp.outlined-text-field.input-text.size` → `md.sys.typescale.body-large.size`<br>line height: `md.comp.outlined-text-field.input-text.line-height` → `md.sys.typescale.body-large.line-height`<br>font tracking: `md.comp.outlined-text-field.input-text.tracking` → `md.sys.typescale.body-large.tracking` | `Roboto · weight 400 · size 16pt · line height 24pt · tracking 0.5pt` | — |
| Enabled › Input text | `md.comp.outlined-text-field.input-text.suffix.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Enabled › Input text | `md.comp.outlined-text-field.input-text.prefix.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Enabled › Input text | `md.comp.outlined-text-field.input-text.placeholder.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Enabled › Caret | `md.comp.outlined-text-field.caret.color` | Color | `md.sys.color.primary` → `md.ref.palette.primary40` | `#6750A4` | Dark: `#D0BCFF` via `md.ref.palette.primary80`<br>Medium contrast: `#4F378B` via `md.ref.palette.primary30`<br>High contrast: `#381E72` via `md.ref.palette.primary20` |
| Enabled › Caret | `md.comp.outlined-text-field.error.focus.caret.color` | Color | `md.sys.color.error` → `md.ref.palette.error40` | `#B3261E` | Dark: `#F2B8B5` via `md.ref.palette.error80`<br>Medium contrast: `#8C1D18` via `md.ref.palette.error30`<br>High contrast: `#601410` via `md.ref.palette.error20` |
| Disabled › Label text | `md.comp.outlined-text-field.disabled.label-text.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Disabled › Label text | `md.comp.outlined-text-field.disabled.label-text.opacity` | Opacity | — | `0.38` | — |
| Disabled › Leading icon | `md.comp.outlined-text-field.disabled.leading-icon.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Disabled › Leading icon | `md.comp.outlined-text-field.disabled.leading-icon.opacity` | Opacity | — | `0.38` | — |
| Disabled › Trailing icon | `md.comp.outlined-text-field.disabled.trailing-icon.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Disabled › Trailing icon | `md.comp.outlined-text-field.disabled.trailing-icon.opacity` | Opacity | — | `0.38` | — |
| Disabled › Outline | `md.comp.outlined-text-field.disabled.outline.width` | Length | — | `1dp` | — |
| Disabled › Outline | `md.comp.outlined-text-field.disabled.outline.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Disabled › Outline | `md.comp.outlined-text-field.disabled.outline.opacity` | Opacity | — | `0.12` | — |
| Disabled › Supporting text | `md.comp.outlined-text-field.disabled.supporting-text.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Disabled › Supporting text | `md.comp.outlined-text-field.disabled.supporting-text.opacity` | Opacity | — | `0.38` | — |
| Disabled › Input text | `md.comp.outlined-text-field.disabled.input-text.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Disabled › Input text | `md.comp.outlined-text-field.disabled.input-text.opacity` | Opacity | — | `0.38` | — |
| Hovered › Label text | `md.comp.outlined-text-field.hover.label-text.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Hovered › Leading icon | `md.comp.outlined-text-field.hover.leading-icon.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Hovered › Trailing icon | `md.comp.outlined-text-field.hover.trailing-icon.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Hovered › Outline | `md.comp.outlined-text-field.hover.outline.width` | Length | — | `1dp` | — |
| Hovered › Outline | `md.comp.outlined-text-field.hover.outline.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Hovered › Input text | `md.comp.outlined-text-field.hover.input-text.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Hovered › Supporting text | `md.comp.outlined-text-field.hover.supporting-text.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Focused › Label text | `md.comp.outlined-text-field.focus.label-text.color` | Color | `md.sys.color.primary` → `md.ref.palette.primary40` | `#6750A4` | Dark: `#D0BCFF` via `md.ref.palette.primary80`<br>Medium contrast: `#4F378B` via `md.ref.palette.primary30`<br>High contrast: `#381E72` via `md.ref.palette.primary20` |
| Focused › Leading icon | `md.comp.outlined-text-field.focus.leading-icon.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Focused › Trailing icon | `md.comp.outlined-text-field.focus.trailing-icon.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Focused › Outline | `md.comp.outlined-text-field.focus.outline.width` | Length | — | `3dp` | — |
| Focused › Outline | `md.comp.outlined-text-field.focus.outline.color` | Color | `md.sys.color.primary` → `md.ref.palette.primary40` | `#6750A4` | Dark: `#D0BCFF` via `md.ref.palette.primary80`<br>Medium contrast: `#4F378B` via `md.ref.palette.primary30`<br>High contrast: `#381E72` via `md.ref.palette.primary20` |
| Focused › Input text | `md.comp.outlined-text-field.focus.input-text.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Focused › Supporting text | `md.comp.outlined-text-field.focus.supporting-text.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Focused › Focus indicator | `md.comp.outlined-text-field.focus.indicator.outline.color` (deprecated) | Color | `md.sys.color.secondary` → `md.ref.palette.secondary40` | `#625B71` | Dark: `#CCC2DC` via `md.ref.palette.secondary80`<br>Medium contrast: `#4A4458` via `md.ref.palette.secondary30`<br>High contrast: `#332D41` via `md.ref.palette.secondary20` |
| Focused › Focus indicator | `md.comp.outlined-text-field.error.focus.indicator.outline.color` (deprecated) | Color | `md.sys.color.error` → `md.ref.palette.error40` | `#B3261E` | Dark: `#F2B8B5` via `md.ref.palette.error80`<br>Medium contrast: `#8C1D18` via `md.ref.palette.error30`<br>High contrast: `#601410` via `md.ref.palette.error20` |
| Focused › Focus indicator | `md.comp.outlined-text-field.focus.indicator.outline.thickness` (deprecated) | Length | `md.sys.state.focus-indicator.thickness` | `3dp` | — |
| Error | `md.comp.outlined-text-field.error.outline.color` | Color | `md.sys.color.error` → `md.ref.palette.error40` | `#B3261E` | Dark: `#F2B8B5` via `md.ref.palette.error80`<br>Medium contrast: `#8C1D18` via `md.ref.palette.error30`<br>High contrast: `#601410` via `md.ref.palette.error20` |
| Error | `md.comp.outlined-text-field.error.label-text.color` | Color | `md.sys.color.error` → `md.ref.palette.error40` | `#B3261E` | Dark: `#F2B8B5` via `md.ref.palette.error80`<br>Medium contrast: `#8C1D18` via `md.ref.palette.error30`<br>High contrast: `#601410` via `md.ref.palette.error20` |
| Error | `md.comp.outlined-text-field.error.input-text.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Error | `md.comp.outlined-text-field.error.supporting-text.color` | Color | `md.sys.color.error` → `md.ref.palette.error40` | `#B3261E` | Dark: `#F2B8B5` via `md.ref.palette.error80`<br>Medium contrast: `#8C1D18` via `md.ref.palette.error30`<br>High contrast: `#601410` via `md.ref.palette.error20` |
| Error | `md.comp.outlined-text-field.error.leading-icon.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Error | `md.comp.outlined-text-field.error.trailing-icon.color` | Color | `md.sys.color.error` → `md.ref.palette.error40` | `#B3261E` | Dark: `#F2B8B5` via `md.ref.palette.error80`<br>Medium contrast: `#8C1D18` via `md.ref.palette.error30`<br>High contrast: `#601410` via `md.ref.palette.error20` |
| Error › Focus | `md.comp.outlined-text-field.error.focus.outline.color` | Color | `md.sys.color.error` → `md.ref.palette.error40` | `#B3261E` | Dark: `#F2B8B5` via `md.ref.palette.error80`<br>Medium contrast: `#8C1D18` via `md.ref.palette.error30`<br>High contrast: `#601410` via `md.ref.palette.error20` |
| Error › Focus | `md.comp.outlined-text-field.error.focus.label-text.color` | Color | `md.sys.color.error` → `md.ref.palette.error40` | `#B3261E` | Dark: `#F2B8B5` via `md.ref.palette.error80`<br>Medium contrast: `#8C1D18` via `md.ref.palette.error30`<br>High contrast: `#601410` via `md.ref.palette.error20` |
| Error › Focus | `md.comp.outlined-text-field.error.focus.input-text.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Error › Focus | `md.comp.outlined-text-field.error.focus.supporting-text.color` | Color | `md.sys.color.error` → `md.ref.palette.error40` | `#B3261E` | Dark: `#F2B8B5` via `md.ref.palette.error80`<br>Medium contrast: `#8C1D18` via `md.ref.palette.error30`<br>High contrast: `#601410` via `md.ref.palette.error20` |
| Error › Focus | `md.comp.outlined-text-field.error.focus.leading-icon.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Error › Focus | `md.comp.outlined-text-field.error.focus.trailing-icon.color` | Color | `md.sys.color.error` → `md.ref.palette.error40` | `#B3261E` | Dark: `#F2B8B5` via `md.ref.palette.error80`<br>Medium contrast: `#8C1D18` via `md.ref.palette.error30`<br>High contrast: `#601410` via `md.ref.palette.error20` |
| Error › Hover | `md.comp.outlined-text-field.error.hover.outline.color` | Color | `md.sys.color.on-error-container` → `md.ref.palette.error30` | `#8C1D18` | Dark: `#F9DEDC` via `md.ref.palette.error90`<br>Medium contrast: `#FFFFFF` via `md.ref.palette.error100`<br>High contrast: `#FFFFFF` via `md.ref.palette.error100` |
| Error › Hover | `md.comp.outlined-text-field.error.hover.label-text.color` | Color | `md.sys.color.on-error-container` → `md.ref.palette.error30` | `#8C1D18` | Dark: `#F9DEDC` via `md.ref.palette.error90`<br>Medium contrast: `#FFFFFF` via `md.ref.palette.error100`<br>High contrast: `#FFFFFF` via `md.ref.palette.error100` |
| Error › Hover | `md.comp.outlined-text-field.error.hover.input-text.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Error › Hover | `md.comp.outlined-text-field.error.hover.supporting-text.color` | Color | `md.sys.color.error` → `md.ref.palette.error40` | `#B3261E` | Dark: `#F2B8B5` via `md.ref.palette.error80`<br>Medium contrast: `#8C1D18` via `md.ref.palette.error30`<br>High contrast: `#601410` via `md.ref.palette.error20` |
| Error › Hover | `md.comp.outlined-text-field.error.hover.leading-icon.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Error › Hover | `md.comp.outlined-text-field.error.hover.trailing-icon.color` | Color | `md.sys.color.on-error-container` → `md.ref.palette.error30` | `#8C1D18` | Dark: `#F9DEDC` via `md.ref.palette.error90`<br>Medium contrast: `#FFFFFF` via `md.ref.palette.error100`<br>High contrast: `#FFFFFF` via `md.ref.palette.error100` |

**Text field - Filled** · `md.comp.filled-text-field` · 89 tokens

For filled text fields.

| Group | Token | Type | Reference chain | Resolved value | Other contexts |
| --- | --- | --- | --- | --- | --- |
| Enabled › Container | `md.comp.filled-text-field.container.color` | Color | `md.sys.color.surface-container-highest` → `md.ref.palette.neutral90` | `#E6E0E9` | Dark: `#36343B` via `md.ref.palette.neutral22` |
| Enabled › Container | `md.comp.filled-text-field.container.height` (deprecated) | Length | — | `56dp` | — |
| Enabled › Container | `md.comp.filled-text-field.container.shape` | Shape | `md.sys.shape.corner.extra-small.top` | `Rounded corners: top-left 4dp, top-right 4dp` | — |
| Enabled › Label text | `md.comp.filled-text-field.label-text.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Enabled › Label text | `md.comp.filled-text-field.label-text.font` | Font names | `md.sys.typescale.body-large.font` → `md.ref.typeface.plain` | `Roboto` | — |
| Enabled › Label text | `md.comp.filled-text-field.label-text.line-height` | Line height | `md.sys.typescale.body-large.line-height` | `24pt` | — |
| Enabled › Label text | `md.comp.filled-text-field.label-text.size` | Font size | `md.sys.typescale.body-large.size` | `16pt` | — |
| Enabled › Label text | `md.comp.filled-text-field.label-text.weight` | Font weight | `md.sys.typescale.body-large.weight` → `md.ref.typeface.weight-regular` | `400` | — |
| Enabled › Label text | `md.comp.filled-text-field.label-text.tracking` | Font tracking | `md.sys.typescale.body-large.tracking` | `0.5pt` | — |
| Enabled › Label text | `md.comp.filled-text-field.label-text.type` | Typography | composite<br>font names: `md.comp.filled-text-field.label-text.font` → `md.sys.typescale.body-large.font` → `md.ref.typeface.plain`<br>font weight: `md.comp.filled-text-field.label-text.weight` → `md.sys.typescale.body-large.weight` → `md.ref.typeface.weight-regular`<br>font size: `md.comp.filled-text-field.label-text.size` → `md.sys.typescale.body-large.size`<br>line height: `md.comp.filled-text-field.label-text.line-height` → `md.sys.typescale.body-large.line-height`<br>font tracking: `md.comp.filled-text-field.label-text.tracking` → `md.sys.typescale.body-large.tracking` | `Roboto · weight 400 · size 16pt · line height 24pt · tracking 0.5pt` | — |
| Enabled › Label text | `md.comp.filled-text-field.label-text.populated.line-height` | Line height | `md.sys.typescale.body-small.line-height` | `16pt` | — |
| Enabled › Label text | `md.comp.filled-text-field.label-text.populated.size` | Font size | `md.sys.typescale.body-small.size` | `12pt` | — |
| Enabled › Leading icon | `md.comp.filled-text-field.leading-icon.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Enabled › Leading icon | `md.comp.filled-text-field.leading-icon.size` | Length | — | `24dp` | — |
| Enabled › Trailing icon | `md.comp.filled-text-field.trailing-icon.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Enabled › Trailing icon | `md.comp.filled-text-field.trailing-icon.size` | Length | — | `24dp` | — |
| Enabled › Active indicator | `md.comp.filled-text-field.active-indicator.height` | Length | — | `1dp` | — |
| Enabled › Active indicator | `md.comp.filled-text-field.active-indicator.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Enabled › Supporting text | `md.comp.filled-text-field.supporting-text.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Enabled › Supporting text | `md.comp.filled-text-field.supporting-text.font` | Font names | `md.sys.typescale.body-small.font` → `md.ref.typeface.plain` | `Roboto` | — |
| Enabled › Supporting text | `md.comp.filled-text-field.supporting-text.line-height` | Line height | `md.sys.typescale.body-small.line-height` | `16pt` | — |
| Enabled › Supporting text | `md.comp.filled-text-field.supporting-text.size` | Font size | `md.sys.typescale.body-small.size` | `12pt` | — |
| Enabled › Supporting text | `md.comp.filled-text-field.supporting-text.weight` | Font weight | `md.sys.typescale.body-small.weight` → `md.ref.typeface.weight-regular` | `400` | — |
| Enabled › Supporting text | `md.comp.filled-text-field.supporting-text.tracking` | Font tracking | `md.sys.typescale.body-small.tracking` | `0.4pt` | — |
| Enabled › Supporting text | `md.comp.filled-text-field.supporting-text.type` | Typography | composite<br>font names: `md.comp.filled-text-field.supporting-text.font` → `md.sys.typescale.body-small.font` → `md.ref.typeface.plain`<br>font weight: `md.comp.filled-text-field.supporting-text.weight` → `md.sys.typescale.body-small.weight` → `md.ref.typeface.weight-regular`<br>font size: `md.comp.filled-text-field.supporting-text.size` → `md.sys.typescale.body-small.size`<br>line height: `md.comp.filled-text-field.supporting-text.line-height` → `md.sys.typescale.body-small.line-height`<br>font tracking: `md.comp.filled-text-field.supporting-text.tracking` → `md.sys.typescale.body-small.tracking` | `Roboto · weight 400 · size 12pt · line height 16pt · tracking 0.4pt` | — |
| Enabled › Input text | `md.comp.filled-text-field.input-text.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Enabled › Input text | `md.comp.filled-text-field.input-text.font` | Font names | `md.sys.typescale.body-large.font` → `md.ref.typeface.plain` | `Roboto` | — |
| Enabled › Input text | `md.comp.filled-text-field.input-text.line-height` | Line height | `md.sys.typescale.body-large.line-height` | `24pt` | — |
| Enabled › Input text | `md.comp.filled-text-field.input-text.size` | Font size | `md.sys.typescale.body-large.size` | `16pt` | — |
| Enabled › Input text | `md.comp.filled-text-field.input-text.weight` | Font weight | `md.sys.typescale.body-large.weight` → `md.ref.typeface.weight-regular` | `400` | — |
| Enabled › Input text | `md.comp.filled-text-field.input-text.tracking` | Font tracking | `md.sys.typescale.body-large.tracking` | `0.5pt` | — |
| Enabled › Input text | `md.comp.filled-text-field.input-text.type` | Typography | composite<br>font names: `md.comp.filled-text-field.input-text.font` → `md.sys.typescale.body-large.font` → `md.ref.typeface.plain`<br>font weight: `md.comp.filled-text-field.input-text.weight` → `md.sys.typescale.body-large.weight` → `md.ref.typeface.weight-regular`<br>font size: `md.comp.filled-text-field.input-text.size` → `md.sys.typescale.body-large.size`<br>line height: `md.comp.filled-text-field.input-text.line-height` → `md.sys.typescale.body-large.line-height`<br>font tracking: `md.comp.filled-text-field.input-text.tracking` → `md.sys.typescale.body-large.tracking` | `Roboto · weight 400 · size 16pt · line height 24pt · tracking 0.5pt` | — |
| Enabled › Input text | `md.comp.filled-text-field.input-text.prefix.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Enabled › Input text | `md.comp.filled-text-field.input-text.suffix.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Enabled › Input text | `md.comp.filled-text-field.input-text.placeholder.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Enabled › Caret | `md.comp.filled-text-field.caret.color` | Color | `md.sys.color.primary` → `md.ref.palette.primary40` | `#6750A4` | Dark: `#D0BCFF` via `md.ref.palette.primary80`<br>Medium contrast: `#4F378B` via `md.ref.palette.primary30`<br>High contrast: `#381E72` via `md.ref.palette.primary20` |
| Disabled › Container | `md.comp.filled-text-field.disabled.container.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Disabled › Container | `md.comp.filled-text-field.disabled.container.opacity` | Opacity | — | `0.04` | — |
| Disabled › Label text | `md.comp.filled-text-field.disabled.label-text.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Disabled › Label text | `md.comp.filled-text-field.disabled.label-text.opacity` | Opacity | — | `0.38` | — |
| Disabled › Leading icon | `md.comp.filled-text-field.disabled.leading-icon.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Disabled › Leading icon | `md.comp.filled-text-field.disabled.leading-icon.opacity` | Opacity | — | `0.38` | — |
| Disabled › Trailing icon | `md.comp.filled-text-field.disabled.trailing-icon.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Disabled › Trailing icon | `md.comp.filled-text-field.disabled.trailing-icon.opacity` | Opacity | — | `0.38` | — |
| Disabled › Supporting text | `md.comp.filled-text-field.disabled.supporting-text.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Disabled › Supporting text | `md.comp.filled-text-field.disabled.supporting-text.opacity` | Opacity | — | `0.38` | — |
| Disabled › Input text | `md.comp.filled-text-field.disabled.input-text.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Disabled › Input text | `md.comp.filled-text-field.disabled.input-text.opacity` | Opacity | — | `0.38` | — |
| Disabled › Active indicator | `md.comp.filled-text-field.disabled.active-indicator.height` | Length | — | `1dp` | — |
| Disabled › Active indicator | `md.comp.filled-text-field.disabled.active-indicator.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Disabled › Active indicator | `md.comp.filled-text-field.disabled.active-indicator.opacity` | Opacity | — | `0.38` | — |
| Hovered › Label text | `md.comp.filled-text-field.hover.label-text.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Hovered › State layer | `md.comp.filled-text-field.hover.state-layer.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Hovered › State layer | `md.comp.filled-text-field.hover.state-layer.opacity` | Opacity | `md.sys.state.hover.state-layer-opacity` | `0.08` | — |
| Hovered › Leading icon | `md.comp.filled-text-field.hover.leading-icon.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Hovered › Trailing icon | `md.comp.filled-text-field.hover.trailing-icon.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Hovered › Input text | `md.comp.filled-text-field.hover.input-text.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Hovered › Supporting text | `md.comp.filled-text-field.hover.supporting-text.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Hovered › Active indicator | `md.comp.filled-text-field.hover.active-indicator.height` | Length | — | `1dp` | — |
| Hovered › Active indicator | `md.comp.filled-text-field.hover.active-indicator.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Focused › Label text | `md.comp.filled-text-field.focus.label-text.color` | Color | `md.sys.color.primary` → `md.ref.palette.primary40` | `#6750A4` | Dark: `#D0BCFF` via `md.ref.palette.primary80`<br>Medium contrast: `#4F378B` via `md.ref.palette.primary30`<br>High contrast: `#381E72` via `md.ref.palette.primary20` |
| Focused › Leading icon | `md.comp.filled-text-field.focus.leading-icon.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Focused › Trailing icon | `md.comp.filled-text-field.focus.trailing-icon.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Focused › Input text | `md.comp.filled-text-field.focus.input-text.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Focused › Supporting text | `md.comp.filled-text-field.focus.supporting-text.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Focused › Active indicator | `md.comp.filled-text-field.focus.active-indicator.height` | Length | — | `2dp` | — |
| Focused › Active indicator | `md.comp.filled-text-field.focus.active-indicator.color` | Color | `md.sys.color.primary` → `md.ref.palette.primary40` | `#6750A4` | Dark: `#D0BCFF` via `md.ref.palette.primary80`<br>Medium contrast: `#4F378B` via `md.ref.palette.primary30`<br>High contrast: `#381E72` via `md.ref.palette.primary20` |
| Focused › Active indicator | `md.comp.filled-text-field.focus.active-indicator.thickness` | Length | `md.sys.state.focus-indicator.thickness` | `3dp` | — |
| Error | `md.comp.filled-text-field.error.active-indicator.color` | Color | `md.sys.color.error` → `md.ref.palette.error40` | `#B3261E` | Dark: `#F2B8B5` via `md.ref.palette.error80`<br>Medium contrast: `#8C1D18` via `md.ref.palette.error30`<br>High contrast: `#601410` via `md.ref.palette.error20` |
| Error | `md.comp.filled-text-field.error.label-text.color` | Color | `md.sys.color.error` → `md.ref.palette.error40` | `#B3261E` | Dark: `#F2B8B5` via `md.ref.palette.error80`<br>Medium contrast: `#8C1D18` via `md.ref.palette.error30`<br>High contrast: `#601410` via `md.ref.palette.error20` |
| Error | `md.comp.filled-text-field.error.input-text.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Error | `md.comp.filled-text-field.error.supporting-text.color` | Color | `md.sys.color.error` → `md.ref.palette.error40` | `#B3261E` | Dark: `#F2B8B5` via `md.ref.palette.error80`<br>Medium contrast: `#8C1D18` via `md.ref.palette.error30`<br>High contrast: `#601410` via `md.ref.palette.error20` |
| Error | `md.comp.filled-text-field.error.leading-icon.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Error | `md.comp.filled-text-field.error.trailing-icon.color` | Color | `md.sys.color.error` → `md.ref.palette.error40` | `#B3261E` | Dark: `#F2B8B5` via `md.ref.palette.error80`<br>Medium contrast: `#8C1D18` via `md.ref.palette.error30`<br>High contrast: `#601410` via `md.ref.palette.error20` |
| Error › Focus | `md.comp.filled-text-field.error.focus.active-indicator.color` | Color | `md.sys.color.error` → `md.ref.palette.error40` | `#B3261E` | Dark: `#F2B8B5` via `md.ref.palette.error80`<br>Medium contrast: `#8C1D18` via `md.ref.palette.error30`<br>High contrast: `#601410` via `md.ref.palette.error20` |
| Error › Focus | `md.comp.filled-text-field.error.focus.label-text.color` | Color | `md.sys.color.error` → `md.ref.palette.error40` | `#B3261E` | Dark: `#F2B8B5` via `md.ref.palette.error80`<br>Medium contrast: `#8C1D18` via `md.ref.palette.error30`<br>High contrast: `#601410` via `md.ref.palette.error20` |
| Error › Focus | `md.comp.filled-text-field.error.focus.input-text.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Error › Focus | `md.comp.filled-text-field.error.focus.supporting-text.color` | Color | `md.sys.color.error` → `md.ref.palette.error40` | `#B3261E` | Dark: `#F2B8B5` via `md.ref.palette.error80`<br>Medium contrast: `#8C1D18` via `md.ref.palette.error30`<br>High contrast: `#601410` via `md.ref.palette.error20` |
| Error › Focus | `md.comp.filled-text-field.error.focus.leading-icon.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Error › Focus | `md.comp.filled-text-field.error.focus.trailing-icon.color` | Color | `md.sys.color.error` → `md.ref.palette.error40` | `#B3261E` | Dark: `#F2B8B5` via `md.ref.palette.error80`<br>Medium contrast: `#8C1D18` via `md.ref.palette.error30`<br>High contrast: `#601410` via `md.ref.palette.error20` |
| Error › Focus | `md.comp.filled-text-field.error.focus.caret.color` | Color | `md.sys.color.error` → `md.ref.palette.error40` | `#B3261E` | Dark: `#F2B8B5` via `md.ref.palette.error80`<br>Medium contrast: `#8C1D18` via `md.ref.palette.error30`<br>High contrast: `#601410` via `md.ref.palette.error20` |
| Error › Hover | `md.comp.filled-text-field.error.hover.active-indicator.color` | Color | `md.sys.color.on-error-container` → `md.ref.palette.error30` | `#8C1D18` | Dark: `#F9DEDC` via `md.ref.palette.error90`<br>Medium contrast: `#FFFFFF` via `md.ref.palette.error100`<br>High contrast: `#FFFFFF` via `md.ref.palette.error100` |
| Error › Hover | `md.comp.filled-text-field.error.hover.label-text.color` | Color | `md.sys.color.on-error-container` → `md.ref.palette.error30` | `#8C1D18` | Dark: `#F9DEDC` via `md.ref.palette.error90`<br>Medium contrast: `#FFFFFF` via `md.ref.palette.error100`<br>High contrast: `#FFFFFF` via `md.ref.palette.error100` |
| Error › Hover | `md.comp.filled-text-field.error.hover.input-text.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Error › Hover | `md.comp.filled-text-field.error.hover.supporting-text.color` | Color | `md.sys.color.error` → `md.ref.palette.error40` | `#B3261E` | Dark: `#F2B8B5` via `md.ref.palette.error80`<br>Medium contrast: `#8C1D18` via `md.ref.palette.error30`<br>High contrast: `#601410` via `md.ref.palette.error20` |
| Error › Hover | `md.comp.filled-text-field.error.hover.leading-icon.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Error › Hover | `md.comp.filled-text-field.error.hover.trailing-icon.color` | Color | `md.sys.color.on-error-container` → `md.ref.palette.error30` | `#8C1D18` | Dark: `#F9DEDC` via `md.ref.palette.error90`<br>Medium contrast: `#FFFFFF` via `md.ref.palette.error100`<br>High contrast: `#FFFFFF` via `md.ref.palette.error100` |
| Error › Hover | `md.comp.filled-text-field.error.hover.state-layer.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Error › Hover | `md.comp.filled-text-field.error.hover.state-layer.opacity` | Opacity | `md.sys.state.hover.state-layer-opacity` | `0.08` | — |

**Text field - Select, outlined** · `md.comp.outlined-select` · 105 tokens

For outlined select text fields.

| Group | Token | Type | Reference chain | Resolved value | Other contexts |
| --- | --- | --- | --- | --- | --- |
| Enabled › Container | `md.comp.outlined-select.text-field.container.color` | Color | `md.sys.color.surface-container-highest` → `md.ref.palette.neutral90` | `#E6E0E9` | Dark: `#36343B` via `md.ref.palette.neutral22` |
| Enabled › Container | `md.comp.outlined-select.text-field.container.height` (deprecated) | Length | — | `56dp` | — |
| Enabled › Container | `md.comp.outlined-select.text-field.container.shape` | Shape | `md.sys.shape.corner.extra-small` | `Rounded corners 4dp` | — |
| Enabled › Container | `md.comp.outlined-select.text-field.outline.width` | Length | — | `1dp` | — |
| Enabled › Container | `md.comp.outlined-select.text-field.outline.color` | Color | `md.sys.color.outline` → `md.ref.palette.neutral-variant50` | `#79747E` | Dark: `#938F99` via `md.ref.palette.neutral-variant60`<br>Medium contrast: `#49454F` via `md.ref.palette.neutral-variant30`<br>High contrast: `#322F37` via `md.ref.palette.neutral-variant20` |
| Enabled › Container | `md.comp.outlined-select.menu.container.color` | Color | `md.sys.color.surface-container` → `md.ref.palette.neutral94` | `#F3EDF7` | Dark: `#211F26` via `md.ref.palette.neutral12` |
| Enabled › Container | `md.comp.outlined-select.menu.container.elevation` | Elevation | `md.sys.elevation.level2` | `3dp` | — |
| Enabled › Container | `md.comp.outlined-select.menu.container.shadow-color` | Color | `md.sys.color.shadow` → `md.ref.palette.neutral0` | `#000000` | — |
| Enabled › Container | `md.comp.outlined-select.menu.container.surface-tint-layer.color` (deprecated) | Color | `md.sys.color.surface-tint` → `md.sys.color.primary` → `md.ref.palette.primary40` | `#6750A4` | Dark: `#D0BCFF` via `md.ref.palette.primary80`<br>Medium contrast: `#4F378B` via `md.ref.palette.primary30`<br>High contrast: `#381E72` via `md.ref.palette.primary20` |
| Enabled › Container | `md.comp.outlined-select.menu.container.shape` | Shape | `md.sys.shape.corner.extra-small` | `Rounded corners 4dp` | — |
| Enabled › Container | `md.comp.outlined-select.menu.list-item.container.height` | Length | — | `48dp` | — |
| Enabled › Container | `md.comp.outlined-select.menu.list-item.selected.container.color` | Color | `md.sys.color.surface-container-highest` → `md.ref.palette.neutral90` | `#E6E0E9` | Dark: `#36343B` via `md.ref.palette.neutral22` |
| Enabled › Label text | `md.comp.outlined-select.text-field.label-text.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Enabled › Label text | `md.comp.outlined-select.text-field.label-text.font` | Font names | `md.sys.typescale.body-large.font` → `md.ref.typeface.plain` | `Roboto` | — |
| Enabled › Label text | `md.comp.outlined-select.text-field.label-text.line-height` | Line height | `md.sys.typescale.body-large.line-height` | `24pt` | — |
| Enabled › Label text | `md.comp.outlined-select.text-field.label-text.size` | Font size | `md.sys.typescale.body-large.size` | `16pt` | — |
| Enabled › Label text | `md.comp.outlined-select.text-field.label-text.weight` | Font weight | `md.sys.typescale.body-large.weight` → `md.ref.typeface.weight-regular` | `400` | — |
| Enabled › Label text | `md.comp.outlined-select.text-field.label-text.tracking` | Font tracking | `md.sys.typescale.body-large.tracking` | `0.5pt` | — |
| Enabled › Label text | `md.comp.outlined-select.text-field.label-text.type` | Typography | composite<br>font names: `md.comp.outlined-select.text-field.label-text.font` → `md.sys.typescale.body-large.font` → `md.ref.typeface.plain`<br>font weight: `md.comp.outlined-select.text-field.label-text.weight` → `md.sys.typescale.body-large.weight` → `md.ref.typeface.weight-regular`<br>font size: `md.comp.outlined-select.text-field.label-text.size` → `md.sys.typescale.body-large.size`<br>line height: `md.comp.outlined-select.text-field.label-text.line-height` → `md.sys.typescale.body-large.line-height`<br>font tracking: `md.comp.outlined-select.text-field.label-text.tracking` → `md.sys.typescale.body-large.tracking` | `Roboto · weight 400 · size 16pt · line height 24pt · tracking 0.5pt` | — |
| Enabled › Label text | `md.comp.outlined-select.text-field.label-text.populated.line-height` | Line height | `md.sys.typescale.body-small.line-height` | `16pt` | — |
| Enabled › Label text | `md.comp.outlined-select.text-field.label-text.populated.size` | Font size | `md.sys.typescale.body-small.size` | `12pt` | — |
| Enabled › Label text | `md.comp.outlined-select.menu.list-item.label-text.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Enabled › Label text | `md.comp.outlined-select.menu.list-item.label-text.font` | Font names | `md.sys.typescale.label-large.font` → `md.ref.typeface.plain` | `Roboto` | — |
| Enabled › Label text | `md.comp.outlined-select.menu.list-item.label-text.line-height` | Line height | `md.sys.typescale.label-large.line-height` | `20pt` | — |
| Enabled › Label text | `md.comp.outlined-select.menu.list-item.label-text.size` | Font size | `md.sys.typescale.label-large.size` | `14pt` | — |
| Enabled › Label text | `md.comp.outlined-select.menu.list-item.label-text.tracking` | Font tracking | `md.sys.typescale.label-large.tracking` | `0.1pt` | — |
| Enabled › Label text | `md.comp.outlined-select.menu.list-item.label-text.weight` | Font weight | `md.sys.typescale.label-large.weight` → `md.ref.typeface.weight-medium` | `500` | — |
| Enabled › Label text | `md.comp.outlined-select.menu.list-item.label-text.type` | Typography | composite<br>font names: `md.comp.outlined-select.menu.list-item.label-text.font` → `md.sys.typescale.label-large.font` → `md.ref.typeface.plain`<br>font weight: `md.comp.outlined-select.menu.list-item.label-text.weight` → `md.sys.typescale.label-large.weight` → `md.ref.typeface.weight-medium`<br>font size: `md.comp.outlined-select.menu.list-item.label-text.size` → `md.sys.typescale.label-large.size`<br>line height: `md.comp.outlined-select.menu.list-item.label-text.line-height` → `md.sys.typescale.label-large.line-height`<br>font tracking: `md.comp.outlined-select.menu.list-item.label-text.tracking` → `md.sys.typescale.label-large.tracking` | `Roboto · weight 500 · size 14pt · line height 20pt · tracking 0.1pt` | — |
| Enabled › Icon | `md.comp.outlined-select.menu.cascading-menu-indicator.icon.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Enabled › Icon | `md.comp.outlined-select.menu.cascading-menu-indicator.icon.size` | Length | — | `24dp` | — |
| Enabled › Leading icon | `md.comp.outlined-select.text-field.leading-icon.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Enabled › Leading icon | `md.comp.outlined-select.text-field.leading-icon.size` | Length | — | `24dp` | — |
| Enabled › Leading icon | `md.comp.outlined-select.menu.list-item.with-leading-icon.leading-icon.size` | Length | — | `24dp` | — |
| Enabled › Leading icon | `md.comp.outlined-select.menu.list-item.with-leading-icon.leading-icon.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Enabled › Trailing icon | `md.comp.outlined-select.text-field.trailing-icon.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Enabled › Trailing icon | `md.comp.outlined-select.text-field.trailing-icon.size` | Length | — | `24dp` | — |
| Enabled › Trailing icon | `md.comp.outlined-select.menu.list-item.with-trailing-icon.trailing-icon.size` | Length | — | `24dp` | — |
| Enabled › Trailing icon | `md.comp.outlined-select.menu.list-item.with-trailing-icon.trailing-icon.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Enabled › Divider | `md.comp.outlined-select.menu.divider.color` | Color | `md.sys.color.surface-variant` → `md.ref.palette.neutral-variant90` | `#E7E0EC` | Dark: `#49454F` via `md.ref.palette.neutral-variant30` |
| Enabled › Divider | `md.comp.outlined-select.menu.divider.height` | Length | — | `1dp` | — |
| Enabled › Supporting text | `md.comp.outlined-select.text-field.supporting-text.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Enabled › Supporting text | `md.comp.outlined-select.text-field.supporting-text.font` | Font names | `md.sys.typescale.body-small.font` → `md.ref.typeface.plain` | `Roboto` | — |
| Enabled › Supporting text | `md.comp.outlined-select.text-field.supporting-text.line-height` | Line height | `md.sys.typescale.body-small.line-height` | `16pt` | — |
| Enabled › Supporting text | `md.comp.outlined-select.text-field.supporting-text.size` | Font size | `md.sys.typescale.body-small.size` | `12pt` | — |
| Enabled › Supporting text | `md.comp.outlined-select.text-field.supporting-text.weight` | Font weight | `md.sys.typescale.body-small.weight` → `md.ref.typeface.weight-regular` | `400` | — |
| Enabled › Supporting text | `md.comp.outlined-select.text-field.supporting-text.tracking` | Font tracking | `md.sys.typescale.body-small.tracking` | `0.4pt` | — |
| Enabled › Supporting text | `md.comp.outlined-select.text-field.supporting-text.type` | Typography | composite<br>font names: `md.comp.outlined-select.text-field.supporting-text.font` → `md.sys.typescale.body-small.font` → `md.ref.typeface.plain`<br>font weight: `md.comp.outlined-select.text-field.supporting-text.weight` → `md.sys.typescale.body-small.weight` → `md.ref.typeface.weight-regular`<br>font size: `md.comp.outlined-select.text-field.supporting-text.size` → `md.sys.typescale.body-small.size`<br>line height: `md.comp.outlined-select.text-field.supporting-text.line-height` → `md.sys.typescale.body-small.line-height`<br>font tracking: `md.comp.outlined-select.text-field.supporting-text.tracking` → `md.sys.typescale.body-small.tracking` | `Roboto · weight 400 · size 12pt · line height 16pt · tracking 0.4pt` | — |
| Enabled › Input text | `md.comp.outlined-select.text-field.input-text.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Enabled › Input text | `md.comp.outlined-select.text-field.input-text.font` | Font names | `md.sys.typescale.body-large.font` → `md.ref.typeface.plain` | `Roboto` | — |
| Enabled › Input text | `md.comp.outlined-select.text-field.input-text.line-height` | Line height | `md.sys.typescale.body-large.line-height` | `24pt` | — |
| Enabled › Input text | `md.comp.outlined-select.text-field.input-text.size` | Font size | `md.sys.typescale.body-large.size` | `16pt` | — |
| Enabled › Input text | `md.comp.outlined-select.text-field.input-text.weight` | Font weight | `md.sys.typescale.body-large.weight` → `md.ref.typeface.weight-regular` | `400` | — |
| Enabled › Input text | `md.comp.outlined-select.text-field.input-text.tracking` | Font tracking | `md.sys.typescale.body-large.tracking` | `0.5pt` | — |
| Enabled › Input text | `md.comp.outlined-select.text-field.input-text.type` | Typography | composite<br>font names: `md.comp.outlined-select.text-field.input-text.font` → `md.sys.typescale.body-large.font` → `md.ref.typeface.plain`<br>font weight: `md.comp.outlined-select.text-field.input-text.weight` → `md.sys.typescale.body-large.weight` → `md.ref.typeface.weight-regular`<br>font size: `md.comp.outlined-select.text-field.input-text.size` → `md.sys.typescale.body-large.size`<br>line height: `md.comp.outlined-select.text-field.input-text.line-height` → `md.sys.typescale.body-large.line-height`<br>font tracking: `md.comp.outlined-select.text-field.input-text.tracking` → `md.sys.typescale.body-large.tracking` | `Roboto · weight 400 · size 16pt · line height 24pt · tracking 0.5pt` | — |
| Enabled › Caret | `md.comp.outlined-select.text-field.caret.color` (deprecated) | Color | `md.sys.color.primary` → `md.ref.palette.primary40` | `#6750A4` | Dark: `#D0BCFF` via `md.ref.palette.primary80`<br>Medium contrast: `#4F378B` via `md.ref.palette.primary30`<br>High contrast: `#381E72` via `md.ref.palette.primary20` |
| Disabled › Container | `md.comp.outlined-select.text-field.disabled.outline.width` | Length | — | `1dp` | — |
| Disabled › Container | `md.comp.outlined-select.text-field.disabled.outline.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Disabled › Container | `md.comp.outlined-select.text-field.disabled.outline.opacity` | Opacity | — | `0.12` | — |
| Disabled › Label text | `md.comp.outlined-select.text-field.disabled.label-text.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Disabled › Label text | `md.comp.outlined-select.text-field.disabled.label-text.opacity` | Opacity | — | `0.38` | — |
| Disabled › Leading icon | `md.comp.outlined-select.text-field.disabled.leading-icon.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Disabled › Leading icon | `md.comp.outlined-select.text-field.disabled.leading-icon.opacity` | Opacity | — | `0.38` | — |
| Disabled › Trailing icon | `md.comp.outlined-select.text-field.disabled.trailing-icon.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Disabled › Trailing icon | `md.comp.outlined-select.text-field.disabled.trailing-icon.opacity` | Opacity | — | `0.38` | — |
| Disabled › Supporting text | `md.comp.outlined-select.text-field.disabled.supporting-text.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Disabled › Supporting text | `md.comp.outlined-select.text-field.disabled.supporting-text.opacity` | Opacity | — | `0.38` | — |
| Disabled › Input text | `md.comp.outlined-select.text-field.disabled.input-text.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Disabled › Input text | `md.comp.outlined-select.text-field.disabled.input-text.opacity` | Opacity | — | `0.38` | — |
| Hovered › Container | `md.comp.outlined-select.text-field.hover.outline.width` | Length | — | `1dp` | — |
| Hovered › Container | `md.comp.outlined-select.text-field.hover.outline.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Hovered › Label text | `md.comp.outlined-select.text-field.hover.label-text.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Hovered › State layer | `md.comp.outlined-select.text-field.hover.state-layer.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Hovered › State layer | `md.comp.outlined-select.text-field.hover.state-layer.opacity` | Opacity | `md.sys.state.hover.state-layer-opacity` | `0.08` | — |
| Hovered › Leading icon | `md.comp.outlined-select.text-field.hover.leading-icon.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Hovered › Trailing icon | `md.comp.outlined-select.text-field.hover.trailing-icon.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Hovered › Input text | `md.comp.outlined-select.text-field.hover.input-text.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Hovered › Supporting text | `md.comp.outlined-select.text-field.hover.supporting-text.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Focused › Container | `md.comp.outlined-select.text-field.focus.outline.width` | Length | `md.sys.state.focus-indicator.thickness` | `3dp` | — |
| Focused › Container | `md.comp.outlined-select.text-field.focus.outline.color` | Color | `md.sys.color.primary` → `md.ref.palette.primary40` | `#6750A4` | Dark: `#D0BCFF` via `md.ref.palette.primary80`<br>Medium contrast: `#4F378B` via `md.ref.palette.primary30`<br>High contrast: `#381E72` via `md.ref.palette.primary20` |
| Focused › Label text | `md.comp.outlined-select.text-field.focus.label-text.color` | Color | `md.sys.color.primary` → `md.ref.palette.primary40` | `#6750A4` | Dark: `#D0BCFF` via `md.ref.palette.primary80`<br>Medium contrast: `#4F378B` via `md.ref.palette.primary30`<br>High contrast: `#381E72` via `md.ref.palette.primary20` |
| Focused › Leading icon | `md.comp.outlined-select.text-field.focus.leading-icon.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Focused › Trailing icon | `md.comp.outlined-select.text-field.focus.trailing-icon.color` | Color | `md.sys.color.primary` → `md.ref.palette.primary40` | `#6750A4` | Dark: `#D0BCFF` via `md.ref.palette.primary80`<br>Medium contrast: `#4F378B` via `md.ref.palette.primary30`<br>High contrast: `#381E72` via `md.ref.palette.primary20` |
| Focused › Input text | `md.comp.outlined-select.text-field.focus.input-text.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Focused › Supporting text | `md.comp.outlined-select.text-field.focus.supporting-text.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Error | `md.comp.outlined-select.text-field.error.outline.color` | Color | `md.sys.color.error` → `md.ref.palette.error40` | `#B3261E` | Dark: `#F2B8B5` via `md.ref.palette.error80`<br>Medium contrast: `#8C1D18` via `md.ref.palette.error30`<br>High contrast: `#601410` via `md.ref.palette.error20` |
| Error | `md.comp.outlined-select.text-field.error.label-text.color` | Color | `md.sys.color.error` → `md.ref.palette.error40` | `#B3261E` | Dark: `#F2B8B5` via `md.ref.palette.error80`<br>Medium contrast: `#8C1D18` via `md.ref.palette.error30`<br>High contrast: `#601410` via `md.ref.palette.error20` |
| Error | `md.comp.outlined-select.text-field.error.input-text.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Error | `md.comp.outlined-select.text-field.error.supporting-text.color` | Color | `md.sys.color.error` → `md.ref.palette.error40` | `#B3261E` | Dark: `#F2B8B5` via `md.ref.palette.error80`<br>Medium contrast: `#8C1D18` via `md.ref.palette.error30`<br>High contrast: `#601410` via `md.ref.palette.error20` |
| Error | `md.comp.outlined-select.text-field.error.leading-icon.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Error | `md.comp.outlined-select.text-field.error.trailing-icon.color` | Color | `md.sys.color.error` → `md.ref.palette.error40` | `#B3261E` | Dark: `#F2B8B5` via `md.ref.palette.error80`<br>Medium contrast: `#8C1D18` via `md.ref.palette.error30`<br>High contrast: `#601410` via `md.ref.palette.error20` |
| Error › Focus | `md.comp.outlined-select.text-field.error.focus.outline.color` | Color | `md.sys.color.error` → `md.ref.palette.error40` | `#B3261E` | Dark: `#F2B8B5` via `md.ref.palette.error80`<br>Medium contrast: `#8C1D18` via `md.ref.palette.error30`<br>High contrast: `#601410` via `md.ref.palette.error20` |
| Error › Focus | `md.comp.outlined-select.text-field.error.focus.label-text.color` | Color | `md.sys.color.error` → `md.ref.palette.error40` | `#B3261E` | Dark: `#F2B8B5` via `md.ref.palette.error80`<br>Medium contrast: `#8C1D18` via `md.ref.palette.error30`<br>High contrast: `#601410` via `md.ref.palette.error20` |
| Error › Focus | `md.comp.outlined-select.text-field.error.focus.input-text.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Error › Focus | `md.comp.outlined-select.text-field.error.focus.supporting-text.color` | Color | `md.sys.color.error` → `md.ref.palette.error40` | `#B3261E` | Dark: `#F2B8B5` via `md.ref.palette.error80`<br>Medium contrast: `#8C1D18` via `md.ref.palette.error30`<br>High contrast: `#601410` via `md.ref.palette.error20` |
| Error › Focus | `md.comp.outlined-select.text-field.error.focus.leading-icon.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Error › Focus | `md.comp.outlined-select.text-field.error.focus.trailing-icon.color` | Color | `md.sys.color.error` → `md.ref.palette.error40` | `#B3261E` | Dark: `#F2B8B5` via `md.ref.palette.error80`<br>Medium contrast: `#8C1D18` via `md.ref.palette.error30`<br>High contrast: `#601410` via `md.ref.palette.error20` |
| Error › Focus | `md.comp.outlined-select.text-field.error.focus.caret.color` (deprecated) | Color | `md.sys.color.error` → `md.ref.palette.error40` | `#B3261E` | Dark: `#F2B8B5` via `md.ref.palette.error80`<br>Medium contrast: `#8C1D18` via `md.ref.palette.error30`<br>High contrast: `#601410` via `md.ref.palette.error20` |
| Error › Hover | `md.comp.outlined-select.text-field.error.hover.outline.color` | Color | `md.sys.color.on-error-container` → `md.ref.palette.error30` | `#8C1D18` | Dark: `#F9DEDC` via `md.ref.palette.error90`<br>Medium contrast: `#FFFFFF` via `md.ref.palette.error100`<br>High contrast: `#FFFFFF` via `md.ref.palette.error100` |
| Error › Hover | `md.comp.outlined-select.text-field.error.hover.label-text.color` | Color | `md.sys.color.on-error-container` → `md.ref.palette.error30` | `#8C1D18` | Dark: `#F9DEDC` via `md.ref.palette.error90`<br>Medium contrast: `#FFFFFF` via `md.ref.palette.error100`<br>High contrast: `#FFFFFF` via `md.ref.palette.error100` |
| Error › Hover | `md.comp.outlined-select.text-field.error.hover.input-text.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Error › Hover | `md.comp.outlined-select.text-field.error.hover.supporting-text.color` | Color | `md.sys.color.error` → `md.ref.palette.error40` | `#B3261E` | Dark: `#F2B8B5` via `md.ref.palette.error80`<br>Medium contrast: `#8C1D18` via `md.ref.palette.error30`<br>High contrast: `#601410` via `md.ref.palette.error20` |
| Error › Hover | `md.comp.outlined-select.text-field.error.hover.leading-icon.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Error › Hover | `md.comp.outlined-select.text-field.error.hover.trailing-icon.color` | Color | `md.sys.color.on-error-container` → `md.ref.palette.error30` | `#8C1D18` | Dark: `#F9DEDC` via `md.ref.palette.error90`<br>Medium contrast: `#FFFFFF` via `md.ref.palette.error100`<br>High contrast: `#FFFFFF` via `md.ref.palette.error100` |
| Error › Hover | `md.comp.outlined-select.text-field.error.hover.state-layer.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Error › Hover | `md.comp.outlined-select.text-field.error.hover.state-layer.opacity` | Opacity | `md.sys.state.hover.state-layer-opacity` | `0.08` | — |

**Text field - Select, filled** · `md.comp.filled-select` · 107 tokens

For filled select text fields.

| Group | Token | Type | Reference chain | Resolved value | Other contexts |
| --- | --- | --- | --- | --- | --- |
| Enabled › Container | `md.comp.filled-select.text-field.container.color` | Color | `md.sys.color.surface-container-highest` → `md.ref.palette.neutral90` | `#E6E0E9` | Dark: `#36343B` via `md.ref.palette.neutral22` |
| Enabled › Container | `md.comp.filled-select.text-field.container.height` (deprecated) | Length | — | `56dp` | — |
| Enabled › Container | `md.comp.filled-select.text-field.container.shape` | Shape | `md.sys.shape.corner.extra-small.top` | `Rounded corners: top-left 4dp, top-right 4dp` | — |
| Enabled › Container | `md.comp.filled-select.menu.container.color` | Color | `md.sys.color.surface-container` → `md.ref.palette.neutral94` | `#F3EDF7` | Dark: `#211F26` via `md.ref.palette.neutral12` |
| Enabled › Container | `md.comp.filled-select.menu.container.elevation` | Elevation | `md.sys.elevation.level2` | `3dp` | — |
| Enabled › Container | `md.comp.filled-select.menu.container.shadow-color` | Color | `md.sys.color.shadow` → `md.ref.palette.neutral0` | `#000000` | — |
| Enabled › Container | `md.comp.filled-select.menu.container.surface-tint-layer.color` (deprecated) | Color | `md.sys.color.surface-tint` → `md.sys.color.primary` → `md.ref.palette.primary40` | `#6750A4` | Dark: `#D0BCFF` via `md.ref.palette.primary80`<br>Medium contrast: `#4F378B` via `md.ref.palette.primary30`<br>High contrast: `#381E72` via `md.ref.palette.primary20` |
| Enabled › Container | `md.comp.filled-select.menu.container.shape` | Shape | `md.sys.shape.corner.extra-small` | `Rounded corners 4dp` | — |
| Enabled › Container | `md.comp.filled-select.menu.list-item.container.height` | Length | — | `48dp` | — |
| Enabled › Container | `md.comp.filled-select.menu.list-item.selected.container.color` | Color | `md.sys.color.surface-container-highest` → `md.ref.palette.neutral90` | `#E6E0E9` | Dark: `#36343B` via `md.ref.palette.neutral22` |
| Enabled › Label text | `md.comp.filled-select.text-field.label-text.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Enabled › Label text | `md.comp.filled-select.text-field.label-text.font` | Font names | `md.sys.typescale.body-large.font` → `md.ref.typeface.plain` | `Roboto` | — |
| Enabled › Label text | `md.comp.filled-select.text-field.label-text.line-height` | Line height | `md.sys.typescale.body-large.line-height` | `24pt` | — |
| Enabled › Label text | `md.comp.filled-select.text-field.label-text.size` | Font size | `md.sys.typescale.body-large.size` | `16pt` | — |
| Enabled › Label text | `md.comp.filled-select.text-field.label-text.weight` | Font weight | `md.sys.typescale.body-large.weight` → `md.ref.typeface.weight-regular` | `400` | — |
| Enabled › Label text | `md.comp.filled-select.text-field.label-text.tracking` | Font tracking | `md.sys.typescale.body-large.tracking` | `0.5pt` | — |
| Enabled › Label text | `md.comp.filled-select.text-field.label-text.type` | Typography | composite<br>font names: `md.comp.filled-select.text-field.label-text.font` → `md.sys.typescale.body-large.font` → `md.ref.typeface.plain`<br>font weight: `md.comp.filled-select.text-field.label-text.weight` → `md.sys.typescale.body-large.weight` → `md.ref.typeface.weight-regular`<br>font size: `md.comp.filled-select.text-field.label-text.size` → `md.sys.typescale.body-large.size`<br>line height: `md.comp.filled-select.text-field.label-text.line-height` → `md.sys.typescale.body-large.line-height`<br>font tracking: `md.comp.filled-select.text-field.label-text.tracking` → `md.sys.typescale.body-large.tracking` | `Roboto · weight 400 · size 16pt · line height 24pt · tracking 0.5pt` | — |
| Enabled › Label text | `md.comp.filled-select.text-field.label-text.populated.line-height` | Line height | `md.sys.typescale.body-small.line-height` | `16pt` | — |
| Enabled › Label text | `md.comp.filled-select.text-field.label-text.populated.size` | Font size | `md.sys.typescale.body-small.size` | `12pt` | — |
| Enabled › Label text | `md.comp.filled-select.menu.list-item.label-text.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Enabled › Label text | `md.comp.filled-select.menu.list-item.label-text.font` | Font names | `md.sys.typescale.label-large.font` → `md.ref.typeface.plain` | `Roboto` | — |
| Enabled › Label text | `md.comp.filled-select.menu.list-item.label-text.line-height` | Line height | `md.sys.typescale.label-large.line-height` | `20pt` | — |
| Enabled › Label text | `md.comp.filled-select.menu.list-item.label-text.size` | Font size | `md.sys.typescale.label-large.size` | `14pt` | — |
| Enabled › Label text | `md.comp.filled-select.menu.list-item.label-text.tracking` | Font tracking | `md.sys.typescale.label-large.tracking` | `0.1pt` | — |
| Enabled › Label text | `md.comp.filled-select.menu.list-item.label-text.weight` | Font weight | `md.sys.typescale.label-large.weight` → `md.ref.typeface.weight-medium` | `500` | — |
| Enabled › Label text | `md.comp.filled-select.menu.list-item.label-text.type` | Typography | composite<br>font names: `md.comp.filled-select.menu.list-item.label-text.font` → `md.sys.typescale.label-large.font` → `md.ref.typeface.plain`<br>font weight: `md.comp.filled-select.menu.list-item.label-text.weight` → `md.sys.typescale.label-large.weight` → `md.ref.typeface.weight-medium`<br>font size: `md.comp.filled-select.menu.list-item.label-text.size` → `md.sys.typescale.label-large.size`<br>line height: `md.comp.filled-select.menu.list-item.label-text.line-height` → `md.sys.typescale.label-large.line-height`<br>font tracking: `md.comp.filled-select.menu.list-item.label-text.tracking` → `md.sys.typescale.label-large.tracking` | `Roboto · weight 500 · size 14pt · line height 20pt · tracking 0.1pt` | — |
| Enabled › Icon | `md.comp.filled-select.menu.cascading-menu-indicator.icon.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Enabled › Icon | `md.comp.filled-select.menu.cascading-menu-indicator.icon.size` | Length | — | `24dp` | — |
| Enabled › Leading icon | `md.comp.filled-select.text-field.leading-icon.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Enabled › Leading icon | `md.comp.filled-select.text-field.leading-icon.size` | Length | — | `24dp` | — |
| Enabled › Leading icon | `md.comp.filled-select.menu.list-item.with-leading-icon.leading-icon.size` | Length | — | `24dp` | — |
| Enabled › Leading icon | `md.comp.filled-select.menu.list-item.with-leading-icon.leading-icon.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Enabled › Trailing icon | `md.comp.filled-select.text-field.trailing-icon.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Enabled › Trailing icon | `md.comp.filled-select.text-field.trailing-icon.size` | Length | — | `24dp` | — |
| Enabled › Trailing icon | `md.comp.filled-select.menu.list-item.with-trailing-icon.trailing-icon.size` | Length | — | `24dp` | — |
| Enabled › Trailing icon | `md.comp.filled-select.menu.list-item.with-trailing-icon.trailing-icon.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Enabled › Divider | `md.comp.filled-select.menu.divider.color` | Color | `md.sys.color.surface-variant` → `md.ref.palette.neutral-variant90` | `#E7E0EC` | Dark: `#49454F` via `md.ref.palette.neutral-variant30` |
| Enabled › Divider | `md.comp.filled-select.menu.divider.height` | Length | — | `1dp` | — |
| Enabled › Active indicator | `md.comp.filled-select.text-field.active-indicator.height` | Length | — | `1dp` | — |
| Enabled › Active indicator | `md.comp.filled-select.text-field.active-indicator.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Enabled › Supporting text | `md.comp.filled-select.text-field.supporting-text.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Enabled › Supporting text | `md.comp.filled-select.text-field.supporting-text.font` | Font names | `md.sys.typescale.body-small.font` → `md.ref.typeface.plain` | `Roboto` | — |
| Enabled › Supporting text | `md.comp.filled-select.text-field.supporting-text.line-height` | Line height | `md.sys.typescale.body-small.line-height` | `16pt` | — |
| Enabled › Supporting text | `md.comp.filled-select.text-field.supporting-text.size` | Font size | `md.sys.typescale.body-small.size` | `12pt` | — |
| Enabled › Supporting text | `md.comp.filled-select.text-field.supporting-text.weight` | Font weight | `md.sys.typescale.body-small.weight` → `md.ref.typeface.weight-regular` | `400` | — |
| Enabled › Supporting text | `md.comp.filled-select.text-field.supporting-text.tracking` | Font tracking | `md.sys.typescale.body-small.tracking` | `0.4pt` | — |
| Enabled › Supporting text | `md.comp.filled-select.text-field.supporting-text.type` | Typography | composite<br>font names: `md.comp.filled-select.text-field.supporting-text.font` → `md.sys.typescale.body-small.font` → `md.ref.typeface.plain`<br>font weight: `md.comp.filled-select.text-field.supporting-text.weight` → `md.sys.typescale.body-small.weight` → `md.ref.typeface.weight-regular`<br>font size: `md.comp.filled-select.text-field.supporting-text.size` → `md.sys.typescale.body-small.size`<br>line height: `md.comp.filled-select.text-field.supporting-text.line-height` → `md.sys.typescale.body-small.line-height`<br>font tracking: `md.comp.filled-select.text-field.supporting-text.tracking` → `md.sys.typescale.body-small.tracking` | `Roboto · weight 400 · size 12pt · line height 16pt · tracking 0.4pt` | — |
| Enabled › Input text | `md.comp.filled-select.text-field.input-text.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Enabled › Input text | `md.comp.filled-select.text-field.input-text.font` | Font names | `md.sys.typescale.body-large.font` → `md.ref.typeface.plain` | `Roboto` | — |
| Enabled › Input text | `md.comp.filled-select.text-field.input-text.line-height` | Line height | `md.sys.typescale.body-large.line-height` | `24pt` | — |
| Enabled › Input text | `md.comp.filled-select.text-field.input-text.size` | Font size | `md.sys.typescale.body-large.size` | `16pt` | — |
| Enabled › Input text | `md.comp.filled-select.text-field.input-text.weight` | Font weight | `md.sys.typescale.body-large.weight` → `md.ref.typeface.weight-regular` | `400` | — |
| Enabled › Input text | `md.comp.filled-select.text-field.input-text.tracking` | Font tracking | `md.sys.typescale.body-large.tracking` | `0.5pt` | — |
| Enabled › Input text | `md.comp.filled-select.text-field.input-text.type` | Typography | composite<br>font names: `md.comp.filled-select.text-field.input-text.font` → `md.sys.typescale.body-large.font` → `md.ref.typeface.plain`<br>font weight: `md.comp.filled-select.text-field.input-text.weight` → `md.sys.typescale.body-large.weight` → `md.ref.typeface.weight-regular`<br>font size: `md.comp.filled-select.text-field.input-text.size` → `md.sys.typescale.body-large.size`<br>line height: `md.comp.filled-select.text-field.input-text.line-height` → `md.sys.typescale.body-large.line-height`<br>font tracking: `md.comp.filled-select.text-field.input-text.tracking` → `md.sys.typescale.body-large.tracking` | `Roboto · weight 400 · size 16pt · line height 24pt · tracking 0.5pt` | — |
| Enabled › Caret | `md.comp.filled-select.text-field.caret.color` (deprecated) | Color | `md.sys.color.primary` → `md.ref.palette.primary40` | `#6750A4` | Dark: `#D0BCFF` via `md.ref.palette.primary80`<br>Medium contrast: `#4F378B` via `md.ref.palette.primary30`<br>High contrast: `#381E72` via `md.ref.palette.primary20` |
| Disabled › Container | `md.comp.filled-select.text-field.disabled.container.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Disabled › Container | `md.comp.filled-select.text-field.disabled.container.opacity` | Opacity | — | `0.04` | — |
| Disabled › Label text | `md.comp.filled-select.text-field.disabled.label-text.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Disabled › Label text | `md.comp.filled-select.text-field.disabled.label-text.opacity` | Opacity | — | `0.38` | — |
| Disabled › Leading icon | `md.comp.filled-select.text-field.disabled.leading-icon.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Disabled › Leading icon | `md.comp.filled-select.text-field.disabled.leading-icon.opacity` | Opacity | — | `0.38` | — |
| Disabled › Trailing icon | `md.comp.filled-select.text-field.disabled.trailing-icon.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Disabled › Trailing icon | `md.comp.filled-select.text-field.disabled.trailing-icon.opacity` | Opacity | — | `0.38` | — |
| Disabled › Supporting text | `md.comp.filled-select.text-field.disabled.supporting-text.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Disabled › Supporting text | `md.comp.filled-select.text-field.disabled.supporting-text.opacity` | Opacity | — | `0.38` | — |
| Disabled › Input text | `md.comp.filled-select.text-field.disabled.input-text.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Disabled › Input text | `md.comp.filled-select.text-field.disabled.input-text.opacity` | Opacity | — | `0.38` | — |
| Disabled › Active indicator | `md.comp.filled-select.text-field.disabled.active-indicator.height` | Length | — | `1dp` | — |
| Disabled › Active indicator | `md.comp.filled-select.text-field.disabled.active-indicator.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Disabled › Active indicator | `md.comp.filled-select.text-field.disabled.active-indicator.opacity` | Opacity | — | `0.38` | — |
| Hovered › Label text | `md.comp.filled-select.text-field.hover.label-text.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Hovered › State layer | `md.comp.filled-select.text-field.hover.state-layer.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Hovered › State layer | `md.comp.filled-select.text-field.hover.state-layer.opacity` | Opacity | `md.sys.state.hover.state-layer-opacity` | `0.08` | — |
| Hovered › Leading icon | `md.comp.filled-select.text-field.hover.leading-icon.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Hovered › Trailing icon | `md.comp.filled-select.text-field.hover.trailing-icon.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Hovered › Input text | `md.comp.filled-select.text-field.hover.input-text.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Hovered › Supporting text | `md.comp.filled-select.text-field.hover.supporting-text.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Hovered › Active indicator | `md.comp.filled-select.text-field.hover.active-indicator.height` | Length | — | `1dp` | — |
| Hovered › Active indicator | `md.comp.filled-select.text-field.hover.active-indicator.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Focused › Label text | `md.comp.filled-select.text-field.focus.label-text.color` | Color | `md.sys.color.primary` → `md.ref.palette.primary40` | `#6750A4` | Dark: `#D0BCFF` via `md.ref.palette.primary80`<br>Medium contrast: `#4F378B` via `md.ref.palette.primary30`<br>High contrast: `#381E72` via `md.ref.palette.primary20` |
| Focused › Leading icon | `md.comp.filled-select.text-field.focus.leading-icon.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Focused › Trailing icon | `md.comp.filled-select.text-field.focus.trailing-icon.color` | Color | `md.sys.color.primary` → `md.ref.palette.primary40` | `#6750A4` | Dark: `#D0BCFF` via `md.ref.palette.primary80`<br>Medium contrast: `#4F378B` via `md.ref.palette.primary30`<br>High contrast: `#381E72` via `md.ref.palette.primary20` |
| Focused › Input text | `md.comp.filled-select.text-field.focus.input-text.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Focused › Supporting text | `md.comp.filled-select.text-field.focus.supporting-text.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Focused › Active indicator | `md.comp.filled-select.text-field.focus.active-indicator.height` | Length | — | `2dp` | — |
| Focused › Active indicator | `md.comp.filled-select.text-field.focus.active-indicator.color` | Color | `md.sys.color.primary` → `md.ref.palette.primary40` | `#6750A4` | Dark: `#D0BCFF` via `md.ref.palette.primary80`<br>Medium contrast: `#4F378B` via `md.ref.palette.primary30`<br>High contrast: `#381E72` via `md.ref.palette.primary20` |
| Error | `md.comp.filled-select.text-field.error.active-indicator.color` | Color | `md.sys.color.error` → `md.ref.palette.error40` | `#B3261E` | Dark: `#F2B8B5` via `md.ref.palette.error80`<br>Medium contrast: `#8C1D18` via `md.ref.palette.error30`<br>High contrast: `#601410` via `md.ref.palette.error20` |
| Error | `md.comp.filled-select.text-field.error.label-text.color` | Color | `md.sys.color.error` → `md.ref.palette.error40` | `#B3261E` | Dark: `#F2B8B5` via `md.ref.palette.error80`<br>Medium contrast: `#8C1D18` via `md.ref.palette.error30`<br>High contrast: `#601410` via `md.ref.palette.error20` |
| Error | `md.comp.filled-select.text-field.error.input-text.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Error | `md.comp.filled-select.text-field.error.supporting-text.color` | Color | `md.sys.color.error` → `md.ref.palette.error40` | `#B3261E` | Dark: `#F2B8B5` via `md.ref.palette.error80`<br>Medium contrast: `#8C1D18` via `md.ref.palette.error30`<br>High contrast: `#601410` via `md.ref.palette.error20` |
| Error | `md.comp.filled-select.text-field.error.leading-icon.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Error | `md.comp.filled-select.text-field.error.trailing-icon.color` | Color | `md.sys.color.error` → `md.ref.palette.error40` | `#B3261E` | Dark: `#F2B8B5` via `md.ref.palette.error80`<br>Medium contrast: `#8C1D18` via `md.ref.palette.error30`<br>High contrast: `#601410` via `md.ref.palette.error20` |
| Error › Focus | `md.comp.filled-select.text-field.error.focus.active-indicator.color` | Color | `md.sys.color.error` → `md.ref.palette.error40` | `#B3261E` | Dark: `#F2B8B5` via `md.ref.palette.error80`<br>Medium contrast: `#8C1D18` via `md.ref.palette.error30`<br>High contrast: `#601410` via `md.ref.palette.error20` |
| Error › Focus | `md.comp.filled-select.text-field.error.focus.label-text.color` | Color | `md.sys.color.error` → `md.ref.palette.error40` | `#B3261E` | Dark: `#F2B8B5` via `md.ref.palette.error80`<br>Medium contrast: `#8C1D18` via `md.ref.palette.error30`<br>High contrast: `#601410` via `md.ref.palette.error20` |
| Error › Focus | `md.comp.filled-select.text-field.error.focus.input-text.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Error › Focus | `md.comp.filled-select.text-field.error.focus.supporting-text.color` | Color | `md.sys.color.error` → `md.ref.palette.error40` | `#B3261E` | Dark: `#F2B8B5` via `md.ref.palette.error80`<br>Medium contrast: `#8C1D18` via `md.ref.palette.error30`<br>High contrast: `#601410` via `md.ref.palette.error20` |
| Error › Focus | `md.comp.filled-select.text-field.error.focus.leading-icon.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Error › Focus | `md.comp.filled-select.text-field.error.focus.trailing-icon.color` | Color | `md.sys.color.error` → `md.ref.palette.error40` | `#B3261E` | Dark: `#F2B8B5` via `md.ref.palette.error80`<br>Medium contrast: `#8C1D18` via `md.ref.palette.error30`<br>High contrast: `#601410` via `md.ref.palette.error20` |
| Error › Focus | `md.comp.filled-select.text-field.error.focus.caret.color` (deprecated) | Color | `md.sys.color.error` → `md.ref.palette.error40` | `#B3261E` | Dark: `#F2B8B5` via `md.ref.palette.error80`<br>Medium contrast: `#8C1D18` via `md.ref.palette.error30`<br>High contrast: `#601410` via `md.ref.palette.error20` |
| Error › Hover | `md.comp.filled-select.text-field.error.hover.active-indicator.color` | Color | `md.sys.color.on-error-container` → `md.ref.palette.error30` | `#8C1D18` | Dark: `#F9DEDC` via `md.ref.palette.error90`<br>Medium contrast: `#FFFFFF` via `md.ref.palette.error100`<br>High contrast: `#FFFFFF` via `md.ref.palette.error100` |
| Error › Hover | `md.comp.filled-select.text-field.error.hover.label-text.color` | Color | `md.sys.color.on-error-container` → `md.ref.palette.error30` | `#8C1D18` | Dark: `#F9DEDC` via `md.ref.palette.error90`<br>Medium contrast: `#FFFFFF` via `md.ref.palette.error100`<br>High contrast: `#FFFFFF` via `md.ref.palette.error100` |
| Error › Hover | `md.comp.filled-select.text-field.error.hover.input-text.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Error › Hover | `md.comp.filled-select.text-field.error.hover.supporting-text.color` | Color | `md.sys.color.error` → `md.ref.palette.error40` | `#B3261E` | Dark: `#F2B8B5` via `md.ref.palette.error80`<br>Medium contrast: `#8C1D18` via `md.ref.palette.error30`<br>High contrast: `#601410` via `md.ref.palette.error20` |
| Error › Hover | `md.comp.filled-select.text-field.error.hover.leading-icon.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Error › Hover | `md.comp.filled-select.text-field.error.hover.trailing-icon.color` | Color | `md.sys.color.on-error-container` → `md.ref.palette.error30` | `#8C1D18` | Dark: `#F9DEDC` via `md.ref.palette.error90`<br>Medium contrast: `#FFFFFF` via `md.ref.palette.error100`<br>High contrast: `#FFFFFF` via `md.ref.palette.error100` |
| Error › Hover | `md.comp.filled-select.text-field.error.hover.state-layer.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Error › Hover | `md.comp.filled-select.text-field.error.hover.state-layer.opacity` | Opacity | `md.sys.state.hover.state-layer-opacity` | `0.08` | — |

**Text field - Autocomplete, filled** · `md.comp.filled-autocomplete` · 103 tokens

For filled autocomplete text fields.

| Group | Token | Type | Reference chain | Resolved value | Other contexts |
| --- | --- | --- | --- | --- | --- |
| Enabled › Container | `md.comp.filled-autocomplete.text-field.container.color` | Color | `md.sys.color.surface-container-highest` → `md.ref.palette.neutral90` | `#E6E0E9` | Dark: `#36343B` via `md.ref.palette.neutral22` |
| Enabled › Container | `md.comp.filled-autocomplete.text-field.container.height` (deprecated) | Length | — | `56dp` | — |
| Enabled › Container | `md.comp.filled-autocomplete.text-field.container.shape` | Shape | `md.sys.shape.corner.extra-small.top` | `Rounded corners: top-left 4dp, top-right 4dp` | — |
| Enabled › Container | `md.comp.filled-autocomplete.menu.container.color` | Color | `md.sys.color.surface-container` → `md.ref.palette.neutral94` | `#F3EDF7` | Dark: `#211F26` via `md.ref.palette.neutral12` |
| Enabled › Container | `md.comp.filled-autocomplete.menu.container.elevation` | Elevation | `md.sys.elevation.level2` | `3dp` | — |
| Enabled › Container | `md.comp.filled-autocomplete.menu.container.shadow-color` | Color | `md.sys.color.shadow` → `md.ref.palette.neutral0` | `#000000` | — |
| Enabled › Container | `md.comp.filled-autocomplete.menu.container.surface-tint-layer.color` (deprecated) | Color | `md.sys.color.surface-tint` → `md.sys.color.primary` → `md.ref.palette.primary40` | `#6750A4` | Dark: `#D0BCFF` via `md.ref.palette.primary80`<br>Medium contrast: `#4F378B` via `md.ref.palette.primary30`<br>High contrast: `#381E72` via `md.ref.palette.primary20` |
| Enabled › Container | `md.comp.filled-autocomplete.menu.container.shape` | Shape | `md.sys.shape.corner.extra-small` | `Rounded corners 4dp` | — |
| Enabled › Container | `md.comp.filled-autocomplete.menu.list-item.container.height` (deprecated) | Length | — | `48dp` | — |
| Enabled › Container | `md.comp.filled-autocomplete.menu.list-item.selected.container.color` (deprecated) | Color | `md.sys.color.surface-container-highest` → `md.ref.palette.neutral90` | `#E6E0E9` | Dark: `#36343B` via `md.ref.palette.neutral22` |
| Enabled › Label text | `md.comp.filled-autocomplete.text-field.label-text.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Enabled › Label text | `md.comp.filled-autocomplete.text-field.label-text.font` | Font names | `md.sys.typescale.body-large.font` → `md.ref.typeface.plain` | `Roboto` | — |
| Enabled › Label text | `md.comp.filled-autocomplete.text-field.label-text.line-height` | Line height | `md.sys.typescale.body-large.line-height` | `24pt` | — |
| Enabled › Label text | `md.comp.filled-autocomplete.text-field.label-text.size` | Font size | `md.sys.typescale.body-large.size` | `16pt` | — |
| Enabled › Label text | `md.comp.filled-autocomplete.text-field.label-text.weight` | Font weight | `md.sys.typescale.body-large.weight` → `md.ref.typeface.weight-regular` | `400` | — |
| Enabled › Label text | `md.comp.filled-autocomplete.text-field.label-text.tracking` | Font tracking | `md.sys.typescale.body-large.tracking` | `0.5pt` | — |
| Enabled › Label text | `md.comp.filled-autocomplete.text-field.label-text.type` | Typography | composite<br>font names: `md.comp.filled-autocomplete.text-field.label-text.font` → `md.sys.typescale.body-large.font` → `md.ref.typeface.plain`<br>font weight: `md.comp.filled-autocomplete.text-field.label-text.weight` → `md.sys.typescale.body-large.weight` → `md.ref.typeface.weight-regular`<br>font size: `md.comp.filled-autocomplete.text-field.label-text.size` → `md.sys.typescale.body-large.size`<br>line height: `md.comp.filled-autocomplete.text-field.label-text.line-height` → `md.sys.typescale.body-large.line-height`<br>font tracking: `md.comp.filled-autocomplete.text-field.label-text.tracking` → `md.sys.typescale.body-large.tracking` | `Roboto · weight 400 · size 16pt · line height 24pt · tracking 0.5pt` | — |
| Enabled › Label text | `md.comp.filled-autocomplete.text-field.label-text.populated.line-height` | Line height | `md.sys.typescale.body-small.line-height` | `16pt` | — |
| Enabled › Label text | `md.comp.filled-autocomplete.text-field.label-text.populated.size` | Font size | `md.sys.typescale.body-small.size` | `12pt` | — |
| Enabled › Label text | `md.comp.filled-autocomplete.menu.list-item.label-text.color` (deprecated) | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Enabled › Label text | `md.comp.filled-autocomplete.menu.list-item.label-text.font` (deprecated) | Font names | `md.sys.typescale.label-large.font` → `md.ref.typeface.plain` | `Roboto` | — |
| Enabled › Label text | `md.comp.filled-autocomplete.menu.list-item.label-text.line-height` (deprecated) | Line height | `md.sys.typescale.label-large.line-height` | `20pt` | — |
| Enabled › Label text | `md.comp.filled-autocomplete.menu.list-item.label-text.size` (deprecated) | Font size | `md.sys.typescale.label-large.size` | `14pt` | — |
| Enabled › Label text | `md.comp.filled-autocomplete.menu.list-item.label-text.tracking` (deprecated) | Font tracking | `md.sys.typescale.label-large.tracking` | `0.1pt` | — |
| Enabled › Label text | `md.comp.filled-autocomplete.menu.list-item.label-text.weight` (deprecated) | Font weight | `md.sys.typescale.label-large.weight` → `md.ref.typeface.weight-medium` | `500` | — |
| Enabled › Label text | `md.comp.filled-autocomplete.menu.list-item.label-text.type` (deprecated) | Typography | composite<br>font names: `md.comp.filled-autocomplete.menu.list-item.label-text.font` → `md.sys.typescale.label-large.font` → `md.ref.typeface.plain`<br>font weight: `md.comp.filled-autocomplete.menu.list-item.label-text.weight` → `md.sys.typescale.label-large.weight` → `md.ref.typeface.weight-medium`<br>font size: `md.comp.filled-autocomplete.menu.list-item.label-text.size` → `md.sys.typescale.label-large.size`<br>line height: `md.comp.filled-autocomplete.menu.list-item.label-text.line-height` → `md.sys.typescale.label-large.line-height`<br>font tracking: `md.comp.filled-autocomplete.menu.list-item.label-text.tracking` → `md.sys.typescale.label-large.tracking` | `Roboto · weight 500 · size 14pt · line height 20pt · tracking 0.1pt` | — |
| Enabled › Icon | `md.comp.filled-autocomplete.menu.cascading-menu-indicator.icon.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Enabled › Icon | `md.comp.filled-autocomplete.menu.cascading-menu-indicator.icon.size` | Length | — | `24dp` | — |
| Enabled › Leading icon | `md.comp.filled-autocomplete.text-field.leading-icon.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Enabled › Leading icon | `md.comp.filled-autocomplete.text-field.leading-icon.size` | Length | — | `20dp` | — |
| Enabled › Trailing icon | `md.comp.filled-autocomplete.text-field.trailing-icon.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Enabled › Trailing icon | `md.comp.filled-autocomplete.text-field.trailing-icon.size` | Length | — | `24dp` | — |
| Enabled › Divider | `md.comp.filled-autocomplete.menu.divider.color` (deprecated) | Color | `md.sys.color.surface-variant` → `md.ref.palette.neutral-variant90` | `#E7E0EC` | Dark: `#49454F` via `md.ref.palette.neutral-variant30` |
| Enabled › Divider | `md.comp.filled-autocomplete.menu.divider.height` (deprecated) | Length | — | `1dp` | — |
| Enabled › Active indicator | `md.comp.filled-autocomplete.text-field.active-indicator.height` | Length | — | `1dp` | — |
| Enabled › Active indicator | `md.comp.filled-autocomplete.text-field.active-indicator.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Enabled › Supporting text | `md.comp.filled-autocomplete.text-field.supporting-text.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Enabled › Supporting text | `md.comp.filled-autocomplete.text-field.supporting-text.font` | Font names | `md.sys.typescale.body-small.font` → `md.ref.typeface.plain` | `Roboto` | — |
| Enabled › Supporting text | `md.comp.filled-autocomplete.text-field.supporting-text.line-height` | Line height | `md.sys.typescale.body-small.line-height` | `16pt` | — |
| Enabled › Supporting text | `md.comp.filled-autocomplete.text-field.supporting-text.size` | Font size | `md.sys.typescale.body-small.size` | `12pt` | — |
| Enabled › Supporting text | `md.comp.filled-autocomplete.text-field.supporting-text.weight` | Font weight | `md.sys.typescale.body-small.weight` → `md.ref.typeface.weight-regular` | `400` | — |
| Enabled › Supporting text | `md.comp.filled-autocomplete.text-field.supporting-text.tracking` | Font tracking | `md.sys.typescale.body-small.tracking` | `0.4pt` | — |
| Enabled › Supporting text | `md.comp.filled-autocomplete.text-field.supporting-text.type` | Typography | composite<br>font names: `md.comp.filled-autocomplete.text-field.supporting-text.font` → `md.sys.typescale.body-small.font` → `md.ref.typeface.plain`<br>font weight: `md.comp.filled-autocomplete.text-field.supporting-text.weight` → `md.sys.typescale.body-small.weight` → `md.ref.typeface.weight-regular`<br>font size: `md.comp.filled-autocomplete.text-field.supporting-text.size` → `md.sys.typescale.body-small.size`<br>line height: `md.comp.filled-autocomplete.text-field.supporting-text.line-height` → `md.sys.typescale.body-small.line-height`<br>font tracking: `md.comp.filled-autocomplete.text-field.supporting-text.tracking` → `md.sys.typescale.body-small.tracking` | `Roboto · weight 400 · size 12pt · line height 16pt · tracking 0.4pt` | — |
| Enabled › Input text | `md.comp.filled-autocomplete.text-field.input-text.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Enabled › Input text | `md.comp.filled-autocomplete.text-field.input-text.font` | Font names | `md.sys.typescale.body-large.font` → `md.ref.typeface.plain` | `Roboto` | — |
| Enabled › Input text | `md.comp.filled-autocomplete.text-field.input-text.line-height` | Line height | `md.sys.typescale.body-large.line-height` | `24pt` | — |
| Enabled › Input text | `md.comp.filled-autocomplete.text-field.input-text.size` | Font size | `md.sys.typescale.body-large.size` | `16pt` | — |
| Enabled › Input text | `md.comp.filled-autocomplete.text-field.input-text.weight` | Font weight | `md.sys.typescale.body-large.weight` → `md.ref.typeface.weight-regular` | `400` | — |
| Enabled › Input text | `md.comp.filled-autocomplete.text-field.input-text.tracking` | Font tracking | `md.sys.typescale.body-large.tracking` | `0.5pt` | — |
| Enabled › Input text | `md.comp.filled-autocomplete.text-field.input-text.type` | Typography | composite<br>font names: `md.comp.filled-autocomplete.text-field.input-text.font` → `md.sys.typescale.body-large.font` → `md.ref.typeface.plain`<br>font weight: `md.comp.filled-autocomplete.text-field.input-text.weight` → `md.sys.typescale.body-large.weight` → `md.ref.typeface.weight-regular`<br>font size: `md.comp.filled-autocomplete.text-field.input-text.size` → `md.sys.typescale.body-large.size`<br>line height: `md.comp.filled-autocomplete.text-field.input-text.line-height` → `md.sys.typescale.body-large.line-height`<br>font tracking: `md.comp.filled-autocomplete.text-field.input-text.tracking` → `md.sys.typescale.body-large.tracking` | `Roboto · weight 400 · size 16pt · line height 24pt · tracking 0.5pt` | — |
| Enabled › Caret | `md.comp.filled-autocomplete.text-field.caret.color` | Color | `md.sys.color.primary` → `md.ref.palette.primary40` | `#6750A4` | Dark: `#D0BCFF` via `md.ref.palette.primary80`<br>Medium contrast: `#4F378B` via `md.ref.palette.primary30`<br>High contrast: `#381E72` via `md.ref.palette.primary20` |
| Disabled › Container | `md.comp.filled-autocomplete.text-field.disabled.container.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Disabled › Container | `md.comp.filled-autocomplete.text-field.disabled.container.opacity` | Opacity | — | `0.04` | — |
| Disabled › Label text | `md.comp.filled-autocomplete.text-field.disabled.label-text.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Disabled › Label text | `md.comp.filled-autocomplete.text-field.disabled.label-text.opacity` | Opacity | — | `0.38` | — |
| Disabled › Leading icon | `md.comp.filled-autocomplete.text-field.disabled.leading-icon.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Disabled › Leading icon | `md.comp.filled-autocomplete.text-field.disabled.leading-icon.opacity` | Opacity | — | `0.38` | — |
| Disabled › Trailing icon | `md.comp.filled-autocomplete.text-field.disabled.trailing-icon.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Disabled › Trailing icon | `md.comp.filled-autocomplete.text-field.disabled.trailing-icon.opacity` | Opacity | — | `0.38` | — |
| Disabled › Supporting text | `md.comp.filled-autocomplete.text-field.disabled.supporting-text.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Disabled › Supporting text | `md.comp.filled-autocomplete.text-field.disabled.supporting-text.opacity` | Opacity | — | `0.38` | — |
| Disabled › Input text | `md.comp.filled-autocomplete.text-field.disabled.input-text.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Disabled › Input text | `md.comp.filled-autocomplete.text-field.disabled.input-text.opacity` | Opacity | — | `0.38` | — |
| Disabled › Active indicator | `md.comp.filled-autocomplete.text-field.disabled.active-indicator.height` | Length | — | `1dp` | — |
| Disabled › Active indicator | `md.comp.filled-autocomplete.text-field.disabled.active-indicator.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Disabled › Active indicator | `md.comp.filled-autocomplete.text-field.disabled.active-indicator.opacity` | Opacity | — | `0.38` | — |
| Hovered › Label text | `md.comp.filled-autocomplete.text-field.hover.label-text.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Hovered › State layer | `md.comp.filled-autocomplete.text-field.hover.state-layer.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Hovered › State layer | `md.comp.filled-autocomplete.text-field.hover.state-layer.opacity` | Opacity | `md.sys.state.hover.state-layer-opacity` | `0.08` | — |
| Hovered › Leading icon | `md.comp.filled-autocomplete.text-field.hover.leading-icon.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Hovered › Trailing icon | `md.comp.filled-autocomplete.text-field.hover.trailing-icon.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Hovered › Input text | `md.comp.filled-autocomplete.text-field.hover.input-text.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Hovered › Supporting text | `md.comp.filled-autocomplete.text-field.hover.supporting-text.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Hovered › Active indicator | `md.comp.filled-autocomplete.text-field.hover.active-indicator.height` | Length | — | `1dp` | — |
| Hovered › Active indicator | `md.comp.filled-autocomplete.text-field.hover.active-indicator.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Focused › Label text | `md.comp.filled-autocomplete.text-field.focus.label-text.color` | Color | `md.sys.color.primary` → `md.ref.palette.primary40` | `#6750A4` | Dark: `#D0BCFF` via `md.ref.palette.primary80`<br>Medium contrast: `#4F378B` via `md.ref.palette.primary30`<br>High contrast: `#381E72` via `md.ref.palette.primary20` |
| Focused › Leading icon | `md.comp.filled-autocomplete.text-field.focus.leading-icon.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Focused › Trailing icon | `md.comp.filled-autocomplete.text-field.focus.trailing-icon.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Focused › Input text | `md.comp.filled-autocomplete.text-field.focus.input-text.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Focused › Supporting text | `md.comp.filled-autocomplete.text-field.focus.supporting-text.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Focused › Active indicator | `md.comp.filled-autocomplete.text-field.focus.active-indicator.height` | Length | — | `2dp` | — |
| Focused › Active indicator | `md.comp.filled-autocomplete.text-field.focus.active-indicator.color` | Color | `md.sys.color.primary` → `md.ref.palette.primary40` | `#6750A4` | Dark: `#D0BCFF` via `md.ref.palette.primary80`<br>Medium contrast: `#4F378B` via `md.ref.palette.primary30`<br>High contrast: `#381E72` via `md.ref.palette.primary20` |
| Error | `md.comp.filled-autocomplete.text-field.error.active-indicator.color` | Color | `md.sys.color.error` → `md.ref.palette.error40` | `#B3261E` | Dark: `#F2B8B5` via `md.ref.palette.error80`<br>Medium contrast: `#8C1D18` via `md.ref.palette.error30`<br>High contrast: `#601410` via `md.ref.palette.error20` |
| Error | `md.comp.filled-autocomplete.text-field.error.label-text.color` | Color | `md.sys.color.error` → `md.ref.palette.error40` | `#B3261E` | Dark: `#F2B8B5` via `md.ref.palette.error80`<br>Medium contrast: `#8C1D18` via `md.ref.palette.error30`<br>High contrast: `#601410` via `md.ref.palette.error20` |
| Error | `md.comp.filled-autocomplete.text-field.error.input-text.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Error | `md.comp.filled-autocomplete.text-field.error.supporting-text.color` | Color | `md.sys.color.error` → `md.ref.palette.error40` | `#B3261E` | Dark: `#F2B8B5` via `md.ref.palette.error80`<br>Medium contrast: `#8C1D18` via `md.ref.palette.error30`<br>High contrast: `#601410` via `md.ref.palette.error20` |
| Error | `md.comp.filled-autocomplete.text-field.error.leading-icon.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Error | `md.comp.filled-autocomplete.text-field.error.trailing-icon.color` | Color | `md.sys.color.error` → `md.ref.palette.error40` | `#B3261E` | Dark: `#F2B8B5` via `md.ref.palette.error80`<br>Medium contrast: `#8C1D18` via `md.ref.palette.error30`<br>High contrast: `#601410` via `md.ref.palette.error20` |
| Error › Focus | `md.comp.filled-autocomplete.text-field.error.focus.active-indicator.color` | Color | `md.sys.color.error` → `md.ref.palette.error40` | `#B3261E` | Dark: `#F2B8B5` via `md.ref.palette.error80`<br>Medium contrast: `#8C1D18` via `md.ref.palette.error30`<br>High contrast: `#601410` via `md.ref.palette.error20` |
| Error › Focus | `md.comp.filled-autocomplete.text-field.error.focus.label-text.color` | Color | `md.sys.color.error` → `md.ref.palette.error40` | `#B3261E` | Dark: `#F2B8B5` via `md.ref.palette.error80`<br>Medium contrast: `#8C1D18` via `md.ref.palette.error30`<br>High contrast: `#601410` via `md.ref.palette.error20` |
| Error › Focus | `md.comp.filled-autocomplete.text-field.error.focus.input-text.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Error › Focus | `md.comp.filled-autocomplete.text-field.error.focus.supporting-text.color` | Color | `md.sys.color.error` → `md.ref.palette.error40` | `#B3261E` | Dark: `#F2B8B5` via `md.ref.palette.error80`<br>Medium contrast: `#8C1D18` via `md.ref.palette.error30`<br>High contrast: `#601410` via `md.ref.palette.error20` |
| Error › Focus | `md.comp.filled-autocomplete.text-field.error.focus.leading-icon.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Error › Focus | `md.comp.filled-autocomplete.text-field.error.focus.trailing-icon.color` | Color | `md.sys.color.error` → `md.ref.palette.error40` | `#B3261E` | Dark: `#F2B8B5` via `md.ref.palette.error80`<br>Medium contrast: `#8C1D18` via `md.ref.palette.error30`<br>High contrast: `#601410` via `md.ref.palette.error20` |
| Error › Focus | `md.comp.filled-autocomplete.text-field.error.focus.caret.color` | Color | `md.sys.color.error` → `md.ref.palette.error40` | `#B3261E` | Dark: `#F2B8B5` via `md.ref.palette.error80`<br>Medium contrast: `#8C1D18` via `md.ref.palette.error30`<br>High contrast: `#601410` via `md.ref.palette.error20` |
| Error › Hover | `md.comp.filled-autocomplete.text-field.error.hover.active-indicator.color` | Color | `md.sys.color.on-error-container` → `md.ref.palette.error30` | `#8C1D18` | Dark: `#F9DEDC` via `md.ref.palette.error90`<br>Medium contrast: `#FFFFFF` via `md.ref.palette.error100`<br>High contrast: `#FFFFFF` via `md.ref.palette.error100` |
| Error › Hover | `md.comp.filled-autocomplete.text-field.error.hover.label-text.color` | Color | `md.sys.color.on-error-container` → `md.ref.palette.error30` | `#8C1D18` | Dark: `#F9DEDC` via `md.ref.palette.error90`<br>Medium contrast: `#FFFFFF` via `md.ref.palette.error100`<br>High contrast: `#FFFFFF` via `md.ref.palette.error100` |
| Error › Hover | `md.comp.filled-autocomplete.text-field.error.hover.input-text.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Error › Hover | `md.comp.filled-autocomplete.text-field.error.hover.supporting-text.color` | Color | `md.sys.color.error` → `md.ref.palette.error40` | `#B3261E` | Dark: `#F2B8B5` via `md.ref.palette.error80`<br>Medium contrast: `#8C1D18` via `md.ref.palette.error30`<br>High contrast: `#601410` via `md.ref.palette.error20` |
| Error › Hover | `md.comp.filled-autocomplete.text-field.error.hover.leading-icon.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Error › Hover | `md.comp.filled-autocomplete.text-field.error.hover.trailing-icon.color` | Color | `md.sys.color.on-error-container` → `md.ref.palette.error30` | `#8C1D18` | Dark: `#F9DEDC` via `md.ref.palette.error90`<br>Medium contrast: `#FFFFFF` via `md.ref.palette.error100`<br>High contrast: `#FFFFFF` via `md.ref.palette.error100` |
| Error › Hover | `md.comp.filled-autocomplete.text-field.error.hover.state-layer.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Error › Hover | `md.comp.filled-autocomplete.text-field.error.hover.state-layer.opacity` | Opacity | `md.sys.state.hover.state-layer-opacity` | `0.08` | — |

**Text field - Autocomplete, outlined** · `md.comp.outlined-autocomplete` · 101 tokens

For outlined autocomplete text fields.

| Group | Token | Type | Reference chain | Resolved value | Other contexts |
| --- | --- | --- | --- | --- | --- |
| Enabled › Container | `md.comp.outlined-autocomplete.text-field.container.color` | Color | `md.sys.color.surface-container-highest` → `md.ref.palette.neutral90` | `#E6E0E9` | Dark: `#36343B` via `md.ref.palette.neutral22` |
| Enabled › Container | `md.comp.outlined-autocomplete.text-field.container.height` (deprecated) | Length | — | `56dp` | — |
| Enabled › Container | `md.comp.outlined-autocomplete.text-field.container.shape` | Shape | `md.sys.shape.corner.extra-small` | `Rounded corners 4dp` | — |
| Enabled › Container | `md.comp.outlined-autocomplete.text-field.outline.width` | Length | — | `1dp` | — |
| Enabled › Container | `md.comp.outlined-autocomplete.text-field.outline.color` | Color | `md.sys.color.outline` → `md.ref.palette.neutral-variant50` | `#79747E` | Dark: `#938F99` via `md.ref.palette.neutral-variant60`<br>Medium contrast: `#49454F` via `md.ref.palette.neutral-variant30`<br>High contrast: `#322F37` via `md.ref.palette.neutral-variant20` |
| Enabled › Container | `md.comp.outlined-autocomplete.menu.container.color` | Color | `md.sys.color.surface-container` → `md.ref.palette.neutral94` | `#F3EDF7` | Dark: `#211F26` via `md.ref.palette.neutral12` |
| Enabled › Container | `md.comp.outlined-autocomplete.menu.container.elevation` | Elevation | `md.sys.elevation.level2` | `3dp` | — |
| Enabled › Container | `md.comp.outlined-autocomplete.menu.container.shadow-color` | Color | `md.sys.color.shadow` → `md.ref.palette.neutral0` | `#000000` | — |
| Enabled › Container | `md.comp.outlined-autocomplete.menu.container.surface-tint-layer.color` (deprecated) | Color | `md.sys.color.surface-tint` → `md.sys.color.primary` → `md.ref.palette.primary40` | `#6750A4` | Dark: `#D0BCFF` via `md.ref.palette.primary80`<br>Medium contrast: `#4F378B` via `md.ref.palette.primary30`<br>High contrast: `#381E72` via `md.ref.palette.primary20` |
| Enabled › Container | `md.comp.outlined-autocomplete.menu.container.shape` | Shape | `md.sys.shape.corner.extra-small` | `Rounded corners 4dp` | — |
| Enabled › Container | `md.comp.outlined-autocomplete.menu.list-item.container.height` (deprecated) | Length | — | `48dp` | — |
| Enabled › Container | `md.comp.outlined-autocomplete.menu.list-item.selected.container.color` (deprecated) | Color | `md.sys.color.surface-container-highest` → `md.ref.palette.neutral90` | `#E6E0E9` | Dark: `#36343B` via `md.ref.palette.neutral22` |
| Enabled › Label text | `md.comp.outlined-autocomplete.text-field.label-text.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Enabled › Label text | `md.comp.outlined-autocomplete.text-field.label-text.font` | Font names | `md.sys.typescale.body-large.font` → `md.ref.typeface.plain` | `Roboto` | — |
| Enabled › Label text | `md.comp.outlined-autocomplete.text-field.label-text.line-height` | Line height | `md.sys.typescale.body-large.line-height` | `24pt` | — |
| Enabled › Label text | `md.comp.outlined-autocomplete.text-field.label-text.size` | Font size | `md.sys.typescale.body-large.size` | `16pt` | — |
| Enabled › Label text | `md.comp.outlined-autocomplete.text-field.label-text.weight` | Font weight | `md.sys.typescale.body-large.weight` → `md.ref.typeface.weight-regular` | `400` | — |
| Enabled › Label text | `md.comp.outlined-autocomplete.text-field.label-text.tracking` | Font tracking | `md.sys.typescale.body-large.tracking` | `0.5pt` | — |
| Enabled › Label text | `md.comp.outlined-autocomplete.text-field.label-text.type` | Typography | composite<br>font names: `md.comp.outlined-autocomplete.text-field.label-text.font` → `md.sys.typescale.body-large.font` → `md.ref.typeface.plain`<br>font weight: `md.comp.outlined-autocomplete.text-field.label-text.weight` → `md.sys.typescale.body-large.weight` → `md.ref.typeface.weight-regular`<br>font size: `md.comp.outlined-autocomplete.text-field.label-text.size` → `md.sys.typescale.body-large.size`<br>line height: `md.comp.outlined-autocomplete.text-field.label-text.line-height` → `md.sys.typescale.body-large.line-height`<br>font tracking: `md.comp.outlined-autocomplete.text-field.label-text.tracking` → `md.sys.typescale.body-large.tracking` | `Roboto · weight 400 · size 16pt · line height 24pt · tracking 0.5pt` | — |
| Enabled › Label text | `md.comp.outlined-autocomplete.text-field.label-text.populated.line-height` | Line height | `md.sys.typescale.body-small.line-height` | `16pt` | — |
| Enabled › Label text | `md.comp.outlined-autocomplete.text-field.label-text.populated.size` | Font size | `md.sys.typescale.body-small.size` | `12pt` | — |
| Enabled › Label text | `md.comp.outlined-autocomplete.menu.list-item.label-text.color` (deprecated) | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Enabled › Label text | `md.comp.outlined-autocomplete.menu.list-item.label-text.font` (deprecated) | Font names | `md.sys.typescale.label-large.font` → `md.ref.typeface.plain` | `Roboto` | — |
| Enabled › Label text | `md.comp.outlined-autocomplete.menu.list-item.label-text.line-height` (deprecated) | Line height | `md.sys.typescale.label-large.line-height` | `20pt` | — |
| Enabled › Label text | `md.comp.outlined-autocomplete.menu.list-item.label-text.size` (deprecated) | Font size | `md.sys.typescale.label-large.size` | `14pt` | — |
| Enabled › Label text | `md.comp.outlined-autocomplete.menu.list-item.label-text.tracking` (deprecated) | Font tracking | `md.sys.typescale.label-large.tracking` | `0.1pt` | — |
| Enabled › Label text | `md.comp.outlined-autocomplete.menu.list-item.label-text.weight` (deprecated) | Font weight | `md.sys.typescale.label-large.weight` → `md.ref.typeface.weight-medium` | `500` | — |
| Enabled › Label text | `md.comp.outlined-autocomplete.menu.list-item.label-text.type` (deprecated) | Typography | composite<br>font names: `md.comp.outlined-autocomplete.menu.list-item.label-text.font` → `md.sys.typescale.label-large.font` → `md.ref.typeface.plain`<br>font weight: `md.comp.outlined-autocomplete.menu.list-item.label-text.weight` → `md.sys.typescale.label-large.weight` → `md.ref.typeface.weight-medium`<br>font size: `md.comp.outlined-autocomplete.menu.list-item.label-text.size` → `md.sys.typescale.label-large.size`<br>line height: `md.comp.outlined-autocomplete.menu.list-item.label-text.line-height` → `md.sys.typescale.label-large.line-height`<br>font tracking: `md.comp.outlined-autocomplete.menu.list-item.label-text.tracking` → `md.sys.typescale.label-large.tracking` | `Roboto · weight 500 · size 14pt · line height 20pt · tracking 0.1pt` | — |
| Enabled › Icon | `md.comp.outlined-autocomplete.menu.cascading-menu-indicator.icon.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Enabled › Icon | `md.comp.outlined-autocomplete.menu.cascading-menu-indicator.icon.size` | Length | — | `24dp` | — |
| Enabled › Leading icon | `md.comp.outlined-autocomplete.text-field.leading-icon.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Enabled › Leading icon | `md.comp.outlined-autocomplete.text-field.leading-icon.size` | Length | — | `24dp` | — |
| Enabled › Trailing icon | `md.comp.outlined-autocomplete.text-field.trailing-icon.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Enabled › Trailing icon | `md.comp.outlined-autocomplete.text-field.trailing-icon.size` | Length | — | `24dp` | — |
| Enabled › Divider | `md.comp.outlined-autocomplete.menu.divider.color` (deprecated) | Color | `md.sys.color.surface-variant` → `md.ref.palette.neutral-variant90` | `#E7E0EC` | Dark: `#49454F` via `md.ref.palette.neutral-variant30` |
| Enabled › Divider | `md.comp.outlined-autocomplete.menu.divider.height` (deprecated) | Length | — | `1dp` | — |
| Enabled › Supporting text | `md.comp.outlined-autocomplete.text-field.supporting-text.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Enabled › Supporting text | `md.comp.outlined-autocomplete.text-field.supporting-text.font` | Font names | `md.sys.typescale.body-small.font` → `md.ref.typeface.plain` | `Roboto` | — |
| Enabled › Supporting text | `md.comp.outlined-autocomplete.text-field.supporting-text.line-height` | Line height | `md.sys.typescale.body-small.line-height` | `16pt` | — |
| Enabled › Supporting text | `md.comp.outlined-autocomplete.text-field.supporting-text.size` | Font size | `md.sys.typescale.body-small.size` | `12pt` | — |
| Enabled › Supporting text | `md.comp.outlined-autocomplete.text-field.supporting-text.weight` | Font weight | `md.sys.typescale.body-small.weight` → `md.ref.typeface.weight-regular` | `400` | — |
| Enabled › Supporting text | `md.comp.outlined-autocomplete.text-field.supporting-text.tracking` | Font tracking | `md.sys.typescale.body-small.tracking` | `0.4pt` | — |
| Enabled › Supporting text | `md.comp.outlined-autocomplete.text-field.supporting-text.type` | Typography | composite<br>font names: `md.comp.outlined-autocomplete.text-field.supporting-text.font` → `md.sys.typescale.body-small.font` → `md.ref.typeface.plain`<br>font weight: `md.comp.outlined-autocomplete.text-field.supporting-text.weight` → `md.sys.typescale.body-small.weight` → `md.ref.typeface.weight-regular`<br>font size: `md.comp.outlined-autocomplete.text-field.supporting-text.size` → `md.sys.typescale.body-small.size`<br>line height: `md.comp.outlined-autocomplete.text-field.supporting-text.line-height` → `md.sys.typescale.body-small.line-height`<br>font tracking: `md.comp.outlined-autocomplete.text-field.supporting-text.tracking` → `md.sys.typescale.body-small.tracking` | `Roboto · weight 400 · size 12pt · line height 16pt · tracking 0.4pt` | — |
| Enabled › Input text | `md.comp.outlined-autocomplete.text-field.input-text.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Enabled › Input text | `md.comp.outlined-autocomplete.text-field.input-text.font` | Font names | `md.sys.typescale.body-large.font` → `md.ref.typeface.plain` | `Roboto` | — |
| Enabled › Input text | `md.comp.outlined-autocomplete.text-field.input-text.line-height` | Line height | `md.sys.typescale.body-large.line-height` | `24pt` | — |
| Enabled › Input text | `md.comp.outlined-autocomplete.text-field.input-text.size` | Font size | `md.sys.typescale.body-large.size` | `16pt` | — |
| Enabled › Input text | `md.comp.outlined-autocomplete.text-field.input-text.weight` | Font weight | `md.sys.typescale.body-large.weight` → `md.ref.typeface.weight-regular` | `400` | — |
| Enabled › Input text | `md.comp.outlined-autocomplete.text-field.input-text.tracking` | Font tracking | `md.sys.typescale.body-large.tracking` | `0.5pt` | — |
| Enabled › Input text | `md.comp.outlined-autocomplete.text-field.input-text.type` | Typography | composite<br>font names: `md.comp.outlined-autocomplete.text-field.input-text.font` → `md.sys.typescale.body-large.font` → `md.ref.typeface.plain`<br>font weight: `md.comp.outlined-autocomplete.text-field.input-text.weight` → `md.sys.typescale.body-large.weight` → `md.ref.typeface.weight-regular`<br>font size: `md.comp.outlined-autocomplete.text-field.input-text.size` → `md.sys.typescale.body-large.size`<br>line height: `md.comp.outlined-autocomplete.text-field.input-text.line-height` → `md.sys.typescale.body-large.line-height`<br>font tracking: `md.comp.outlined-autocomplete.text-field.input-text.tracking` → `md.sys.typescale.body-large.tracking` | `Roboto · weight 400 · size 16pt · line height 24pt · tracking 0.5pt` | — |
| Enabled › Caret | `md.comp.outlined-autocomplete.text-field.caret.color` | Color | `md.sys.color.primary` → `md.ref.palette.primary40` | `#6750A4` | Dark: `#D0BCFF` via `md.ref.palette.primary80`<br>Medium contrast: `#4F378B` via `md.ref.palette.primary30`<br>High contrast: `#381E72` via `md.ref.palette.primary20` |
| Disabled › Container | `md.comp.outlined-autocomplete.text-field.disabled.outline.width` | Length | — | `1dp` | — |
| Disabled › Container | `md.comp.outlined-autocomplete.text-field.disabled.outline.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Disabled › Container | `md.comp.outlined-autocomplete.text-field.disabled.outline.opacity` | Opacity | — | `0.12` | — |
| Disabled › Label text | `md.comp.outlined-autocomplete.text-field.disabled.label-text.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Disabled › Label text | `md.comp.outlined-autocomplete.text-field.disabled.label-text.opacity` | Opacity | — | `0.38` | — |
| Disabled › Leading icon | `md.comp.outlined-autocomplete.text-field.disabled.leading-icon.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Disabled › Leading icon | `md.comp.outlined-autocomplete.text-field.disabled.leading-icon.opacity` | Opacity | — | `0.38` | — |
| Disabled › Trailing icon | `md.comp.outlined-autocomplete.text-field.disabled.trailing-icon.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Disabled › Trailing icon | `md.comp.outlined-autocomplete.text-field.disabled.trailing-icon.opacity` | Opacity | — | `0.38` | — |
| Disabled › Supporting text | `md.comp.outlined-autocomplete.text-field.disabled.supporting-text.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Disabled › Supporting text | `md.comp.outlined-autocomplete.text-field.disabled.supporting-text.opacity` | Opacity | — | `0.38` | — |
| Disabled › Input text | `md.comp.outlined-autocomplete.text-field.disabled.input-text.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Disabled › Input text | `md.comp.outlined-autocomplete.text-field.disabled.input-text.opacity` | Opacity | — | `0.38` | — |
| Hovered › Container | `md.comp.outlined-autocomplete.text-field.hover.outline.width` | Length | — | `1dp` | — |
| Hovered › Container | `md.comp.outlined-autocomplete.text-field.hover.outline.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Hovered › Label text | `md.comp.outlined-autocomplete.text-field.hover.label-text.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Hovered › State layer | `md.comp.outlined-autocomplete.text-field.hover.state-layer.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Hovered › State layer | `md.comp.outlined-autocomplete.text-field.hover.state-layer.opacity` | Opacity | `md.sys.state.hover.state-layer-opacity` | `0.08` | — |
| Hovered › Leading icon | `md.comp.outlined-autocomplete.text-field.hover.leading-icon.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Hovered › Trailing icon | `md.comp.outlined-autocomplete.text-field.hover.trailing-icon.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Hovered › Input text | `md.comp.outlined-autocomplete.text-field.hover.input-text.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Hovered › Supporting text | `md.comp.outlined-autocomplete.text-field.hover.supporting-text.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Focused › Container | `md.comp.outlined-autocomplete.text-field.focus.outline.width` | Length | — | `2dp` | — |
| Focused › Container | `md.comp.outlined-autocomplete.text-field.focus.outline.color` | Color | `md.sys.color.primary` → `md.ref.palette.primary40` | `#6750A4` | Dark: `#D0BCFF` via `md.ref.palette.primary80`<br>Medium contrast: `#4F378B` via `md.ref.palette.primary30`<br>High contrast: `#381E72` via `md.ref.palette.primary20` |
| Focused › Label text | `md.comp.outlined-autocomplete.text-field.focus.label-text.color` | Color | `md.sys.color.primary` → `md.ref.palette.primary40` | `#6750A4` | Dark: `#D0BCFF` via `md.ref.palette.primary80`<br>Medium contrast: `#4F378B` via `md.ref.palette.primary30`<br>High contrast: `#381E72` via `md.ref.palette.primary20` |
| Focused › Leading icon | `md.comp.outlined-autocomplete.text-field.focus.leading-icon.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Focused › Trailing icon | `md.comp.outlined-autocomplete.text-field.focus.trailing-icon.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Focused › Input text | `md.comp.outlined-autocomplete.text-field.focus.input-text.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Focused › Supporting text | `md.comp.outlined-autocomplete.text-field.focus.supporting-text.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Error | `md.comp.outlined-autocomplete.text-field.error.outline.color` | Color | `md.sys.color.error` → `md.ref.palette.error40` | `#B3261E` | Dark: `#F2B8B5` via `md.ref.palette.error80`<br>Medium contrast: `#8C1D18` via `md.ref.palette.error30`<br>High contrast: `#601410` via `md.ref.palette.error20` |
| Error | `md.comp.outlined-autocomplete.text-field.error.label-text.color` | Color | `md.sys.color.error` → `md.ref.palette.error40` | `#B3261E` | Dark: `#F2B8B5` via `md.ref.palette.error80`<br>Medium contrast: `#8C1D18` via `md.ref.palette.error30`<br>High contrast: `#601410` via `md.ref.palette.error20` |
| Error | `md.comp.outlined-autocomplete.text-field.error.input-text.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Error | `md.comp.outlined-autocomplete.text-field.error.supporting-text.color` | Color | `md.sys.color.error` → `md.ref.palette.error40` | `#B3261E` | Dark: `#F2B8B5` via `md.ref.palette.error80`<br>Medium contrast: `#8C1D18` via `md.ref.palette.error30`<br>High contrast: `#601410` via `md.ref.palette.error20` |
| Error | `md.comp.outlined-autocomplete.text-field.error.leading-icon.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Error | `md.comp.outlined-autocomplete.text-field.error.trailing-icon.color` | Color | `md.sys.color.error` → `md.ref.palette.error40` | `#B3261E` | Dark: `#F2B8B5` via `md.ref.palette.error80`<br>Medium contrast: `#8C1D18` via `md.ref.palette.error30`<br>High contrast: `#601410` via `md.ref.palette.error20` |
| Error › Focus | `md.comp.outlined-autocomplete.text-field.error.focus.outline.color` | Color | `md.sys.color.error` → `md.ref.palette.error40` | `#B3261E` | Dark: `#F2B8B5` via `md.ref.palette.error80`<br>Medium contrast: `#8C1D18` via `md.ref.palette.error30`<br>High contrast: `#601410` via `md.ref.palette.error20` |
| Error › Focus | `md.comp.outlined-autocomplete.text-field.error.focus.label-text.color` | Color | `md.sys.color.error` → `md.ref.palette.error40` | `#B3261E` | Dark: `#F2B8B5` via `md.ref.palette.error80`<br>Medium contrast: `#8C1D18` via `md.ref.palette.error30`<br>High contrast: `#601410` via `md.ref.palette.error20` |
| Error › Focus | `md.comp.outlined-autocomplete.text-field.error.focus.input-text.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Error › Focus | `md.comp.outlined-autocomplete.text-field.error.focus.supporting-text.color` | Color | `md.sys.color.error` → `md.ref.palette.error40` | `#B3261E` | Dark: `#F2B8B5` via `md.ref.palette.error80`<br>Medium contrast: `#8C1D18` via `md.ref.palette.error30`<br>High contrast: `#601410` via `md.ref.palette.error20` |
| Error › Focus | `md.comp.outlined-autocomplete.text-field.error.focus.leading-icon.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Error › Focus | `md.comp.outlined-autocomplete.text-field.error.focus.trailing-icon.color` | Color | `md.sys.color.error` → `md.ref.palette.error40` | `#B3261E` | Dark: `#F2B8B5` via `md.ref.palette.error80`<br>Medium contrast: `#8C1D18` via `md.ref.palette.error30`<br>High contrast: `#601410` via `md.ref.palette.error20` |
| Error › Focus | `md.comp.outlined-autocomplete.text-field.error.focus.caret.color` | Color | `md.sys.color.error` → `md.ref.palette.error40` | `#B3261E` | Dark: `#F2B8B5` via `md.ref.palette.error80`<br>Medium contrast: `#8C1D18` via `md.ref.palette.error30`<br>High contrast: `#601410` via `md.ref.palette.error20` |
| Error › Hover | `md.comp.outlined-autocomplete.text-field.error.hover.outline.color` | Color | `md.sys.color.on-error-container` → `md.ref.palette.error30` | `#8C1D18` | Dark: `#F9DEDC` via `md.ref.palette.error90`<br>Medium contrast: `#FFFFFF` via `md.ref.palette.error100`<br>High contrast: `#FFFFFF` via `md.ref.palette.error100` |
| Error › Hover | `md.comp.outlined-autocomplete.text-field.error.hover.label-text.color` | Color | `md.sys.color.on-error-container` → `md.ref.palette.error30` | `#8C1D18` | Dark: `#F9DEDC` via `md.ref.palette.error90`<br>Medium contrast: `#FFFFFF` via `md.ref.palette.error100`<br>High contrast: `#FFFFFF` via `md.ref.palette.error100` |
| Error › Hover | `md.comp.outlined-autocomplete.text-field.error.hover.input-text.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Error › Hover | `md.comp.outlined-autocomplete.text-field.error.hover.supporting-text.color` | Color | `md.sys.color.error` → `md.ref.palette.error40` | `#B3261E` | Dark: `#F2B8B5` via `md.ref.palette.error80`<br>Medium contrast: `#8C1D18` via `md.ref.palette.error30`<br>High contrast: `#601410` via `md.ref.palette.error20` |
| Error › Hover | `md.comp.outlined-autocomplete.text-field.error.hover.leading-icon.color` | Color | `md.sys.color.on-surface-variant` → `md.ref.palette.neutral-variant30` | `#49454F` | Dark: `#CAC4D0` via `md.ref.palette.neutral-variant80`<br>Medium contrast: `#322F37` via `md.ref.palette.neutral-variant20`<br>High contrast: `#000000` via `md.ref.palette.neutral-variant0` |
| Error › Hover | `md.comp.outlined-autocomplete.text-field.error.hover.trailing-icon.color` | Color | `md.sys.color.on-error-container` → `md.ref.palette.error30` | `#8C1D18` | Dark: `#F9DEDC` via `md.ref.palette.error90`<br>Medium contrast: `#FFFFFF` via `md.ref.palette.error100`<br>High contrast: `#FFFFFF` via `md.ref.palette.error100` |
| Error › Hover | `md.comp.outlined-autocomplete.text-field.error.hover.state-layer.color` | Color | `md.sys.color.on-surface` → `md.ref.palette.neutral10` | `#1D1B20` | Dark: `#E6E0E9` via `md.ref.palette.neutral90`<br>Medium contrast: `#000000` via `md.ref.palette.neutral0`<br>High contrast: `#000000` via `md.ref.palette.neutral0` |
| Error › Hover | `md.comp.outlined-autocomplete.text-field.error.hover.state-layer.opacity` | Opacity | `md.sys.state.hover.state-layer-opacity` | `0.08` | — |
:::

### Anatomy

![Diagram labeling the 9 parts of a baseline filled text field’s anatomy.](../../../assets/images/84d8e107-mxeuqkyr-11-3p.webp)

1. Leading icon (optional)
2. Label text in populated field
3. Caret
4. Input text in populated field
5. Trailing icon (optional)
6. Focused active indicator
7. Label text in empty field
8. Supporting text (optional)
9. Container

![Diagram labeling the 9 parts of a baseline outlined text field’s anatomy.](../../../assets/images/0c57d02c-mxeus7p4-12-3p.webp)

1. Leading icon (optional)
2. Label text in populated field
3. Caret
4. Input text in populated field
5. Trailing icon (optional)
6. Focused active indicator
7. Label text in empty field
8. Supporting text (optional)
9. Outline

### Color

Color values are implemented through [design tokens](../../foundations/design-tokens/overview.md "Design tokens are the building blocks of all UI elements. The same tokens are used in designs, tools, and code."). For design, this means working with color values that correspond with tokens. For implementation, a color value will be a token that references a value. [Learn more about design tokens](../../foundations/design-tokens/overview.md)

![Diagrams of empty and populated baseline text fields, filled and outlined variants, showing 12 color mappings.](../../../assets/images/542ba950-mwxldkes-13-3p.webp)

1. Surface container highest
2. On surface variant
3. On surface variant
4. Primary
5. On surface variant
6. Primary
7. Primary
8. On surface
9. On surface
10. Primary
11. On surface variant
12. On surface variant

### States

States are visual representations used to communicate the status of a component or interactive element. [Learn more about interaction states](../../foundations/interaction/states/overview.md)

#### Filled text field

![Empty and populated baseline, filled text fields showing enabled, focused, hovered, error, and disabled states.](../../../assets/images/3e740e1b-mxgc8t3m-14-3p.webp)

1. Enabled (empty)
2. Focused (empty)
3. Hovered (empty)
4. Error (empty)
5. Disabled (empty)
6. Enabled (populated)
7. Focused (populated)
8. Hovered (populated)
9. Error (populated)
10. Disabled (populated)

#### Outlined text field

![Empty and populated baseline, outlined text fields, showing enabled, focused, hovered, error, and disabled states.](../../../assets/images/5180ff5f-mxgc8ivm-15-3p.webp)

1. Enabled (empty)
2. Focused (empty)
3. Hovered (empty)
4. Error (empty)
5. Disabled (empty)
6. Enabled (populated)
7. Focused (populated)
8. Hovered (populated)
9. Error (populated)
10. Disabled (populated)

### Measurements

Compared to expressive, filled and outline variants have different text heights and padding measurements for the text field and supporting text.

![2 diagrams showing layout values and padding for filled and outlined baseline text fields.](../../../assets/images/249b5d96-mwxlfdr7-16-3p.webp)

1. Padding and size measurements for filled text field
2. Padding and size measurements for outlined text field

| **Attribute**                                     | **Baseline variants** | **Expressive variants** |
| ------------------------------------------------- | --------------------- | ----------------------- |
| Left and right padding inside text field          | 12dp                  | 16dp                    |
| Supporting text inset padding                     | 12dp                  | 16dp                    |
| Supporting text and character counter top padding | 4dp                   | 2dp                     |
| Supporting text height                            | 16dp                  | 12dp                    |
| Corner radius                                     | 4dp                   | 16dp                    |

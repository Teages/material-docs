---
title: Divider
slug: components/divider/specs
section: components
source: https://m3.material.io/components/divider/specs
updated: 2026-12-03T16:23:15.925Z
tab: Specs
description: A divider is a thin line that groups content in lists and containers.
header_image: ../../../assets/images/a7c150fd-mrolhaoy-divider.webp
---

# Divider

A divider is a thin line that groups content in lists and containers.

[Overview](overview.md) · **Specs** · [Guidelines](guidelines.md) · [Accessibility](accessibility.md)

![Diagram of divider set on horizontal line.](../../../assets/images/ed7acb25-mx7qwdr0-01-3p.webp)

1. Divider

## Tokens & specs

Browse the component elements, attributes, tokens, and their values.

::: token-table divider
**Divider tokens** · 1 token set · 2 tokens · [live token table](https://m3.material.io/components/divider/specs) · [full token data](../../../tokens/raws/divider.json) · DSDB `TOKEN_TABLE.77f7657eb270e53d`

- Default context: Theme: Light · Platform: Android · Audience: 3P · Contrast: Default · iOS dark theme elevation: None · iOS weight setting: Default
- Not configurable here (group default used): Motion scheme: Standard · Font: Static · Language height: Small · Device: Mobile
- Other contexts: Theme: Dark · Contrast: Medium contrast, High contrast. "Other contexts" lists values that differ from the default when only that one context changes.
- Reference chain: aliases from the token to its source value (`token → alias → … → value`). "—" means the token holds a literal value.

**Divider** · `md.comp.divider` · 2 tokens

For dividers.

| Group | Token | Type | Reference chain | Resolved value | Other contexts |
| --- | --- | --- | --- | --- | --- |
| Enabled › Container | `md.comp.divider.thickness` | Length | — | `1dp` | — |
| Enabled › Container | `md.comp.divider.color` | Color | `md.sys.color.outline-variant` → `md.ref.palette.neutral-variant80` | `#CAC4D0` | Dark: `#49454F` via `md.ref.palette.neutral-variant30`<br>Medium contrast: `#79747E` via `md.ref.palette.neutral-variant50`<br>High contrast: `#49454F` via `md.ref.palette.neutral-variant30` |
:::

## Color

Color values are implemented through design tokens. For design, this means working with color values that correspond with tokens. For implementation, a color value will be a token that references a value. [Learn more about design tokens](../../foundations/design-tokens/overview.md)

![2 dividers, in light and dark themes.](../../../assets/images/5c72e0ca-mx7qyij4-02-3p.webp)

Divider color role in light and dark themes:

1. Outline variant

## Measurements

![Measurement diagram of a divider with 1dp thickness and flexible width.](../../../assets/images/3748e3b6-mx7qzuym-03-3p.webp)

A divider can be any width

|                Attribute                | Value |
| :-------------------------------------: | :---: |
|            Divider full width           |  100% |
|       Divider inset leading margin      |  16dp |
|      Divider inset trailing margin      |  0dp  |
|   Divider middle-inset leading margin   |  16dp |
|   Divider middle-inset trailing margin  |  16dp |
| Space between divider & supporting text |  4dp  |
|            Divider top margin           |  8dp  |
|          Divider bottom margin          |  8dp  |

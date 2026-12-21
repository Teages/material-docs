---
title: Spacing
slug: styles/spacing/applying-spacing
section: styles
source: https://m3.material.io/styles/spacing/applying-spacing
updated: 2026-07-17T05:30:14.238Z
tab: Applying spacing
description: Spacing is the distance around and between component and layout elements
header_image: ../../../assets/images/8d52b9aa-mroeb49a-spacing.webp
---

# Spacing

Spacing is the distance around and between component and layout elements

[Overview](overview.md) · **Applying spacing** · [Tokens](tokens.md)

Material’s spacing system is intentionally designed to be a simple linear scale. Unlike the color system, which adjusts light and dark theme logic across all components at once, tailored spacing logic is built within each component.

![Component and system token mapping for the leading padding of three different icon buttons.](../../../assets/images/9005ab04-mp472g1b-01.webp)

Components have padding tokens that map to system tokens, which resolve to final values

## What to use

### Pre-tokenized components

Some Material components map to spacing system tokens out of the box. This mapping can be customized by products to adapt to form factor or density.

Note: Work is ongoing to hook up all Material components to spacing tokens.

### System tokens

Spacing system tokens define the recommended values. Apply these to your product’s custom components and layouts, replacing any hardcoded values.

If the right system token doesn’t exist, [customize the system](#f1a6df59-f03d-4949-b1e6-d2dd4422c730) and add your own.

![Button with spacing tokens for all padding and gaps.](../../../assets/images/5eb92362-mp475gv4-02.webp)

Many Material components map to spacing system tokens

![A list of spacing system tokens from 100 to 400.](../../../assets/images/6612c512-mp475tmf-03.webp)

System tokens define all spacing values recommended by Material

### Spacing complements text scaling

When text is scaled up to 200%, the same spacing should be preserved by default.

![A button with text scaled to 200% uses the same spacing tokens as an unscaled button.](../../../assets/images/924328e3-mp4783qn-04.webp)

Keep the same spacing when text scales

<a id="f1a6df59-f03d-4949-b1e6-d2dd4422c730"></a>

## Customizing the system

The spacing system is meant to capture Material’s design intent, but customization is expected and often necessary. How you customize the system depends on your needs:

### Customize Material’s existing component spacing

Use this approach to customize how the base component appears across the entire product.

- For example, change the “button top padding” mapping from **space125** to **space200** for a taller default button.

![A button’s vertical padding is changed from space125 to space200.](../../../assets/images/5e3d9e73-mp47e5lm-08.webp)

Customize component spacing to change it across the entire product

### Add custom system spacing & patterns

Use this approach when you need spacing units beyond what Material provides, or have common adaptive spacing patterns in your product.

- Follow the multiplier pattern for new space tokens, so **space225 = 18dp** (8dp x 2.25).
- Spacing patterns unique to your product can be tokenized.
  - For example, if cards and sheets adapt horizontal content padding the same way, you could create a **surface content horizontal padding** token for that pattern.

![An outlined card and a bottom sheet both use the surface-content.padding.horizontal spacing pattern token.](../../../assets/images/8fe05561-mp47j8c0-09.webp)

For products that adapt spacing the exact same way, consider creating a token for that pattern

### Add adaptive layout & density

Use this approach when you want the same core component, but want it to appear differently in specific situations, like screen sizes and density settings.

- Adaptive layout: Map the spacing to different system tokens for each device type, such as mobile or desktop
- Density: Adapt vertical padding to different spacing values for each setting

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmp47k75s-GM3%20-%20Spacing%20-%20Applying%2001%20-%20%20IA%20-%20v01.mp4?alt=media" aria-label="A button’s spacing changes based on if it’s on mobile, desktop, cars, XR, or TVs."></video>

Components can be customized to adapt spacing to each form factor

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmp47kp67-GM3%20-%20Spacing%20-%20Applying%2002%20-%20%20IA%20-%20v01.mp4?alt=media" aria-label="A list item’s spacing changes based on density settings of 0 to -4."></video>

Components can be customized to adapt spacing to density settings

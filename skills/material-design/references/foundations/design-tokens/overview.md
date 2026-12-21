---
title: Design tokens
slug: foundations/design-tokens/overview
section: foundations
source: https://m3.material.io/foundations/design-tokens/overview
updated: 2026-07-17T05:00:37.465Z
tab: Overview
description: Design tokens are the building blocks of all UI elements. The same tokens are used in designs, tools, and code.
header_image: ../../../assets/images/bb661d10-mrodm4ea-design-tokens.webp
---

# Design tokens

Design tokens are the building blocks of all UI elements. The same tokens are used in designs, tools, and code.

**Overview** · [How to use tokens](how-to-use-tokens.md)

![Design tokens](../../../assets/images/bb661d10-mrodm4ea-design-tokens.webp)

- Tokens point to style values like colors, fonts, and measurements
- Use design tokens instead of hardcoded values
- Each token is named for how or where it’s used (for example, **md.comp.fab.primary.container.color** sets the container color for a FAB)
- Even if a token’s end value is changed, its name and use remain the same
- Material Design has three classes of tokens: [reference](#6a0933c0-50f5-4dd6-b055-b7c4ff2c1535), [system](#7f084930-cf5f-4b7e-b83c-614888f18a77), and [component](#b4d6bb35-ee69-4908-bcb4-b33b0a1997e2)

![FAB container color token in a design mock, code, and product](../../../assets/images/97890e11-mihjfljt-tokens-overview-01-3p.webp)

Using design tokens instead of hardcoded values can streamline the work of building, maintaining, and scaling products with a design system

## Resources

| Type           | Link                                                                                               | Status    |
| -------------- | -------------------------------------------------------------------------------------------------- | --------- |
| Design         | [Design Kit](http://goo.gle/m3-design-kit) (Figma)                                                 | Available |
| Design         | [Material Theme Builder Figma plugin](https://goo.gle/material-theme-builder-figma)                | Available |
| Implementation | [Material baseline theme and tokens](https://github.com/material-foundation/material-tokens) (DSP) | Available |

## What’s a design token?

Design tokens are small, reusable design decisions that make up a design system's visual style. Tokens replace static values with self-explanatory names.

A design token consists of 2 things:

1. A code-like name, such as **md.ref.palette.secondary90**
2. An associated value, such as **#E8DEF8**

The token's value can be one of several things: A color, typeface, measurement, or even another token.

![Token md.ref.palette.secondary90 with arrow pointing to lilac color swatch #E8DEF8.](../../../assets/images/92ca0b8f-m2bj1kfh-tokens-what-are-tokens.webp)

Example of a reference token and its color value

Design tokens meaningfully connect style choices that would otherwise lack a clear relationship.

For example, if a designer's mock-ups and an engineer's implementation both reference the same token for the “secondary container color,” then they can be confident that the same color is being used in both places. This applies even if the hex value assigned to that token gets updated.

![Diagram of FAB indicating system tokens: Secondary for surface color and on secondary for icon color](../../../assets/images/9e1734a6-m2bj3fdz-tokens-what-are-tokens-2.webp)

Example of tokens assigned to the secondary and on secondary color roles of a FAB’s container and icon, respectively

## Why are tokens important?

Tokens make it possible for a design system to have a single source of truth – a repository where style choices are recorded and changes can be tracked.<br><br>Because tokens are reusable and purpose-driven, they can define system-wide updates to themes and contexts. For example, you can use tokens to systematically apply a high-contrast color palette for improved visibility, or change the typographic scale to ensure that text is legible on a TV screen.<br><br>By using tokens for design and implementation, style updates propagate consistently through an entire product or suite of products. They also help designers and engineers "speak the same language,” reducing confusion during handoff from design to implementation.

![Diagram of how changing the value of a token cascades from design system into a product area and 3 products](../../../assets/images/e78981f7-kudi7oge-kpzr9qtu-tokens-why-importan-1.webp)

As design systems evolve, certain values will change. With design tokens, we can track changes and ensure consistency across our products.

## Deciding if tokens are right for you

#### **Tokens will be most helpful if:**

- You plan to update the design of your product or are building a product from scratch
- Your design system is applied across a suite of products or platforms
- You want to make it easy to maintain or update styles in the future
- You want to get the most out of the Material Design system, including features like dynamic color

#### **Tokens will be less helpful if:**

- You have an existing app using hard-coded values that is unlikely to change in the next year or two
- Your product does not have a design system

## Tokens & Material Design

In the past, Material styles were communicated through guidelines, design files, tools, and platform-specific component libraries.<br><br>With design tokens, you can now download, customize, and apply Material styles and integrate them across your design and development process.<br><br>Tokens allow decisions to be documented in a platform-agnostic and shareable format.

![Diagram of design token connected to design tool and platform code](../../../assets/images/a490d3fa-m2a7whio-tokens-ref.webp)

Design tokens provide a central repository for design choices, with a variety of integration points for engineers and designers

On this site, you’ll see tokens listed in interactive modules.<br><br>These modules let you quickly look up the default baseline value stored by tokens for color, font, font size, font weight, etc. They also show the relationship between a role, its system token, reference token, and stored pre-set value.

![A token module for the color system with 4 color swatches for the primary color set.](../../../assets/images/50a64f1f-m2a7ufbh-token-tables_1.webp)

Example of a token module

You’ll also see tokens in the specs tabs of component articles.<br><br>Tokens are first grouped by **state** (enabled, disabled, hover, etc) and then by **element**, which is the part of the component that a token or value applies to, such as the container or label text.<br><br>Columns include:

- **Name&#xA0;**– The component style aspect that the token applies to, such as color or font
- **Token ID** – The token defining the component style aspect
- **Description** – Optional descriptive info
- **Context/value** – The value stored in the token for a given context

![A token module for an elevated button organized by state (enabled, disabled, etc), then element (container, label text).](../../../assets/images/0096121d-m2a7upc5-token-tables_2.webp)

The diagram and token module for elevated button

### How to use token modules

Let's say you need to verify the color role for a filled button's label text.

Navigate to Common buttons > Specs, find the token module for filled buttons, and search for the "label text" tokens under elements.

Copy the color token and paste it in code, or compare it to the color role in Figma.

![How to find the label text color token.](../../../assets/images/0cc86964-m2jdnd1z-using-token-tables.webp)

Diagram and token table for filled button label color

## Parts of a token name

The parts of a token name are separated by periods and proceed from the most general information ("md") to the most specific ("on-secondary").

1. All token names in a design system start with the system name (such as “md” for Material Design)
2. An abbreviation for the token class: “ref” for reference tokens, “sys” for system tokens, and “comp” for component tokens
3. The token ends with descriptive words communicating the token’s role

![Diagram of the 3 parts of a design token name: system prefix, token type, and role description](../../../assets/images/ab19aaf0-m4mwzkye-tokens-naming-convention.webp)

1. Communicates design system
2. Communicates token class
3. Communicates token’s purpose

## Classes of tokens

There are three classes of tokens in Material:

1. Reference tokens

   <br>

   All available tokens with associated values.
2. System tokens

   <br>

   Decisions and roles that give the design system its character, from color and typography, to elevation and shape.
3. Component tokens

   <br>

   The design properties assigned to elements in a component, such as the color of a button icon.

With three classes of tokens, teams can update design decisions globally or apply a change to a single component.

![Color value stored in reference token stored in system token, stored in component token, appearing as the container color of a FAB](../../../assets/images/0e2c7ce8-m2a7vmvv-tokens-types.webp)

A button that receives its container color through a system of three tokens that define scalable color values. The color tokens point to a specific hex value that can easily change without impacting the token syntax.

<a id="6a0933c0-50f5-4dd6-b055-b7c4ff2c1535"></a>

### Reference tokens

These tokens make up all of the style options available in a design system.

They usually point to a static value – such as a color hex code or font size – but can also point to other reference tokens. Reference tokens don't change based on context.

By providing a list of options, reference tokens give your team a starting point of approved colors, typography, measurements, etc.

All reference tokens start with the prefix **ref**.

![Token md.ref.palette.secondary90 pointing to #E8DEF8. Toke md.ref.typeface.plain-medium pointing to Roboto Medium](../../../assets/images/a490d3fa-m2a7whio-tokens-ref.webp)

Color and typography reference tokens and their values

<a id="7f084930-cf5f-4b7e-b83c-614888f18a77"></a>

### System tokens

These are the decisions that systematize the design language for a specific theme or context.

System tokens define the purpose a reference token serves in the UI.

This is where theming occurs. The system token can point to different reference tokens depending on the context, such as a light or dark theme.

Whenever possible, system tokens should point to reference tokens rather than static values. 

All system tokens start with the prefix **sys**.

![System token md.sys.color.secondary-container pointing to token md.ref.palette.secondary90 pointing to #E8DEF8. System token md.sys.typescale.label-medium.font pointing to token md.ref.typeface.plain-medium pointing to Roboto Medium](../../../assets/images/871ab3db-m2a7wqsm-tokens-sys.webp)

System tokens, reference tokens, and their values

<a id="b4d6bb35-ee69-4908-bcb4-b33b0a1997e2"></a>

### Component tokens (in development)

These represent the elements required to compose a component, such as containers, label text, icons, states, and their values such as size, shape, color, or elevation.

Whenever possible, component tokens should point to a system or reference token, and not contain hardcoded values such as hex codes.

Not every stylistic choice of a component will be able to be expressed as a token, but whenever a design choice applies to multiple components of similar intent, a token should be used.

All component tokens start with the prefix **comp**.

![Extended FAB component tokens for container color and label text pointing to system tokens, pointing to reference tokens, pointing to resolved values](../../../assets/images/1d439ab5-m2a7xj0c-tokens-comp.webp)

Component tokens, system tokens, reference tokens, and their values

## Contexts

Tokens can point to different values depending on a set of conditions. These conditions are called contexts and their resulting values are called contextual values.<br><br>Examples of different contexts include: device form factors, dark theme, dense layouts, and right-to-left writing systems.<br><br>You can think of a context as a kind of tag. If a token value is tagged with dark theme then it will override the default token value in a dark theme context.

![Diagram of system token for background color pointing to different values depending on the theme context](../../../assets/images/d518b6db-m2a7xyeq-tokens-contexs.webp)

The same system token for background color can point to different reference tokens depending on the context: Light theme or dark theme

---
title: Typography
slug: styles/typography/overview
section: styles
source: https://m3.material.io/styles/typography/overview
updated: 2026-08-28T15:09:40.768Z
tab: Overview
description: Use typography to make content readable and beautiful
header_image: ../../../assets/images/d80420f7-mroebtvb-typography.webp
---

# Typography

Use typography to make content readable and beautiful

**Overview** · [Fonts](fonts.md) · [Type scale & tokens](type-scale-tokens.md) · [Applying type](applying-type.md) · [Editorial treatments](editorial-treatments.md)

![Typography](../../../assets/images/d80420f7-mroebtvb-typography.webp)

- M3 type scale has 30 type styles: 15 baseline and 15 emphasized
- Use variable fonts for more control over expression in editorial treatments
- Use Material tokens to easily define font, line height, size, tracking, weight, and more

![Type at different scales.](../../../assets/images/b6e3066d-mac4t99d-1.webp)

## Availability & resources

This shows where the type scale is available and implemented into Material components.

|      Type      |                                                                         Link                                                                         |    Status   |
| :------------: | :--------------------------------------------------------------------------------------------------------------------------------------------------: | :---------: |
|     Design     |                                                      [Design Kit](https://goo.gle/m3-design-kit)                                                     |  Available  |
|     Design     |                                                       [Google Fonts](https://fonts.google.com/)                                                      |  Available  |
| Implementation |                              [Flutter](https://api.flutter.dev/flutter/material/Typography/Typography.material2021.html)                             |  Available  |
| Implementation |                        [Jetpack Compose](https://developer.android.com/develop/ui/compose/designsystems/material3#typography)                        |  Available  |
| Implementation |                  [Jetpack Compose: Expressive](https://developer.android.com/reference/kotlin/androidx/compose/material3/Typography)                 |  Available  |
| Implementation |       [Android Views (MDC-Android)](https://github.com/material-components/material-components-android/blob/master/docs/theming/Typography.md)       |  Available  |
| Implementation | [Android Views (MDC-Android): Expressive](https://github.com/material-components/material-components-android/blob/master/docs/theming/Typography.md) |  Available  |
| Implementation |                            [Web](https://github.com/material-components/material-web/blob/main/docs/theming/typography.md)                           |  Available  |
| Implementation |                                                                    Web: Expressive                                                                   | Unavailable |

## Updates

**Aug 2026**

### Language script height support

Material’s type scale can adapt line height automatically based on language script height category: small, medium, large, and extra large.

Components can then adapt their size based on these language heights.

[More on language height](type-scale-tokens.md#fcae9063-6c70-4512-87f9-3b6e0d8aea04)

![Different line heights produced by different languages using Roboto Flex.](../../../assets/images/ba8efeb8-msnchyy9-07-3p.webp)

Line heights for styles like display large can automatically adapt to language height

## M3 Expressive update

**May 2025**

### Updated M3 type scale with emphasized styles

Material’s type scale includes fifteen **baseline** type styles, the same as before, and fifteen new **emphasized** type styles. 

The emphasized type styles add more expression to highlighted moments.

Roboto Flex can be used on its own to show a range of emotional states, but is not yet part of the M3 typescale.

[More on how to use emphasized styles](type-scale-tokens.md#0020d4d9-4f5b-4666-b3ce-c26db849bd73)

[More on M3 Expressive](https://m3.material.io/blog/building-with-m3-expressive)

![Type scale showing roles for “display”, “headline,” “title,” “label,” and “body.”](../../../assets/images/e8f56e21-mac5g88o-2.webp)

The expressive type scale includes fifteen baseline type styles and fifteen emphasized type styles

### Emphasized type style tokens

Design tokens offer an improved way to define typography in products by assigning an element's type style by a configurable value, rather than a set value.

Emphasized tokens allow for clearer hierarchies and prioritized components within a layout.

Type roles describe size—such as small, medium, and large—enabling them to adapt and respond to the device or context.

![Close crop of markdown text showing type scales referenced as “display-large” and “display-large-emphasized.”](../../../assets/images/d65bebd5-mac5las9-3.webp)

Typography tokens describe scalable size that adapts to devices or settings, including updating the style on boldness

### Google Design: Making Google Sans Flex

Learn how seven design problems shaped Google’s iconic typeface — from inception to going open-source.<br><br>[Read the article on design.google](https://design.google/library/google-sans-flex-font)

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fm3%2Fimages%2Fmphesmyk-01_GSF-Hero-Light-mode--16x9%205%20(1).mp4?alt=media" aria-label="Animation with different Google Sans Flex font styles."></video>

Google Sans Flex can morph into an impressive range of styles, powered by its six variable axes

## Previous updates

### Variable fonts

**Roboto Flex, Roboto Serif, & Roboto Mono**

Updated considerations for using variable fonts and different combinations of their customizable [axes](https://fonts.google.com/knowledge/introducing_type/introducing_variable_fonts "An axis refers to an attribute of a font, such as weight or width, that can be altered to create visual variations."), including grade, width, weight, slant, and optical size.

![Roboto Flex, Roboto Mono, and Roboto Serif type rendered in different weights.](../../../assets/images/8148ef01-mac5s4nr-4.webp)

Roboto Flex, Roboto Serif, and Roboto Mono have a fluid range of axes, like weight, across all optical sizes

### Style roles

Type styles are defined by five roles: display, headline, title, body, and label.

These names are more descriptive, allowing for easier matching of type style to use case.

![Different examples of Roboto scaled to their respective roles: display, headline, title, body, and label.](../../../assets/images/280f6cf5-mac5vn8t-5.webp)

M3 has five distinct type styles: display, headline, title, body, and label

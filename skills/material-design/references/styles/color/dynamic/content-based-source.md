---
title: Dynamic color schemes
slug: styles/color/dynamic/content-based-source
section: styles
source: https://m3.material.io/styles/color/dynamic/content-based-source
updated: 2026-12-08T13:01:13.599Z
tab: Content-based source
description: Dynamic color can change a color palette to match user settings, like wallpapers, or in-product content
header_image: ../../../../assets/images/c104f12e-mroe1r89-color.webp
---

# Dynamic color schemes

Dynamic color can change a color palette to match user settings, like wallpapers, or in-product content

[Choosing a source](choosing-a-source.md) · [User-generated source](user-generated-source.md) · **Content-based source**

**Content-based color** comes from in-app content, such as an album thumbnail image, logo, or video preview. 

Like user-generated color, the image is digitally analyzed through quantization, a single color selected as the source color, and tones are chosen and assigned to each color role.

With a dynamic content-based color scheme, end-users see:

- The product (and possibly system UI) change to a color corresponding to on-screen imagery
- A product that looks "smart"

![Screenshot of a messaging app on a tablet screen.](../../../../assets/images/325c3e2a-lnoncne7-04.webp)

Messaging app with content-based color

## Resources

| Type           | Resource                                                                                                                                                                      | Status    |
| -------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- |
| Design         | [Material Theme Builder](https://www.figma.com/community/plugin/1034969338659738588/material-theme-builder) (Figma plugin)                                                    | Available |
| Implementation | [MDC-Android: Content-based dynamic color](https://github.com/material-components/material-components-android/blob/master/docs/theming/Color.md#content-based-dynamic-colors) | Available |

## Design with content-based color

- Apply content color in apps and areas where it can enhance brand identity and convey the GM3 spirit of personalization. 
- For example, a music app might derive color from a specific album’s artwork to build upon the personal connection to a music library. For a news feed, content-based color may be applied from a given publication to differentiate brands and help users navigate the platform.
- In-app content provides a color source for any content-based color scheme, and can be applied within a specified area of an app, such as a set of components or a particular screen.
- Use the color tokens and roles built into the [Material Theme Builder.](https://www.figma.com/community/plugin/1034969338659738588/material-theme-builder "Material Theme Builder (MTB) is a Figma plugin that allows markers to emulate the color extraction process for dynamic color and create custom tonal schemes.") Check that the preferred scheme is selected when using the theme builder to create color schemes from images.

Need to make adjustments to the scheme? [Check out advanced customizations](../advanced/overview.md)

## Develop with content-based color

- MDC-Android: [Content-based dynamic color](https://github.com/material-components/material-components-android/blob/master/docs/theming/Color.md#content-based-dynamic-colors)

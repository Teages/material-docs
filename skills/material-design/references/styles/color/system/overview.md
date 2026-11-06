---
title: Color system
slug: styles/color/system/overview
section: styles
source: https://m3.material.io/styles/color/system/overview
updated: 2026-07-23T20:32:56.894Z
tab: Overview
description: Create accessible, personal color schemes communicating your product's hierarchy, state, and brand
header_image: ../../../../assets/images/c104f12e-mroe1r89-color.webp
---

# Color system

Create accessible, personal color schemes communicating your product's hierarchy, state, and brand

**Overview** · [How the system works](how-the-system-works.md)

![Color system](../../../../assets/images/c104f12e-mroe1r89-color.webp)

**The Material color system includes:**

- Built-in set of [accessible color relationships](how-the-system-works.md#e1e92a3b-8702-46b6-8132-58321aa600bd "For example, a dark surface color is algorithmically paired with a light text label color so the UI automatically meets contrast requirements.")
- [26+ color roles](../roles.md "Color roles are assigned to UI elements based on emphasis, container type, and relationship with other elements. This ensures proper contrast and usage in any color scheme.") mapped to Material Components
- Built-in dark theme colors
- Static [baseline color scheme](../static/baseline.md "Baseline is the default static color scheme for Material products. It includes colors for both light and dark themes.") with default colors assigned to each color role
- [Dynamic color](../dynamic/choosing-a-source.md "Dynamic color takes a single color from a user's wallpaper or in-app content and creates an accessible color scheme assigned to elements in the UI.") features including [user-generated](../dynamic/user-generated-source.md "User-generated color dynamically creates a color scheme from a user's wallpaper.") and [content-based color](../dynamic/content-based-source.md "Content-based color dynamically creates a color scheme from in-app content like a music album or book cover.")

[Learn how the system works](how-the-system-works.md)

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgm3sandbox%2Fimages%2Flinbli4g-MAT020.01-v4.mp4?alt=media" aria-label="Introduction to color guidance"></video>

Learn about the value and function of Material 3’s dynamic color system and how it differs from past color systems

View transcript

![Primary, on primary, primary container, and on primary container roles shown in baseline light theme color scheme.](../../../../assets/images/32a77cc5-m4hetcer-4.webp)

The baseline color scheme doesn't dynamically change

![Diagram showing an input color resulting in a simplified illustration of four roles of a color scheme. Shown in green and yellow in light theme.](../../../../assets/images/412a81ee-ln9uoi8a-dynamic-color.webp)

A dynamic color scheme changes the UI's colors based on different inputs, like a wallpaper

![Diagram showing an orange input color generating a static orange color scheme for an auto heating UI element.](../../../../assets/images/9fa20190-ln9uorlq-semantic-colors.webp)

Specific colors, such as semantic colors, can be set to not dynamically change

Products with [dynamic color](../dynamic/choosing-a-source.md "Dynamic color takes a single color from a user's wallpaper or in-app content and creates an accessible color scheme assigned to elements in the UI.") can automatically generate and assign colors to each element in the UI.

This provides:

- Personalized UI
- Accessible contrast
- User-controlled contrast
- Automatic dark theme

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0ob8aeg-Untitled%20video%20(1).mp4?alt=media" aria-label="Screen of an email app changing color from red to green to yellow"></video>

The UI colors change dynamically

## Resources

| Type           | Link                                                                                                                                | Status    |
| -------------- | ----------------------------------------------------------------------------------------------------------------------------------- | --------- |
| Design         | [Design Kit](https://www.figma.com/community/file/1035203688168086460) (Figma)                                                      | Available |
| Implementation | [Android Views (MDC-Android)](https://github.com/material-components/material-components-android/blob/master/docs/theming/Color.md) | Available |
| Implementation | [Jetpack Compose](https://developer.android.com/develop/ui/compose/designsystems/material3#dynamic_color_schemes)                   | Available |
| Implementation | [Flutter](https://pub.dev/packages/dynamic_color)                                                                                   | Available |
| Tools          | [Material Theme Builder](https://www.figma.com/community/plugin/1034969338659738588/material-theme-builder)                         | Available |

## What's new

May 2025

### Three levels of contrast

Color roles support three levels of contrast so people can select the one that best suits their vision needs. Contrasts also are tokenized.

![Email app in standard contrast.](../../../../assets/images/a78da0e3-mrw9ybms-05.webp)

Standard contrast

![Email app in medium contrast.](../../../../assets/images/7c3e6fc5-mrwa03ny-06.webp)

Medium contrast

![Email app in high contrast.](../../../../assets/images/385922fa-mrwa0o3p-07.webp)

High contrast

August 2024

### More colorful text and icons

The following color roles are updated in light theme to be more colorful while still having accessible color contrast:

- On primary container
- On secondary container
- On tertiary container
- On error container 

Affected components:

- Badges

- Buttons

  - Buttons
  - Extended FAB
  - FAB
  - Icon buttons
  - Segmented buttons

- Chips

- Lists

- Menus

- Navigation bar

- Navigation drawer 

- Navigation rail 

- Switches

- Toolbars

![Comparison of the color before and after the update, with FAB and button examples.](../../../../assets/images/452c63ca-mrwa1hcg-08.webp)

Colors used for text and icons now appear more colorful

Oct 2023

### Reorganized guidelines

Same color system, explained in a new way. Updated sections include:

- [How the system works](how-the-system-works.md)
- [Advanced customizations](../advanced/overview.md)
- [Color resources](../resources.md)

![Diagram illustrating guidelines being reorganized](../../../../assets/images/fb04e1fc-ln9upnnh-reorganized-guidelines.webp)

The guidelines have been reorganized and updated

Feb 2023

### Tone-based surface colors

[Tone-based surface color roles](https://material.io/blog/tone-based-surface-color-m3) have replaced the previous approach of surfaces at +1 to +5 elevation.  The new color roles are not tied to [elevation](../../elevation/overview.md "Elevation is the distance between two surfaces on the z-axis.") and offer more flexibility and support for color features, such as [user-controlled contrast](how-the-system-works.md#0207ef40-7f0d-4da8-9280-f062aa6b3e04 "User-controlled contrast is a dynamic color feature enabling users to choose from one of three levels of color contrast: standard, medium, and high.").

![Simplified tablet UI showcasing the application of surface roles, shown in light theme](../../../../assets/images/5c7a4b5f-ln9urd5o-1p-what-is-new-surface.webp)

New tone-based surface colors offer more flexibility and support

Technical changes were made to align the color system with Android SysUI:

- Updated the default light theme surface from tone 99 to tone 98
- Updated the chroma for the neutral palette, increasing it from 4 to 6
- Slightly darkened surface roles in dark theme

![Before and after swatch of the default light theme surface, showcasing the difference in chroma and tone](../../../../assets/images/6b51f2a9-ln9urxta-chroma-tone-update.webp)

Changes in tone and chroma in the default light theme surface

Feb 2023

### Additional accent colors

Additional accent colors in the scheme provide more flexibility and choice for color application. In particular, a new set of [fixed colors](../roles.md#26b6a882-064d-4668-b096-c51142477850 "Fixed colors keep the same color value in light and dark themes, as opposed to regular container colors, which change tone between themes, or static colors, which don't change at all.") for the **primary**, **secondary**, and **tertiary** accent groups provide colors which stay the same across light and dark themes.

![Fab and star icon show in fixed and fixed dim roles, in both light and dark theme](../../../../assets/images/cba735bf-ln9utr1z-whats-new-fixed-colors.webp)

Additional accent colors provide more choice for color application

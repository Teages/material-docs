---
title: App bars
slug: components/app-bars/overview
section: components
source: https://m3.material.io/components/app-bars/overview
updated: 2026-07-24T06:22:06.561Z
tab: Overview
description: Top app bars display navigation, actions, and text at the top of a screen. They contain a title and actions related to the current screen.
header_image: ../../../assets/images/e7ae438b-mroev7y0-hero-1x1-light.webp
---

# App bars

Top app bars display navigation, actions, and text at the top of a screen. They contain a title and actions related to the current screen.

**Overview** · [Specs](specs.md) · [Guidelines](guidelines.md) · [Accessibility](accessibility.md)

![App bars](../../../assets/images/e7ae438b-mroev7y0-hero-1x1-light.webp)

- Focus on describing the current page and provide 1–2 essential actions
- Displays labels and page navigation controls at the top of the page. (Use a [toolbar](../toolbars/overview.md "Toolbars display frequently used actions relevant to the current page.") to display page actions)
- Four variants: Search app bar, small, medium flexible, large flexible
- On scroll, apply a fill color to separate from body content
- Can animate on and off screen with another bar of controls, like a row of [chips](../chips/overview.md "Chips help people enter information, make selections, filter content, or trigger actions.")

![4 configurations of app bars stacked vertically to show differences.](../../../assets/images/a927681c-mlktxqjf-01.webp)

1. Search app bar
2. Small
3. Medium flexible
4. Large flexible

## Availability & resources

| Type | Resource | Status |
| --- | --- | --- |
| Design | [Design Kit (Figma)](<https://www.figma.com/community/file/1035203688168086460>) | Available |
| Implementation | [Flutter](<https://api.flutter.dev/flutter/material/AppBar-class.html>) | Available |
| Implementation | [Jetpack Compose](<https://developer.android.com/develop/ui/compose/components/app-bars?hl=en>) | Available |
| Implementation | [Jetpack Compose: Expressive](<https://developer.android.com/reference/kotlin/androidx/compose/material3/package-summary#AppBarRow(kotlin.Function1,androidx.compose.ui.Modifier,kotlin.Function1)>) | Available |
| Implementation | [Android Views (MDC-Android)](<https://github.com/material-components/material-components-android/blob/master/docs/components/TopAppBar.md>) | Available |
| Implementation | [Android Views (MDC-Android): Expressive](<https://github.com/material-components/material-components-android/blob/master/docs/components/TopAppBar.md>) | Available |
| Implementation | Web | Unavailable |
| Implementation | Web: Expressive | Unavailable |

## M3 Expressive update

**May 2025**<br>The new **search app bar** supports icons inside and outside the search bar, and centered text. It opens the [search view](../search/overview.md) component when selected.<br><br>The new **medium flexible** and **large flexible** app bars come with significant improvements, and should replace **medium** and **large** app bars, which are no longer recommended. The **small** app bar is updated with the same flexible improvements. <br><br>[More on M3 Expressive](https://m3.material.io/blog/building-with-m3-expressive)

Variants and naming:

- Renamed component from **top app bar** to **app bar**

- Added **search app bar**

- **Medium** and **large** app bars are no longer recommended

- Added **medium flexible** and **large flexible&#xA0;**&#x61;pp bars with:

  - Reduced overall height
  - Larger title text
  - Subtitle
  - Left- and center-aligned text options
  - Text wrapping
  - More flexible elements for imagery and filled buttons

- Added features to **small&#xA0;**&#x61;pp bar:

  - Subtitle
  - Center-aligned text option
  - More flexible elements for imagery and filled buttons

![4 total app bar configurations.](../../../assets/images/9a362190-mlku5356-05.webp)

1. Search app bar
2. Small
3. Medium flexible
4. Large flexible

## Differences from M2

- Color: New color mappings and compatibility with dynamic color
- On scroll: No drop shadow, instead a color fill creates separation from content
- Typography: Larger default text
- Layout: Smaller default height

![M2 top app bar with elevation to separate it from main content.](../../../assets/images/b034502a-mmdho0pd-04-3p.webp)

M2: Elevation and a drop shadow raise the top app bar when content is present underneath

![M3 app bar with subtle color difference from main content.](../../../assets/images/f139bee3-mlkui2vk-07.webp)

M3: On scroll, a color fill overlay separates the app bar from the content beneath

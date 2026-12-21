---
title: Bottom sheets
slug: components/bottom-sheets/overview
section: components
source: https://m3.material.io/components/bottom-sheets/overview
updated: 2026-12-03T19:30:55.621Z
tab: Overview
description: Bottom sheets are surfaces containing supplementary content, anchored to the bottom of the screen.
header_image: ../../../assets/images/6c46e006-mrolk9tf-bottom-sheet.webp
---

# Bottom sheets

Bottom sheets are surfaces containing supplementary content, anchored to the bottom of the screen.

**Overview** · [Specs](specs.md) · [Guidelines](guidelines.md) · [Accessibility](accessibility.md)

![Bottom sheets](../../../assets/images/6c46e006-mrolk9tf-bottom-sheet.webp)

- Use bottom sheets at [compact](../../foundations/layout/breakpoints/compact.md "Window widths smaller than 600dp, such as a phone in portrait orientation.") and [medium breakpoints](../../foundations/layout/breakpoints/medium.md "Window widths from 600dp to 839dp, such as a tablet or foldable in portrait orientation.")
- Two variants: standard and modal
- Content should be secondary, and not the product’s main content
- Bottom sheets can be dismissed in order to interact with the main content

![Side by side view of standard and modal bottom sheets.](../../../assets/images/a8cf1624-mx7tlnut-01.webp)

1. Standard bottom sheet
2. Modal bottom sheet

## Availability & resources

| Type | Resource | Status |
| --- | --- | --- |
| Design | [Design Kit (Figma)](<https://www.figma.com/community/file/1035203688168086460>) | Available |
| Implementation | [Flutter](<https://api.flutter.dev/flutter/material/BottomSheet-class.html>) | Available |
| Implementation | [Android Views (MDC-Android)](<https://github.com/material-components/material-components-android/blob/master/docs/components/BottomSheet.md>) | Available |
| Implementation | [Jetpack Compose](<https://developer.android.com/develop/ui/compose/components/bottom-sheets>) | Available |
| Implementation | Web | Unavailable |

## Differences from M2

- Color: New color mappings and compatibility with [dynamic color](../../styles/color/dynamic/choosing-a-source.md "Dynamic color takes a single color from a user's wallpaper or in-app content and creates an accessible color scheme assigned to elements in the UI.")
- Shape: Bottom sheets have a 28dp top corner radius
- Layout: New max-width of 640dp and an optional drag handle with an accessible 48dp hit target

![M3 bottom sheet on mobile.](../../../assets/images/cc300f5a-mx7tjr2j-02.webp)

M3 bottom sheet

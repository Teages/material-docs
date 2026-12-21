---
title: Text fields
slug: components/text-fields/overview
section: components
source: https://m3.material.io/components/text-fields/overview
updated: 2026-12-09T22:00:41.776Z
tab: Overview
description: Text fields let users enter text into a UI. They typically appear in forms and dialogs.
header_image: ../../../assets/images/5eb7d58a-mxdnze3k-hero-1x1.webp
---

# Text fields

Text fields let users enter text into a UI. They typically appear in forms and dialogs.

**Overview** · [Specs](specs.md) · [Guidelines](guidelines.md) · [Accessibility](accessibility.md)

![Text fields](../../../assets/images/5eb7d58a-mxdnze3k-hero-1x1.webp)

- Text fields commonly appear in forms and [dialogs](../dialogs/overview.md "Dialogs provide important prompts in a user flow.")
- Two variants: [filled](overview.md "Filled text fields have more visual emphasis than outlined text fields. They're often used in dialogs and short forms where their style draws more attention.") and [outlined](overview.md "Outlined text fields have less visual emphasis than filled text fields. They're often used in long forms where their reduced emphasis helps simplify the layout.")
- The text field’s [state](../../foundations/interaction/states/overview.md "States show the interaction status of a component or UI element.") (empty, populated, error) should be visible at a glance
- Keep labels and error messages brief and actionable

![Expressive, filled text fields in connected and standard arrangements.](../../../assets/images/a92f3e8a-mvtgaxtq-01.webp)

Text fields have an updated color and rounded shape that aligns with expressive

## Availability & resources

| Type | Resource | Status |
| --- | --- | --- |
| Design | [Design Kit (Figma)](<https://www.figma.com/community/file/1035203688168086460>) | Available |
| Implementation | [Flutter](<https://api.flutter.dev/flutter/material/ThemeData/useMaterial3.html>) | Available |
| Implementation | [Jetpack Compose](<https://developer.android.com/reference/kotlin/androidx/compose/material3/TextField.composable>) | Available |
| Implementation | [Jetpack Compose: Expressive](<https://developer.android.com/reference/kotlin/androidx/compose/material3/TextField.composable>) | Available |
| Implementation | [Android Views (MDC-Android)](<https://github.com/material-components/material-components-android/blob/master/docs/components/TextField.md>) | Available |
| Implementation | Android Views (MDC-Android): Expressive | Unavailable |
| Implementation | [Web](<https://github.com/material-components/material-web/blob/main/docs/components/text-field.md>) | Available |
| Implementation | Web: Expressive | Unavailable |

## M3 Expressive update

The expressive update changed the color, layout, and shape of filled and outlined text fields, and removed the active indicator. [More on M3 Expressive](https://m3.material.io/blog/building-with-m3-expressive)

**June 2026**

Variants and naming:

- Updated **filled text field** and **outlined text field** with expressive styles

Expressive styles:

- Removed active indicator
- Updated to fully-round shape from square shape
- Moved label on **outlined text field** to match filled text field placement
- Label text changed from **primary** to **on surface variant**. Filled surface container changed from **container** to **surface container**.

![Expressive filled and outlined text fields.](../../../assets/images/f62f3349-mvtgkypo-02.webp)

1. Filled text field
2. Outlined text field

## Differences from M2 to M3 baseline

- Color: New color mappings and compatibility with [dynamic color](../../styles/color/dynamic/choosing-a-source.md "Dynamic color takes a single color from a user's wallpaper or in-app content and creates an accessible color scheme assigned to elements in the UI.")

![A filled and outlined text field with M3 color mappings.](../../../assets/images/fb8b1f9b-mvtgqdfn-03.webp)

Text fields have new color mappings

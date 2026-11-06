---
title: Button groups
slug: components/button-groups/overview
section: components
source: https://m3.material.io/components/button-groups/overview
updated: 2026-09-16T18:25:16.117Z
tab: Overview
description: Button groups organize buttons and add interactions between them
header_image: ../../../assets/images/7472eaec-mrokt52j-button-groups.webp
---

# Button groups

Button groups organize buttons and add interactions between them

**Overview** · [Specs](specs.md) · [Guidelines](guidelines.md) · [Accessibility](accessibility.md)

![Button groups](../../../assets/images/7472eaec-mrokt52j-button-groups.webp)

- Two variants: **standard** and **connected**
- Applies shape morph when pressed and selected
- Connected button groups replace the [segmented button](../segmented-buttons/overview.md "Segmented buttons help people select options, switch views, or sort elements. Note: They're deprecated in the expressive update. Use a nav rail instead.")
- Works with all button sizes: XS, S, M, L, and XL
- Support for single-select, multi-select, and selection-required

![A standard button group and a segmented button group.](../../../assets/images/158c5ab1-m4sskpfx-1_alt.webp)

Button groups can contain buttons and icon buttons

## Availability & resources

| Type | Resource | Status |
| --- | --- | --- |
| Design | [Design Kit (Figma)](<https://www.figma.com/community/file/1035203688168086460>) | Available |
| Implementation | [Jetpack Compose: Expressive](<https://developer.android.com/reference/kotlin/androidx/compose/material3/package-summary#ButtonGroup(androidx.compose.ui.Modifier,kotlin.Float,androidx.compose.foundation.layout.Arrangement.Horizontal,kotlin.Function1)>) | Available |
| Implementation | [Android Views (MDC-Android): Expressive](<https://github.com/material-components/material-components-android/blob/master/docs/components/Button.md#button-groups>) | Available |
| Implementation | Web: Expressive | Unavailable |

## M3 Expressive update

Button groups apply shape, motion, and width changes to [buttons](../buttons/overview.md "Buttons let people take action and make choices with one tap.") and [icon buttons](../icon-buttons/overview.md "Icon buttons help people take minor actions with one tap.") to make them more interactive. [More on M3 Expressive](https://m3.material.io/blog/building-with-m3-expressive)

**May 2025**

New component added to catalog.<br><br>Variants and naming:

- Added standard button group

- Added connected button group

  - Use instead of [segmented button](../segmented-buttons/overview.md "Segmented buttons help people select options, switch views, or sort elements. Note: They're deprecated in the expressive update. Use a nav rail instead."), which is no longer recommended

Configurations:

- Works with all button sizes: XS, S, M, L, and XL
- Applies default shape to all buttons: round or square

![Standard button group in 3 of 5 available sizes, and segmented button group with just icon buttons and just common buttons.](../../../assets/images/94ba9a83-m0ca0qix-1.webp)

Button groups are containers that hold buttons of many shapes and sizes

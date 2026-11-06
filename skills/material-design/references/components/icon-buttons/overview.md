---
title: Icon buttons
slug: components/icon-buttons/overview
section: components
source: https://m3.material.io/components/icon-buttons/overview
updated: 2026-07-17T07:05:22.141Z
tab: Overview
description: Icon buttons help people take supplementary actions with a single tap.
header_image: ../../../assets/images/72ddaf8e-mrol32vl-icons-buttons.webp
---

# Icon buttons

Icon buttons help people take supplementary actions with a single tap.

**Overview** · [Specs](specs.md) · [Guidelines](guidelines.md) · [Accessibility](accessibility.md)

![Icon buttons](../../../assets/images/72ddaf8e-mrol32vl-icons-buttons.webp)

- Icon buttons must use a system icon with a clear meaning
- Two variants: default and toggle
- Many configurations: Color, size, width, and shape
- On web, display a tooltip describing the action while hovering
- In toggle buttons, use the outlined style of an icon for the unselected state, and the filled style for the selected state

![5 kinds of outline buttons.](../../../assets/images/cffd9772-m0by1ftf-1.webp)

Standard, filled unselected, filled selected, filled tonal, and outlined icon buttons

## Availability & resources

| Type | Resource | Status |
| --- | --- | --- |
| Design | [Design Kit (Figma)](<https://www.figma.com/community/file/1035203688168086460>) | Available |
| Implementation | [Flutter](<https://api.flutter.dev/flutter/material/IconButton-class.html>) | Available |
| Implementation | [Jetpack Compose](<https://developer.android.com/develop/ui/compose/components/icon-button>) | Available |
| Implementation | [Jetpack Compose: Expressive](<https://developer.android.com/reference/kotlin/androidx/compose/material3/package-summary#IconButton(kotlin.Function0,androidx.compose.ui.Modifier,kotlin.Boolean,androidx.compose.material3.IconButtonColors,androidx.compose.foundation.interaction.MutableInteractionSource,androidx.compose.ui.graphics.Shape,kotlin.Function0)>) | Available |
| Implementation | [Android Views (MDC-Android)](<https://github.com/material-components/material-components-android/blob/master/docs/components/Button.md#icon-button>) | Available |
| Implementation | [Android Views (MDC-Android): Expressive](<https://github.com/material-components/material-components-android/blob/master/docs/components/Button.md#icon-button>) | Available |
| Implementation | [Web](<https://github.com/material-components/material-web/blob/main/docs/components/icon-button.md>) | Available |
| Implementation | Web: Expressive | Unavailable |

## M3 Expressive update

**May 2025**

Icon buttons now have a wider variety of shapes and sizes, changing shape when selected. When placed in [button groups](../button-groups/overview.md "Button groups organize buttons and add interactions between them."), icon buttons interact with each other when pressed. [More on M3 Expressive](https://m3.material.io/blog/building-with-m3-expressive)

Variants and naming:

- Default and toggle (selection)
- Color styles are now configurations. (filled, tonal, outlined, standard)

Shapes:

- Round and square options
- Shape morphs when pressed
- Shape morphs when selected

Sizes:

- Extra small
- Small (default)
- Medium
- Large
- Extra large

Widths: 

- Narrow
- Default
- Wide

![Icon buttons can vary in size, shape, and width.](../../../assets/images/8f410624-m0by3xdg-2.webp)

1. Five sizes
2. Two shapes
3. Three widths

## Differences from M2

- **Color:** New color mappings and compatibility with dynamic color
- **Variants and naming:&#x20;**&#x49;con buttons were called toggle buttons. There are now two variants of icon buttons: default and toggle.

![Icon buttons were known as toggle buttons in M2.](../../../assets/images/fae6750a-m0by5hfz-3.webp)

1. Default icon buttons
2. Toggle icon buttons

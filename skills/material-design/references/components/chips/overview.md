---
title: Chips
slug: components/chips/overview
section: components
source: https://m3.material.io/components/chips/overview
updated: 2026-12-08T06:58:08.043Z
tab: Overview
description: Chips help people enter information, make selections, filter content, or trigger actions. Use chips to show options for a specific context.
header_image: ../../../assets/images/d521ba5d-mx80y2e4-hero-1x1.webp
---

# Chips

Chips help people enter information, make selections, filter content, or trigger actions. Use chips to show options for a specific context.

**Overview** · [Specs](specs.md) · [Guidelines](guidelines.md) · [Accessibility](accessibility.md)

![Chips](../../../assets/images/d521ba5d-mx80y2e4-hero-1x1.webp)

- Use chips to allow user input or to filter information
- Two expressive variants: [filter](overview.md "Filter chips use tags or descriptive words to filter content. They can be a good alternative to toggle buttons or checkboxes.") and [input](overview.md "Input chips represent discrete pieces of information entered by a user, such as Gmail contacts or filter options within a search field.")
- Four baseline variants: filter, input, [assist](overview.md "Assist chips represent smart or automated actions that can span multiple apps, such as opening a calendar event from the home screen."), and [suggestion](overview.md "Suggestion chips help narrow a user’s intent by presenting dynamically generated suggestions, such as suggested responses or search filters.")
- [Elevation](../../styles/elevation/overview.md "Elevation is the distance between two surfaces on the z-axis.") configuration can be used to provide more visual separation

![2 expressive chip variants, filter and input, in 2 UIs.](../../../assets/images/c42e8510-mwjkd608-01.webp)

Filter and input chips feature updated color and corner radii

## Availability & resources

| Type | Resource | Status |
| --- | --- | --- |
| Design | [Design Kit (Figma)](<https://www.figma.com/community/file/1035203688168086460>) | Available |
| Implementation | [Flutter](<https://api.flutter.dev/flutter/material/Chip-class.html>) | Available |
| Implementation | [Jetpack Compose](<https://developer.android.com/develop/ui/compose/components/chip>) | Available |
| Implementation | [Jetpack Compose: Expressive - Filter chip](<https://developer.android.com/reference/kotlin/androidx/compose/material3/FilterChip.composable?hl=en#FilterChip%28kotlin.Boolean,kotlin.Function0,kotlin.Function0,androidx.compose.material3.ChipShapes,androidx.compose.ui.Modifier,kotlin.Boolean,kotlin.Function0,kotlin.Function0,androidx.compose.material3.SelectableChipColors,androidx.compose.material3.SelectableChipElevation,androidx.compose.foundation.BorderStroke,androidx.compose.foundation.layout.Arrangement.Horizontal,androidx.compose.foundation.layout.PaddingValues,androidx.compose.foundation.interaction.MutableInteractionSource%29>) | Available |
| Implementation | [Jetpack Compose: Expressive - Input chip](<https://developer.android.com/reference/kotlin/androidx/compose/material3/InputChip.composable?hl=en#InputChip%28kotlin.Boolean,kotlin.Function0,kotlin.Function0,androidx.compose.material3.ChipShapes,androidx.compose.ui.Modifier,kotlin.Boolean,kotlin.Function0,kotlin.Function0,kotlin.Function0,androidx.compose.material3.SelectableChipColors,androidx.compose.material3.SelectableChipElevation,androidx.compose.foundation.BorderStroke,androidx.compose.foundation.layout.Arrangement.Horizontal,androidx.compose.foundation.layout.PaddingValues,androidx.compose.foundation.interaction.MutableInteractionSource%29>) | Available |
| Implementation | [Jetpack Compose: Expressive - Elevated filter chip](<https://developer.android.com/reference/kotlin/androidx/compose/material3/ElevatedFilterChip.composable?hl=en#ElevatedFilterChip%28kotlin.Boolean,kotlin.Function0,kotlin.Function0,androidx.compose.material3.ChipShapes,androidx.compose.ui.Modifier,kotlin.Boolean,kotlin.Function0,kotlin.Function0,androidx.compose.material3.SelectableChipColors,androidx.compose.material3.SelectableChipElevation,androidx.compose.foundation.BorderStroke,androidx.compose.foundation.layout.Arrangement.Horizontal,androidx.compose.foundation.layout.PaddingValues,androidx.compose.foundation.interaction.MutableInteractionSource%29>) | Available |
| Implementation | [Android Views (MDC-Android)](<https://github.com/material-components/material-components-android/blob/master/docs/components/Chip.md>) | Available |
| Implementation | Android Views (MDC-Android): Expressive | Unavailable |
| Implementation | [Web](<https://github.com/material-components/material-web/blob/main/docs/components/chip.md>) | Available |
| Implementation | Web: Expressive | Unavailable |

## M3 Expressive update

The expressive update changed the shape and color of filter and input chips, and recommends migrating assist and suggestion chips to buttons. [More on M3 Expressive](https://m3.material.io/blog/building-with-m3-expressive)

::: info Note
Expressive is known as vibrant in Compose code.
:::

**Aug 2026**

Variants

- Updated **filter chips** and **input chips** with expressive styles
- People chips are fully rounded in selected and unselected states
- **Assist chips** and **suggestion chips** are recommended to become XS buttons, with square and outlined or elevated styling

Expressive styles:

- Unselected corner radii is 12dp
- Selected state is fully rounded
- For filter, assist, and suggestion: Icon color uses **on surface variant** instead of **primary&#xA0;**
- For assist and suggestion: Label text uses **on surface variant** instead of **on surface**

![Chart showing assist and suggestion chips becoming buttons. Input and filter chips gain expressive corners and color.](../../../assets/images/b44044f4-mwbxpcaz-03.webp)

Only **filter chips** and **input chips** are used in expressive

## Previous updates

### Stroke color softened to improve hierarchy

**Aug 2024**

Updated stroke color from **outline** to **outline variant**.

![A chip with a clear outline is now a chip with a subtle outline.](../../../assets/images/daac8ca3-md752esp-02.webp)

The stroke color was softened to improve visual hierarchy between chips and buttons

## Differences from M2 to M3 baseline

- Color: New color mappings and compatibility with [dynamic color](../../styles/color/dynamic/choosing-a-source.md "Dynamic color takes a single color from a user's wallpaper or in-app content and creates an accessible color scheme assigned to elements in the UI.")
- Shape: Rounded rectangle
- Variants: Action chips have been separated into [assist chips](overview.md "Assist chips represent smart or automated actions that can span multiple apps, such as opening a calendar event from the home screen.") and [suggestion chips](overview.md "Suggestion chips help narrow a user’s intent by presenting dynamically generated suggestions, such as suggested responses or search filters."). Choice chips are now a subset of [filter chips](overview.md "Filter chips use tags or descriptive words to filter content. They can be a good alternative to toggle buttons or checkboxes.").

![M2 chip variants.](../../../assets/images/cc2b4c1f-m8se5ler-05.webp)

M2: Variants of chips are input, choice, filter, and action chips

![M3 chip variants.](../../../assets/images/c3f34d17-m8se6c0w-06.webp)

M3: Variants of chips updated to assist, filter, input, and suggestion chips

### People chips

People chips are the smallest representation of a person that contains rich info and actions.

![People chip with round avatar and fully rounded corners.](../../../assets/images/522253cc-mwby1h9t-08.webp)

People chips contain a person’s info and actions

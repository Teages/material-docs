---
title: Time pickers
slug: components/time-pickers/overview
section: components
source: https://m3.material.io/components/time-pickers/overview
updated: 2026-11-23T18:36:53.462Z
tab: Overview
description: "Time pickers help users select and set a specific time. There are two types of time pickers: dial and input."
header_image: ../../../assets/images/6a357959-mwbqx8uz-time-pickers.webp
---

# Time pickers

Time pickers help users select and set a specific time. There are two types of time pickers: dial and input.

**Overview** · [Specs](specs.md) · [Guidelines](guidelines.md) · [Accessibility](accessibility.md)

![Time pickers](../../../assets/images/6a357959-mwbqx8uz-time-pickers.webp)

- Time pickers can be placed on a page, embedded directly within [lists](../lists/overview.md "Lists are continuous, vertical indexes of text and images.") and sheets, or presented as modals
- Use **scroll pickers** inline, **dial pickers** in a modal, and have an option to swap these to **input pickers** for text input
- Can adapt to 12-hour and 24-hour time, horizontal or vertical orientations
- Only use for selecting hours and minutes
- Make sure time can easily be selected on a mobile device

![A scroll time picker, with the ability to select day of the week, next to a 12-hour dial time picker.](../../../assets/images/034c2987-mugz32pr-01.webp)

Time selection can be paired with day of the week and accessed through multiple inputs

## Availability & resources

| Type | Resource | Status |
| --- | --- | --- |
| Design | [Design Kit (Figma)](<https://www.figma.com/community/file/1035203688168086460>) | Available |
| Implementation | [Flutter](<https://api.flutter.dev/flutter/material/TimePickerDialog-class.html>) | Available |
| Implementation | [Jetpack Compose](<https://developer.android.com/develop/ui/compose/components/time-pickers>) | Available |
| Implementation | [Jetpack Compose: Expressive](<https://developer.android.com/reference/kotlin/androidx/compose/material3/VibrantTimePickerDialog.composable>) | Available |
| Implementation | [Android Views (MDC-Android)](<https://github.com/material-components/material-components-android/blob/master/docs/components/TimePicker.md>) | Available |
| Implementation | Android Views (MDC-Android): Expressive | Unavailable |
| Implementation | Web | Unavailable |
| Implementation | Web: Expressive | Unavailable |

## M3 Expressive update

The expressive update added the scroll time picker variant, updated shapes, and updated color styling to all variants. [More on M3 Expressive](https://m3.material.io/blog/building-with-m3-expressive)

::: info Note
In Jetpack Compose, the Expressive styling is called "vibrant"
:::

**Oct 2026**

Variants and naming

- Added **scroll time picker**
- Updated **input time picker** and **dial time picker** with expressive styles

Expressive styles

- Higher contrast on hour and minute fields, and dial selector
- Expressive button shape, color, and behavior for AM and PM buttons
- Removed **select time** label

![Expressive variants for time picker: scroll, input, and dial.](../../../assets/images/3fa784c9-mwbza46v-03-2x.webp)

The expressive update added **scroll time pickers**, and updated **input** and **dial time pickers**

## Differences from M2 to M3 baseline

- Color: New color mappings and compatibility with [dynamic color](../../styles/color/dynamic/choosing-a-source.md "Dynamic color takes a single color from a user's wallpaper or in-app content and creates an accessible color scheme assigned to elements in the UI.")

![Time picker’s old color mappings. The selected hour of 7 and AM text is purple, on a purple background.](../../../assets/images/9b323a5b-mwacyuhf-04.webp)

M2: Time pickers had different color mappings

![Time picker's new color mappings. The selected hour of 7 and AM text is black, with different background colors.](../../../assets/images/eb820d64-mwad1i2r-05.webp)

M3: Time pickers have new color mappings compatible with dynamic color

---
title: Elevation
slug: styles/elevation/overview
section: styles
source: https://m3.material.io/styles/elevation/overview
updated: 2026-12-01T21:06:02.547Z
tab: Overview
description: Elevation is the distance between two surfaces on the z-axis
header_image: ../../../assets/images/861cb0a4-mroe5jof-elevation.webp
---

# Elevation

Elevation is the distance between two surfaces on the z-axis

**Overview** · [Applying elevation](applying-elevation.md) · [Tokens](tokens.md)

![Elevation](../../../assets/images/861cb0a4-mroe5jof-elevation.webp)

- Elevation is applied to all surfaces and components
- Tokens codify the distance on the z-axis to ensure components appear consistently relative to each other
- Tokens have no shadows or color; each platform determines the specific shadows and values to use at each elevation level
- Elevation can be shown as tonal surface colors or shadows
- Avoid changing the default elevation of Material 3 components
- Stick to using a small amount of elevation levels

Elevation is measured as the distance between components along the z-axis in density-independent pixels (dps).

![1 diagram shows a light purple square and a darker purple square. A second one shows a side view of the squares in elevation, showing that the light square is lower in elevation than the dark square.](../../../assets/images/27650087-mx54rmau-01.webp)

Elevation represents the distance between elements. The product applies color to represent elevation.

1. One surface at 1dp elevation and another surface at 8dp elevation, as viewed from the front
2. The difference in elevation between the two surfaces is 7dp, as viewed from the side

## Availability & resources

|                | Resource                                                                                                                                                                                                                         | Status    |
| -------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- |
| Design         | [Design Kit (Figma)](https://www.figma.com/community/file/1035203688168086460)                                                                                                                                                   | Available |
| Implementation | [Flutter](https://api.flutter.dev/flutter/material/ElevationOverlay-class.html)                                                                                                                                                  | Available |
| Implementation | [Jetpack Compose](https://developer.android.com/develop/ui/compose/designsystems/material3?_gl=1*zh4ff1*_up*MQ..*_ga*MTQ4NTEwOTIzLjE3NDA0MDY2Njk.*_ga_6HH9YJMN9M*MTc0MDQwNjY2OC4xLjAuMTc0MDQwNjY2OC4wLjAuNjU3NTAyNDY.#elevation) | Available |
| Implementation | [MDC - Android](https://github.com/material-components/material-components-android/blob/d56070586102b66486f7f8697de077c3d7689922/docs/theming/Color.md#using-surface-colors)                                                     | Available |
| Implementation | [MWC - Web](https://github.com/material-components/material-web/blob/919fe12badcfee4dcd72c390c0869dd8f996b51c/docs/components/elevation.md)                                                                                      | Available |

## Differences from M2

- Shadows: Instead of applying shadows by default to all levels, use shadows only when required to create additional protection against a background or to encourage interaction
- Color: New color mappings and compatibility with dynamic color
- Levels: Elevation is now described in terms of levels

![Diagram of 2 concentric squares. The inner square is at 12dp and has a larger shadow than the outer square, which is at 3dp.](../../../assets/images/d864844f-mx56613f-02.webp)

M2: Shadows applied at all levels

![Diagram of 2 concentric squares without shadows. Instead, the inner square is at level and tonally darker than the outer square, which is at level 2.](../../../assets/images/f4452591-mx566b2w-03.webp)

M3: Using color instead of shadows to communicate elevation

## All surfaces & components have elevation values

Surfaces at different elevations do the following:

1. Allow surfaces to move in front of and behind other surfaces, such as content scrolling behind [app bars](../../components/app-bars/overview.md "App bars contain page navigation and information at the top of a screen.")
2. Reflect spatial relationships, such as how a [FAB](../../components/floating-action-button/overview.md "Floating action buttons (FABs) help people take primary actions.")'s shadow indicates it's separate from a [card](../../components/cards/overview.md "Cards display content and actions about a single subject.") collection
3. Focus attention on the highest elevation, such as a [dialog](../../components/dialogs/overview.md "Dialogs provide important prompts in a user flow.") temporarily appearing in front of other surfaces

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwykjf69-GM3-Styles-Elevation-Overview-1-v01.mp4?alt=media" aria-label="2 screens showing surfaces moving in front of and behind other surfaces, the shadow of a FAB, and a dialog appearing at the highest elevation."></video>

Elevation can be depicted using shadows or other visual cues, such as surface fills with a tone difference

### Resting elevation (default)

All components have a default resting elevation. Avoid changing the default elevation of Material components.

![A floating action button with a shadow.](../../../assets/images/d6dfa333-lwykcxkh-5.webp)

All components have a default elevation which should be used

### Changing elevation

Components should change elevation in response to system events or user interaction, like hovering. This elevation change should be consistent across all similar elements.

For example, hovering a FAB temporarily increases the elevation by 1 level, from level 3 to level 4. All Material [buttons](../../components/buttons/overview.md "Buttons let people take action and make choices with one tap.") increase elevation by 1 level when hovered.

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwykkk4p-GM3-Styles-Elevation-Overview-2-v01.mp4?alt=media" aria-label="FAB elevation from the top and side showing the button elevation changing from 5dp to 8dp on hover."></video>

Hovering over a button increases its elevation to show user interaction

---
title: Extended FABs
slug: components/extended-fab/overview
section: components
source: https://m3.material.io/components/extended-fab/overview
updated: 2026-07-27T13:55:30.401Z
tab: Overview
description: Extended floating action buttons (extended FABs) help people take primary actions, just like FABs. They’re wider than FABs and include a text label, providing more detail and a larger target surface.
header_image: ../../../assets/images/887b4662-mrokxauh-exfab.webp
---

# Extended FABs

Extended floating action buttons (extended FABs) help people take primary actions, just like FABs. They’re wider than FABs and include a text label, providing more detail and a larger target surface.

**Overview** · [Specs](specs.md) · [Guidelines](guidelines.md) · [Accessibility](accessibility.md)

![Extended FABs](../../../assets/images/887b4662-mrokxauh-exfab.webp)

- Use for the most common or important action on a screen
- Three variants: small, medium, and large
- Use instead of FAB when label text is needed to understand action

![3 extended fab sizes.](../../../assets/images/7462b550-m0df17xu-01.webp)

1. Small extended FAB
2. Medium extended FAB
3. Large extended FAB

## Availability & resources

| Type | Resource | Status |
| --- | --- | --- |
| Design | [Design Kit (Figma)](<https://www.figma.com/community/file/1035203688168086460>) | Available |
| Implementation | [Flutter](<https://api.flutter.dev/flutter/material/FloatingActionButton-class.html>) | Available |
| Implementation | [Jetpack Compose](<https://developer.android.com/develop/ui/compose/components/fab?hl=en#extended>) | Available |
| Implementation | [Jetpack Compose: Expressive](<https://developer.android.com/reference/kotlin/androidx/compose/material3/package-summary#ExtendedFloatingActionButton(kotlin.Function0,androidx.compose.ui.Modifier,androidx.compose.ui.graphics.Shape,androidx.compose.ui.graphics.Color,androidx.compose.ui.graphics.Color,androidx.compose.material3.FloatingActionButtonElevation,androidx.compose.foundation.interaction.MutableInteractionSource,kotlin.Function1)>) | Available |
| Implementation | [Android Views (MDC-Android)](<https://github.com/material-components/material-components-android/blob/master/docs/components/FloatingActionButton.md#extended-fabs>) | Available |
| Implementation | [Android Views (MDC-Android): Expressive](<https://github.com/material-components/material-components-android/blob/master/docs/components/FloatingActionButton.md#extended-fabs>) | Available |
| Implementation | [Web](<https://github.com/material-components/material-web/blob/main/docs/components/fab.md>) | Available |
| Implementation | Web: Expressive | Unavailable |

## M3 Expressive update

**May 2025**

The extended FAB now has three sizes: small, medium, and large, each with updated type styles. These align with the [FAB](../floating-action-button/overview.md "Floating action buttons (FABs) help people take primary actions.") sizes for an easier transition between FABs. The baseline extended FAB is no longer recommended and should be replaced with the small extended FAB. Surface and FABs are also no longer recommended. [More on M3 Expressive](https://m3.material.io/blog/building-with-m3-expressive)

Variants and naming:

- Added new sizes

  - Small: 56dp
  - Medium: 80dp
  - Large: 96dp

- No longer recommended

  - Baseline extended FAB (56dp)
  - Surface extended FAB

Updates:

- Adjusted typography to be larger

![The baseline extended FAB and the small, medium, and large extended FABs from the expressive update.](../../../assets/images/f7a7e93a-ml9nentp-02.webp)

The baseline extended FAB is replaced with a set of small, medium, and large extended FABs with new typography

## Differences from M2

- Color: New color mappings and compatibility with dynamic color
- Layout: Extended FAB is the same height as the FAB
- Shape: Boxier style with smaller corner radius

![Diagram comparing the M2 FAB and extended FAB.](../../../assets/images/37461253-mae6zhok-04-3p.webp)

M2: Extended FABs are pill-shaped and have a different height and elevation

![Diagram comparing the M3 FAB and extended FAB.](../../../assets/images/65860385-m0dff6p3-05.webp)

M3: Extended FABs share the same height, boxier shape, and simpler elevation model as FABs

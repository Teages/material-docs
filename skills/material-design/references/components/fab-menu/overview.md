---
title: FAB menu
slug: components/fab-menu/overview
section: components
source: https://m3.material.io/components/fab-menu/overview
updated: 2026-07-17T06:58:33.953Z
tab: Overview
description: The floating action button (FAB) menu opens from a FAB to display multiple related actions
header_image: ../../../assets/images/951102e8-mrokyk8h-fab_menu.webp
---

# FAB menu

The floating action button (FAB) menu opens from a FAB to display multiple related actions

**Overview** · [Specs](specs.md) · [Guidelines](guidelines.md) · [Accessibility](accessibility.md)

![FAB menu](../../../assets/images/951102e8-mrokyk8h-fab_menu.webp)

- Opens from a [FAB](../floating-action-button/overview.md "Floating action buttons (FABs) help people take primary actions.") to show 2–6 related actions floating on screen
- One FAB menu size for all sizes of FABs
- Not used with [extended FABs](../extended-fab/overview.md "Extended floating action buttons (extended FABs) help people take primary actions.")
- Available in primary, secondary, and tertiary color sets

![3 FAB menus in different color schemes.](../../../assets/images/418a8c12-m0aj37mw-01.webp)

The FAB menu comes in three color sets: primary, secondary, tertiary

## Availability & resources

| Type | Resource | Status |
| --- | --- | --- |
| Design | [Design Kit (Figma)](<https://www.figma.com/community/file/1035203688168086460>) | Available |
| Implementation | [Jetpack Compose: Expressive](<https://developer.android.com/reference/kotlin/androidx/compose/material3/package-summary#FloatingActionButtonMenu(kotlin.Boolean,kotlin.Function0,androidx.compose.ui.Modifier,androidx.compose.ui.Alignment.Horizontal,kotlin.Function1)>) | Available |
| Implementation | Android Views (MDC-Android): Expressive | Unavailable |
| Implementation | Web: Expressive | Unavailable |

## M3 Expressive update

**May 2025**

The FAB menu adds more options to the FAB. It should replace the speed dial and any usage of stacked small FABs. [More on M3 Expressive](https://m3.material.io/blog/building-with-m3-expressive)

New component added to catalog:

- One menu size that pairs with any FAB
- Replaces any usage of stacked small FABs

Color:

- Contrasting close button and item colors
- Supports dynamic color
- Compatible with any FAB color style

![4 screens. The FAB menu is on the first, and 3 FABs of different sizes are on the others.](../../../assets/images/40c3fd65-m0aj3ip6-02.webp)

The FAB menu uses contrasting color and large items to focus attention. It can open from any size FAB.

## Differences from M2

![M2 speed dial.](../../../assets/images/fb1a2182-m0aj3w24-diff-gm2.webp)

M2: The speed dial used small round FABs

![GM3 FAB menu.](../../../assets/images/e1757028-m0aj42vs-diff-gm3-expressive.webp)

M3: The FAB menu uses dynamic color and a larger item size

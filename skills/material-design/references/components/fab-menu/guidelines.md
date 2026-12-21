---
title: FAB menu
slug: components/fab-menu/guidelines
section: components
source: https://m3.material.io/components/fab-menu/guidelines
updated: 2026-07-17T06:58:33.953Z
tab: Guidelines
description: The floating action button (FAB) menu opens from a FAB to display multiple related actions
header_image: ../../../assets/images/951102e8-mrokyk8h-fab_menu.webp
---

# FAB menu

The floating action button (FAB) menu opens from a FAB to display multiple related actions

[Overview](overview.md) · [Specs](specs.md) · **Guidelines** · [Accessibility](accessibility.md)

![On a page of music albums, a FAB menu shows options to make a new playlist, collection, or station.](../../../assets/images/a60fc90e-m0al2scq-01.webp)

Use the FAB menu to show multiple related actions in a prominent, expressive style

## Usage

A FAB menu opens from a FAB to show multiple related actions. It should always appear in the same place as the FAB that opened it.

This makes actions immediately accessible, and keeps the UI clean by concealing actions when they’re not needed.

Don’t open a FAB menu from an [extended FAB](../extended-fab/overview.md "Extended floating action buttons (extended FABs) help people take primary actions.") or any other component.

![1 mobile screen with a FAB, 1 with a FAB menu. Both are right aligned.](../../../assets/images/37f330cb-m0al39xa-02.webp)

The FAB menu should always open from a FAB

The FAB menu should be aligned to the trailing edge of the window. 

In right-to-left (RTL) languages, this means the FAB and FAB menu should be aligned to the left edge, and the layout of elements should be mirrored.

![1 mobile screen with a FAB, 1 with a FAB menu. Both are left aligned and mirrored for a right-to-left language.](../../../assets/images/4744065f-m0al3tfx-03.webp)

In RTL languages, the FAB menu should be left-aligned with the icon and text placement mirrored

FAB menus can contain 2–6 items. These should be closely related under a single action, like **Share**. 

Avoid grouping unrelated actions in the same FAB menu.

::: tip Do
![A FAB menu with 5 options on a photo gallery UI.](../../../assets/images/43f9f69e-m0al46l0-04.webp)

FAB menus can have 2-6 items
:::

::: danger Don't
![A FAB menu with 1 option on a photo gallery UI.](../../../assets/images/8edb30fb-m0al4jux-05.webp)

Don’t use a FAB menu with one item
:::

When a FAB is paired with other components, like the [floating toolbar](../toolbars/overview.md "Floating toolbars float on top of page content and can provide contextual, dynamic actions.") or [navigation rail](../navigation-rail/overview.md "Navigation rails let people switch between UI views on mid-sized devices."), don’t use the FAB menu. This prevents cognitive overload and interface clutter.

::: tip Do
![A toolbar with a FAB directly next to it.](../../../assets/images/a7b445c5-m0al73q3-06.webp)

FABs can be placed next to toolbars and other components
:::

::: danger Don't
![A toolbar with a FAB menu next to it.](../../../assets/images/c110855c-m0al7run-07.webp)

Don't use a FAB menu with a toolbar or navigation rail
:::

### Color sets

FAB menus have three color sets: primary, secondary, and tertiary. Use the color set that best matches the FAB color style.   

Use the primary FAB menu color set with the **primary** or **primary container** FAB color styles.

![A FAB menu using the primary color set.](../../../assets/images/5d9be187-m0al91ki-08.webp)

A primary FAB is paired with a primary FAB menu

Use the secondary FAB menu color set with the **secondary** or **secondary container** FAB color styles.

![A FAB menu using the secondary color set.](../../../assets/images/2e10c73d-m0alljh0-09.webp)

A secondary FAB is paired with a secondary FAB menu

Use the tertiary FAB menu color set with the **tertiary** or **tertiary container** FAB color styles.

![A FAB menu using the tertiary color set.](../../../assets/images/ec880c61-m0almfyg-10.webp)

A tertiary FAB is paired with a tertiary FAB menu

## Anatomy

![2 elements of a FAB menu.](../../../assets/images/74d35000-m0alqq5m-11.webp)

1. Close button
2. List item

FAB menu items should always have label text. The icons shouldn’t be removed since they make each item easy to identify.

::: warning Caution
![A FAB menu with 3 options for selecting Food, People, or Nature. There are no icons next to the text.](../../../assets/images/c8bb6da5-m0alqzgn-12.webp)

Only remove the icon if necessary. The icon provides a differentiation between items.
:::

::: danger Don't
![A FAB menu with 3 options for selecting Food, People, or Nature. The options are only icons, no text.](../../../assets/images/450417d0-m0feodak-13.webp)

Don’t remove the label
:::

The list item should always hug its contents and look consistent. Avoid truncating text or setting fixed widths. All FAB menu elements should be rounded.

::: tip Do
![A FAB menu used out of the box with no configurations.](../../../assets/images/85d569e9-m0alssof-14.webp)

Keep the padding between the container and icon, icon and text, and text and container consistent
:::

::: danger Don't
![FAB menu items are equal width despite having different lengths of text.](../../../assets/images/1ee03edd-m0alt3lp-15.webp)

Don’t expand container sizes
:::

::: danger Don't
![FAB menu items are square instead of round.](../../../assets/images/6b4b64a3-m0altd3s-16.webp)

Don’t change FAB menu shapes
:::

## Adaptive layout

The FAB menu can open from any sized [FAB](../floating-action-button/overview.md "Floating action buttons (FABs) help people take primary actions."). Use with a FAB size suitable for the window size class. For example, larger FABs are recommended for larger windows.

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmc0tzxol-GM3_Expressive_FAB_Guidelines_FAB-Menu%20D_v01.mp4?alt=media" aria-label="The same FAB menu used in medium and compact window sizes."></video>

The FAB menu works in any window size. Pair it with the FAB suitable for that window size.

The FAB menu should remain anchored to the same corner or edge regardless of window size. 

In large and extra large windows, the FAB and FAB menu margins should increase from 16dp to 24dp.

![A FAB menu with 24dp margins from the edge of the window.](../../../assets/images/c4d0a940-m0alwg82-18.webp)

On desktop, use larger FABs and margins

<br>

On web, the FAB menu uses a [menu](../menus/overview.md "Menus display a list of choices on a temporary surface.") component for an experience that's consistent with other desktop apps.

![A FAB menu using menu component on web and traditional FAB menu on compact screen.](../../../assets/images/e865af1d-mn7ozpxv-18-web-vs.-mobile-3p.webp)

The same FAB menu options on both large window (left) and an Android compact window (right)

## Behavior

### Appearing

The FAB should transform into the close button of the FAB menu. The menu items should appear using the [enter and exit](../../styles/motion/transitions/transition-patterns.md#e1c2a650-d7a4-4a6d-9025-e6b7845291ed) transition.

Originate the transition from one of the FAB's trailing corners, preferably the top-aligned corner.

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm23g9t73-FAB-Menu-A-1.mp4?alt=media" aria-label="A FAB transforms into a FAB menu while anchoring the animation to the top right corner of the FAB."></video>

Animate FAB menus from the top-aligned corner of FABs

To ensure accessibility for keyboard users on the web, avoid positioning the FAB menu to completely obscure the focus indicator of an actionable element. <br><br>Partially covering the desired element is fine, as long as the focus indicator is visible.

::: tip Do
![FAB menu doesn’t obscure actionable element and its focus indicator.](../../../assets/images/ec20a83f-m4hkgdmm-21.webp)

Ensure the actionable element and its focus indicator are visible behind the FAB menu
:::

::: danger Don't
![FAB menu obscures both an actionable element and its focus indicator.](../../../assets/images/ae6aeb2e-m4hkgqnr-22.webp)

Don’t block an actionable element and its focus indicator completely with the FAB menu
:::

### Scrolling

When window height is limited, like when viewing phones in horizontal orientation, FAB menu items can scroll. 

The items should scroll behind the close button.

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0fevuhp-FAB-Menu-B.mp4?alt=media" aria-label="A FAB menu with 6 items scrolls off screen on a horizontal-oriented device. Scrolled items move behind the close button."></video>

FAB menus can scroll if the window height is too short to contain all the options

### Expanding

Any FAB menu item can expand and adapt to any shape using a [container transform](../../styles/motion/transitions/transition-patterns.md#b67cba74-6240-4663-a423-d537b6d21187) transition pattern. This includes a surface that is part of the app structure, or a surface that spans the entire screen.

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0few8ot-FAB-Menu-C.mp4?alt=media" aria-label="A FAB menu item expands and transforms into a full screen dialog."></video>

FAB menu items can transition into any kind of shape when selected

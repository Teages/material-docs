---
title: Extended FABs
slug: components/extended-fab/guidelines
section: components
source: https://m3.material.io/components/extended-fab/guidelines
updated: 2026-07-27T13:55:35.429Z
tab: Guidelines
description: Extended floating action buttons (extended FABs) help people take primary actions, just like FABs. They’re wider than FABs and include a text label, providing more detail and a larger target surface.
header_image: ../../../assets/images/887b4662-mrokxauh-exfab.webp
---

# Extended FABs

Extended floating action buttons (extended FABs) help people take primary actions, just like FABs. They’re wider than FABs and include a text label, providing more detail and a larger target surface.

[Overview](overview.md) · [Specs](specs.md) · **Guidelines** · [Accessibility](accessibility.md)

![Vibrant extended FAB on an email screen.](../../../assets/images/9b1f672d-m0dfvsl8-01.webp)

Extended FABs are more prominent than regular FABs

## Usage

Use an extended FAB on screens with long, scrolling views that require persistent access to an action, such as a checkout screen. 

Use it when label text helps understand the main action, or to add further emphasis to the button.

![A centered extended FAB is used to check out in a shopping app.](../../../assets/images/3befe0c8-m0dfxjts-02.webp)

Extended FABs ensure the main action is visible at all times

![Extended FAB on an article with lots of body content to publish that article.](../../../assets/images/85261b59-m0dfymif-03.webp)

Use an extended FAB to provide constant access to a primary action above long-scrolling surface content

![Extended FAB on a task list to create a new task.](../../../assets/images/a7065b18-m0dfzjai-04.webp)

Use an extended FAB to emphasize a page’s primary action

### Additional emphasis

The extended FAB can provide more emphasis and clarity to a product’s primary action. 

Since it has room for both a text label and icon, the extended FAB can be effective where an icon alone is ambiguous. However, the relationship between an extended FAB's icon and label should be clear.

![Extended FAB labeled “find flights” with an airplane icon, which would be unclear on its own.](../../../assets/images/b3fb7544-m0dg2hbe-05.webp)

An extended FAB can be effective where an icon alone is too vague

Like the regular FAB, only one extended FAB should be used per screen. 

Multiple FABs compete for attention. 

If additional high-level actions are required, consider adding more buttons elsewhere on the page.

::: tip Do
![An extended FAB used on a screen.](../../../assets/images/5daca9af-m0dg63ur-06.webp)

Only show one prominent action at a time with the extended FAB
:::

::: danger Don't
![2 extended FABs used on 1 screen.](../../../assets/images/9839d7d8-m0dg6za4-07.webp)

Don’t use multiple extended FABs in one screen as it disrupts visual hierarchy
:::

The extended FAB shouldn't be used as an option in a set of actions. 

Instead, use filled buttons for a similar level of emphasis.

::: tip Do
![Filled button labeled “finish setup” next to a “back” button.](../../../assets/images/ab679017-m0dg9f6o-08.webp)

Use a button with appropriate styling to emphasize it in a group of buttons
:::

::: danger Don't
![Extended FAB labeled “finish setup” next to a “back” button.](../../../assets/images/9efa8f23-m0dgacb3-09.webp)

Don’t use the extended FAB to convey an option in a set of actions
:::

### Choosing a size

There are three variants of extended FABs: small, medium, and large.

Choose an appropriately-sized extended FAB to add the right amount of emphasis for an action. 

In compact windows with one prominent action, the large extended FAB can be appropriate.

In larger breakpoints, use a medium or large extended FAB.

![1 large, 1 medium, and 1 small extended FAB on 3 different screen sizes.](../../../assets/images/e107b8b1-m0dhk1cf-10.webp)

There are three sizes of extended FABs

## Anatomy

![3 extended FAB elements.](../../../assets/images/28c12485-m0dhlqdv-11.webp)

1. Container 
2. Label text 
3. Icon (optional)

### Container

The extended FAB container is a rounded rectangle that hugs its contents. 

The extended FAB grows and shrinks with text length.

![Fixed-width extended FAB, centered, ignoring layout grid.](../../../assets/images/0ed9db63-m0dhmym8-12.webp)

The extended FAB container hugs the icon and text

### Icon (optional)

An extended FAB's icon should intuitively represent its action.

::: tip Do
![Extended FAB without an icon, labeled “Save draft”.](../../../assets/images/078613a4-m0dgr1oq-13.webp)

Unlike standard FABs, extended FABs don't require an icon
:::

::: danger Don't
![Extended FAB with icon only, with no label text.](../../../assets/images/40014380-m0e6c0j7-14.webp)

An extended FAB can't have an icon without a text label
:::

### Label text

The extended FAB’s label should clearly describe its action.

Use 1–2 words at most. Keep in mind that localization may increase the amount of characters and width of the extended FAB.

::: tip Do
![Extended FAB with short text “Save”.](../../../assets/images/6e23b4a0-m0dhs8b9-15.webp)

Shorten the text as much as needed. Include an icon for additional context.
:::

::: danger Don't
![Extended FAB with wrapping text “Save draft in folder”.](../../../assets/images/b6230685-m0dhtaim-16.webp)

Avoid wrapping or truncating text
:::

## Placement

::: tip Do
![Extended FAB placed above navigation bar.](../../../assets/images/1e3eb1a9-m0di65x4-17.webp)

Place the extended FAB above the rest of the UI, off of elements like app bars
:::

::: danger Don't
![Extended FAB overlaid on a docked toolbar.](../../../assets/images/22891ec7-m0di94u1-18.webp)

Don’t place the extended FAB on top of toolbars. It disrupts the consistency of the elevation and surface layers.
:::

::: danger Don't
![Extended FAB below an app bar at the top of a mobile screen.](../../../assets/images/dfb1b0d6-m0dia4hb-19.webp)

Don’t place the extended FAB in the upper half of a mobile screen, as it disrupts the reading of the UI
:::

::: danger Don't
![An extended FAB labeled "Confirm" on a dialog to "Confirm your location".](../../../assets/images/4728809d-m0dib69h-20.webp)

Don’t place extended FABs on cards or inside other containers
:::

Avoid putting other floating components, like the [floating toolbar](../toolbars/overview.md "Floating toolbars float on top of page content and can provide contextual, dynamic actions."), on screen with the extended FAB.

::: danger Don't
![The extended FAB is next to a floating toolbar.](../../../assets/images/e2cf4211-m0dif190-21.webp)

Floating toolbars can be paired with FABs, but not extended FABs
:::

## Responsive layout

The FAB and extended FAB can transform into each other depending on available space and layout. 

In a [collapsed navigation rail](../navigation-rail/overview.md "Collpased navigation rails take up minimal space and are best for medium windows and wider."), a FAB would be used. When the rail is expanded, the FAB can transform into an extended FAB.

![Example of extended FAB transforming into standard FAB.](../../../assets/images/0f96f861-m0djhpqm-23.webp)

When space is limited, an extended FAB can transform into a FAB

### Right-to-left languages

Extended FABs should mirror their elements in right-to-left (RTL) languages.

![Extended FAB in a left-to-right language placed at the bottom right of a screen. The icon is to the left of the text.](../../../assets/images/f0a0e2cd-m0djk489-24.webp)

Icons should be placed to the left of labels for left-to-right (LTR) languages

![Extended FAB in a right-to-left language placed at the bottom left of a screen. The icon is to the right of the text.](../../../assets/images/7c6a2052-m0djl493-25.webp)

Icons should be placed to the right of labels for RTL languages

### Breakpoints

In [compact](../../foundations/layout/breakpoints/compact.md "Window widths smaller than 600dp, such as a phone in portrait orientation.") and [medium breakpoints](../../foundations/layout/breakpoints/medium.md "Window widths from 600dp to 839dp, such as a tablet or foldable in portrait orientation."), the extended FAB should be placed at the bottom of the screen, either center-aligned or aligned to the trailing edge of the window.

![Extended FAB center-aligned on a mobile screen.](../../../assets/images/09cffaeb-m0djn9nf-26.webp)

The extended FAB can be center-aligned

![Extended FAB right-aligned on a mobile screen.](../../../assets/images/4d1455de-m0djo3i8-27.webp)

The extended FAB can be aligned to the trailing edge of the window

In [expanded](../../foundations/layout/breakpoints/expanded.md "Window widths 840dp to 1199dp, such as a tablet or foldable in landscape orientation, or desktop.") and larger breakpoints, the extended FAB should appear either:

- At the bottom right edge of the window, in both LTR and RTL languages
- Within the navigation rail

![Extended FAB at bottom right of screen.](../../../assets/images/542f25d3-m0djp9q0-28.webp)

The extended FAB can be right-aligned in both LTR and RTL languages

![Extended FAB in navigation drawer.](../../../assets/images/c0c26f4d-m0djqcsu-29.webp)

The extended FAB can be at the top of the expanded navigation rail

## Behavior

### Appearing

The extended FAB surface expands when appearing on screen using an [enter and exit](../../styles/motion/transitions/transition-patterns.md#e1c2a650-d7a4-4a6d-9025-e6b7845291ed) transition pattern.

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm23g68f9-EFAB-A_1.mp4?alt=media" aria-label="Extended FAB appearing on screen."></video>

An extended FAB expands when appearing on screen

### Expanding

The extended FAB can expand and adapt to any shape using a [container transform](../../styles/motion/transitions/transition-patterns.md) transition pattern. 

This includes a surface that is part of the app structure, or a surface that spans the entire screen.

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0e6w6vv-EFAB-B_1.mp4?alt=media" aria-label="Extended FAB adapting to various shapes."></video>

An extended FAB can expand and adapt to any shape

### Transforming

The extended FAB can transform into a FAB on scroll to temporarily take up less space on screen.

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0e6wsqu-EFAB-C.mp4?alt=media" aria-label="Extended FAB transforming into a FAB when the page is scrolled."></video>

An extended FAB can transform into a FAB

### Scrolling

The extended FAB can transform into a FAB when scrolling down, and back to an extended FAB when scrolling up.

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0e6x271-EFAB-D.mp4?alt=media" aria-label="Extended FAB transforming while scrolling."></video>

An extended FAB collapses and expands when scrolling

When the FAB switches to an extended FAB, the following transitions occur:

- The FAB shape changes
- FAB icon moves to the left
- FAB text label fades in

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm23g6lbk-EFAB-E_1.mp4?alt=media" aria-label="FAB transforming into extended FAB."></video>

FAB switches to an extended FAB

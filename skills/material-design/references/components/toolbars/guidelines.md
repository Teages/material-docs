---
title: Toolbars
slug: components/toolbars/guidelines
section: components
source: https://m3.material.io/components/toolbars/guidelines
updated: 2026-07-28T08:14:45.120Z
tab: Guidelines
description: Toolbars display frequently used actions relevant to the current page.
header_image: ../../../assets/images/9649b7c4-mrokzcly-toolbar.webp
---

# Toolbars

Toolbars display frequently used actions relevant to the current page.

[Overview](overview.md) · [Specs](specs.md) · **Guidelines** · [Accessibility](accessibility.md)

![5 toolbars of various colors, elements, and actions.](../../../assets/images/fa15bbce-m7xi1w6d-01.webp)

Toolbars can be used for a wide variety of use cases

## Usage

Use a toolbar to provide actions related to the current page. 

Toolbars can contain many actions and can scale to show more actions in larger windows.

![Vibrant toolbar at bottom of mobile screen.](../../../assets/images/9f1162b9-m0akotbi-02.webp)

A toolbar provides actions related to the current page

There are two variants of toolbars:

- **Docked toolbar** 

  <br>

  Spans the full width of the window. It’s best used for global actions that remain the same across multiple pages.

* **Floating toolbar** 

  <br>

  Floats above the body content. It’s best used for contextual actions relevant to the body content or the specific page.

The baseline **bottom app bar&#xA0;**&#x69;s no longer recommended, but is still supported.

![Docked toolbar example.](../../../assets/images/37adea8c-m0akx0bq-03.webp)

Docked toolbar shows global controls

![Floating toolbar example.](../../../assets/images/b137366b-m0akxxgm-04.webp)

Floating toolbar show controls relevant to the current page

When actions don’t fit in a toolbar, add a [menu](../menus/overview.md "Menus display a list of choices on a temporary surface.").

![Toolbar showing local navigation.](../../../assets/images/a6a661f0-m2ytl4us-05.webp)

Toolbar actions can open a menu

There are two color configurations:<br>

- **Standard** 

  <br>

  A low-emphasis color scheme best used for focusing attention on the body content.

* **Vibrant** 

  <br>

  A high-emphasis color scheme that draws attention to the controls. It can also indicate a temporary change in the page behavior, such as entering edit mode.

Consider using alternative color roles to create greater or lesser emphasis depending on the needs of the app. Experiment with different color roles to achieve different effects.

![Toolbar with low-emphasis controls.](../../../assets/images/2ccc9b0d-m0al28lo-06.webp)

Use the standard color scheme to draw focus to content outside the toolbar

![Toolbar with high-emphasis controls.](../../../assets/images/8d9de03d-m0al3avf-07.webp)

Use the vibrant color scheme to emphasize controls or actions

### Toolbars & navigation bars

The toolbar and [navigation bar](../navigation-bar/overview.md "Navigation bars let people switch between UI views on smaller devices.") are both placed at the bottom of the window, so should **not** be shown at the same time. Show the navigation bar on primary pages, and toolbars on subsequent pages with actions.

![A navigation bar shown on the main email Inbox page, and a toolbar shown when reading the email.](../../../assets/images/e7007dae-m0al4vpg-08.webp)

1. Navigation bar on a primary page
2. Toolbar on a secondary page with contextual actions

Floating toolbars can be used as tabs between related subsequent pages in the product hierarchy. 

This helps group similar pages together, and shows that the selection affects the body content underneath.

::: tip Do
![Floating toolbar with secondary navigation labels.](../../../assets/images/e08f2232-m0alklw0-09.webp)

Keep navigation distinct, and use a toolbar to display local navigation on a specific page
:::

Consider the existing app hierarchy when using a toolbar for local navigation. <br><br>Avoid redundant or confusing navigation combinations in the same view.

::: danger Don't
![Floating toolbar with secondary navigation labels displaying above a bottom navigation bar.](../../../assets/images/5136ac15-m0aln2r9-10.webp)

Don’t show a navigation bar and a toolbar with navigation controls at the same time
:::

## Anatomy

![Diagram of toolbar layouts.](../../../assets/images/e7431b02-m7xiiwbe-11.webp)

1. Container
2. Elements

### Container

The docked toolbar’s container spans the full width of the window. <br><br>Avoid applying rounded corners to the container. This can imply the container expands or changes upon interaction.

::: tip Do
![Docked toolbar with square corners.](../../../assets/images/9c22057a-m0als248-12.webp)

Use straight corners for docked toolbars
:::

::: danger Don't
![Docked toolbar with rounded corners.](../../../assets/images/1281906a-m0alr7n0-13.webp)

Avoid modifying the container shape
:::

As long as there's a minimum of 16dp padding on the leading and trailing edge, arrange controls inside however you see fit. The 32dp padding between items is just the default. <br><br>All elements need a minimum 48x48dp target area to be accessible.<br><br>Be cautious of including too many controls as it can be overwhelming.

::: danger Don't
![Docked toolbar with too many controls.](../../../assets/images/699f27d1-m0altzpa-22.webp)

Don’t overwhelm people with too many controls
:::

The floating toolbar’s container should be fully visible on screen. If more actions are needed, use an overflow menu.

::: tip Do
![Floating toolbar with overflow menu icon.](../../../assets/images/5e7a653d-m0alvr9d-14.webp)

Choose the most essential actions to show on screen by default
:::

::: danger Don't
![Floating toolbar that expands off edge of screen.](../../../assets/images/f38f31d2-m0alwqwe-15.webp)

Floating toolbars shouldn’t exceed the edge of the window or pane
:::

#### Elevation

Floating toolbars have elevation by default. <br><br>If the content beneath the toolbar is visually distinct, elevation can be removed.

![Vibrant floating toolbar that's easy to see in front of a neutral text background.](../../../assets/images/e877c7a8-m7xiazxd-17.webp)

The elevation on floating toolbars can be removed if on a visually distinct background

### Flexibility & slots

When configuring a toolbar, think of it as a container with several slots.<br><br>These slots can be populated by [buttons](../buttons/overview.md "Buttons let people take action and make choices with one tap."), [icon buttons](../icon-buttons/overview.md "Icon buttons help people take minor actions with one tap."), images, [text fields](../text-fields/overview.md "Text fields let users enter text into a UI."), or any kind of custom component.<br><br>Icon buttons provide an even hierarchy of controls. Mixing in a filled icon button can help add emphasis to a single action.

![5 toolbars with slots, and various combinations of buttons, icon buttons, filled icon buttons, and text fields.](../../../assets/images/ef01dc7b-m0aly7tp-16.webp)

Toolbars are made of slots that can contain many kinds of actions

Visually emphasizing a single action more than others is an effective way to create hierarchy and guide people to controls they use most often. Avoid emphasizing more than one action at a time.<br><br>Some common ways to add emphasis to toolbar actions include:<br>

- Use different [icon button](../icon-buttons/overview.md "Icon buttons help people take minor actions with one tap.") color styles, such as filled, tonal, and standard
- Customize the [color roles](../../styles/color/roles.md "Color roles are assigned to UI elements based on emphasis, container type, and relationship with other elements. This ensures proper contrast and usage in any color scheme.") of a single action, such as a primary or secondary palette
- Use wide and narrow icon buttons 
- Pair the toolbar with a [FAB](../floating-action-button/overview.md "Floating action buttons (FABs) help people take primary actions.")

![2 floating toolbars, 1 with a filled action button and 1 paired with a FAB.](../../../assets/images/ad473027-m0am06ae-18.webp)

Two different ways to create a high emphasis action in toolbars

::: danger Don't
![Floating toolbar with primary action and FAB.](../../../assets/images/897c80e6-m0am2tq8-19.webp)

Don’t emphasize multiple buttons with bold, primary colors, such as a button and FAB together. Emphasize one action at a time.
:::

::: danger Don't
![Floating toolbar with different control designs.](../../../assets/images/45b46a1f-m0am3wil-20.webp)

Avoid mixing too many different controls in the same toolbar. A consistent control design keeps things clear.
:::

Avoid using square icon buttons in floating toolbars. Their square shape conflicts with the fully-rounded shape of the floating toolbar container.

Square buttons can be used in the docked toolbar.

::: danger Don't
![A floating toolbar, which is rounded, with squared icon buttons inside.](../../../assets/images/0a5259fa-m7xigk3q-22.webp)

Don’t use square filled icon buttons in floating toolbars
:::

### Floating toolbar with FAB

A [FAB](../floating-action-button/overview.md "Floating action buttons (FABs) help people take primary actions.") can be placed next to a floating toolbar to present one high-priority action alongside a unified set of toolbar actions.

Use a FAB for the highest-priority action in the view, or to complement the controls.

![3 toolbars paired with FABs.](../../../assets/images/2edfdfba-m0am631l-21.webp)

Floating toolbars can be paired with FABs

## Position & orientation

Only place docked toolbars at the bottom of the window. 

If using other bottom-aligned elements, such as a navigation bar, don't use a docked toolbar.

![Docked toolbar on mobile.](../../../assets/images/8388a6dd-m0ama5z3-22.webp)

Docked toolbars are always at the bottom of the window

Floating toolbars can be horizontal or vertical. <br><br>Horizontal toolbars should have a minimum 16dp margin from the edge of the window.

![Floating toolbar on mobile.](../../../assets/images/f3f9a163-m0amca2n-23.webp)

Horizontal floating toolbars should be at least 16dp from the edge of the window

In larger breakpoints, floating toolbars can be vertical and placed on either side of the screen.

Vertical toolbars should have a minimum 24dp margin.

![Vertical floating toolbar with 24dp margin.](../../../assets/images/c8b32447-m7ximrxw-26.webp)

Maintain at least a 24dp margin for vertical toolbars

To keep vertical toolbars compact, don’t use wide icon buttons. 

Use narrow or default icon buttons instead.

::: danger Don't
![Toolbar showing local navigation.](../../../assets/images/414c0f2d-m0amgeqc-24.webp)

Using wide buttons with vertical toolbars can unnecessarily widen toolbar containers and hide other UI elements
:::

Vertical toolbars should be positioned opposite the [navigation rail](../navigation-rail/overview.md "Navigation rails let people switch between UI views on mid-sized devices.") to balance out the screen and keep actions easy to access.

When showing a navigation rail and vertical floating toolbar at once, use the centered configuration of the navigation rail.

![Large screen UI showing both a navigation rail and vertical floating toolbar.](../../../assets/images/d258a5d9-m0amkwhr-tbd.webp)

When a nav rail is visible, the floating toolbar should be vertical on the opposite edge of the window

## Adaptive design

Adaptive design allows an interface to respond or change based on context, such as the user, device, and usage. [More on adaptive design](../../foundations/layout/layout-overview/adaptive-design.md)

### Resizing

#### Docked

The docked toolbar should always span 100% of the screen width.

In [compact breakpoints](../../foundations/layout/breakpoints/compact.md "Window widths smaller than 600dp, such as a phone in portrait orientation."), elements in the toolbar should be evenly spaced.

In [medium breakpoints](../../foundations/layout/breakpoints/medium.md "Window widths from 600dp to 839dp, such as a tablet or foldable in portrait orientation.") and larger, adjust the padding between controls to create a comfortable layout. This can be achieved by: 

- Centering all elements
- Customizing to center a key action, and aligning other elements to the edges

![Docked toolbar with evenly spaced elements.](../../../assets/images/2a38645a-ma2vff01-29.webp)

Docked toolbar items should be evenly spaced in compact windows

![Docked toolbar with centered elements.](../../../assets/images/30eb4e96-ma6y2uq6-30.webp)

In medium breakpoints and larger, create a spacious layout by centering all elements

![Docked toolbar with central action and some elements pushed to the edge.](../../../assets/images/8870d7a1-ma6y2g0q-31.webp)

Align controls to the edge of the screen to make them easier to reach on tablets, and to better highlight a primary action in the middle

On web and large screens, the docked toolbar can be rounded. Dividers can be used to organize large amounts of items. Only shrink the height and use extra small buttons if vertical space is limited.

![Docked toolbar with 15 actions for text editing on large screens, organized with dividers.](../../../assets/images/56bc6f2f-mbv5jv5l-33-old.webp)

On web and other large screens, docked toolbars can be rounded and placed in different parts of the page

#### Floating

The container should only be as big as needed to hold the items inside before reaching the 16dp margin.

If there’s not enough space for all items, put them in an overflow menu in the trailing slot. As the breakpoint expands, more actions can be revealed.

The floating toolbar width can also be capped to keep it smaller and hide more elements.

::: danger Don't
![Floating toolbar in compact window with excess padding.](../../../assets/images/29bffb51-ma1lkstz-32.webp)

Don’t add extra space to a toolbar beyond its necessary items
:::

![Floating toolbar in expanded window class.](../../../assets/images/e815c832-ma1lm7ro-33-1.webp)

At larger screen sizes, the container can display more controls before hitting the 16dp margin

Vertical toolbars aren’t recommended for compact windows.<br><br>They take up a significant area of the screen and may feel visually overwhelming, especially on screens with complex layouts.

Only use them when the screen is simple or when the toolbar has a few controls.

::: warning Caution
![Vertical toolbar in a compact window.](../../../assets/images/ed4ae2e1-m7xmqa2l-34.webp)

Vertical toolbars can cover important content in compact windows
:::

### Presentation

In larger breakpoints, floating toolbars can be aligned to opposite edges of the screen so they're easy to reach and group similar actions. For example, consider placing the undo and redo actions in one toolbar, and editing controls like highlight, erase, and select in another. Stylistic differences can help emphasize each toolbar’s purpose and clarify hierarchy.

![2 toolbars, each with distinct stylistic treatment and actions.](../../../assets/images/e533d87e-m0amsqw6-29.webp)

Multiple toolbars with different stylistic treatments can create hierarchy and distinguish different kinds of actions

Don’t use multiple toolbars in compact windows. There typically isn’t enough room on screen. <br><br>Instead, use one toolbar for all actions.

::: danger Don't
![Multiple toolbars in a compact window.](../../../assets/images/07c4af3f-m7xmw01r-36.webp)

Avoid using multiple toolbars in smaller windows
:::

Actions at the trailing edge of the toolbar can collapse into an overflow menu at smaller breakpoints, and become visible again at larger sizes.

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fma1lvic4-GM3_Adaptive_ToolBar_Guidelines_37_IA_V01.mp4?alt=media" aria-label="App bar resizing to wider view."></video>

Actions at the trailing edge collapse into an overflow menu

### Right-to-left languages

In right-to-left (RTL) languages, mirror individual items that need it, like icons and text direction. If the order of actions is important, flip the order of the actions as well.

![Next button is on trailing edge for a LTR language.](../../../assets/images/8d94deee-m7xmygdb-37.webp)

In LTR languages, the **Next** button is intentionally placed on the trailing (right) edge

![Next button is now on the trailing edge, at left, for RTL language.](../../../assets/images/9df93de2-m7xmz6n4-38.webp)

In RTL languages, reverse the order so **Next** remains on the trailing edge when flipped, now on the left. Text is not translated to illustrate mirroring.

## Behavior

### Scrolling

Docked toolbars can either remain on the screen during scroll, or animate offscreen.

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm6kw6oe9-Toolbar%20GUidelines%2031a%20-%20RENDER%202x.mp4?alt=media" aria-label="Docked toolbar animating off screen."></video>

Docked toolbars can animate offscreen

Floating toolbars can remain on the screen, animate offscreen, or collapse into a single, high-emphasis action on scroll.

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm6kwfvv5-Toolbar%20Guidelines%2032a%20-%20RENDER.mp4?alt=media" aria-label="Floating toolbar animating off screen."></video>

Floating toolbars can animate off screen

On Jetpack Compose, the floating toolbar can collapse to a FAB or key action on scroll.

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm6kwpm0p-Toolbar%20Guidelines%2033a-%20RENDER%202x.mp4?alt=media" aria-label="Floating toolbar with several actions animating on scroll to hide all actions except the center one."></video>

Floating toolbars can be customized to do other actions on scroll, like collapse into a single action

Don't collapse actions and scroll at the same time.

::: danger Don't
<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm9ipmok3-GM3_Expressive_Toolbar_Guidelines_42_IA_v05.mp4?alt=media" aria-label="A toolbar collapsing to one action, and moving off screen when the page is scrolled."></video>

Toolbars shouldn't both collapse and transition off page
:::

---
title: Design for desktop
slug: foundations/desktop/layout
section: foundations
source: https://m3.material.io/foundations/desktop/layout
updated: 2026-11-16T07:26:16.407Z
tab: Layout
description: Create desktop experiences with adaptive layouts and multiple inputs
header_image: ../../../assets/images/268d31af-mwixvvcf-foundations.webp
---

# Design for desktop

Create desktop experiences with adaptive layouts and multiple inputs

[Overview](overview.md) · **Layout** · [Components](components.md) · [Interaction](interaction.md)

## Adaptive desktop layouts

Desktop apps typically open at medium or large [breakpoints](../layout/breakpoints/overview.md "Breakpoints are opinionated window sizes where a layout changes to match available space, device conventions, and ergonomics (previously window size classes).") and can expand to extra-large. The quality bar is higher because of the larger window sizes and people’s expectation for greater information density. Make sure the app makes good use of the expanded space.<br><br>Use these guidelines to scale a mobile app to a desktop layout.

### Use adaptive pane layouts

Consider using multi-column or multi-pane layouts for [medium](../layout/breakpoints/medium.md "Window widths from 600dp to 839dp, such as a tablet or foldable in portrait orientation."), [large](../layout/breakpoints/large-extra-large.md "Window widths 1200dp to 1599dp, such as desktop."), and [extra-large breakpoints](../layout/breakpoints/large-extra-large.md "Window widths 1600dp and larger, such as ultra-wide monitors.") to show more content at once.

If keeping a single pane on desktop, cap and center the content width to avoid looking like a stretched phone UI.

[More on pane layouts](../layout/scaffold/panes.md)

![A mobile app shown on desktop is capped and centered on the screen.](../../../assets/images/1bff2c0d-mvprmd1n-01.webp)

Cap and center content in single-pane layouts to avoid stretched views

### Consider navigation & usability

Start with Material canonical layouts to automatically adapt mobile layouts to fill the available space on desktop. These make app navigation simple and predictable:

- [Feed](../layout/canonical-examples/feed.md): For long scrolling pages of content
- [List-detail](../layout/canonical-examples/list-detail.md): For selecting and opening an item, like chat or email
- [Supporting pane](../layout/canonical-examples/supporting-pane.md): For showing additional tools or supporting information

[More canonical layout examples](../layout/canonical-examples/overview.md)

![A desktop app has an expanded navigation rail and a supporting pane with a list of “Lessons in this course.”](../../../assets/images/01229396-mvprmjek-02.webp)

Add columns or panes to support faster navigation and richer workflows

### Adapt components

Material components can adapt their layout across breakpoints to optimize space and support mouse and keyboard inputs.

For example, at medium and larger breakpoints, changing the [navigation bar](../../components/navigation-bar/overview.md "Navigation bars let people switch between UI views on smaller devices.") to a [navigation rail](../../components/navigation-rail/overview.md "Navigation rails let people switch between UI views on mid-sized devices.") gives more vertical space to the content.

[More on adapting components for desktop](components.md)

![A clock timer mobile UI has a navigation bar which switches to a navigation rail on a tablet.](../../../assets/images/c220704f-mvprmpsb-03_vqa.webp)

A navigation bar on mobile should adapt to a navigation rail in larger windows

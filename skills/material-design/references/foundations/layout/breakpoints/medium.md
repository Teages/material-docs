---
title: Breakpoints
slug: foundations/layout/breakpoints/medium
section: foundations
source: https://m3.material.io/foundations/layout/breakpoints/medium
updated: 2026-12-15T19:11:27.711Z
tab: Medium
description: Breakpoints ensure layouts work across a wide range of devices
header_image: ../../../../assets/images/acd43809-mrodw83s-understanding-layout.webp
---

# Breakpoints

Breakpoints ensure layouts work across a wide range of devices

[Overview](overview.md) · [Compact](compact.md) · **Medium** · [Expanded](expanded.md) · [Large & extra-large](large-extra-large.md)

Layouts for medium [breakpoints](overview.md "Breakpoints are opinionated window sizes where a layout changes to match available space, device conventions, and ergonomics (previously window size classes).") are for **screen widths from 600dp to 839dp.**

![A medium breakpoint with a video call app in full-screen mode.](../../../../assets/images/17f73f75-mp413hn4-01.webp)

Single-pane layouts can focus attention on one action or view, such as a video call

## Navigation

Place navigation components close to edges of the window where they’re easier to reach:

- Single-pane layouts: [Navigation rail](../../../components/navigation-rail/overview.md "Navigation rails let people switch between UI views on mid-sized devices.")
- Two-pane layouts: [Navigation bar](../../../components/navigation-bar/overview.md "Navigation bars let people switch between UI views on smaller devices.")

The navigation rail can be hidden in secondary destinations as long as the primary destination can still be accessed using a back button.

![The navigation area of a medium breakpoint is a vertical bar at the leading edge, beside a single pane.](../../../../assets/images/40ad24db-mp414ag3-02.webp)

1. Navigation area
2. Single pane

## Panes

### Single-pane layout  

In a medium layout, a single pane is recommended because of limited screen width.

![A single pane uses most of the space in a medium window.](../../../../assets/images/62288363-mp417y7j-03.webp)

1. A single-pane layout is recommended for medium breakpoints

### Two-pane layout

Limit use of two panes for content with lower information density, such as a settings screen.

Each pane in a two-pane layout should take up 50% of the window width. Avoid setting custom widths. A drag handle can be used to expand or collapse panes to be 100% of the window width.

![2-pane layout in a medium window. Both panes fit 50% of the window width by default.](../../../../assets/images/15dc293a-mp418umv-04.webp)

Two-pane layouts should use 50% widths for each pane by default

When adding navigation to a two-pane layout, use a navigation bar. This allows the panes to fully use the available window width.

![A navigation bar extends over 2 panes at the bottom of a medium window.](../../../../assets/images/2fda12e9-mp419dq9-05.webp)

Two-pane layout with:

1. Navigation bar

## Spacing

Medium layouts have margins of 24dp.

The spacer between panes is also 24dp.

![2 pane layout with 24dp margins and 24dp space between panes.](../../../../assets/images/93bfbeff-mp41ahko-06.webp)

Use 24dp for margins and spacer in a medium layout

## Special considerations

A medium layout will need to transition dynamically to a compact or expanded layout when:

- A foldable device is folded
- A tablet is rotated from portrait to landscape
- A product goes from full-screen to split-screen
- Multi-window mode is initiated
- A free-form window is resized

![Email app with 2 panes at a medium breakpoint.](../../../../assets/images/e0005d13-mp5kr0vt-07.webp)

Think of how a medium layout should change to a compact or expanded layout

### Reachability

For horizontal tablets and unfolded foldables, the top 25% of the screen is likely out of reach, unless the grip is adjusted. To accommodate device and hand sizes, limit the amount of interactions that are placed in the upper 25% of the screen.

![The hard-to-reach top quarter of a medium breakpoint in landscape mode.](../../../../assets/images/9d34e598-mp41cohr-08.webp)

1. Limit interactions in the upper quarter of a screen, as they can be hard to reach

Avoid placing essential interactive elements too close to the bottom edge of the screen. Some users, particularly those with larger hands, might struggle to reach this area.

Specify interactions in a layout with these ergonomic regions in mind:

1. Users can reach this area by extending their fingers, which makes it inconvenient
2. Users can reach this area comfortably
3. Reaching this area is challenging when holding the device

![The 3 ergonomic regions of a medium breakpoint.](../../../../assets/images/044225ce-mp41dv1l-09.webp)

Medium breakpoint ergonomic regions: 

1. Inconvenient
2. Comfortable
3. Challenging

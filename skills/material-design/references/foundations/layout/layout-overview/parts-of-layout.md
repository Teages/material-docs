---
title: Layout overview
slug: foundations/layout/layout-overview/parts-of-layout
section: foundations
source: https://m3.material.io/foundations/layout/layout-overview/parts-of-layout
updated: 2026-08-18T21:59:38.343Z
tab: Parts of layout
description: Layout is the visual and strategic arrangement of elements on a screen
header_image: ../../../../assets/images/acd43809-mrodw83s-understanding-layout.webp
---

# Layout overview

Layout is the visual and strategic arrangement of elements on a screen

[Overview](overview.md) · **Parts of layout** · [Adaptive design](adaptive-design.md)

## Parts of layout

### Windows

A window frames and contains an app or product.

Many systems support multi-window views, which display multiple apps at once.

[Multi-window support guide for Android](https://developer.android.com/develop/ui/compose/layouts/adaptive/support-multi-window-mode)

![Stacked windows with a single taskbar underneath.](../../../../assets/images/f7cab0f0-mp3yuwss-01.webp)

Two windows can be shown at once with a taskbar underneath

On desktop, windows can be resized and moved around freely. They should adapt to various screen sizes.

[More on adaptive design](adaptive-design.md)

![2 overlapping desktop windows.](../../../../assets/images/ed89d09c-mp3z1fl4-02.webp)

Windows can be moved around, resized, and adapt to different screen sizes

### Grids

The layout grid is the foundation for every layout. It provides a structural framework for organizing components, content, and actions.

Use the grid to:

- Group related information in columns
- Apply spacing consistently
- Create focal points for primary actions
- Align building blocks like bars, rails, and panes

[More on grids](../grids-spacing/grids.md)

![Side-by-side compact and expanded windows with different grid spacing.](../../../../assets/images/2f92c63f-mp3z8y9f-03.webp)

Column count, width, and spacing dynamically adjust to different breakpoints

## Layout scaffold

### Bars

Bars help people navigate through a product. Use bars to:

- Frame the main content
- Contain an [app bar](../../../components/app-bars/overview.md "App bars contain page navigation and information at the top of a screen.") or [navigation bar](../../../components/navigation-bar/overview.md "Navigation bars let people switch between UI views on smaller devices.")
- Span one or multiple panes  

[More on bars](../scaffold/bars.md)

![A photo app with an app bar below the safety region.](../../../../assets/images/6d3dcbe1-mp45sv4u-04.webp)

1\. App bars are placed at the top of the screen to help people navigate by providing a description of the screen and 1–2 essential actions, like search or back navigation

### Rails

Rails are the next level in layout after bars, filling the perimeter space surrounding panes, or floating above them. They contain key elements such as [navigation rails](../../../components/navigation-rail/overview.md "Navigation rails let people switch between UI views on mid-sized devices."), [toolbars](../../../components/toolbars/overview.md "Toolbars display frequently used actions relevant to the current page."), chat inputs, [FABs](../../../components/floating-action-button/overview.md "Floating action buttons (FABs) help people take primary actions."), and other primary controls.

[More on rails](../scaffold/rails.md)

![Mobile layout with a toolbar, and a desktop layout with a start-aligned navigation rail.](../../../../assets/images/d9f21b44-mp45u0ar-05.webp)

1. On mobile, the rail region can contain a toolbar
2. On desktop, the rail region can contain the navigation rail

### Panes

Just like panes of glass that make up a window in the real world, panes in Material make up most of the layout in a window.

All content must be in a pane. A layout can contain 1–3 panes of various widths, which adapt dynamically to the [breakpoint](../breakpoints/overview.md "Breakpoints are opinionated window sizes where a layout changes to match available space, device conventions, and ergonomics (previously window size classes).") (formerly window size class) and the person’s language setting. For right-to-left (RTL) languages, navigation components will be on the right.

People can navigate to or between panes. Presenting multiple panes at once can make a product more efficient and easier to use.

[More on panes](../scaffold/panes.md)

![2-pane layout on a tablet.](../../../../assets/images/9475ff31-mp46vx4x-07.webp)

1. First pane
2. Second pane

#### Containment

On most devices, panes can blend in with the background. This is called implicit grouping, and helps show relationships between panes.

Explicit grouping uses distinct colors or outlines to visually delineate content.

[More on spacing to group content](../grids-spacing/spacing.md#e7e6d1ac-031a-4757-afcf-b223f23654ea)

![2 panes in an email app, with the same color as the background.](../../../../assets/images/0f3537e1-mp46z833-08.webp)

In multiple-pane layouts, use color to show emphasis and close spacing to group related content

In spatial environments, panes use a container color to separate them from the passthrough or virtual environment.

![2-pane layout in a spatialized environment, with a virtual reality background.](../../../../assets/images/bf7934b6-mp472v90-08.webp)

Use contrast between panes and the background to create a spatial effect in XR

### Drag handles

Drag handles can be used to resize panes in a layout. They can:

- Adjust the width of flexible panes
- Fully collapse and expand fixed panes to quickly switch between a single and two-pane layout

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmp4771l5-GM3_Applaying%20Layout_Understanding_Part_11_IA_v01.mp4?alt=media" aria-label="A drag handle is used to collapse a two-pane layout into a single-pane layout."></video>

Drag handles can adjust pane size in a list-detail layout

### Rulers

Rulers are a set of global alignment lines. They help to align elements across all layers of the layout.

[How to implement rulers in Compose](https://developer.android.com/reference/kotlin/androidx/compose/ui/layout/Ruler)

![A 2-pane email in box, with rulers.](../../../../assets/images/e7ce75cf-mp47dohx-10.webp)

Rulers ensure global alignment across a product, keeping margins and placement consistent

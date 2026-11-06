---
title: XR components
slug: foundations/xr/components/toolbars
section: foundations
source: https://m3.material.io/foundations/xr/components/toolbars
updated: 2026-07-17T07:32:25.430Z
tab: Toolbars
description: Learn how Material 3 Expressive components adapt to extended reality devices
header_image: ../../../../assets/images/d24f9b3f-mrombasj-hero-image.webp
---

# XR components

Learn how Material 3 Expressive components adapt to extended reality devices

[Overview](overview.md) · [App bars](app-bars.md) · [Dialogs](dialogs.md) · [Nav bar](nav-bar.md) · [Nav rail](nav-rail.md) · **Toolbars**

::: info Note
XR guidelines are primarily intended for designers. Find what’s implemented in code in the [design kit](https://www.figma.com/community/file/1035203688168086460).
:::

Extended reality (XR) interfaces have special design requirements, like showing apps in 3D space. Material has an XR toolbar with custom specs and guidance. Read [XR developer documentation](https://developer.android.com/design/ui/xr/guides/foundations) for more details.

## Variants

There is one toolbar [orbiter](https://developer.android.com/design/ui/xr/guides/spatial-ui#orbiters "Orbiters are floating elements that control the content within spatial panels."). It closely aligns with the [floating toolbar](../../../components/toolbars/overview.md "Floating toolbars float on top of page content and can provide contextual, dynamic actions."). It can be configured to be horizontal or vertical. [Go to XR toolbar API reference](https://developer.android.com/reference/kotlin/androidx/xr/compose/material3/package-summary#HorizontalFloatingToolbar\(kotlin.Boolean,androidx.compose.ui.Modifier,androidx.compose.material3.FloatingToolbarColors,androidx.compose.foundation.layout.PaddingValues,androidx.compose.material3.FloatingToolbarScrollBehavior,kotlin.Function1,kotlin.Function1,kotlin.Function1\))

![Horizontal and vertical toolbar orbiters.](../../../../assets/images/fe425aa0-mp5sscqe-01-1p.webp)

1. Horizontal floating toolbar
2. Vertical floating toolbar

## Anatomy

![2 elements of a toolbar orbiter: container and placed components.](../../../../assets/images/e26487d6-mp5stimq-02-1p.webp)

1. Container
2. Placed components

## Color & elevation

XR uses color to communicate the elevation of UI elements and orbiters. With [spatial elevation](https://developer.android.com/design/ui/xr/guides/spatial-ui#spatial-elevation), the toolbar displays above the [spatial panel](https://developer.android.com/design/ui/xr/guides/spatial-ui#spatial-panels "In Android XR, a spatial panel is a container for UI elements, interactive components, and immersive content.") on the Z-axis. Elevated toolbars can use any of these color options:

![4 versions of toolbar elevation color strategy.](../../../../assets/images/3eb4bbb6-mp5sum97-03-1p.webp)

1. Surface container
2. Surface container high
3. Surface container highest
4. Tertiary container

## Measurements

![Diagram with measurements for toolbar orbiters.](../../../../assets/images/3fad40b1-mp5svaqo-04-1p.webp)

Measurements for toolbar orbiters

![Diagram with 12dp padding for toolbar orbiters.](../../../../assets/images/79586d6b-mp5sw649-05-1p.webp)

Padding for toolbar orbiters

## Usage

A toolbar can appear in an [orbiter](https://developer.android.com/design/ui/xr/guides/spatial-ui#orbiters "Orbiters are floating elements that control the content within spatial panels.") for a more immersive experience. Currently, this spatial capability is only available in [full space](https://developer.android.com/design/ui/xr/guides/foundations#modes "Full space is Android XR’s immersive mode and supports spatial components."). In [home space](https://developer.android.com/design/ui/xr/guides/foundations#modes "Home space is compatible with mobile and large screen apps, but doesn’t support spatial components."), use a regular toolbar on the same plane as the body content to mimic a 2D experience.

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmoxe8vd0-toolbars-xr-06%20(1).mp4?alt=media" aria-label="Animation showing a toolbar changing from 2D to 3D."></video>

A toolbar’s behavior and placement changes from a 2D to a 3D experience

## Behavior

### Local context (recommended)

When placed in local context, the toolbar orbiter is centered at the bottom of the spatial panel it controls. 

It repositions in response to layout or content changes.

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmp0wl8ix-toolbars-xr-07.mp4?alt=media" aria-label="A toolbar orbiter placed in local context."></video>

In most cases, toolbars should be placed in local context. The orbiter is centered and anchored to the bottom of the panel it controls.

### Global context

When placed in global context, the toolbar orbiter is centered at the bottom of the app. 

It stays anchored to the app during layout or content changes. 

<br>

::: warning Caution
<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmp0woole-toolbars-xr-08.mp4?alt=media" aria-label="A toolbar orbiter placed in global context."></video>

In global context, toolbar orbiters are centered and anchored to the bottom of the app. This use case is less common, as toolbars usually contain actions that control a specific panel.
:::

### Expand & collapse

Toolbar orbiters with more than five items can expand and collapse to reveal or hide additional content.

When a toolbar orbiter expands, it stays within the bounds of the adjacent spatial panel.

Alternatively, more complex toolbars can be split into multiple toolbars.

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmp0wrkvj-toolbars-xr-09.mp4?alt=media" aria-label="A spatial panel with a Google document has a toolbar orbiter that expands from 5 to 10 items."></video>

Toolbar orbiters can expand to reveal additional content, but should stay within the bounds of the adjacent spatial panel

### Additional toolbars

In some cases, full space apps can have more than one toolbar orbiter, placed in either global or local context.

::: warning Caution
<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmp0wtnt4-toolbars-xr-10.mp4?alt=media" aria-label="An app switches between 1 and 2 toolbar orbiters."></video>

Limit the use of multiple toolbars to rare cases when additional spatialization improves usability
:::

## Placement

### Offset & inset positioning

In full space, a toolbar orbiter can be positioned adjacent to or overlap a spatial panel.

::: tip Do
![Toolbar orbiter with offset positioning.](../../../../assets/images/84c824a6-moxer5rt-11-do.webp)

The recommended toolbar orbiter position from the spatial panel is: 

- Offset by 20dp or 
- Inset by 12dp

<br>

<br>
:::

::: danger Don't
![Toolbar orbiter with inset positioning above 12dp that obstructs content on the spatial panel.](../../../../assets/images/67ffeef5-moxetpx5-12-don-t.webp)

To prevent content obstruction, don’t overlap the toolbar orbiter and spatial panel above 12dp
:::

### Horizontal alignment

::: tip Do
![A horizontal toolbar orbiter placed within the bounds of its spatial panel.](../../../../assets/images/7cceac83-moxewjln-13-do.webp)

Always align the toolbar orbiter within the horizontal bounds of nearby spatial panels
:::

::: danger Don't
![A horizontal toolbar orbiter that extends beyond the width of its spatial panel.](../../../../assets/images/6e3d1bfc-moxeyben-14-don-t.webp)

The toolbar orbiter shouldn’t exceed the width of adjacent spatial panels
:::

### Vertical alignment

::: tip Do
![A vertical toolbar orbiter placed within the bounds of its spatial panel.](../../../../assets/images/095b14e7-moxf0mbw-15-do.webp)

Always align the toolbar orbiter within the vertical bounds of nearby spatial panels
:::

::: danger Don't
![A vertical toolbar orbiter that extends beyond the height of its spatial panel.](../../../../assets/images/91bcebcb-memfyo8f-16-don-t.webp)

The toolbar orbiter shouldn’t exceed the height of adjacent spatial panels
:::

### Spatial panel alignment

By default, toolbar orbiters are center-aligned to the spatial panel. Their placement can be adjusted to accommodate specific user needs, such as improved ergonomics or [right-to-left (RTL) languages](../../layout/bidirectionality-rtl.md).

![Toolbar orbiter alignment options in relation to spatial panels.](../../../../assets/images/82bbc0c1-memfvpq3-17.webp)

Depending on the configuration (horizontal or vertical) of the toolbar orbiter, it can align to the center, left, right, top, or bottom of a spatial panel

Avoid placing a vertical toolbar orbiter between spatial panels. <br><br>This negatively affects the interface structure and can make it difficult to find.

::: danger Don't
![A vertical toolbar orbiter is placed between 2 spatial panels.](../../../../assets/images/288c1912-memfx943-18-don-t.webp)

Don't place a vertical toolbar orbiter between spatial panels
:::

## Accessibility considerations

[XR accessibility](../design/accessibility.md) guidelines are still evolving. XR toolbars should follow applicable Material [toolbar accessibility standards](../../../components/toolbars/accessibility.md).

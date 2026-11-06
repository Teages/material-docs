---
title: Design for immersive XR
slug: foundations/xr/design/layout
section: foundations
source: https://m3.material.io/foundations/xr/design/layout
updated: 2026-07-17T07:32:25.090Z
tab: Layout
description: Resources and guidance for immersive extended reality (XR) devices
header_image: ../../../../assets/images/d24f9b3f-mrombasj-hero-image.webp
---

# Design for immersive XR

Resources and guidance for immersive extended reality (XR) devices

[Overview](overview.md) · [Interaction](interaction.md) · **Layout** · [Accessibility](accessibility.md)

In XR, a layout extends beyond the screen into the physical world. Spatial panels, 3D models, and an immersive environment can be arranged anywhere on an infinite canvas.

Unlike mobile layouts which are constrained by screen edges, XR layouts must account for:

- Depth on the Z-axis
- Viewing distance
- A person's field of view

[More on Android XR layouts](https://developer.android.com/design/ui/xr/guides/spatial-ui)

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmowquax6-XR%20Headsets.mp4?alt=media" aria-label="A video of a family plays against an immersive, mountainous background."></video>

An XR headset display can fully occlude the real world. This allows for complete immersion, with the physical environment replaced by a virtual one.

## XR layout basics

The fundamental building block of an Android XR app is the spatial panel. Panels serve as containers for UI elements and can be spatially elevated alongside [orbiters](https://developer.android.com/design/ui/xr/guides/spatial-ui#orbiters "Orbiters are floating elements that control the content within spatial panels."), 3D models, and environments.

::: info Note
Spatial panels are available in [full space](https://developer.android.com/design/ui/xr/guides/foundations#modes "Full space is Android XR’s immersive mode and supports spatial components.") only. They aren't currently available in [home space](https://developer.android.com/design/ui/xr/guides/foundations#modes "Home space is compatible with mobile and large screen apps, but doesn’t support spatial components.").
:::

### Spatial panels

In full space, [spatial panels](https://developer.android.com/design/ui/xr/guides/spatial-ui#spatial-panels "In Android XR, a spatial panel is a container for UI elements, interactive components, and immersive content.") are flexible canvases that can contain UI elements, media, and spatial video.

They often serve as the anchor for 3D models and orbiters.

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmowrcjbe-developer.android.com_hero%20(2).mp4?alt=media" aria-label="An XR app with 1 large spatial panel, and 3 orbiters with UI elements and photos."></video>

Navigation UI can float in orbiters outside of a spatial panel

#### Size & position

Full space supports panel placement in both passthrough and virtual environments.

By default, spatial panels launch:

- Size: 1024x720dp
- 1.75 meters away from a person
- With 32dp rounded corners

In full space, panels have no minimum size. The maximum panel size is 2560x1800dp.<br><br>When people switch from full space to home space, spatial panels usually stay in the same predictable position.

![A visualization of a spatial panel 1.75 meters from a person.](../../../../assets/images/11e03861-mowrftn5-03-option-b.webp)

At a 1.75 meter launch distance, a spatial panel's size is 1024x720dp

![A diagram of a person looking at a spatial panel 5 degrees below eye level.](../../../../assets/images/694c7f8d-mowrhano-04.webp)

Place the panel's vertical center 5° below eye level to maximize comfort

![An XR panel in the center 41 degrees of a person’s field of view.](../../../../assets/images/c161888f-mowrjlzr-05.webp)

Place primary content in the center 41° of a person’s field of view

#### Adaptive design

Spatial panels dynamically scale based on their distance from a person.

Material 3 components use [adaptive design](../../layout/layout-overview/adaptive-design.md) to ensure content automatically scales and reflows to remain legible and comfortable at any distance or angle.

To avoid system UI conflicts, stay within default movement limits:

- Minimum depth: 0.75 meter
- Maximum depth: 5 meters

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmowrrhdk-spatial-ui-scale.mp4?alt=media" aria-label="A person uses a 1 arm gesture to make an XR UI larger. The size dynamically scales in relation to the person."></video>

A person can scale a spatial panel up or down so it's large enough to see clearly, no matter the distance. When they move the panel, Android XR automatically scales its size.

#### Grouping panels

In [full space](https://developer.android.com/design/ui/xr/guides/foundations#modes "Full space is Android XR’s immersive mode and supports spatial components."), an app can be broken up into multiple spatial panels, arranged in a flat, curved, or arbitrary layout.

![3 spatial panels in a flat, straight line in front of a person.](../../../../assets/images/14dd2f38-mowrvz0k-07.webp)

Flat layout: Panels are arranged in a straight line. Best for comparing information side by side.

![3 spatial panels curved around a person.](../../../../assets/images/5f0fcdaf-mowrwm48-08.webp)

Curved layout: Panels curve around the person. Best for immersive media or wide-format dashboards.

![3 spatial panels, each in a unique position, angle, and size.](../../../../assets/images/2ee490cf-mows5o73-09.webp)

Arbitrary layout: Panels are placed freely in space. Best for multi-tasking.

### Orbiters

An [orbiter](https://developer.android.com/design/ui/xr/guides/spatial-ui#orbiters "Orbiters are floating elements that control the content within spatial panels.") is a floating element that accompanies a spatial panel.

Use orbiters for navigation UI that needs to stay accessible without obscuring the main content.

Material [XR components](../components/overview.md) automatically adapt into orbiters.

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmows9uwa-navrail_proto_2x_01%20(1).mp4?alt=media" aria-label="A nav rail appears as an orbiter to the left of an XR email app."></video>

A navigation rail transforms into an orbiter in XR to give the UI more space

### Spatial elevation & depth

Use the Z-axis to create volumetric UI. Unlike 2D elevation which uses shadows, volumetric UI uses actual depth.

- [Spatial elevation](https://developer.android.com/design/ui/xr/guides/spatial-ui#spatial-elevation) can create hierarchy, bring active elements forward, and push background elements back
- Layering can separate UI layers physically. For example, a scrim can float several centimeters behind a dialog box.

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmowuw75p-Spatialize_Components_8%20(1).mp4?alt=media" aria-label="A dialog switches from 2D to 3D, using spatial elevation."></video>

A dialog using spatial elevation in Android XR

## Behavior

### Anchoring

In [passthrough](https://developer.android.com/design/ui/xr/guides/foundations#give-users), layouts can interact with the physical world: 

- World-locked: Panels stay in a specific spot in the room, like a music player anchored to a table 
- Head-locked: Avoid locking UI directly to the person's head view, as it can feel jarring. Instead, use a lazy follow behavior where the UI gently drifts to catch up with the person's movement.

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmowv0qt4-spatial-ui-anchor.mp4?alt=media" aria-label="A person uses a 1 arm gesture to anchor a spatial panel to a physical desk."></video>

In passthrough, a spatial panel can be attached to a specific location in the real world, such as a table

### Color contrast & dimming

When using standard **surface** [tokens](../../design-tokens/overview.md "Design tokens are the building blocks of all UI elements. The same tokens are used in designs, tools, and code."), panels automatically handle contrast: 

- Passthrough: If the physical room is bright, the system dims the background to ensure the UI remains legible 
- Virtual environments: Panels adapt to the lighting of the virtual world

[More on XR colors](https://developer.android.com/design/ui/xr/guides/visual-design#colors)

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmowv8jsw-Dimming%20(1).mp4?alt=media" aria-label="An XR video of a family at the dinner table. The dimming setting adjusts from an opaque virtual background to passthrough."></video>

Use bright, high-contrast colors to ensure the UI stands out against different backgrounds

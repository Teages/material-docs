---
title: Grids & spacing
slug: foundations/layout/grids-spacing/density
section: foundations
source: https://m3.material.io/foundations/layout/grids-spacing/density
updated: 2026-12-14T16:57:21.448Z
tab: Density
description: Grids and spacing organize content and actions for any layout
header_image: ../../../../assets/images/acd43809-mrodw83s-understanding-layout.webp
---

# Grids & spacing

Grids and spacing organize content and actions for any layout

[Overview](overview.md) · [Grids](grids.md) · [Spacing](spacing.md) · **Density**

- Information density is the consideration of the amount of information visible on the screen
- The default target size should be at least 48x48 CSS pixels
- People can change density as long as the density controls are accessible
- Apply density thoughtfully; not every layout needs it
- Layout and component scaling (component adaptation or component density) can allow people to scan, view, or compare more information at once

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmp5c4fqq-m6fec25z-GM3-Components-Density-2-v03.mp4?alt=media" aria-label="A website design with a denser arrangement of text and graphics."></video>

Information density can change based on context and preference

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmp5c5sj5-m6fedlg1-GM3-Components-Density-1-v02.mp4?alt=media" aria-label="5 components scaling with multiple size examples."></video>

Consider whether components should scale

**Information density**

- Information density can be achieved through layout and design decisions without using component scaling
- Some people may not benefit from increased density

**Component scaling**

- Components can adapt and change dimensions to help people scan, view, or compare different amounts of information
- Don't apply component scaling by default if it would result in a target below 48x48 CSS pixels

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmp5but2k-m6feg3jn-GM3-Components-Density-3-v02.mp4?alt=media" aria-label="An email app with “Appearance settings” open to change information density between cozy, comfortable, and compact."></video>

Information density and component scaling can be used together to provide more information and additional user control

## Information density

Information density refers to the amount of content (such as text, images, or videos) in a given space.

A layout’s spacing dimensions, including margins, spacers, and padding, can change to increase or decrease its information density. High density layouts are useful when people need to scan, view, or compare a lot of information, such as in a data table. Increasing the layout density of lists, tables, and long forms makes more content available on-screen.

Consider density settings in the context of a device. Although a person may prefer a denser layout for desktop, they may not for mobile. Density shouldn’t automatically change across [breakpoints](../breakpoints/overview.md "Breakpoints are opinionated window sizes where a layout changes to match available space, device conventions, and ergonomics (previously window size classes).") or orientation unless a person changes it.

::: tip Do
![2 layouts: 1 with low density and 1 with high density.](../../../../assets/images/24b6daf9-mp5bjd4j-03.webp)

Consider using higher density information design when people need to scan lots of information
:::

![News website on desktop displaying a high information density.](../../../../assets/images/51ee2bf1-mp5bh69d-04.webp)

Consider the amount and priority of information on-screen. Higher density can be useful for data-rich products where people expect to scan lots of information quickly. Examples: News, financial portals, dashboards

![News website on desktop displaying a low information density.](../../../../assets/images/584a59dc-mp5bi6cs-05.webp)

Lower density can be better for sites prioritizing aesthetics, a focused message, less information, or easier navigation

## Component scaling

The component density scale controls the internal spacing of individual components.

The density scale is numbered, starting at 0 for a component’s default density. The scale moves to negative numbers (-1, -2, -3) as space decreases, creating higher density.

Higher density is typically applied by decreasing the top and bottom padding or overall height by 4dp.

![3 buttons with densities of 0, -1, -2.](../../../../assets/images/83b70e7a-mp5b9chq-07.webp)

Apply component density based on the needs and layout of a design

Center the grouped element within the component container.

Text size shouldn’t change as the container size scales.

![Text field showing 20dp between label and input](../../../../assets/images/6c7d4fb0-mp5b68d4-08.webp)

The measurement between the label and input is 20dp

![Parent container showing label above input.](../../../../assets/images/2d0407ab-mp5b7f5f-09.webp)

The label and input are centered within their parent container

::: danger Don't
![Dropdown menu with high density items and selectable space height of 38dp.](../../../../assets/images/0b010420-mp5b2pqp-10-dont.webp)

Don’t increase density in UIs that involve focused tasks, such as selecting from a menu. It reduces usability by limiting selectable space.
:::

::: danger Don't
![Single-line snackbar with high density.](../../../../assets/images/0ef318c6-mp5b47ji-11-dont.webp)

Don't increase the density in components that alert a person of changes, such as snackbars or dialogs
:::

### Avoid applying component scaling by default

People should be able to **opt in** to dense layouts and components.

To ensure density settings can be easily reverted, settings interactions must use default target sizes (48x48 CSS pixels).  

Don't scale layouts below 48x48dp by default.

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmxnic7lk-Gm3%20-%20Layout%20-%20Density%20-%20IA%20-v02.mp4?alt=media" aria-label="A density menu with large, medium, and small options to customize the screen layout of a table on desktop."></video>

People can opt in to dense layouts in settings

## Targets

Dense components can be less accessible because interactive elements are smaller, so use caution when increasing information density.

::: warning Caution
![Selectable target of only 40dp.](../../../../assets/images/13730669-mp58kiob-13-caution.webp)

Use caution when applying component scaling where selectable targets will be reduced to less than 48x48dp. Only apply density where it provides a better experience.
:::

Use caution when applying density to interaction targets. Accessible targets should retain a minimum of 48x48dp, even if the visual element, such as an icon, is smaller.

![Settings button icon is 24x24dp, but has interaction target of 48x48dp.](../../../../assets/images/7143824a-mp58gdij-14.webp)

The target should remain 48x48dp, even if the icon is smaller

![Button with height of 36dp and interaction target of 48dp.](../../../../assets/images/b2c126c4-mp58i79t-15.webp)

The interaction target of a common button can be larger, as long as it meets the 48x48dp minimum size

## Pixel density

Pixel density is the number of pixels per inch. High-density screens have more pixels per inch than low-density ones. Elements with the same pixel dimensions appear larger on low-density screens and smaller on high-density screens.

To calculate pixel density:

Pixel density = Screen width (or height) in pixels / Screen width (or height) in inches

![Magnified UI element showing a high number of pixels in the focus area.](../../../../assets/images/32ea37ae-mp586kzq-16.webp)

High-density elements have more pixels per inch

![Magnified UI element showing a low number of pixels in the focus area.](../../../../assets/images/6ba72329-mp587qzn-17.webp)

Low-density elements have fewer pixels per inch

### Density-independent pixels

Density-independent pixels, written as dp, are flexible units that scale to have uniform dimensions on any screen. They provide a flexible way to accommodate a design across devices. The Material design system uses density-independent pixels to display elements consistently on screens with different densities.

A dp is equal to one physical pixel on a screen with a density of 160.

To calculate dp:<br>dp = (width in pixels \* 160) / screen density

![Screen with grid representing a low number of pixels.](../../../../assets/images/b21cbbaf-mp57upl7-18.webp)

Low-density screen displayed with density independence

![Screen with grid representing a high number of pixels.](../../../../assets/images/27e2ded7-mp57w9fy-19.webp)

High-density screen displayed with density independence

| Screen physical width | Screen density | Screen width in pixels | Screen width in dps |
| --------------------- | -------------- | ---------------------- | ------------------- |
| 1.5 in                | 120            | 180 px                 | 240dp               |
| 1.5 in                | 160            | 240 px                 | 240dp               |
| 1.5 in                | 240            | 360 px                 | 240dp               |

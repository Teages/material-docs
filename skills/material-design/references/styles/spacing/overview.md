---
title: Spacing
slug: styles/spacing/overview
section: styles
source: https://m3.material.io/styles/spacing/overview
updated: 2026-07-17T05:30:14.238Z
tab: Overview
description: Spacing is the distance around and between component and layout elements
header_image: ../../../assets/images/8d52b9aa-mroeb49a-spacing.webp
---

# Spacing

Spacing is the distance around and between component and layout elements

**Overview** · [Applying spacing](applying-spacing.md) · [Tokens](tokens.md)

![Spacing](../../../assets/images/8d52b9aa-mroeb49a-spacing.webp)

- Apply spacing tokens to the margins, padding, and gaps of a component, UI element, or layout
- Adapt spacing to different values based on context, like mobile vs desktop, or density settings
- The spacing system is measured on an 8dp scale, where **space100 = 8dp**
- Spacing is applied to the flow of elements (horizontal, vertical), or in relation to the elements (leading, trailing, top, bottom, gap)
- [More details on grid & spacing design principles](../../foundations/layout/grids-spacing/overview.md)

![Bottom padding of small and large buttons is space200 and space400. Leading padding is space300 and space600.](../../../assets/images/d04b03f6-mp45pjnu-01.webp)

Spacing should adapt to component size, layout, form factor, and other contexts

## Availability & resources

| Type           | Resource                    | Status      |
| -------------- | --------------------------- | ----------- |
| Implementation | Android Views (MDC-Android) | Unavailable |
| Implementation | Jetpack Compose             | Available   |
| Implementation | Web                         | Unavailable |
| Implementation |                             |             |

## Spacing units

Spacing units follow an 8dp scale. Rather than defining every value, Material only defines the most recommended spacing unit values on the scale. The system can be extended to add more spacing units and patterns as needed. [More on spacing tokens](tokens.md)

![A spacing scale shows 2, 4, 6, and 8 at the bottom range and 48, 56, 64, and 72 at the top of the range.](../../../assets/images/1ff48007-mp46hu30-02.webp)

Spacing units are are created as a multiplier from the baseline unit of 8dp, which is space100

### Component layouts

In **components**, spacing units define the padding and gaps between individual elements of a component, such as text, icons, and controls.

![Padding and gaps applied to a mobile layout and 2 components.](../../../assets/images/2b9fbc92-mp46iygv-03.webp)

Spacing concepts for components:

1. Vertical padding (top & bottom)
2. Vertical gap
3. Horizontal padding (leading & trailing)
4. Horizontal gap

### Page layouts

In **layouts**, spacing units standardize the overall composition of the page, like where text, UI elements, and components go.<br><br>Layouts use:

- [Panes](../../foundations/layout/layout-overview/parts-of-layout.md#667b32c0-56e2-4fc2-a618-4066c79a894e "Panes are layout containers that house other components and elements within a single app. A pane can be: fixed, flexible, floating, or semi permanent."), [spacers](../../foundations/layout/grids-spacing/spacing.md "A spacer is the space between two panes. If panes can be resized, the spacer contains a drag handle."), and margins to structure the page
- Padding and gaps to organize content within the panes.

![Padding and gaps applied to a mobile layout and 2 components.](../../../assets/images/f293eb2c-mp46qg1t-04.webp)

Spacing concepts for layouts:

1. Margin
2. Top padding
3. Horizontal padding (leading & trailing)
4. Spacer (gap)
5. Vertical gap

## Parts of spacing

Spacing has three categories: **padding**, **gaps**, and **margins**.

- Padding: Space inside an element
- Gap: Space between elements in a grid or container
- Margins: Space outside an element

The position of the spacing can be **vertical**, **top**, **bottom**, **horizontal**, **leading**, or **trailing**.

- **Leading** and **trailing** edges swap sides in right-to-left (RTL) languages. [More on RTL layout design](../../foundations/layout/bidirectionality-rtl.md)

For example, the [search](../../components/search/specs.md) container has:

- 8dp vertical padding
- 8dp horizontal gaps
- 24dp horizontal margins (12dp when focused)

![Default search spacing.](../../../assets/images/4b8680b9-mp46u5o7-05.webp)

Search horizontal margins are 24dp by default to ensure accurate placement from the screen edge

![Active search spacing.](../../../assets/images/b8613536-mp46ujx2-06.webp)

Search margins change to 12dp when focused, while the container padding and horizontal gaps remain the same

### Padding

Padding is the spacing inside an element. It adds a buffer from the container edge to the content, like text and icons.

![Examples of each possible padding value.](../../../assets/images/8fbe1be1-mpcmizsr-07.webp)

Padding can be horizontal or vertical, or on a specific edge: leading, trailing, top, or bottom

### Gaps

Gaps are the spaces between elements in a grid or container. Horizontal gaps are between side-by-side elements, and vertical gaps are between stacked elements.

Use a **horizontal gap** and **vertical gap** for simple components where gaps are always the same size.

Complex components with many different gaps should define them by the elements on each side, like an **icon-label gap.**

![Examples of each possible gap value.](../../../assets/images/e0570fb4-mp46wxwi-08.webp)

Gaps can be horizontal, vertical, or defined by the elements around it

### Margins

Margins are the spacing outside an element. They add a buffer between the element and the parent container or screen edge.

**Use padding & gaps before using margins:**

- Material rarely uses margins in components; padding and gaps tend to apply spacing in a more uniform way
- Only use margins to apply further spacing beyond the parent container’s padding, or in layouts

![Examples of each possible margin value.](../../../assets/images/3979f2b3-mp46ywq1-09.webp)

Margins can be horizontal or vertical, or on a specific edge: leading, trailing, top, or bottom

::: tip Do
![Button with uniform container horizontal padding.](../../../assets/images/6e509e53-mp46yjrr-10.webp)

Define padding and gaps on the parent container to organize all elements inside
:::

::: danger Don't
![Button icon with different leading and trailing margin values.](../../../assets/images/3a8c6683-mp46z9b3-11.webp)

Avoid defining margins on child elements as they usually aren’t uniform, and require more tokens
:::

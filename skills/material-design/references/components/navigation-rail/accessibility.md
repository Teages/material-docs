---
title: Navigation rail
slug: components/navigation-rail/accessibility
section: components
source: https://m3.material.io/components/navigation-rail/accessibility
updated: 2026-07-24T07:30:32.348Z
tab: Accessibility
description: Navigation rails let people switch between UI views on mid-sized devices. They can contain 3-7 destinations plus an optional FAB.
header_image: ../../../assets/images/8152bf64-mrols341-nav-rail.webp
---

# Navigation rail

Navigation rails let people switch between UI views on mid-sized devices. They can contain 3-7 destinations plus an optional FAB.

[Overview](overview.md) · [Specs](specs.md) · [Guidelines](guidelines.md) · **Accessibility**

## Use cases

People should be able to do the following using the assistive technology:

- Navigate between navigation destinations
- Select a particular navigation destination from a set
- Get appropriate feedback based on input type

## Interaction & style

When a navigation item is tapped, the active indicator appears, providing the following feedback to the user that it is selected:

- A ripple passes through the indicator
- The icon switches from outlined to filled
- The icon and text change color

When hovered, the hover state appears, providing a visual cue that the destination is interactive.

![Colorful, purple navigation rail shown collapsed and expanded.](../../../assets/images/77771a84-m0guemtv-01-static.webp)

Touch: Tap

![Tap indicator on a collapsed nav rail.](../../../assets/images/c58cd7cb-m0guep9g-02-static.webp)

Cursor: Hover, Click

The target area for expanded navigation rails spans the full width of the container, even though the active indicator visually hugs the content.

![Touch indicator on a nav rail.](../../../assets/images/92504da3-m0gud02c-03-static.webp)

Touch: Tap

Use a filled icon for the active destination and outlined icons for inactive destinations.<br><br>Active and inactive icon colors need sufficient contrast against the container.<br>

::: tip Do
![Navigation rail with filled element.](../../../assets/images/a943e743-m0fut28q-04.webp)

Use the default color scheme to ensure proper contrast and emphasis on the active destination
:::

::: danger Don't
![Nav rail with multiple navigation destinations and multi-colored contrast.](../../../assets/images/8de69287-m0fut791-05.webp)

Don’t use more than two colors for destinations or low-contrast colors in the navigation rail. This will make distinguishing active items difficult.
:::

If an icon doesn’t have a filled style, use the semibold icon weight instead.

![Icon button with semibold weight, without filled options.](../../../assets/images/1998a511-m2kvazns-09.webp)

An icon with no filled option should use the semibold weight when active

### Text scaling and truncation

When someone sets their device to show a larger text size, the navigation rail items should grow vertically to accommodate larger labels while retaining the default padding. It’s okay for scaled text to wrap in navigation items.

To remain accessible, ensure the full label is always visible on-screen at up to 2x text sizing. Beyond this size, text can truncate.

![Nav rail with text scaled to 1.5x size. All labels are on one line.](../../../assets/images/6d4c251a-m36brxfu-04.webp)

Text scaled to 1.5 size

![Nav rail with text scaled to 2x size. Some labels wrap to two lines.](../../../assets/images/df34153d-m36bs1jw-05.webp)

Text scaled to 2x size

### Initial focus

Initial focus lands directly on the first interactive item, whether it’s the menu, the FAB, or the first navigation item.<br><br>From the FAB or menu, **Tab** brings the person to the navigation items. **Tab** or **Arrows** then navigate between items.

![Arrows help people move between pages.](../../../assets/images/9c8fa22d-m0futkj8-07.webp)

Use arrows to move between navigation items

![Space/enter help people choose a navigation destination.](../../../assets/images/ac25e24d-m0futowb-08.webp)

Use space/enter to activate the focused navigation item

### Visual indicators

Icons give the dominant cue of the navigation state. Use a filled icon for the selected destination to contrast with outlined icons for the non-selected destinations.

::: tip Do
![Nav bar with an active, filled icon button.](../../../assets/images/a943e743-m0fut28q-04.webp)

Use a filled icon variant on the selected navigation item to differentiate from inactive navigation items
:::

::: danger Don't
![Selected navigation item without filled icon style.](../../../assets/images/8aed740f-m0fv1bxc-10.webp)

Avoid using the same unfilled icon style for both selected and unselected items because it lacks important visual feedback cue
:::

## Keyboard navigation

| Keys          | Actions                               |
| ------------- | ------------------------------------- |
| Tab / Arrows  | Navigate between interactive elements |
| Space / Enter | Selects an interactive element        |

## Labeling elements

The accessibility label for a navigation item is typically the same as the adjacent text label.<br><br>When the visible UI text is ambiguous, accessibility labels need to be more descriptive. For example, a navigation item visibly labeled **Recent** would benefit from additional information in its accessibility label to clarify the destination's intent.<br><br>Note: On Android Views (MDC-Android), a more descriptive accessibility label is not available and the role is not announced.

![“Maps” is both the icon label text and the accessibility label.](../../../assets/images/66c987be-m0fuvxlx-11.webp)

While the visible label text reads **Recent**, the accessibility label for this switch clarifies its function: **Recent images**

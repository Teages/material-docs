---
title: Selection
slug: foundations/interaction/selection
section: foundations
source: https://m3.material.io/foundations/interaction/selection
updated: 2026-11-30T22:14:35.585Z
description: Selection is how people interact with UI elements or choose which items to act on
header_image: ../../../assets/images/5ed4705d-mrodtmx2-gestures.webp
---

# Selection

Selection is how people interact with UI elements or choose which items to act on

![Selection](../../../assets/images/5ed4705d-mrodtmx2-gestures.webp)

- Selection is shown through changes to surface color or other visible elements
- An entire component can be selected, or just certain parts in a component
- Selection can be performed via tap, cursor, keyboard, or voice

## Resources

| Type   | Link                                                | Status    |
| ------ | --------------------------------------------------- | --------- |
| Design | [Design Kit (Figma)](https://goo.gle/m3-design-kit) | Available |

## Selection indicators

Selections are displayed using a check mark icon, a checkbox component, a change in surface color, or a combination.

Selections are inherited by the following components: 

- Cards
- Checkboxes
- Chips
- Data tables
- Icon buttons
- List items
- Menu items
- Pickers
- Radio buttons
- Segmented buttons
- Sliders
- Switch

![Seven types of selected components.](../../../assets/images/285de812-mx3te90b-01.webp)

Selected components:

1. Segmented buttons
2. Chips
3. List items 
4. Checkboxes
5. Radio buttons 
6. Switch
7. Slider

The following components use an active indicator to represent which item is currently selected:

- Navigation bar
- Navigation drawer
- Navigation rail
- Tabs

The color and shape of the active indicator varies between components. In these components, only one item should be selected at a time.

![Tabs and navigation drawer with one destination item selected. Selection is identified with an active indicator.](../../../assets/images/42aa6bf5-mx3tfixw-02.webp)

Selected components with active indicators:

1. Tab
2. Expanded navigation rail

## Types of selection

### Touch

On touch devices, select items using:

- Long press touch or two-finger touch
- Selection shortcut, if available, such as tapping an avatar

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwvoyebi-GM3-Foundations-Interaction-Selection-Guidelines-1-v01.mp4?alt=media" aria-label="Touch used to select 3 list items one after another."></video>

Items in a list selected via touch

### Entering & exiting selection mode

To select an item and enter selection mode, long press the item or use a shortcut, such as tapping the item’s avatar. To select additional items, tap each of them.

To exit a selection mode, tap each selected item until they’re unselected, or tap an action on the toolbar.

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwvozn9v-GM3-Foundations-Interaction-Selection-Guidelines-2-v02.mp4?alt=media" aria-label="List items are tapped to select and unselect them."></video>

Entering and exiting selection mode

### Larger selections

To select multiple items simultaneously, long press and drag across items. Don’t use this gesture combination if it's already in use to pick up and move items, like cards.

::: tip Do
<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwvp1iai-GM3-Foundations-Interaction-Selection-Guidelines-3-v01.mp4?alt=media" aria-label="Long press and drag used to select multiple images in a photo feed."></video>

**Long press** and **drag** can be used together to select items in batches
:::

::: danger Don't
<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwvp2p5n-GM3-Foundations-Interaction-Selection-Guidelines-4-v01.mp4?alt=media" aria-label="Long press and drag combination used to move cards, but can’t be used to batch select items while in use."></video>

If the **long press** and **drag** combination is already in use to pick up and move components, like cards, then the combined gesture can’t also be used for selecting items in batches
:::

### Click

On desktop, checkboxes are always visible when selection is the primary activity. When selection is secondary, checkboxes (or other indicators) are displayed:

- As a single checkbox for that item on hover
- For all items after one item is selected

To make a selection, hover over an item to reveal a checkbox. The checkbox can then be clicked.

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0b935j3-GM3-Foundations-Interaction-Selection-Guidelines-5-v01.mp4?alt=media" aria-label="Checkboxes being selected and unselected."></video>

Checkboxes are visible by default in this table because selection is a primary activity

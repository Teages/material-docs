---
title: Design for desktop
slug: foundations/desktop/interaction
section: foundations
source: https://m3.material.io/foundations/desktop/interaction
updated: 2026-11-16T07:26:16.407Z
tab: Interaction
description: Create desktop experiences with adaptive layouts and multiple inputs
header_image: ../../../assets/images/268d31af-mwixvvcf-foundations.webp
---

# Design for desktop

Create desktop experiences with adaptive layouts and multiple inputs

[Overview](overview.md) · [Layout](layout.md) · [Components](components.md) · **Interaction**

## Support desktop interactions & inputs

People navigate desktop apps using touch, pointer devices, and physical keyboards. To make sure interactions like drag and drop, zoom, and refresh work across inputs:

- Provide single-click controls
- Support keyboard shortcuts
- Show clear hover and focus states

## Drag & drop

Drag and drop allows people to quickly move or copy files, text, [cards](../../components/cards/overview.md "Cards display content and actions about a single subject."), [list](../../components/lists/overview.md "Lists are continuous, vertical indexes of text and images.") items, or [input chips](../../components/chips/overview.md "Input chips represent discrete pieces of information entered by a user, such as Gmail contacts or filter options within a search field.").

### Provide clear visual feedback

Use Material [states](../interaction/states/overview.md "States show the interaction status of a component or UI element.") to give clear feedback throughout a drag-and-drop interaction:

- When dragging starts, apply the [dragged state](../interaction/states/applying-states.md#c97582c4-5fef-42ce-9c34-71f8dcc5b8ad "A dragged state communicates when a user presses and moves an element.") and [elevation](../../styles/elevation/overview.md "Elevation is the distance between two surfaces on the z-axis.") to create depth and focus
- Make the dragged item translucent so drop targets are visible beneath it
- Highlight valid drop targets with a border or insertion point when an item hovers above them

All drag-and-drop actions should include a single-click alternative, like a + [icon button](../../components/icon-buttons/overview.md "Icon buttons help people take minor actions with one tap.") that opens a [menu](../../components/menus/overview.md "Menus display a list of choices on a temporary surface.") to upload an image without dragging.

![Laptop with photo and chat apps open. A hand cursor drags a semi-transparent photo tile into the chat attachment field.](../../../assets/images/9879b3f9-mvps4r9t-01_vqa.webp)

Represent dragged items with translucent images to keep drop targets visible

### Show clear error states

Display a prohibitive cursor symbol when hovering over invalid drop targets.

If an item is dropped where the action can't be completed, it should return to its original location or visually dissolve.

![A cursor with a red blocked badge drags a photo tile over a read-only pane in a desktop photo app.](../../../assets/images/aad54069-mvps8nfj-02.webp)

Display a prohibitive cursor symbol over invalid drop targets

### Make pointer dragging instant

Pointer dragging should be instantaneous, unlike touch interactions that often require a long press.

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmvjutkyl-GM3%20-%20Desktop%20-%20Interaction%20-%20Pointer%20efficientcy%20-%20IA%20-v05.mp4?alt=media" aria-label="On a laptop, a clock app time is dragged and dropped instantly into a new location, compared to a long press on mobile."></video>

Pointer drag interactions should be performed instantly

## Zooming & panning

Support zooming and panning across pointer, keyboard, and touch inputs so people can efficiently navigate large-scale content.

### Provide multiple ways to zoom

On desktop, people should be able to zoom with keyboard shortcuts, scroll actions, and touch gestures:

- Zoom-first content: Scroll to zoom in and out on a map
- Pan-first content: Hold **Control** or **Cmd** while scrolling a canvas
- Single-pointer control: Include dedicated + and - icon buttons
- Touchpads: Support a two-finger pinch-to-zoom gesture

![Satellite map window with a location card, and trailing zoom + and - icon buttons.](../../../assets/images/ae1315e4-mvps8wx6-04.webp)

Include dedicated **+** and **-** buttons as an accessible single-pointer zoom alternative

### Adapt panning interactions

For zoom-first content, people should be able to pan by clicking and dragging with a mouse or touchpad once zoomed in.

For pan-first content, people should be able to pan by:

- Scrolling vertically, or holding **Shift** and scrolling horizontally
- Swiping with two fingers on a touchpad

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmvjv5650-GM3%20-%20Desktop%20-%20Interaction%20-%20Panning%20-%20IA%20-v02.mp4?alt=media" aria-label="Satellite map window showing a pointer over alpine terrain. The map is zoomed in then pans."></video>

People should be able to swipe, scroll, or click and drag to pan zoomed-in content

## Secondary actions

To save screen space and reduce visual complexity on desktop, consider hiding secondary actions and revealing them only when necessary.

### Use context menus

A [context menu](../../components/menus/overview.md "Context menus provide actions for a specific element, like an image or highlighted text, and usually open with a secondary click.") helps people maintain focus in the main window during element-specific tasks, like copy and paste.

Context menus should open with a secondary click, a long press, or an overflow icon button.

![Satellite map window showing a floating menu of 6 actions beside the pointer and a trailing location card.](../../../assets/images/5f47d266-mvps9gug-06.webp)

Context menus open with a secondary click, a long press, or an overflow icon

### Reveal actions on hover

Secondary actions can also appear when a cursor or stylus hovers over an area.

Don’t use hover as the only way to access these actions.

![On a satellite map, a hand cursor hovers over Tremorgio Lake to reveal a location card with a "Save to atlas" button.](../../../assets/images/9408bd56-mvps9nla-07.webp)

Secondary actions can appear on hover

## Making multiple selections

Multi-select helps people complete bulk actions.

On desktop, people can use the following pointer and keyboard interactions to select multiple items:

- Select one-by-one: **Control** + click. or **Cmd** + click (Mac)
- Select a range: **Shift** + click
- Select a group: Click + drag
- Select all: **Control** + A, or **Cmd** + A (Mac)

![Desktop journal app with 3 items selected.](../../../assets/images/887c98e9-mvps9ueq-08.webp)

People can select multiple items using **Shift** + click

## Refreshing

When designing a refresh action, make sure to consider all input types.

On desktop, people can refresh a page by pressing **Control** + R, or **Cmd** + R on Mac.

Include a dedicated button so people using non-touch pointer devices or assistive technologies can refresh content with a single click.

![Browser window showing a course page with a selected reload icon in the search bar.](../../../assets/images/604128c2-mvpsa34l-09.webp)

Include a dedicated button for people to refresh content

---
title: Bottom sheets
slug: components/bottom-sheets/accessibility
section: components
source: https://m3.material.io/components/bottom-sheets/accessibility
updated: 2026-07-28T07:45:12.661Z
tab: Accessibility
description: Bottom sheets are surfaces containing supplementary content, anchored to the bottom of the screen.
header_image: ../../../assets/images/6c46e006-mrolk9tf-bottom-sheet.webp
---

# Bottom sheets

Bottom sheets are surfaces containing supplementary content, anchored to the bottom of the screen.

[Overview](overview.md) · [Specs](specs.md) · [Guidelines](guidelines.md) · **Accessibility**

## Use cases

Users should be able to:

- Resize bottom sheets without having to rely on touch gestures

## Interaction & style

### Touch target area

The top 48dp portion of the bottom sheet is interactive when user-initiated resizing is available and the drag handle is present.

![Touch target area of a bottom sheet.](../../../assets/images/a25c998c-lvp8g5p9-1.webp)

To ensure touch target accessibility, the top portion of a bottom sheet can be reserved for resize interactions

### Initial focus

The optional drag handle can be [focused](../../foundations/interaction/states/applying-states.md#bc6d6853-48ef-490e-8076-448e89e69f0f "A focused state communicates when a user has highlighted an element, using an input method such as a keyboard or voice.") in the tab order and interacted with using non-touch inputs, such as keyboard or [switch](../switch/overview.md "Switches toggle the state of an item on or off.") controls.

![Focus on the drag handle of a bottom sheet.](../../../assets/images/f4c91f72-lvp8gmd5-bottom-sheet-focus.webp)

Visible focus shown on the drag handle affordance

### Dragging

Include a single-pointer alternative for any action that can be completed by dragging.

Drag handles should cycle the bottom sheet through available heights when selected. If a drag handle can’t be used, add a button to do this action.

![Bottom sheet with focused drag handle at lower preset height.](../../../assets/images/830c9035-m33eulyj-20.webp)

Interacting with the drag handle can quickly move a bottom sheet through preset heights

![Bottom sheet with drag handle at higher preset height.](../../../assets/images/1de2bb51-m33euvu0-21.webp)

A bottom sheet can automatically resize to another height after interacting with the drag handle

## Keyboard navigation

| Keys          | Actions                           |
| ------------- | --------------------------------- |
| Tab           | Focus lands on drag handle        |
| Space / Enter | Toggles between available heights |

## Labeling

Label only the drag handle. The [accessibility](../../foundations/overview/principles.md "Accessible design makes products usable for people with all kinds of abilities.") role for the drag handle is “button.”

![Labeled drag handle with role of button.](../../../assets/images/c68edaf8-m4bunmcg-2.webp)

Label the drag handle

---
title: Bottom sheets
slug: components/bottom-sheets/accessibility
section: components
source: https://m3.material.io/components/bottom-sheets/accessibility
updated: 2026-12-03T19:30:55.621Z
tab: Accessibility
description: Bottom sheets are surfaces containing supplementary content, anchored to the bottom of the screen.
header_image: ../../../assets/images/6c46e006-mrolk9tf-bottom-sheet.webp
---

# Bottom sheets

Bottom sheets are surfaces containing supplementary content, anchored to the bottom of the screen.

[Overview](overview.md) · [Specs](specs.md) · [Guidelines](guidelines.md) · **Accessibility**

## Use cases

People should be able to:

- Resize bottom sheets without having to rely on touch gestures

## Interaction & style

### Touch target area

The top 48dp portion of the bottom sheet is interactive when user-initiated resizing is available and the drag handle is present.

![Touch target area of a bottom sheet.](../../../assets/images/0c60bf48-mx7vtxmx-01.webp)

To ensure touch target accessibility, the top portion of a bottom sheet can be reserved for resize interactions

### Initial focus

The optional drag handle can be [focused](../../foundations/interaction/states/applying-states.md#bc6d6853-48ef-490e-8076-448e89e69f0f "A focused state communicates when a user has highlighted an element, using an input method such as a keyboard or voice.") in the tab order and interacted with using non-touch inputs, such as keyboard or switch controls.

![Focus on the drag handle of a bottom sheet.](../../../assets/images/72445a77-mx7vult6-02.webp)

Visible focus shown on the drag handle affordance

### Dragging

Include a single-pointer alternative for any action that can be completed by dragging.<br><br>Drag handles should cycle the bottom sheet through available heights when selected. If a drag handle can’t be used, add a [button](../buttons/overview.md "Buttons let people take action and make choices with one tap.") to do this action.

![Bottom sheet with focused drag handle at lower preset height.](../../../assets/images/fb4d38cd-mx7vxsqn-03.webp)

Interacting with the drag handle can quickly move a bottom sheet through preset heights

![Bottom sheet with drag handle at higher preset height.](../../../assets/images/779361b1-mx7vy19u-04.webp)

A bottom sheet can automatically resize to another height after interacting with the drag handle

## Keyboard navigation

| Keys                                       | Actions                           |
| ------------------------------------------ | --------------------------------- |
| Tab                                        | Focus lands on drag handle        |
| **Space&#x20;**&#x6F;&#x72;**&#x20;Enter** | Toggles between available heights |

## Labeling

Label only the drag handle. The [accessibility](../../foundations/overview/principles.md "Accessible design makes products usable for people with all kinds of abilities.") role for the drag handle is **button**.

![Labeled drag handle with role of button.](../../../assets/images/6495e001-mx7w0oln-05.webp)

Label the drag handle

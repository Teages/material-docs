---
title: Cards
slug: components/cards/accessibility
section: components
source: https://m3.material.io/components/cards/accessibility
updated: 2026-07-24T06:14:10.548Z
tab: Accessibility
description: Cards display content and actions about a single subject.
header_image: ../../../assets/images/e6cac4be-mrol77ga-card.webp
---

# Cards

Cards display content and actions about a single subject.

[Overview](overview.md) · [Specs](specs.md) · [Guidelines](guidelines.md) · **Accessibility**

## Use cases

People should be able to do the following using assistive technology:

- Navigate to a card and the elements within a card 
- Get appropriate feedback based on input type documented under [Interaction & style](#ce764d54-6b59-42db-807f-b3cb370eecdb)

<a id="ce764d54-6b59-42db-807f-b3cb370eecdb"></a>

## Interaction & style

A card can be a non-actionable container that holds actions like [buttons](../buttons/overview.md "Buttons let people take action and make choices with one tap.") and links, or it can be directly actionable without any buttons or links. This is to avoid stacking actionable elements. An action shouldn’t be placed on an actionable surface.

![2 possible card interaction behaviors.](../../../assets/images/fe6a59e5-lwuobzmz-1.webp)

1. Non-actionable card with buttons
2. Directly actionable card with no buttons

### Touch

When a user taps on a directly actionable card, a touch ripple appears across the card, indicating feedback. 

Non-actionable cards don’t ripple.

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwuonrmp-GM3-Components-Cards-Accessibility-1-v01%203.21.14%E2%80%AFPM.mp4?alt=media" aria-label="Ripple effect created when tapping on a card."></video>

Touch: Tap

### Dragging and dismissing

To meet Material's accessibility standards, any dragging and swiping interactions need a single-pointer alternative, like selecting the same actions from a menu.<br><br>For example, tapping a card, or pressing and holding, should open a menu to change its position in a list. That menu could also contain an action to delete the card.

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fm3%2Fimages%2Fm6gok77f-Components-Cards-Accessibility-1-v01%20(1).mp4?alt=media" aria-label="A list of cards has its order reshuffled using a single-pointer option."></video>

Use containers like bottom sheets or menus to show single-pointer options

It isn’t recommended to place menus on top of the card on the draggable state. If doing so is necessary, ensure that the interaction can be completed.

::: warning Caution
![A menu over a card that doesn't totally obscure the card.](../../../assets/images/177cffb9-m4ivybyo-3-a.webp)

Ensure that the menu doesn't cover the card
:::

### Cursor

When a directly actionable card is hovered, the [hover state](../../foundations/interaction/states/applying-states.md#bf01ead3-12e0-4077-98d1-05927d284c35 "A hover state communicates when a user has placed a cursor above an interactive element.") provides a visual cue to the person that the element is interactive. Non-actionable cards don’t have a hover state.

When a directly actionable card is clicked, a ripple appears, providing feedback.

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwuoolew-GM3-Components-Cards-Accessibility-2-v01%203.24.03%E2%80%AFPM.mp4?alt=media" aria-label="Hover state and touch ripple effect of a card."></video>

Cursor: Hover, Click

### Keyboard

A focus indicator appears around actionable elements when tabbing through cards. This provides a visual cue to a person that the destination is now [focused](../../foundations/interaction/states/applying-states.md#bfc1624f-6bcc-4306-b0c1-425e2d8a1bf9 "A focused state communicates when a user has highlighted an element, using an input method such as a keyboard or voice.") and an action can be taken.

A person can **Tab** to navigate between actionable elements of the cards. If the cards are non-actionable, **Tab** navigates directly to the actionable [buttons](../buttons/overview.md "Buttons let people take action and make choices with one tap.") or links within the cards.

When engaging with a focused actionable card or element using the **Space** or **Enter** key, an action is performed or a secondary action is available, such as a [menu](../menus/overview.md "Menus display a list of choices on a temporary surface.").

Within the menu, a person is able to **Arrow** through the menu items, **Space** or **Enter** to select an item, or **Tab** to exit.

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwuop9fg-GM3-Components-Cards-Accessibility-3-v01.mp4?alt=media" aria-label="Navigating cards with a keyboard."></video>

Keyboard: Tab, Arrows

## Focus

All interactive elements of cards need a tab stop so they can be [focused](../../foundations/interaction/states/applying-states.md#bfc1624f-6bcc-4306-b0c1-425e2d8a1bf9 "A focused state communicates when a user has highlighted an element, using an input method such as a keyboard or voice."). Directly actionable cards are tab stops.

For non-actionable cards, the card itself is not a tab stop. However, every actionable element in the card is a tab stop so they’re all visited before focus navigates to the next card.

![The focus areas of a card with interactive elements.](../../../assets/images/d6b04dd4-lwuodgu3-5.webp)

Use **T**__ab__ to navigate through all buttons in a card

<br>

<br>

![Cards forming a list on mobile and cards forming a gallery on tablet.](../../../assets/images/7dbc993f-lwuoeob6-6.webp)

Card layouts can change on different devices

## Keyboard navigation

| Keys                   | Actions                                                                                                                                                                                     |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Tab**                | Move to the next actionable element<br><br>**Directly actionable cards:** Move to next card container<br>**Non-actionable cards with actionable elements:** Move to next actionable element |
| **Space** or **Enter** | Confirm action                                                                                                                                                                              |

<br>

## Labeling elements

The informative contents of a card are verbalized when navigating to them using a screen reader. If an image in a card is purely decorative, hide it from screen readers. All actionable elements must receive both screen reader and keyboard focus.

Directly actionable cards can have the **button** or **link** role, depending on how they’re used. 

Non-actionable cards are purely containers, so they don’t need a role.

<br>

![Card elements annotated in the order that a screen reader tabs through them.](../../../assets/images/f44838e0-mk6jw3io-09.webp)

Non-actionable card elements are navigable, focused in order, and verbalized when in focus. In this example, the order is:

1. Heading
2. Image
3. Body text
4. Primary button
5. Secondary button

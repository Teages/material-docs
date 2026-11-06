---
title: Tooltips
slug: components/tooltips/accessibility
section: components
source: https://m3.material.io/components/tooltips/accessibility
updated: 2026-07-17T07:03:02.412Z
tab: Accessibility
description: Tooltips display brief labels or messages. Tooltips are informative, specific, and action-oriented text labels that provide contextual support
header_image: ../../../assets/images/85dcf0fb-mrokvaf6-tooltips.webp
---

# Tooltips

Tooltips display brief labels or messages. Tooltips are informative, specific, and action-oriented text labels that provide contextual support

[Overview](overview.md) · [Specs](specs.md) · [Guidelines](guidelines.md) · **Accessibility**

## Use cases

People should be able to do the following using assistive technology:

- Receive a tooltip message
- Activate a tooltip with a keyboard or switch input

## Interaction & style

Plain and rich tooltips without required actions should remain on screen long enough for people to receive the information without disrupting their existing flow or task.

::: tip Do
<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm1i00uln-lwj9io0m-GM3-Components-ToolTips-Guidelines-1-v01.mp4?alt=media" aria-label="A cursor hovers over an icon that identifies it as a star, which remains after moving away."></video>

Plain tooltips should remain on the screen temporarily after the cursor moves away
:::

Tooltips can appear when an actionable element, like a button or navigation rail, is hovered or focused. However, this tooltip shouldn’t hide crucial information.

Rich tooltips can also appear by selecting an element instead of hovering or focusing on it.

![A cursor hovers over a favorite button producing text about finding this item later in favorites.](../../../assets/images/63d919cc-me6ru5uh-02.webp)

Tooltips can appear on hover or focus to explain actions

![An information button in a selected state produces text about finding this item later in favorites.](../../../assets/images/f31fc572-me6ruf33-03.webp)

Rich tooltips can appear when an element is selected

## Focus order

Tooltip containers should not block important information or prevent a person from completing an action. 

Focus order within the rich tooltip moves top to bottom between interactive elements. 

Avoid trapping screen reader and keyboard focus on rich tooltips.

People should be able to move linearly through the rest of the page.

![Different elements of a rich tooltip are given a focus order, moving from parent element to inline link to text button.](../../../assets/images/72ad326f-mjha0vdq-04.webp)

1. Parent element
2. Inline link
3. Text button

## Keyboard navigation

| **Keys**               |             **Actions**             |
| ---------------------- | :---------------------------------: |
| **Tab**                | Focus lands on button, if available |
| **Space** or **Enter** |    Activates the focused element    |

## Labeling elements

Tooltips should have the **Tooltip** role, or similar. 

Label all elements in the tooltip according to their own accessibility guidance.

![A rich and plain tooltip with all elements matched to accessibility labels.](../../../assets/images/bbe58384-me6ry9ry-05.webp)

The tooltip container should have the **Tooltip** role

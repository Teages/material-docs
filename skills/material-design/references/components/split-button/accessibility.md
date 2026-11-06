---
title: Split buttons
slug: components/split-button/accessibility
section: components
source: https://m3.material.io/components/split-button/accessibility
updated: 2026-09-08T09:29:46.314Z
tab: Accessibility
description: Split buttons combine a primary action with a secondary action in a single component.
header_image: ../../../assets/images/46f7ba45-mrol53tq-split-buttons.webp
---

# Split buttons

Split buttons combine a primary action with a secondary action in a single component.

[Overview](overview.md) · [Specs](specs.md) · [Guidelines](guidelines.md) · **Accessibility**

## Use cases

People should be able to do the following using assistive technology:

- Navigate to each button and interact with them
- Navigate to any element opened by the trailing button
- Understand the current selection state of the button

## Interaction & style

Each button in the split button needs a minimum target area of 48x48dp. Extra small and small split buttons are shorter than 48dp, so the target areas around them need to be at least 48dp tall.

![Diagram showing extra small and small split buttons with visible 48x48dp target areas.](../../../assets/images/717ad1e4-m0dpv69h-1.webp)

Target areas should be at least 48x48dp <br>

1. Extra small
2. Small

## Initial focus

Focus should land on the leading button then move to the trailing button. This can depend on the operating system’s settings.

![Focus on the leading button and trailing button for both LTR and RTL languages.](../../../assets/images/bff7e529-mtsg0v46-02.webp)

1. Left to right
2. Right to left

## Keyboard navigation

| Keys           | Actions                  |
| -------------- | ------------------------ |
| Tab            | Navigate between buttons |
| Space or enter | Activate focused button  |

## Labeling elements

The accessibility label for the leading button is the same as buttons.

![“Watch later” is both the button label text and the accessibility label.](../../../assets/images/8a14e0a1-m0dq2sfs-3.webp)

Leading buttons should have the same labels as common buttons

The trailing icon button should have an extra state or similar label indicating that the menu is expanded or collapsed.<br><br>Label the button to clearly indicate that there are more options. The label of the secondary button should indicate that it provides additional choices related to the action of the main button. For instance, if the main button says "Watch later," the secondary button should be something like "More watch options."<br><br>Label the opened menu according to the [menu accessibility guidance](../menus/accessibility.md).

![Collapsed state indicated for the trailing button.](../../../assets/images/21efb8b1-m0dq40tg-4.webp)

Trailing buttons should communicate the state of the menu and that more options are available

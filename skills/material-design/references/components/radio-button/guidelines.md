---
title: Radio button
slug: components/radio-button/guidelines
section: components
source: https://m3.material.io/components/radio-button/guidelines
updated: 2026-08-04T10:48:45.543Z
tab: Guidelines
description: Radio buttons allow users to select one option from a set.
header_image: ../../../assets/images/4f5493ed-mrolqz3g-radio-button.webp
---

# Radio button

Radio buttons allow users to select one option from a set.

[Overview](overview.md) · [Specs](specs.md) · **Guidelines** · [Accessibility](accessibility.md)

![1 radio button is selected from a list of 4 radio buttons of different ringtones.](../../../assets/images/7c3f0732-mc92xj30-01.webp)

Radio buttons

## Usage

Radio buttons are the recommended way to allow users to make a single [selection](../../foundations/interaction/selection.md "Selection lets users choose specific items to act on.") from a list of options. 

Only one radio button can be selected at a time.

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmcelfjb2-GM3_Radio-button_Guidelines_02_IA_v01.mp4?alt=media" aria-label="1 of 3 languages is chosen using radio buttons. Selecting a language deselects the previous 1."></video>

Radio buttons should always be accompanied by clear inline labels

Use radio buttons to:

- Select a single option from a set
- Expose all available options

![2 radio buttons are used for allowing or turning off notifications. 2 checkboxes are used for microphone and location access.](../../../assets/images/1032755f-mc93t2tz-03.webp)

Radio buttons are single-select, unlike checkboxes which are multi-select

::: tip Do
![Filter page with 4 sort by options as radio buttons. Relevance is selected.](../../../assets/images/87d519e7-mc93whon-04-do.webp)

Use radio buttons when only one option can be selected from a list
:::

::: tip Do
![Meal options page with the Additions item selected, along with 4 nested checkboxes for selecting various toppings. All checkboxes are selected.](../../../assets/images/6018afa0-mc93wr1q-05-do.webp)

Use checkboxes when multiple options can be selected from a list
:::

Avoid nesting radio buttons or using radio buttons to select multiple options.

::: danger Don't
![Selected radio button with 2 nested radio buttons.](../../../assets/images/148b5e6d-mc93ykkg-06_dont.webp)

Don’t nest radio buttons
:::

::: danger Don't
![2 radio buttons selected at once from a list of 3 buttons.](../../../assets/images/a023ed29-mc93z4ss-07_dont.webp)

Don’t allow radio buttons to select multiple options
:::

### Alternate selection controls

Radio buttons are one of several [selection](../../foundations/interaction/selection.md "Selection lets users choose specific items to act on.") controls, which allow people to make choices such as selecting options or switching settings on or off.

[Switches](../switch/overview.md "Switches toggle the state of an item on or off.") and [checkboxes](../checkbox/overview.md "Checkboxes let users select one or more items from a list, or turn an item on or off.") are alternative selection controls that can be used to change settings or preferences.

![A selected and unselected switch.](../../../assets/images/62bc970b-mc942yik-08.webp)

Switches

![An unselected and selected checkbox.](../../../assets/images/87f214ca-mc942but-09.webp)

Checkboxes

Use radio buttons when there are five or fewer options.

Consider using a drop-down [menu](../menus/overview.md "Menus display a list of choices on a temporary surface.") instead of radio buttons when it’s important to save space on a screen. However, drop-down menus require additional steps for a person, both in the number of clicks and cognitive effort.

::: tip Do
![A filter UI with 1 radio button selected from a list of 3 buttons.](../../../assets/images/ce8f2d76-mc944w0k-10-do.webp)

Use radio buttons when there are five or fewer options
:::

::: tip Do
![A dropdown menu with a list of 4 options.](../../../assets/images/0323a2d3-mc945hgt-11-do.webp)

Consider using a drop-down menu instead of radio buttons when space is constrained
:::

## Anatomy

![3 elements of a radio button.](../../../assets/images/be418ea9-mg0z4md9-12.webp)

1. Selected icon
2. Adjacent label text
3. Unselected icon

### Adjacent label text

Always pair radio buttons with an adjacent label describing what the radio button selects.

Because only one radio button can be selected at a time, each choice must have its own label.

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmcelh3zd-GM3_Radio-button_Guidelines_13_IA_v01.mp4?alt=media" aria-label="Checkout page with 2 radio buttons for home and office addresses. The labels are &quot;Home&quot; and &quot;Office.&quot;"></video>

Radio button always need label text

## Placement

Radio buttons are often arranged in stacked [layouts](../../foundations/layout/layout-overview/overview.md "Layout is the visual arrangement of elements on the screen.").

![Settings page with 3 stacked radio buttons for selecting a language.](../../../assets/images/1b8dc466-mc949gf8-14.webp)

Radio buttons should be vertically listed and have one option always selected.

<br>

::: tip Do
![3 radio buttons with 1 option selected.](../../../assets/images/609b62b3-mc94bpsi-16_do.webp)

Radio buttons should always have one option pre-selected
:::

::: warning Caution
![2 radio buttons side by side with 1 option selected.](../../../assets/images/5a74016c-lwg86p38-16_caution.webp)

Avoid using horizontal radio button lists
:::

## Behavior

A radio button is successfully selected when a person clicks or taps either the radio button icon or the label.

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmcelja73-GM3_Radio-button_Guidelines_17_IA_v01.mp4?alt=media" aria-label="Selecting the radio button for dark theme instantly changes the screen to dark theme."></video>

Radio buttons should take effect immediately, unless they're in a dialog or page that needs to be saved

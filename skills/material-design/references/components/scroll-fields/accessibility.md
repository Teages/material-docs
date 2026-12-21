---
title: Scroll fields
slug: components/scroll-fields/accessibility
section: components
source: https://m3.material.io/components/scroll-fields/accessibility
updated: 2026-11-17T22:18:50.735Z
tab: Accessibility
description: Scroll fields select different units of measurement
header_image: ../../../assets/images/a872af55-mwbr0x5f-scroll-field.webp
---

# Scroll fields

Scroll fields select different units of measurement

[Overview](overview.md) · [Specs](specs.md) · [Guidelines](guidelines.md) · **Accessibility**

## Use cases

People should be able to use assistive technology to:

- Select or enter values and units of measurement
- Enter measurement selection manually using input fields

## Interaction & style

### Include both swipe & text input options

Any scroll field needs a way to also input text with a keyboard, like a [toggle button](../icon-buttons/overview.md "Toggle buttons can be selected and unselected.") next to the scroll fields, or a separate [text field](../text-fields/overview.md "Text fields let users enter text into a UI.").

Material's [scroll time picker](../time-pickers/overview.md "The scroll time picker is a compact way to select time.") has a built-in button that toggles to an [input time picker](../time-pickers/overview.md "Input time pickers allow people to set a time using a keyboard. This option is accessible from any mobile time picker interface via the keyboard icon."). Consider using a similar pattern.

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmuguspn0-GM3%20-%20Scroll%20Field%20-%20Guidelines%2011%20-%20IA%20-%20v01.mp4?alt=media" aria-label="The keyboard toggle on a scroll field activates input mode and allows direct entry of liters."></video>

Scroll fields are always paired with an input toggle in time pickers to allow text input

### Targets

Targets for inactive values need to maintain a minimum height of 48dp, which stretches outside the container by default.

![Diagram showing scroll field’s tap targets.](../../../assets/images/55d8f9c7-mugql74i-02.webp)

All inactive values present should have a minimum 48dp height

## Keyboard navigation

| Keys                   | Actions                                              |
| ---------------------- | ---------------------------------------------------- |
| **Tab**                | Focus lands on scroll field                          |
| **Space** or **Enter** | Activates the scroll field                           |
| **Up** / **Down**      | Selects option above or below in scroll field’s list |

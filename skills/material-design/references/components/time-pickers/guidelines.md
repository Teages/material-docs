---
title: Time pickers
slug: components/time-pickers/guidelines
section: components
source: https://m3.material.io/components/time-pickers/guidelines
updated: 2026-11-23T18:36:53.462Z
tab: Guidelines
description: "Time pickers help users select and set a specific time. There are two types of time pickers: dial and input."
header_image: ../../../assets/images/6a357959-mwbqx8uz-time-pickers.webp
---

# Time pickers

Time pickers help users select and set a specific time. There are two types of time pickers: dial and input.

[Overview](overview.md) · [Specs](specs.md) · **Guidelines** · [Accessibility](accessibility.md)

![Full-scale presentation of three time picker variants: scroll, input, and dial.](../../../assets/images/aff60db5-murj5247-01.webp)

Use the time picker that best complements the available space and existing interaction patterns:

1. Scroll time picker
2. Input time picker
3. Dial input picker

## Usage

Time pickers are used to enter a specific time value, usually hours and minutes. They can be placed inline with other content, on surfaces like [bottom sheets](../bottom-sheets/overview.md "Bottom sheets show secondary content anchored to the bottom of the screen."), [side sheets](../side-sheets/overview.md "Side sheets show secondary content anchored to the side of the screen."), [menus](../menus/overview.md "Menus display a list of choices on a temporary surface."), or in modal [dialogs](../dialogs/overview.md "Dialogs provide important prompts in a user flow."). Whenever possible, place time pickers inline so surrounding content remains visible.

Time pickers can be used for a wide range of use cases, like:

- Setting an alarm
- Scheduling a meeting
- Choosing a time range

There are three time pickers: **scroll**, **input**, and **dial**.

![Scroll time picker setting an alert with an option for recurring alert and additional fields for day of week and AM or PM.](../../../assets/images/00bbc7f3-mukwm4vp-02.webp)

A scroll time picker can be used inline to set an alert

### Scroll time picker

The scroll time picker is a compact way to select time. It’s best placed inline with other content, but can also be used on surfaces like a sheet, menu, or modal dialog.

Use **scroll** time pickers instead of **dial** pickers when you want people to see surrounding content.

**Scroll** time pickers can toggle to **input** time pickers.

![Scroll time picker for a 12-hour clock, with AM/PM selector visible.](../../../assets/images/55ac01c5-mukwr3dh-03-vqa.webp)

A scroll time picker for a 12-hour clock, with AM/PM selector visible

### Input time picker

The input time picker uses keyboard entry to input time. Similar to scroll time picker, it can be used inline or modal, on any kind of surface.

Both the **dial** and **scroll** time pickers are built to toggle to **input** time pickers to ensure accessible time entry.

![Input time picker for a 12-hour clock with the hour field active and highlighted and AM/PM selector visible.](../../../assets/images/c59dfbe1-mukwux7f-04.webp)

Input selector for a 12-hour clock, with AM/PM selector

### Dial time picker

Dial time pickers are the most engaging way to select time, but they take up the most space, and are only available in modal dialogs, not inline.

Avoid using dial time pickers for granular time selection, such as milliseconds for a stopwatch application.

**Dial** time pickers can toggle to **input** time pickers.

![Dial time picker for a 12-hour clock with hour 7 selected.](../../../assets/images/3eea8497-mukx1dy5-05.webp)

When using a 12-hour clock for dial select, numbers only appear in the outer ring

### Toggling to input selector

The input selector can be toggled from either the dial or scroll selector using the keyboard icon button.

Toggle back to dial picker with a clock icon. Toggle back to scroll picker with a swipe icon.

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmukx8qrj-Gm3%20-%20Time%20Pickers%20-%20Guidelines%2006%20-IA%20-v01.mp4?alt=media" aria-label="Dial time picker with keyboard icon button for toggling to input."></video>

Selecting the keyboard icon switches to direct input. Selecting the dial icon switches back to dial input.

### 24-hour time selection

The time picker should auto-adjust to 24-hour time settings, removing the AM and PM buttons, and adding the inner dial. For dial picker, time moves from 0-11 on the outer dial, switches to 12-23 on the inner dial, and returns to 00 on the outer dial for the 24th hour.

![Time picker with scroll input, with the hour field set to 18 and the minute field set to 30.](../../../assets/images/db49acc5-mukxgdhf-07.webp)

24-hour scroll and input time pickers have no AM and PM buttons

![Time picker with dial input selecting hour 20. Hours 0–11 use an outer dial, while hours 13–24 use an inner dial.](../../../assets/images/75f80531-mukxhknr-08.webp)

24-hour dial time picker has no AM and PM buttons, and has an inner dial

### Alternate time selection components

Only use time pickers when any time can be chosen, down to the minute. If people only need to choose from preset times or intervals, consider using a simpler, smaller component like a [button group](../button-groups/overview.md "Button groups organize buttons and add interactions between them."), [menu](../menus/overview.md "Menus display a list of choices on a temporary surface."), or combo box.

::: tip Do
![Button groups listing multiple reservation times, with some missing.](../../../assets/images/72b48690-mukxojjq-09-do.webp)

Use button groups when certain time options are unavailable
:::

::: tip Do
![A calendar app showing multiple times for a meeting, in 15-minute increments.](../../../assets/images/5121c77d-mukxqalv-10-do.webp)

Use menus or combo boxes when time options are limited and part of a range
:::

## Customization

### Text & containers

Typography can be customized for more expressive time selection experiences, such as stretching, narrowing, and rounding the text.

When using narrower and larger typography, use taller scroll field heights so the surrounding options are at least half-visible.

![Scroll time picker with large, bold, and narrow numerals.](../../../assets/images/f671be30-mukxv7vt-11.webp)

Adjust scroll field container height when increasing size of typography

### Color

When customizing color, make sure both active and inactive values maintain the required [contrast ratio](../../foundations/designing/color-contrast.md#ccf80af1-c775-4fac-8d26-0e10766c074d "Contrast ratios represent how different one color is from another color, commonly written as 1:1 or 21:1. The greater the difference is between the two numbers in the ratio, the greater the difference in relative luminance between the colors.") with the scroll field background.

![Scroll time picker with custom colors applied.](../../../assets/images/d2d6bf61-mukxzmuq-12.webp)

When customizing color, maintain proper contrast between the numerals and scroll field

### Container (modal)

When in a modal [dialog](../dialogs/overview.md "Dialogs provide important prompts in a user flow."), the time picker container should always be visible, appearing above other screen elements in front of a scrim.

The container usually isn’t needed when inline with other content.

![2 input time pickers, with and without containers.](../../../assets/images/bdaf0f53-muky2avc-13.webp)

1. Input time picker modal (with a container)
2. Input time picker inline (without a container)

### Input toggle button

An [icon button](../icon-buttons/overview.md "Icon buttons help people take minor actions with one tap.") must be present to toggle from a dial or scroll time picker to an input time picker.

If not using the built-in toggle, make sure a toggle is placed nearby.

::: danger Don't
![Cropped portion of dial selector without keyboard icon, removing path to input selector.](../../../assets/images/29cc8e8a-muky4v6z-14-dont.webp)

Don’t remove the built-in toggle button from dial or scroll time pickers without providing another way to toggle
:::

## Placement

### Inline

Whenever possible, place time pickers inline with content, rather than as a modal dialog. This makes it much easier for people to reference other content on the page when making their decision.

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmukygx94-Gm3%20-%20Time%20Pickers%20-%20Guidelines%2016%20-IA%20-v02.mp4?alt=media" aria-label="A UI displaying a scroll time picker for the specific time of an event, surrounded by fields for date and setting time zone."></video>

Inline time pickers can be shown and hidden to preserve space when not in use

### Menus

On touch devices, when time pickers can't be placed inline, consider using a scroll time picker in a menu.

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmukyl4kd-GM3%20-%20Time%20Pickers%20-%20Guidelines%2017%20-%20IA%20-%20v01.mp4?alt=media" aria-label="Scroll time picker displayed in a menu."></video>

If inline layout is not possible, use a menu to fully display the time picker

### Modals

Time pickers can be in modal dialogs above a scrim. However, modals should be used rarely, when the UI is too cluttered for more components.

Dial time pickers are only available in modals.

![A modal showing input time picker above a UI filled with fields for event details.](../../../assets/images/c95b44c4-mukyo1bf-17.webp)

Modals block all other actions when active, though can save space in a busy UI

## Adaptive design

Scroll and input time pickers can resize to fit the container they’re placed in. Each field should resize evenly.

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmukyuab1-GM3%20-%20Time%20Picker%20-%20Guidelines%2018%20-%20IA%20-%20v02.mp4?alt=media" aria-label="A calendar app using inline scroll time picker that expands when moving from compact to larger breakpoints."></video>

Scroll fields should expand in larger panes to allow for larger tap targets

Dial time pickers should swap orientation or variant depending on the [breakpoint](../../foundations/layout/breakpoints/overview.md "Breakpoints are opinionated window sizes where a layout changes to match available space, device conventions, and ergonomics (previously window size classes).") and available vertical space. Avoid adding scrolling to dial time pickers.

For example:

- At larger breakpoints with more space, swap from the vertical to horizontal dial time picker
- When vertical space is reduced, like rotating a phone, swap to the landscape dial picker to avoid scrolling or cutting off the dial
- When vertical space is very limited, or the interface is zoomed in, swap from dial to a scroll or input time picker

::: danger Don't
![A dial time picker in vertical configuration, which is too tall for mobile in landscape mode.](../../../assets/images/e4a620c1-mukyxufn-19_dont.webp)

Don’t cut off the dial time picker. Instead, swap to horizontal orientation, or to another time picker.
:::

## Behavior

### Scroll time pickers

Swipe the scroll fields to select a time value. Values snap into place when released.

Tap the inactive value above or below to navigate to it.

The keyboard icon swaps the component to an input time picker.

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmul1fz56-GM3%20-%20Time%20Picker%20-%20Guidelines%2019%20-%20IA%20-%20v01.mp4?alt=media" aria-label="Scroll time picker with options to swipe and tap, or select the keyboard icon for direct input."></video>

The scroll time picker supports both scrolling and direct input

### Dial time pickers

When the dial time picker is opened, the hour field is selected by default. Once hour is selected by dial, the minutes field will activate to then select minutes by dial.

Selecting either field will reactivate the corresponding dial to select another option.

The keyboard icon swaps the component to an input time picker.

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmul1ikkm-GMe-%20Time%20Pickers%20-%20Guidelines%2021%20-%20IA%20-v02.mp4?alt=media" aria-label="Dial time picker with hour field selected, and keyboard icon to access direct input."></video>

The dial time picker supports both direct and dial input

### Input time picker

Select a text field to activate the keyboard entry and input a time value.

Errors should appear below the time picker, and highlight the invalid field with an error color scheme.

![Input time picker with swiping icon to access scroll selector.](../../../assets/images/a5afd8e0-mul1msdq-22-vqa.webp)

The swipe icon allows the input selector to switch to scroll selector

### Modals & motion

When appearing in a modal, time pickers use [appearing and disappearing transitions](../dialogs/guidelines.md#71058dbd-d228-4cd5-95e6-eb39761f4c29) similar to dialogs.

The **OK** button confirms the selection and closes the modal. The **Cancel** button, and interacting on the scrim, dismisses the changes and closes the modal.

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmul1scnh-GM3-%20Time%20Pickers%20-%20Guidelines%2023%20-%20IA-%20v02.mp4?alt=media" aria-label="Time picker enter and exit transitions based on dialogs."></video>

**OK** or **Cancel** closes the modal

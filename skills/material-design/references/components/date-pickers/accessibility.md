---
title: Date pickers
slug: components/date-pickers/accessibility
section: components
source: https://m3.material.io/components/date-pickers/accessibility
updated: 2026-10-22T09:39:07.139Z
tab: Accessibility
description: Date pickers let people select a date, or a range of dates. Date pickers can display past, present, or future dates.
header_image: ../../../assets/images/f7780654-mrolej37-date-picker.webp
---

# Date pickers

Date pickers let people select a date, or a range of dates. Date pickers can display past, present, or future dates.

[Overview](overview.md) · [Specs](specs.md) · [Guidelines](guidelines.md) · **Accessibility**

## Use cases

People should be able to:

- Enter dates manually by inputting text, without using the picker
- Use multiple input methods, making it accessible to those using assistive technology

On the [docked date picker](guidelines.md#523a5a5a-6e35-4fdf-86e5-18d1a23887c4 "Docked date pickers open from an onscreen input similar to a text field. They're often used within forms."), the text field can be used for input.<br>On the [modal date picker](guidelines.md#c5c0471f-aa8a-4205-ab4b-1ab8cb893c5c "Modal date pickers extend full-screen. They're often used for selecting a date range."), the date input option should be available using the edit icon.

## Interaction & style

The edit icon indicates the ability to switch to the [modal date input](guidelines.md#c5c0471f-aa8a-4205-ab4b-1ab8cb893c5c "Modal date inputs allow the manual entry of dates using the numbers on a keyboard. They're often used in compact layouts.").<br><br>Interactive targets for all elements meet Material's 48x48dp minimum touch target requirement. Increasing density would negatively impact [accessibility](../../foundations/overview/principles.md "Accessible design makes products usable for people with all kinds of abilities.") by limiting tappable/clickable targets.

![Date picker with the edit icon focused.](../../../assets/images/76a6638e-md5tcq2g-01.webp)

The edit icon indicates the ability to switch to the modal date input

![Touch target used to select September 17 to 23 on a date picker.](../../../assets/images/ff0899b4-md5tdrn3-02.webp)

Touch targets are 48x48dp

## Date entry methods

The date entry component offers two ways to enter a date:

- Direct text entry into a text field
- Through the date picker

The calendar icon is the exclusive entry point for the date picker.<br><br>This improves efficiency for a screen reader and other keyboard users, as it makes interaction with the date picker optional and reduces the amount of key presses required to input a date.<br><br>Each input is a separate tab stop, which improves discoverability of the control.

![Text input field next to a date picker icon provides a choice of how to enter the date.](../../../assets/images/a8e8cb51-lwhl9jct-3.webp)

Entering a date either through direct text entry or the date picker

## Accessible date input

Automatically format the date after the user hits “Enter“ or navigates out of the text field. Don't automatically format the date by adding slashes or other special characters while the user is typing (also known as input masks). This can cause confusion for people using screen readers because it changes what they typed.  

To reduce errors, accept a range of formats including dashes, spaces, slashes, dots, and 0 to the left of a single digit month/day. This is especially helpful for assistive technology users who might be more prone to errors when interacting with complex inputs.

![Numeric entry 08172323 automatically formatted to 08/17/2023.](../../../assets/images/e32b3b9b-md5tjcxl-04.webp)

The text field's logic can adapt to the user's actual input format, applying the correct formatting after the user has completed their text entry

## Optional **Clear** button

If it's not needed for your use case, remove the **Clear** button from the screen to reduce the number of tab stops for keyboard users.

![Optional clear button on lower left corner of a date picker.](../../../assets/images/299da0c2-md5tl1kf-05.webp)

Remove non-critical actions to reduce the number of tab stops for keyboard users

## Affordance for keyboard shortcuts

Ensure keyboard shortcuts are readily available for keyboard and screen reader users by providing the shortcut key in the [tooltip](../tooltips/overview.md "Tooltips display brief labels or messages."). It should be included in the hint description to be read out by the screen reader.<br><br>As shown here, the previous year button is interactive and can therefore be focused via the keyboard. Upon [focus](../../foundations/interaction/states/applying-states.md#bc6d6853-48ef-490e-8076-448e89e69f0f "A focused state communicates when a user has highlighted an element, using an input method such as a keyboard or voice."), the tooltip explains the behavior of the button and shows the shortcut key.

![Shift + Page up is the keyboard shortcut to go to the previous year on a date picker.](../../../assets/images/35d2b31f-md5tmhkf-06.webp)

Keyboard tooltip example for date picker

## Truncated labels & tooltips

Truncating labels isn't ideal, but tooltips allow the full text to be shown on [hover](../../foundations/interaction/states/applying-states.md#71c347c2-dd75-485b-892e-04d2900bd844 "A hover state communicates when a user has placed a cursor above an interactive element.") or keyboard focus.<br><br>Days of the week are not interactive and are therefore not focusable via keyboard, yet the tooltip is available on hover. The date picker relies on the conventionality of these abbreviations for some assistive technology users.

![A pointer hover over the “T” day on a date picker produces the tooltip “Tuesday.”](../../../assets/images/eaa1d59a-md5tnt2t-07.webp)

Days of the week are not navigable via keyboard, so the tooltip is shown only on pointer hover

## Color contrast between dates

Dates should have contrast of at least 4.5:1 between the link text colors and the background.<br><br>

![A date picker’s label text passes the color contrast minimum of 4.5:1.](../../../assets/images/91269a78-md5tp1fs-08.webp)

Dates pass the 4.5:1 contrast minimum

## Keyboard navigation

| **Keys**             | **Actions**                                      |
| -------------------- | ------------------------------------------------ |
| Enter/return         | Enter/return                                     |
| Enter/return         | Closes the calendar and saves the selected date  |
| Page up/down         | Move to the same date on next/previous month     |
| Home/End             | Move to the first day of the month               |
| Shift + Page up/down | Moves to the same date in the next/previous year |
| Shift + M            | Moves to the month list dropdown                 |
| Shift + Y            | Moves to the year list dropdown                  |

## Labeling elements

The text field's accessibility label should clearly state the purpose of the input (for example, event date or reservation date) and should match the placeholder text when the field is empty.<br><br>The helper text (below the text field) should specify the date format (for example, MM/DD/YYYY or YYYY/MM/DD) and act as a description for the text field. The default helper text is "MM/DD/YYYY," but this can be customized.

![Text field accessibility labels.](../../../assets/images/0710e1bf-md5tqs6i-09.webp)

The accessibility label clearly states the kind of input as an event date

| **Element**                    | **A11y label** | **Role** |
| ------------------------------ | -------------- | -------- |
| Previous / next month and year | “{label}”      | Button   |
| Month and year dropdowns       | “{label}”      | Button   |
| Days of the week               | Column header  |          |
| Month grid                     | Grid           |          |

## Screen reader verbalizations

To support screen reader users, labels are used to enumerate the complete date. This allows screen reader users to hear the full context of "Monday, August 17” instead of just part of the date.

![Current date label providing day, month, and year for screen reader accessibility.](../../../assets/images/80c009d7-md5tw17z-10.webp)

Screen readers will state the full day, month, date, and year instead of just the number 17

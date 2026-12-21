---
title: Time pickers
slug: components/time-pickers/accessibility
section: components
source: https://m3.material.io/components/time-pickers/accessibility
updated: 2026-11-23T18:36:53.462Z
tab: Accessibility
description: "Time pickers help users select and set a specific time. There are two types of time pickers: dial and input."
header_image: ../../../assets/images/6a357959-mwbqx8uz-time-pickers.webp
---

# Time pickers

Time pickers help users select and set a specific time. There are two types of time pickers: dial and input.

[Overview](overview.md) · [Specs](specs.md) · [Guidelines](guidelines.md) · **Accessibility**

## Use cases

People should be able to use assistive technology to:

- Select or enter hours, minutes, seconds, or milliseconds
- Choose between 12-hour or 24-hour clock format
- Enter time selection directly using input fields

## Interaction & style

Material requires time pickers to allow direct time entry through text input in addition to the scroll and dial selector. This toggle is built into the component by default.

Allowing text input makes it easier for those using keyboard [inputs](../../foundations/interaction/inputs.md "Device inputs provide interactive control of an app. Common inputs include a mouse, keyboard, and touchpad.") rather than touch screens.

![Time picker with active manual text input for hours.](../../../assets/images/b8dcad68-mul2bxcw-01.webp)

Text input is available for both dial and scroll time pickers

### Targets

Targets for a scroll field’s inactive values need to be at least 48dp high.

The tap targets for the AM/PM button and input toggle need to be at least 48x48dp.

![Diagram showing scroll fields' target sizes.](../../../assets/images/a753f3e4-mul2f323-02.webp)

Scroll fields, whether active or inactive, must be at least 48dp high

Targets for each dial item need to be at least 48x48dp.

![Dial time picker selector specs, selecting hour 7.](../../../assets/images/e0235146-mul2ijk3-03.webp)

Dial targets should be a minimum of 48x48dp

## Keyboard navigation

| **Keys**               | **Actions**                                                                                                                                                                                                         |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Tab**                | Focus lands on (non-disabled) time slot, and moves to the next element                                                                                                                                              |
| **Shift** + **Tab**    | Focus moves to the previous element                                                                                                                                                                                 |
| **Arrow keys**         | Focus moves between hours or minutes, once hour or minute field is selected.<br>When AM/PM radio group is focused, selection moves between AM and PM.<br>Up / down moves to previous / next option in scroll field. |
| **Space** or **Enter** | Activates the (non-disabled) time slot or button.<br>Allows direct entry of numbers in input.<br>Confirms hour and minute for dial, input, and scroll.                                                              |

## Labeling elements

The hour and minute fields have different roles depending on the type of time picker.

![Accessibility tag on a dial time picker's hour field lists “Toggle” for the element.](../../../assets/images/eab21ce7-mwds4viy-04.webp)

On dial time pickers, the fields are toggles, not directly editable text fields

![Accessibility tag on an input time picker's hour field lists “Text input” for role.](../../../assets/images/dbeff277-mwds50lv-05.webp)

On input time pickers, the fields are text inputs

![Accessibility tag on a scroll time picker's hour field lists “Rotor” for element.](../../../assets/images/e1c4dfd9-mwds55qr-06.webp)

On scroll time pickers, the fields are rotors

The AM/PM buttons use a **radio group** role, as only one can be selected at a time.

![Accessibility tag on the AM button lists “Label: AM, Role: Button.”](../../../assets/images/773b70af-mwds2ksd-07.webp)

The AM/PM buttons are **radio group**. Selecting one unselects the other.

Each hour on the dial input is listed out of 12 for a 12-hour dial. Minutes are listed out of 60. Examples:

- “Hour 7 of 12”
- “Hour 23”
- “Minute 24 of 60”

![Accessibility tag on the time picker's dial selector lists "Hour 7 of 12.”](../../../assets/images/a2dc2696-mul346rr-08.webp)

The label on a dial time picker shows the hour out of 12, on a 12-hour dial

| **Element**               | **Accessibility label**                                                               | **Role (Wiz and Jetpack Compose)** | **Role (Android Views)** |
| ------------------------- | ------------------------------------------------------------------------------------- | :--------------------------------: | :----------------------: |
| Hour input                | Hour                                                                                  |             Text input             |        Text input        |
| Hour scroll               | Hour                                                                                  |           Rotor (element)          |      Rotor (element)     |
| Hour dial                 | Hour                                                                                  |          Toggle (element)          |     Toggle (element)     |
| Minute input              | Minute                                                                                |             Text input             |        Text input        |
| Minute dial               | Minute                                                                                |           Rotor (element)          |      Rotor (element)     |
| Minute toggle             | Minute                                                                                |          Toggle (element)          |     Toggle (element)     |
| AM/PM selection           | AM<br>PM                                                                              |             Radio group            |        Radio group       |
| Picker toggle button      | Toggle input picker<br>Toggle dial picker<br>Toggle scroll picker                     |               Button               |          Button          |
| Cancel button             | Cancel                                                                                |               Button               |          Button          |
| OK button                 | OK                                                                                    |               Button               |          Button          |
| Clock dial time selection | 12-hour: Hour {Value} of 12<br>24-hour: Hour {Value}<br>Minutes: Minute {Value} of 60 |               Button               |          Button          |

## Navigation

### Initial focus

Initial focus lands on the hour field.

![Dial time picker with hour in focus.](../../../assets/images/8e992ba9-mwds3l1s-09.webp)

The hour field is focused first

### Dial navigation

**Tab** to move through the hour, minute, and AM/PM options. Use arrow keys to toggle between AM and PM, and **Enter** to select.

**Enter** on the hour or minute field will allow selection of specific numbers. Once focus moves to the dial, it begins on minute 0 or hour 12. **Right** or **Down** will move through hours or minutes clockwise. **Left** or **Up** will move counter-clockwise.

Selecting **Enter** will confirm hour or minute.

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmul49fpq-GMe-%20Time%20Pickers%20-%20Accessibility%2010%20-%20IA%20-%20V01.mp4?alt=media" aria-label="A dial time picker with Tab and Left key moving the dial selector clockwise."></video>

**Right** or **Down** moves the dial clockwise. **Left** or **Up** moves the dial counter-clockwise.

---
title: Dialogs
slug: components/dialogs/accessibility
section: components
source: https://m3.material.io/components/dialogs/accessibility
updated: 2026-07-28T07:11:33.307Z
tab: Accessibility
description: Dialogs provide important prompts in a user flow. Use dialogs to make sure users act on information
header_image: ../../../assets/images/982ed86e-mrolg618-dialog.webp
---

# Dialogs

Dialogs provide important prompts in a user flow. Use dialogs to make sure users act on information

[Overview](overview.md) · [Specs](specs.md) · [Guidelines](guidelines.md) · **Accessibility**

## Use cases

People should be able to use assistive technology to:

- Open and close a dialog
- Provide and submit other inputs if the dialog is interactive, such as a [text field](../text-fields/overview.md "Text fields let users enter text into a UI.") or selectable [list](../lists/overview.md "Lists are continuous, vertical indexes of text and images.")
- Scroll the dialog to access all of its contents if that content extends beyond the container of the dialog

## Interaction & style

### Use sparingly

Dialogs are purposefully interruptive. This means they appear in front of app content and disrupt the flow of content for people who may, for example, be using a screen reader to navigate the page.

As such, dialogs should be used sparingly and only to provide critical information. Less critical information should be presented in a non-blocking way within the flow of app content.

::: tip Do
![An inline tooltip doesn’t block a photo app’s content on a mobile screen. A modal dialog blocks the content of a photo app on a mobile screen.](../../../assets/images/4b1c0499-m8sgve0z-01_do.webp)

Present non-critical information using other UI within the flow of app content
:::

::: danger Don't
![A modal dialog blocks the content of a photo app on a mobile screen. A modal dialog blocks the content of a photo app on a mobile screen.](../../../assets/images/b0175e64-m8sgvt7t-02_don-t.webp)

Avoid putting non-critical information in a dialog
:::

### 200% text size

Avoid excessive text wrapping or truncation by choosing concise strings. 

On Android, headlines should be kept concise enough to fit within **four** lines after the text size is increased to 200%. If a headline exceeds this limit and gets truncated, provide an alternative way to access the full content in a single tap.

::: warning Caution
![A dialog with 200% text wraps multiple times in the header and description. It covers most of the mobile screen.](../../../assets/images/cc6df4ba-m8sh8mb2-03_caution.webp)

Avoid excessive text wrapping or truncation by choosing concise strings
:::

### Elements within dialogs

Because dialogs can contain various elements within them, refer to the relevant [accessibility](../../foundations/overview/principles.md "Accessible design makes products usable for people with all kinds of abilities.") guidelines for each element. <br><br>Some common examples include:

1. [Text fields](../text-fields/overview.md "Text fields let users enter text into a UI.")
2. [Typography](../text-fields/accessibility.md "Material's typography follows a type scale with accessibility considerations baked in.")
3. [Buttons](../buttons/overview.md "Buttons let people take action and make choices with one tap.")

![3 elements of a full-screen dialog.](../../../assets/images/72119778-m8x3m4cu-04.webp)

Full-screen dialogs can contain various elements such as (1) text fields, (2) typography, and (3) buttons, which each may have their own accessibility guidelines

## Initial focus

When a dialog appears, focus should automatically land on the first interactive element within the dialog.

![A modal dialog titled “Permanently delete?” whose second interactive element is focused by selecting the Tab key.](../../../assets/images/deef4281-m8wqpp2r-05.webp)

Initial focus lands on the first interactive element within a dialog. The tab key moves focus through the next interactive elements in a cycle.

![A modal dialog titled “Permanently delete?” whose previous interactive element is focused on by selecting both the Shift and Tab keys.](../../../assets/images/1f3e5b12-m8wqq56l-06.webp)

The shift and tab keys together move focus in the opposite direction. The space or enter key triggers or commits the action of the focused element.

## Keyboard navigation

| Keys           | Actions                                                                                                                                                                                                                                                                         |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Tab            | Focus lands on the next interactive element contained in the dialog, or the first element if focus is currently on the last element                                                                                                                                             |
| Shift + Tab    | Focus lands on the previous interactive element contained in the dialog, or the last element if focus is currently on the first element                                                                                                                                         |
| Space or Enter | Triggers or commits the action of the [focused](../../foundations/interaction/states/applying-states.md#bfc1624f-6bcc-4306-b0c1-425e2d8a1bf9 "A focused state communicates when a user has highlighted an element, using an input method such as a keyboard or voice.") element |
| Escape         | Closes the dialog                                                                                                                                                                                                                                                               |

## Labeling elements

The [accessibility](../../foundations/overview/principles.md "Accessible design makes products usable for people with all kinds of abilities.") label for a dialog is typically the same as the dialog’s title or headline.

On web, basic dialogs should have the **alert dialog** role.

![An alert dialog with a title “Set up traffic updates?” Its label is “Set up traffic updates?” and its role as “Alert Dialog.”](../../../assets/images/c8c9b20d-mk2a1j0z-07.webp)

Basic dialogs are known as alert dialogs on web

Components contained within the dialog, such as buttons, should be labeled according to the guidelines specific to those components.<br>

For common examples, see:

- [Buttons](../buttons/specs.md "Buttons let people take action and make choices with one tap.")
- [Text fields](../text-fields/overview.md "Text fields let users enter text into a UI.")

![A full-screen dialog titled “New event” containing a “Save” button and a text field, both with their own accessibility labels.](../../../assets/images/6177f565-mk2a20m5-08.webp)

Elements within a dialog should be labeled according to their guidelines

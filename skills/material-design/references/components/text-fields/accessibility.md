---
title: Text fields
slug: components/text-fields/accessibility
section: components
source: https://m3.material.io/components/text-fields/accessibility
updated: 2026-12-09T22:00:41.776Z
tab: Accessibility
description: Text fields let users enter text into a UI. They typically appear in forms and dialogs.
header_image: ../../../assets/images/5eb7d58a-mxdnze3k-hero-1x1.webp
---

# Text fields

Text fields let users enter text into a UI. They typically appear in forms and dialogs.

[Overview](overview.md) · [Specs](specs.md) · [Guidelines](guidelines.md) · **Accessibility**

## Use cases

People should be able to use assistive technology to:

- Navigate to and activate a text field
- Input information into a text field
- Receive and understand supporting text and error messages
- Navigate to and select interactive icons

## Interaction & style

An active state is shown by:

- Cursor and cancel icon appearing
- Label moving upward

![2 filled text fields both empty and populated, with label position, cancel icon, and cursor indicating active states.](../../../assets/images/298cee3c-mvyto9gy-01.webp)

For both filled (1) and outlined (2), the label moves to the edge of the container when active

Label and input text must provide at least 4:5:1 contrast with the background and container color. Icons must provide at least 3:1 contrast.

::: tip Do
![A filled text field with label text that passes the minimum contrast of 4:5:1 for text, and 3:1 for icons.](../../../assets/images/d23a192a-mvytzmr7-02_do.webp)

Make sure the label text has a minimum contrast of 4:5:1 with the background, and icons have a minimum contrast of 3:1
:::

::: danger Don't
![A filled text field with label text that fails the minimum contrast of 4:5:1 for text, and 3:1 for icons.](../../../assets/images/9f452936-mvyu0sah-03_dont.webp)

Don't choose colors that won't pass Material's minimum contrast of 4:5:1 for label text, or 3:1 for icons
:::

## Keyboard navigation

| Keys    | Actions                                                                                   |
| :------ | ----------------------------------------------------------------------------------------- |
| **Tab** | Focus lands on leading icon button, if present, then text field. Skips focus if disabled. |

## Labeling elements

The [accessibility](../../foundations/overview/principles.md "Accessible design makes products usable for people with all kinds of abilities.") label for a text field is the same as the text field label text. The role is **Input field**.

![The text field and accessibility label are both “email,” with “input field” as role.](../../../assets/images/652e98a6-mvyu47id-04.webp)

A text field’s label should include its UI text

### Icons & buttons

Icon button labels should explain the action, like **Show password**, or **Hide password**.

When an icon isn’t a button, label the status or intent, like **Error**.

![The trailing icon’s accessibility label is “show password.” The role is “button.”](../../../assets/images/7bd044da-mvyuancy-05.webp)

When a text field’s trailing icon acts as a button, the accessibility label should clarify its function, while the role explains the component type

### Supporting text

Supporting text should be included as helper text description, like the **aria-describedby** field on web.

As a fallback, the main label can contain both label text and supporting text.

![A text field’s accessibility label reads has “contact email,” for label, “input field” for role, and “enter a company email address” for description.](../../../assets/images/0a82ebf4-mvyu9xfi-06.webp)

Include a text field’s supporting text in a separate accessibility label

### Errors

When there’s an error, the role is **Alert**, and supporting text is replaced by an error message.

![The text field accessibility label is: UI text “Enter a 5-digit zip code.” The role is “Alert.”](../../../assets/images/85bada91-mvyum5l4-07.webp)

Text field error messages should use an **Alert** role

### Counters

The character counter's accessibility label tells people how many characters they can enter into the text field.

![A character counter's accessibility label reads: “Character count, 148 of 200 characters entered.”](../../../assets/images/0468921c-mvyuodoh-08.webp)

The character counter’s label should include current characters and total allowable characters

### Asterisks in required fields

Asterisks can be used to mark required fields.  

When using an asterisk in the label text, include it in the accessibility label.

![Accessibility label reads: “Username.” The role is “input field.”](../../../assets/images/9465186e-mvyur89y-09.webp)

Include an asterisk in accessibility label if it’s included in the label text

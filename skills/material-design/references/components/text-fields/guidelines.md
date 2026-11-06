---
title: Text fields
slug: components/text-fields/guidelines
section: components
source: https://m3.material.io/components/text-fields/guidelines
updated: 2026-09-08T08:21:17.878Z
tab: Guidelines
description: Text fields let users enter text into a UI. They typically appear in forms and dialogs.
header_image: ../../../assets/images/d5f29b17-mrol2zzv-textfields.webp
---

# Text fields

Text fields let users enter text into a UI. They typically appear in forms and dialogs.

[Overview](overview.md) · [Specs](specs.md) · **Guidelines** · [Accessibility](accessibility.md)

![A side by side view of a filled and a outlined text field.](../../../assets/images/a3280ea0-lyqb5o7k-1-1.webp)

Filled and outlined text fields

## Usage

Use a text field when someone needs to enter text into a UI, such as filling in contact or payment information.

![Mobile UI of contact form with several text fields.](../../../assets/images/74271ca5-lx31ssyn-1.webp)

Contact form using outlined text fields

There are two variants of text fields:

1. Filled text fields
2. Outlined text fields

Both variants of text fields use a container to provide a visual cue for interaction and provide the same functionality.

![Side by side view of a populated and unpopulated filled text field.](../../../assets/images/35feef88-lx31t4yp-2.webp)

Filled text field

![Side by side view of a populated and unpopulated outlined text field.](../../../assets/images/59cebd42-lx31tc9a-3.webp)

Outlined text field

### Outlined text fields

Outlined text fields have less visual emphasis than filled text fields. When they appear in places like forms (where many text fields are placed together), their reduced emphasis helps simplify the [layout](../../foundations/layout/layout-overview/overview.md "Layout is the visual arrangement of elements on the screen.").

![App screen with 1 focused and 1 unfocused outlined text field.](../../../assets/images/8a5e4a07-lx31u7r0-4.webp)

Login screen with outlined text fields

## Choosing text fields

### Choosing text fields

Both variants of text field provide the same functionality. The variant of text field used can depend on style alone.

Choose the variant that:

- Works best with an app’s visual style
- Best accommodates the UI's goals
- Is most distinct from other components (like [buttons](../buttons/overview.md "Buttons let people take action and make choices with one tap.")) and surrounding content

![Mobile UI of a contact form with several filled text fields.](../../../assets/images/7914501f-lx31v0nn-5.webp)

Mobile form using filled text fields

![Mobile UI of a contact form with several outlined text fields.](../../../assets/images/56b15a16-lx31vds5-6.webp)

The same mobile form using outlined text fields

### Using both text field variants on the same screen

If both variants of text field are used in a UI, they should be used consistently within different sections, and not intermixed within the same region. 

For example, use outlined text fields in one section and filled text fields in another.

::: tip Do
![Mobile UI of a contact form with several filled text fields, and an open dialog on top using an outlined text field.](../../../assets/images/e59ac35e-lx31vnye-7_do.webp)

When using both variants of text fields in a UI, separate them by region
:::

::: danger Don't
![Mobile UI of a contact form with a mix of outlined and filled text fields.](../../../assets/images/be0f160c-lx31vw2z-8_dont.webp)

When using both variants of text fields, don't use both next to each other or within the same form
:::

## Anatomy

### Filled text field

![Diagram of filled text field indicating the 10 parts of its anatomy.](../../../assets/images/980a4147-m2j3kn4a-9.webp)

1. Container
2. Leading icon (optional)
3. Label text in empty field
4. Label text in populated field
5. Trailing icon (optional)
6. Focused active Indicator
7. Caret
8. Input text
9. Supporting text (optional)
10. Enabled active Indicator

### Outlined text field

![Diagram of an outlined text field indicating the 9 parts of its anatomy.](../../../assets/images/741a91cc-m2j3kqed-10.webp)

1. Enabled container outline
2. Label text in empty field
3. Leading icon (optional)
4. Label text in populated field
5. Trailing icon (optional)
6. Focused container outline
7. Caret
8. Input text
9. Supporting text (optional)

### Containers

Containers improve the discoverability of text fields by creating contrast between the text field and surrounding content.

**Fill and stroke**<br>A text field container has a fill and a stroke either around the entire container, or just the bottom edge. The color and thickness of a stroke can change to indicate when the text field is active. 

**Rounded corners**<br>The container of an outlined text field has rounded corners, while the container of a filled text field has rounded top corners and square bottom corners.

![Side by side view of the containers of a filled and outlined text field.](../../../assets/images/6c35aa29-lx31y44j-11.webp)

Text field containers

### Label text

Label text tells people what information is requested. Every text field should have a label.

Label text should be aligned with the input text, and always visible. It can be placed in the middle of a text field, or rest near the top of the container.

Label text shouldn't be truncated or take up multiple lines. Keep it short, clear, and fully visible.

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flx32tcjs-GM3-Components-TextFields-Guidelines-1-v01.mp4?alt=media" aria-label="Animation of 2 text field’s label text changing position when empty and populated."></video>

Label text should always be visible. When the field is selected, the label text moves from the middle of the text field to the top.

::: danger Don't
![Text field with very long label text, too long to display fully display inside the text field container.](../../../assets/images/39a29952-lx31ykco-13_dont.webp)

Don’t truncate label text. Keep it short, clear, and fully visible.
:::

::: danger Don't
![Text field with very long label text split into 2 lines.](../../../assets/images/0372fea9-lx320mke-14_dont.webp)

Label text shouldn’t take up multiple lines
:::

### Adjacent label

A text field doesn't require a label if the field's purpose is indicated by a separate, adjacent label. 

Adjacent labels should be aligned to the leading edge of the text field container.

![Mobile UI of a contact form with label texts placed outside and on top of the text fields.](../../../assets/images/c4dabdb3-lx32132w-15.webp)

Text fields with adjacent labels

### Required text indicator

To show a field is required, display an asterisk (\*) next to the label text, and explain that asterisks indicate required fields in one of two ways:

- Supporting text
- A single note at the beginning of the form

Additional best practices include:<br>

- Indicate all required fields
- If required text has a particular color, use the same color for the asterisk

![Mobile UI of a contact form showing supporting text below the text field, indicating an input is required.](../../../assets/images/115c54b3-lx322ilp-16.webp)

Asterisk with required supporting text

### Input text

Input text is text a person has entered into a text field.

Text fields can display input text in the following ways:

- **Single line** text fields display only one line of text
- **Multi-line** text fields grow to accommodate multiple lines of text
- **Text areas** are fixed-height fields

![Text field with populated input text.](../../../assets/images/e4dbc9e0-lx322ww5-17.webp)

Input text in a filled text field

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flx32tu4z-GM3-Components-TextFields-Guidelines-2-1-v01.mp4?alt=media" aria-label="Text field with very long input text that scrolls sideways."></video>

In **single-line** fields, as the cursor reaches the right field edge, text longer than the input line automatically scrolls left. Single-line fields are not suitable for collecting long responses; use a multi-line text field or text area instead.

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flx32uir5-GM3-Components-TextFields-Guidelines-2-2-v01.mp4?alt=media" aria-label="Text field with very long input text that wraps into a second line, expanding the text field container."></video>

In **multi-line** fields, overflow text causes the text field to expand, shifting screen elements downward and text wraps onto a new line. These fields initially appear as single-line fields, which is useful for compact layouts that need to accommodate large amounts of text.

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flx32usx4-GM3-Components-TextFields-Guidelines-2-3-v01.mp4?alt=media" aria-label="Text area with enough space to allow a very long input text to wrap into a second line without the need to expand the container."></video>

**Text areas** are taller than text fields and wrap overflow text onto a new line. They are a fixed height and scroll vertically when the cursor reaches the bottom of the field. The large initial size indicates that longer responses are possible and encouraged. These should be used instead of multi-line fields on the web. Ensure the height of a text area fits within mobile screen sizes.

### Prefix text

Text fields can contain prefix text such as currency symbol.

![Text field with a currency prefix before the input text.](../../../assets/images/2e738707-lx323bkz-21.webp)

A text field with a currency symbol text prefix

### Suffix text

Text fields can contain suffix text such as unit of measurement or email domain.

![Text field with a suffix after the input text indicating a maximum input of 100.](../../../assets/images/b4319744-lx323jpq-22.webp)

A text field with a grading scale as suffix

![Text field with a suffix after the input text indicating an email address.](../../../assets/images/b46d3c36-lx3246iw-23.webp)

A text field with an email domain suffix

### Supporting text & character counter

Supporting text conveys additional information about the input field, such as how it will be used. It should ideally be one line, though may wrap to multiple lines if required. It can be either persistently visible or visible only on focus.

If there is a character or word limit, include a character or word counter. They display the ratio of characters used and the total character limit.

![A side by side view of a text field with supporting text aligned with the trailing side, and a character counter aligned with the trailing side.](../../../assets/images/7946c67c-lx324ofo-24.webp)

1. Supporting text
2. Character counter

### Error text

For text fields that validate their content such as passwords, replace supporting text with error text. Swapping supporting text with error text prevents new lines of text from bumping content and changing the layout.

- If only one error is possible, error text should describe how to avoid the error
- If multiple errors are possible, error text should describe how to avoid the most likely error

::: tip Do
<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flx32v93h-GM3-Components-TextFields-Guidelines-3-1-v01.mp4?alt=media" aria-label="Mobile UI of a sign up form indicating a invalid entry, and a hint on how to resolve as supporting text below the container."></video>

Swap supporting text with error text
:::

::: danger Don't
<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flx32vmu8-GM3-Components-TextFields-Guidelines-3-2-v01.mp4?alt=media" aria-label="Mobile UI of a sign up form with an invalid text field entry. The regular supporting text remains above the error message."></video>

Don't add error text in addition to supporting text, as their appearance will shift content
:::

::: warning Caution
![Mobile UI of a sign up form with an invalid text field entry. The error message wraps to 2 lines.](../../../assets/images/3628ef4d-lx325xha-27_caution.webp)

Long errors can wrap to multiple lines if there isn't enough space to clearly describe the error. In this case, ensure padding between text fields is sufficient to prevent multi-lined errors from bumping layout content.
:::

### Error icon

It’s strongly recommended to show an error icon when the text field is in the error state. 

This highlights the error for people with visual impairments, and provides an additional sensory indicator.

![2 text fields with error messages. The active text field has a thicker border. Both text fields have a trailing error icon.](../../../assets/images/a096a92b-m5vj8xje-28.webp)

The error icon is an important second visual indicator that a text field has an error

<a id="5c8a5f07-b1a5-455f-bf76-7ff0d724f6b0"></a>

### Icons & images

Icons in text fields are optional. Text field icons can: 

- Describe valid input methods such as a microphone icon
- Provide affordances to access additional functionality such as clearing the content of a field
- Express an error

Leading and trailing icons change their position based on LTR or RTL contexts.

Images that are 24dp in height can be placed inside of text fields. This image height allows for optimal top and bottom padding within the field and is consistent with icon size recommendations.

1. **Icon signifier <br>**&#x49;con signifiers can describe the type of input a text field requires, and be touch targets for nested components. For example, a calendar icon may be tapped to reveal a [date picker](../date-pickers/overview.md "Date pickers let people select a date, or a range of dates.").
2. **Valid or error icon<br>**&#x49;conography can indicate both valid and invalid inputs, making error states clear for colorblind users. 
3. **Clear icon<br>**&#x43;lear icons let a person clear an entire input field. They appear only when input text is present.
4. **Voice input icon<br>**&#x41; microphone icon signifies that people can input characters using voice. 
5. **Dropdown icon<br>**&#x41; dropdown arrow indicates that a text field has a nested [selection](../../foundations/interaction/selection.md "Selection lets users choose specific items to act on.") component.
6. **Image<br>**&#x41;n image can help contextualize the required input text such as a credit card number.

![Side by side view of text fields with different icons and images as trailing elements within the container.](../../../assets/images/96aec9bb-lx3270td-28.webp)

1. Icon signifier
2. Valid or error icon 
3. Clear icon 
4. Voice input icon
5. Dropdown icon
6. Image

### Read-only fields

Read-only text fields display pre-filled text that people cannot edit. 

A read-only text field is styled the same as a regular text field and is clearly labeled as read-only.

![Read only filled text field.](../../../assets/images/13b4c7da-lx32b33u-29.webp)

A filled read-only text field

![Read only outlined text field.](../../../assets/images/6f7ccb8a-lx32b91b-30.webp)

An outlined read-only text field

## Adaptive design

As layouts adapt to larger screens and different [breakpoints](../../foundations/layout/breakpoints/overview.md "Breakpoints are opinionated window sizes where a layout changes to match available space, device conventions, and ergonomics (previously window size classes)."), apply flexible container dimensions to text fields. Set minimum and maximum values for [margins](../../foundations/layout/layout-overview/overview.md#38a538d7-991f-4c39-8449-195d32caf397 "Margins are the spaces between the edge of a nested element and its parent element, such as the space between a button's label text and the edge of its container."), padding, and container dimensions as layouts scale so that typography adjusts for better reading experiences.

![UI for creating a new album in a side by side view on mobile and tablet.](../../../assets/images/ec852d69-lx32c2h0-full-to-max-1p.webp)

For compact breakpoints, text fields can span the full width of the display. For medium and expanded breakpoints, text fields should be bound by flexible margins or other containers.

As text fields expand in fluid layouts, avoid maintaining fixed margins and typography properties. This can lead to extra long text fields. 

For example, text fields should not span the full width of a large screen.

::: danger Don't
![Tablet UI with text fields spanning the complete width of the screen.](../../../assets/images/cd03ce37-lx32d5ny-responsive-layout-dont.webp)

Don’t use fixed text field margins on large devices. Text fields shouldn’t span the full width of a large screen.
:::

### Density

Dense text fields enable people to scan and take action on large amounts of information.

![Tablet UI with desne text field as part of event creation form.](../../../assets/images/963aa9a3-lx32dfqc-31.webp)

A form with dense text fields

#### **Avoid applying density by default**

Don't apply density to text fields by default. This lowers their targets below the recommended 48x48 CSS pixels. Instead, give people a way to choose a higher density, like selecting a denser layout or changing the theme.

To ensure this density setting can be easily reverted when it's active, keep all the targets to change it at a minimum of 48x48 CSS pixels each.

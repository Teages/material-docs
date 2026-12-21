---
title: Text fields
slug: components/text-fields/guidelines
section: components
source: https://m3.material.io/components/text-fields/guidelines
updated: 2026-12-09T22:00:41.776Z
tab: Guidelines
description: Text fields let users enter text into a UI. They typically appear in forms and dialogs.
header_image: ../../../assets/images/5eb7d58a-mxdnze3k-hero-1x1.webp
---

# Text fields

Text fields let users enter text into a UI. They typically appear in forms and dialogs.

[Overview](overview.md) · [Specs](specs.md) · **Guidelines** · [Accessibility](accessibility.md)

![2 UIs showing forms with expressive filled text fields in connected and standard arrangements.](../../../assets/images/d23ff15f-mvujxlqf-01.webp)

Text fields can be standalone or grouped depending on the complexity of the page

## Usage

Use a text field for entering text into a UI, such as contact or payment information.<br><br>Ideal text field width will vary depending on window size. They should only span full-width on compact windows. Use multiple panes on large and extra-large windows to shorten the fields.

![Mobile UI of contact form with several text fields.](../../../assets/images/ea3aad3f-mvujzpn0-02.webp)

A text field can be used to enter personal information in a contact form

Filled has a container fill. Outlined has no container fill.<br><br>Filled text fields should be used by default. Only use outlined text fields when filled text fields have low contrast.<br><br>Use only one kind of text field variant per form.

![Side by side view of a populated and unpopulated filled text field.](../../../assets/images/ca7806cc-mvuk27qf-03.webp)

Filled text fields have a set container color

![Side by side view of a populated and unpopulated outlined text field.](../../../assets/images/969f5db8-mvuk30xg-04.webp)

Outlined text fields have no fill color

::: danger Don't
![Filled text field with insufficient contrast with container.](../../../assets/images/4e4e6fdd-mwlcwnih-05_dont.webp)

Don’t use a filled text field when the background surface is too similar to the container
:::

::: tip Do
![Outlined text field that gives correct contrast with container.](../../../assets/images/5db21f86-mwlcxkds-06_dont.webp)

Use an outlined text field when sharper contrast is needed
:::

::: danger Don't
![Filled text fields with one outlined text field on the same form.](../../../assets/images/dd21cf0c-mvukj4ub-07_dont.webp)

Don’t use a mix of filled and outlined text fields in the same page
:::

## Layout

A text field can display input text in different layouts:

- **Single-line text** scrolls horizontally as text reaches the edge. Don't use when a long response is needed.
- **Multi-line text** grows vertically as text is entered. Use to keep initial layouts compact while adapting to changing size.
- **Fixed-height text** maintains an expanded vertical length. On web, use instead of multi-line fields to encourage longer responses.

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmwbcilzf-GM3%20-%20Text%20fields%20-%20Guidelines%2019%20-%20v1%20(1).mp4?alt=media" aria-label="Text field with very long input text that scrolls sideways."></video>

**Single-line** allows the text string to continue horizontally without adding vertical length

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmwbciz64-GM3%20-%20Text%20fields%20-%20Guidelines%2020%20-%20v1.mp4?alt=media" aria-label="Text field with very long input text that wraps into a second line, expanding the text field container."></video>

**Multi-line** adds vertical length as needed

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmwbcj9mg-GM3%20-%20Text%20fields%20-%20Guidelines%2021%20-%20v1.mp4?alt=media" aria-label="Text area with enough space to allow a very long input text to wrap into a second line without the need to expand the container."></video>

**Fixed height** maintains longer vertical length, and scrolls as needed

### Space for text between standard fields

Spacing between standard text fields should be consistent and balanced. The minimum space of 20dp allows for error messages and supporting text without shifting surrounding content.

![Standard text fields with 20dp spacing between each field.](../../../assets/images/1d18fec0-mvukrq5x-11.webp)

The 20dp space between fields leaves room for necessary text

### Label text

Text fields need label text to inform people what information is requested. Don’t truncate label text or wrap it to multiple lines.<br><br>Label text should:

- Always be visible
- Align with the input text
- Be short and clear
- Sit vertically centered
- Move to the top of the container when focused or filled

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmwbckf3s-GM3%20-%20Text%20fields%20-%20Guidelines%2013%20-%20v1.mp4?alt=media" aria-label="Animation of 2 text fields’ label text changing position when empty and populated."></video>

Label text should always be visible. When the field is selected, the label text moves from the middle of the text field to the top on both filled and outlined.

::: danger Don't
![Text field label text that’s too long to fully display inside the text field container.](../../../assets/images/819d4634-mvuli8q2-13_dont.webp)

Don’t truncate label text. Keep it short, clear, and fully visible.
:::

::: danger Don't
![Text field with very long label text split into 2 lines.](../../../assets/images/1a4a6c4f-mvuljl3g-14_dont.webp)

Don’t allow label text to extend multiple lines
:::

### Indicating required text fields

All required fields must be clearly identified. This can be accomplished by:

- A note explaining all fields are required or optional
- "Required" or “Optional” as supporting text
- Adding an asterisk to required fields, and an explanation of the asterisk, ideally in the same color

![Mobile UI of a contact form showing supporting text below the text field, indicating an input is required.](../../../assets/images/7a61ba8f-mvuloarg-15.webp)

When most text fields in a form are required, indicate optional fields using supporting text

![A text field listing apartment or suite as required through use of supporting text.](../../../assets/images/d11f5656-mvulpe60-16.webp)

Supporting text can mark required fields

### Prefix & suffix text

Use prefix and suffix text to show entry limits and what kind of information is required. Input text can be right aligned when using a suffix.

![Text field with a currency prefix before the input text.](../../../assets/images/43c7a6eb-mvultvey-17.webp)

Prefix text can include icons, like a currency symbol

![Text field with a suffix after the input text indicating a maximum input of 100.](../../../assets/images/b28045a6-mvulup06-18.webp)

Suffix text can show units of measure, like a maximum allowable amount

![Text field with a suffix after the input text indicating an email address.](../../../assets/images/d159f88c-mvulvoot-19.webp)

Suffix text can display fixed details after input text, like an email domain

### Supporting text & counters

Supporting text should ideally be one line, but can wrap to multiple lines. It should always be visible.<br><br>Use character or word counters when text fields have length limits.

![A text field with supporting text on the leading edge and a character counter aligned on the trailing edge.](../../../assets/images/2777bc53-mvulz603-20.webp)

Length limits should appear as character or word counters

### Read-only fields

Read-only text fields display pre-filled text that can’t be edited.<br><br>Use supporting text to mark as read-only.

![Read-only filled text field.](../../../assets/images/6f321059-mvum6ghu-21.webp)

A read-only text field can’t be altered

### Error text

Replace supporting text with error text when a text field is invalid. This maintains layout height without pushing content down.<br><br>When adding error text:

- If only one error is possible, error text should describe how to fix it
- If multiple errors are possible in the same field, error text should describe how to fix the most likely error

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmwbclree-GM3%20-%20Text%20fields%20-%20Guidelines%2026%20-%20v1.mp4?alt=media" aria-label="Mobile UI of a sign up form indicating an invalid entry, and a hint on how to resolve appearing as supporting text below the container."></video>

Error text replaces supporting text, explaining how to fix the entry

::: danger Don't
![Mobile UI of a sign up form with an invalid text field entry. The regular supporting text remains above the error message.](../../../assets/images/bef6ac2e-mvunfk3x-23_dont.webp)

Don't add error text in addition to supporting text, as it shifts content
:::

::: warning Caution
![Mobile UI of a sign up form with an invalid text field entry. The error message wraps to 2 lines.](../../../assets/images/a2d74703-mvungpa4-24_caution.webp)

Longer errors can wrap to multiple lines as long as spacing between fields adjusts automatically. Avoid very long errors.
:::

### Error icon

Use an error icon when showing an error state. This provides an additional indicator.

![Filled text field with error message and trailing error icon.](../../../assets/images/1fbbc876-mvunl78v-25.webp)

The error icon can serve as a second visual indicator for errors

<a id="5c8a5f07-b1a5-455f-bf76-7ff0d724f6b0"></a>

### Icons & images

Icons, buttons, and images can be added to text fields. Common use cases:

1. **Icon button**

   Text fields can have nested icon buttons for actions like date pickers or microphone input. Make sure the button and text field both meet minimum tap targets. 

2. **Success and error icons** 

3. **Clear text**

   A clear icon button is part of the text field by default. 

4. **Start voice input**

   A microphone icon indicates voice input is available.  

5. **Dropdown arrow for a menu**

   A dropdown arrow indicates that a text field has a nested [selection](../../foundations/interaction/selection.md "Selection lets users choose specific items to act on.") menu.

6. **Image**

   An image can help contextualize the required input, such as a credit card type. Images must be 24dp in height, allowing for optimal top and bottom padding within the field.

![Side by side view of text fields with different icons and images as leading and trailing elements within the container.](../../../assets/images/4fa4b759-mvunrb1d-26.webp)

1. Icon signifier
2. Success or error icon 
3. Clear icon 
4. Voice input icon
5. Dropdown arrow icon
6. Image

## Adaptive design

### Large screen layouts

Text fields shouldn’t span the full width of expanded, large, or extra-large breakpoints, as it impacts readability.<br><br>Instead, consider using columns, multi-pane layouts, or containers to limit the maximum width of the text field.

::: danger Don't
![Large breakpoint with text fields spanning the complete width of the screen.](../../../assets/images/daa15416-mvuo0uqk-27-dont.webp)

At expanded or larger breakpoints, avoid long, full-width text fields
:::

::: tip Do
![Compact UI for creating a new album with text fields spanning the entire width.](../../../assets/images/798a9d9c-mvuo52mk-28_do.webp)

At compact breakpoints, text fields can span the full width of a window
:::

::: tip Do
![Larger breakpoint showing text fields bordered by image to contain width.](../../../assets/images/c9573467-mvuo6fuy-29_do.webp)

For medium and expanded breakpoints, text fields should be bound by flexible margins, containers, or placed alongside other elements
:::

### RTL languages

All elements of the text field, including text entry and icon placement, should be reversed in right-to-left (RTL) languages.<br><br>Only reverse icon symbols according to the [bidirectionality & RTL guidelines](../../foundations/layout/bidirectionality-rtl.md).

![A RTL text field with icon and supporting text flipped in position.](../../../assets/images/2008aa03-mvuo9g06-30.webp)

In RTL languages, text should input from the right, and icon placement should be flipped. Shown in English as an example.

## Connected text fields

Text fields can be customized to group a small number of related text fields together, making content easier to digest.

Note: This behavior is not built into the component itself. It must be set for each use.

![2 UIs showing sign-in and account creation forms using connected text fields to group personal information.](../../../assets/images/bb07dfe2-mvuodieu-31.webp)

Connected fields create relationships between similar kinds of content

Only group three text fields or fewer. If more fields are needed, use drop down fields for additional options.

::: tip Do
![3 connected text fields with related information.](../../../assets/images/a86f42be-mvuonqk1-32_do.webp)

Group three or fewer text fields together
:::

::: danger Don't
![A contact form with 5 connected text fields.](../../../assets/images/04e6d6ae-mvuooqun-33_dont.webp)

Avoid grouping more than three text fields
:::

### Don’t group error text for multiple connected fields

Error text on connected fields should appear below the impacted text field, pushing down the next connected field.

Once the error is resolved, the text fields should reconnect.

![Connected text fields with error text pushing apart two rows of fields.](../../../assets/images/7de3ad4b-mvuotlxe-34.webp)

Errors in connected fields still appear beneath each field

### Connected text fields only have one line of error text

Error text on connected text fields must be one line only.  

If the error text looks like it may wrap to a second line, use standard text fields instead.

::: danger Don't
![Error text on a connected field incorrectly wraps to a second line.](../../../assets/images/b62d0270-mvuowe98-35-dont.webp)

If a second line of error text is needed, don’t connect the text fields
:::

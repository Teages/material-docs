---
title: Writing and text
slug: foundations/writing/text-resizing
section: foundations
source: https://m3.material.io/foundations/writing/text-resizing
updated: 2026-07-17T05:36:35.129Z
tab: Text resizing
description: Ensure text is helpful, clear, and resilient to change
header_image: ../../../assets/images/5f73260c-mrodc2bu-accessibility.webp
---

# Writing and text

Ensure text is helpful, clear, and resilient to change

[Best practices](best-practices.md) · [Text truncation](text-truncation.md) · **Text resizing**

## Text resizing

### Background

People with low vision or those who prefer large text must be able to scale up the size of text in a UI. This adjustment is often performed through a device OS setting or in-app option.

UIs should support a minimum text increase of 200%.

Most components behave the same when text is resized:

- Text and line height scale up proportionally, multiplied by scale value
- Padding remains constant at 1x the default size
- Spacing between elements in a component remain constant at 1x the default size

![Padding is the same on the top and bottom edges of the buttons.](../../../assets/images/88c1842b-lwj5gijr-8.webp)

Button text displayed at 1x, 1.3x, and 2x scales. All have top and bottom padding of 8dp.

![Button text displayed at 1x, 1.3x, and 2x scales. All have left and right padding of 24dp.](../../../assets/images/bb7502f8-lwj5gt05-9.webp)

Left and right padding remains constant at 24dp as the text size increases.

When text resizing isn't controlled by the device OS, offer multipliers such as 1.5x or 2x to allow users to increase the text size. Using multipliers to scale text can result in values with decimals, but this approach is more feasible for implementation.

To calculate a font's size using multipliers, take the **default&#xA0;**__font size__ (density = 0) and **multiply it by the scale value**.

![Button with label text at 1x and 2x scale.](../../../assets/images/36b25164-lwj5h7wy-10.webp)

For example, if a font is 14pt at 1x scale, then the font size should be 28pt when enlarged to 2x scale: (14pt) x (scale value 2) = 28.

Components that don't include text, like progress indicators, checkboxes, or radio buttons, aren't affected by text resizing.

::: danger Don't
![Icon button with the icon shown at 1x scale and incorrectly at 2x scale.](../../../assets/images/eaa43032-lwj5hl59-11.webp)

When designing for text resizing, don't resize components without text
:::

![Menu with labels at 1x scale.](../../../assets/images/4536f30e-lwj5hzv6-12.webp)

UI text displayed at 1x

![Menu with labels at 2x scale.](../../../assets/images/dbd1ca98-lwj5iftq-13.webp)

UI text displayed at 2x in which only text and line height is enlarged; the padding between components remains the same as in the 1x UI.

### Designing for large type

Large type is used regularly by people with low vision and those with difficulty processing written words. They tend to increase text size:<br>

- To make it easier to read
- To limit interruptions and focus on one task
- To avoid overwhelming their senses

Use these methods to design a product to handle large type properly.

![Menu with labels at 2x scale.](../../../assets/images/23a785e9-m4bi7b7k-13-b.webp)

Text that is too small and dense can appear overwhelming and difficult to read

![Menu with labels at 1x scale.](../../../assets/images/3d61a204-m4bi7fz7-13-a.webp)

Larger text can help people focus on one decision at a time and improve understanding

### Methods

Avoid common text resizing issues by increasing container size, reflowing layout, enabling scrolling, and adding tooltips.

![Side by side of 4 commonly found issues when resizing text up.](../../../assets/images/3cd194d0-lwj5iwyv-14.webp)

1. Unresponsive container; unintentionally clipped text
2. Unresponsive text
3. Overlapping elements
4. Unwanted truncation

#### **Increase container size**

Resizing containers can prevent text from overlapping, clipping, or truncating.

Consider how text might reflow in a way that allows the eye to follow the end of one line to the beginning of the following line.

<br>

#### **Reflow the layout**

Consider reflowing the layout, especially when components grow very long. To accommodate larger text, components can be stacked on top of one another, rather than fixed side-by-side.

![left: buttons placed side-by-side. Right: buttons stacked on top of one another.](../../../assets/images/b44bdda5-lwj5jdor-15.webp)

1. UI displayed at 1x: buttons positioned side-by-side in a standard layout
2. UI displayed at 2x: buttons stacked to fit the limited horizontal width after text is resized

#### **Enable content to scroll**

When long strings of enlarged text don’t fit on one screen, consider adding a scrollbar to provide access to more content.

Vertical scrolling is preferable to horizontal. Users should only be asked to scroll in one direction, rather than both vertically and horizontally.

![Dialog with a lot of text at 2x size. The text is cut off but accessible when scrolling.](../../../assets/images/be046038-lwj5ldz9-16.webp)

Some screens may not be able to resize and display necessary content. In this situation a scrollbar can be used to access more text.

#### **Use touch & hold tooltips to provide enlarged labels**

Some components, such as app bars and navigation bars, position text in spaces with stricter space and character limits. In these situations, you can add a tooltip to display enlarged content in the UI.

In this case, the text size in the component remains displayed at 1x while the scaled up text is displayed in a tooltip on touch & hold.

Tooltips are the best choice for displaying enlarged text in:  

- Top app bar
- Navigation bar
- Navigation rail
- Tabs, when fixed to the top of a screen and don’t move off-screen upon scrolling

::: tip Do
![Tooltip on navigation rail displays scaled up label text.](../../../assets/images/b1710623-lwj5lr50-17.webp)

Scale up text in an adjacent tooltip to maintain space in a UI for consuming content.
:::

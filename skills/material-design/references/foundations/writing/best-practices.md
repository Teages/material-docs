---
title: Writing and text
slug: foundations/writing/best-practices
section: foundations
source: https://m3.material.io/foundations/writing/best-practices
updated: 2026-07-17T05:36:35.129Z
tab: Best practices
description: Ensure text is helpful, clear, and resilient to change
header_image: ../../../assets/images/5f73260c-mrodc2bu-accessibility.webp
---

# Writing and text

Ensure text is helpful, clear, and resilient to change

**Best practices** · [Text truncation](text-truncation.md) · [Text resizing](text-resizing.md)

![Writing and text](../../../assets/images/5f73260c-mrodc2bu-accessibility.webp)

## Accessibility text

Accessibility text refers to text that is used by screen reader accessibility software, such as Google’s TalkBack on Android, Apple’s VoiceOver on iOS, and Freedom Scientific’s JAWS on desktop. Screen readers read aloud the on-screen text and elements (such as buttons), including both visible and nonvisible alternative text.

### Adjacent text

To make an image more accessible, the text in and around images should consider presenting key information about the image.

![Stacked card with image, caption, and adjacent text identified.](../../../assets/images/ee95c112-lwj55hv4-8.webp)

1. Image
2. Caption
3. Adjacent text

### Captions

Captions are the text that appear below an image. They explain contextual information about the image to help the reader understand how it relates to the content. Both sighted and screen reader users rely on captions for descriptions of images.

::: tip Do
![Stacked card with image, alt text as caption, and adjacent text identified.](../../../assets/images/9dd2c763-lwj5628d-9.webp)

Use captions to help readers understand how the image relates to the content
:::

### Embedded text in images

Screen readers are unable to read text that is embedded in imagery. If there is essential information embedded as text in the image, include the essential information in the [alt text](../content-design/alt-text.md).

::: warning Caution
![Stacked card with image, caption overlayed on image, and adjacent text.](../../../assets/images/5fb10f72-lwj56jdc-10.webp)

Take caution when embedding essential information anywhere a screenreader can't access, like text inside an image
:::

### Alternative text (Alt text)

Alt text helps translate a visual UI into a text-based UI. Alt text is a short label (up to 125 characters) in the code that describes an image for users who are unable to see them. Since alt text is only for images, there is no need to add “image of” or “picture of” to the alt text. A screen reader will read the alt text aloud in place of the image. 

Alt text is valuable for sighted users, as well, because alt text appears if an image fails to load. Include targeted keywords to help inform the user about the image. Keywords can also improve search engine optimization (SEO).

[Learn more about writing alt text](../content-design/alt-text.md)

::: tip Do
![A DJ standing in front of music equipment with alt text underneath describing image.](../../../assets/images/ce8fdf59-lwj573aa-7.webp)

Use alt text to convey what the image is showing in an informative, short phrase. Alt text example: A DJ performs a set under lights and lasers
:::

## Text color

### Essential and non-essential elements

Informative images have essential and non-essential elements. Essential information should have a 3:1 minimum color contrast for large text and 4.5:1 for small text.

![SIM card installation with essential and non-essential elements.](../../../assets/images/7f4d5ff3-lwj57nfl-11.webp)

The illustration contains both essential and non-essential information:

1. Essential: The text meets all contrast ratios and size requirements
2. Essential: An illustrative visual representation of the instructions that follows color contrast guidelines
3. Non-essential: The decorative elements create background and personality for the illustration. They do not relay information and do not have to meet Material's contrast requirements.

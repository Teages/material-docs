---
title: Typography
slug: styles/typography/editorial-treatments
section: styles
source: https://m3.material.io/styles/typography/editorial-treatments
updated: 2026-08-28T15:09:40.768Z
tab: Editorial treatments
description: Use typography to make content readable and beautiful
header_image: ../../../assets/images/d80420f7-mroebtvb-typography.webp
---

# Typography

Use typography to make content readable and beautiful

[Overview](overview.md) · [Fonts](fonts.md) · [Type scale & tokens](type-scale-tokens.md) · [Applying type](applying-type.md) · **Editorial treatments**

<a id="19e5796e-9db8-4687-b20c-c6cee77e7df8"></a>

## Editorial treatments

Editorial treatments are standalone, showcase moments driven by type. They involve dynamic, attention-grabbing use of custom sizes, which can involve larger display type or a blockier look and feel. They should depart from purely functional layouts or basic stages in a user flow. 

In the expressive system, editorial treatments can be combined with elements such as motion, shape, or color, to create product-wide hero moments.

![A series of editorial moments making dynamic use of type, including a calculator, lock screen, and temperature.](../../../assets/images/c3c8a07b-madq1nd5-01type.webp)

In editorial treatments, type can freely dominate the screen

## Examples of editorial treatments

Use editorial treatments in three key ways: to celebrate content, to highlight the voice of the user, or to draw attention to bespoke functionality within the product.

### Celebrating content

Editorial treatments can dramatically take over the screen to mark a particular user action, memory, or preference.

Try matching the text to the tone of the product or a strong emotion, like a narrow, thin style for serenity, or a bolder, italicized style for liveliness.

![Large type reading “Mesa Verde National Park” with a hiker in the foreground.](../../../assets/images/ba67d6fe-madq59l2-02.webp)

Use an exuberant cover image for a photo album, here shown with Roboto Flex

### Voice of the user

Express the voice of the user by letting them personalize the appearance of typography or by adjusting text based on their input.

Use customization selectively to frame a user’s mood and make it stand out.

![A text exchange in which one party is responding enthusiastically in extremely large letters.](../../../assets/images/56dfe4e4-madq8d7w-03.webp)

A response with the right type treatment can convey ecstatic emotion. Here, the text is shown in Roboto Flex and PT Serif Caption.

### Bespoke functionality

Editorial treatments can also be used to help express moments of unique functionality within the product experience.

![A slider to adjust bedroom lights. The characters increase in width and weight as the brightness is increased.](../../../assets/images/ec7d5bd4-madqb4ho-04.webp)

The increase in the bedroom light brightness prompts an algorithmic response in the width and weight axes

## Editorial treatment best practices

As there is intentionally much room for choice in developing editorial treatments, there are a few guard rails that will prevent inconsistency, illegibility, or distracting design.

These best practices include:

- Ensuring consistency between similar-looking editorial moments, creating tokens for each where needed
- Matching the emotional tone of text to the task at hand
- Not mixing multiple or clashing styles in the same layout
- Not mimicking personalization theming

::: tip Do
![A UI showing two instances of editorial treatments with consistent styling.](../../../assets/images/45b27899-madqewpk-05.webp)

Create tokens for editorial treatments to apply them consistently in your product
:::

::: warning Caution
![A UI featuring a name in which the first is using a different custom type treatment than the last.](../../../assets/images/d1f2d8cb-maeb01ji-06.webp)

Use caution when mixing different editorial treatments in the same layout. Try to keep them consistent.
:::

## Use variable axes to make editorial treatments

Adjust variable font axes like weight, grade, width, and optical size to match the font to the feeling. Baseline and emphasized type styles can still be used. Though, editorial treatments shouldn’t be used in labels or just to give information.

### Weight

Weight is the primary attribute that defines the overall thickness of a typeface’s strokes in any given font. The most common weights are regular and bold, but weights can cover extremes from the very light to the very heavy.

If the typeface is variable, it provides a full, continuous range of stroke thicknesses, making the number of weights effectively unlimited.

[Learn more about weight on Google Fonts](https://fonts.google.com/knowledge/choosing_type/exploring_typefaces_with_multiple_weights_or_grades)

![Many examples of Roboto Flex weights.](../../../assets/images/c2b1a2e1-maeb490s-07.webp)

A variable font, Roboto Flex offers a fluid range of weights

::: warning Caution
![Light text in use as body text.](../../../assets/images/c58dcb96-madqr5nh-08.webp)

Be careful when using very light weight for body text. Lower-resolution displays can struggle to show thin typography, especially at small sizes. Instead, consider lighter weights at larger font sizes, such as display type.
:::

::: warning Caution
![Navigation bar using bold typography for label text, making it challenging to read.](../../../assets/images/2bc9e623-maebxgxh-09.webp)

Excessive weight at smaller sizes can make text harder to read
:::

### Grade

Grade is a secondary modifier of a typeface’s optical weight, independent of the weight axis. Both weight and grade axes affect a letter’s thickness, but adjustments with grade are much more granular and don’t change any letter widths or line breaks.

[Learn more about grade on Google Fonts](https://fonts.google.com/knowledge/choosing_type/exploring_typefaces_with_multiple_weights_or_grades)

![Three ampersands set in Roboto Flex without grade over Roboto Flex with 150 grade.](../../../assets/images/66d8afad-madqz6gm-11.webp)

Roboto Flex offers a positive grade of 150 and a negative grade of 200

![A light and dark screen each showing the letter B.](../../../assets/images/bd252fdd-madr3fuu-12.webp)

When switching between dark and light mode, the same text may appear heavier despite having the same settings. Consider using a negative grade to counteract this.

![A list of amenities where the filter chip for “Elevator” and “Cats OK” are selected and have a heavier grade applied.](../../../assets/images/36645c65-maec8aam-13.webp)

Grade can change the emphasis without reflowing text

### Width

Width is the result of how much horizontal space is taken up by a typeface’s characters.

A narrow width allows more characters to fit per line while a wider width may offer more personality.

[Learn more about width on Google Fonts](https://fonts.google.com/knowledge/glossary/width)

![The letter ‘N’, set in Roboto Flex, rendered in varying widths.](../../../assets/images/a16d6a3e-maecbedx-14.webp)

Roboto Flex offers a fluid range of widths, from 25 to 150

::: tip Do
![A bottom navigation bar with four icons using narrow label text under the icons.](../../../assets/images/dcfc4ab8-madrfrnd-15.webp)

A thinner width can allow for more characters to fit at small sizes, such as in a label
:::

::: danger Don't
![Top app bar with the title best thrift stores in wide type next to three icons.](../../../assets/images/eada406c-maecc80f-16.webp)

Since wider styles take up more space, avoid using them for areas with limited space, such as in a top app bar
:::

### Optical size

Optical sizes are different versions of a typeface optimized for use at different sizes.

Small size designs focus on enhancing readability, while large size designs can show off the intricacies of the letter forms and offer many more weights and widths.

[Learn about choosing typefaces that have optical sizes.](https://fonts.google.com/knowledge/choosing_type/choosing_typefaces_that_have_optical_sizes)

<br>

![The word hello at a small optical size overlaid over the word hello at a large optical size.](../../../assets/images/a494dde6-maecgvtl-17.webp)

The typeface Literata has a continuous range of optical size, from 7pt to 72pt

::: tip Do
![The words “massive” and “tiny” with optical sizes that match their type size.](../../../assets/images/2d8f039f-madru5uv-18.webp)

Use an optical size that matches your type size
:::

::: danger Don't
![Two paragraphs of text set with an optical size larger than the type size.](../../../assets/images/84058be5-maechab8-19.webp)

Don’t use large optical type sizes at small sizes. Instead use a smaller optical size, if available.
:::

---
title: Typography
slug: styles/typography/applying-type
section: styles
source: https://m3.material.io/styles/typography/applying-type
updated: 2026-08-28T15:09:40.768Z
tab: Applying type
description: Use typography to make content readable and beautiful
header_image: ../../../assets/images/d80420f7-mroebtvb-typography.webp
---

# Typography

Use typography to make content readable and beautiful

[Overview](overview.md) · [Fonts](fonts.md) · [Type scale & tokens](type-scale-tokens.md) · **Applying type** · [Editorial treatments](editorial-treatments.md)

## Applying type

The Material 3 type scale organizes styles into five roles that are named to describe their purposes: display, headline, title, label, body. Each role has three sizes: large, medium, and small. These roles and sizes create clear page hierarchy and work across many devices.

## Roles

### Display

There are three display styles in the default type scale: Large, medium, and small. As the largest text on the screen, display styles are reserved for short, important text or numerals. They work best on large screens.

For display type, consider choosing a more expressive font, such as a handwritten or script style.

If available, set the appropriate optical size to your usage.

<br>

![Example display typeface.](../../../assets/images/bc99c507-macjmd1h-01.webp)

An expressive typeface can be used for display styles, as shown here with Bagel Fat One

![Card featuring display size font.](../../../assets/images/ec9bb51d-macjqddd-02.webp)

A card using a display size

![Large expressive typeface set above text.](../../../assets/images/03d706ad-macjwt1d-03.webp)

An expressive typeface can entice readers to engage with an eye-catching design, as shown here with Anton

### Headline

Headlines are best-suited for short, high-emphasis text on smaller screens. These styles can be good for marking primary passages of text or important regions of content.

Headlines can also make use of expressive typefaces, provided that appropriate line height and letter spacing is also integrated to maintain readability.

![Example expressive headline typeface on phone screen.](../../../assets/images/90479c13-macjyz7x-04.webp)

Expressive typefaces can be used for headlines styles as well, as shown here with Anton

![The name Ana Russo in headline style in a contact card.](../../../assets/images/2fe12ac3-mack0w9r-05.webp)

Headline style used for short text on a small screen

![Headline style set above body text.](../../../assets/images/960dfa8a-mack28hn-06.webp)

Dialog using a headline style

### Title

Titles are smaller than headline styles, and should be used for medium-emphasis text that remains relatively short. For example, consider using title styles to divide secondary passages of text or secondary regions of content.

For titles, use caution when using expressive fonts, including display, handwritten, and script styles.

![An article card using title style for the article title.](../../../assets/images/c76c4de8-mack408c-07.webp)

A news article title using the title style to capture attention, as shown here with Bebas Neue

![Top app bar using title style for the contact name, Aki Aro.](../../../assets/images/5f26a43d-mack6viy-08.webp)

App bar using title style

![Title style stating ‘Top News’ above headlines.](../../../assets/images/dac0eb9c-mack8igb-09.webp)

Example of title style applied to a category header: Top News

### Body

Body styles are used for longer passages of text in your app.

Use typefaces intended for body styles, which are readable at smaller sizes and can be comfortably read in longer passages.

Avoid expressive or decorative fonts for body text because these can be harder to read at small sizes.

![Body-style typeface.](../../../assets/images/14f83014-mackbvpu-10.webp)

Body styles must be readable for long passages

![Body style text in article.](../../../assets/images/7bb7bbf9-mackfzlx-11.webp)

Body style used throughout an article about pesto

![Three stacked examples of body style in app setup flow.](../../../assets/images/c4b4ae8b-mackjtaf-12.webp)

Example of body style used throughout a setup flow

### Label

Label styles are smaller, utilitarian styles, used for things like the text inside components or for very small text in the content body, such as captions.

Buttons, for example, use the label large style.

![Several label-style buttons on compact window.](../../../assets/images/777a8cce-m845h3dq-13-3p.webp)

Label styles should enable quick reading at small sizes, such as in buttons

![Music player timecode featuring label style.](../../../assets/images/fa8b9bbe-mackqp3j-14.webp)

A music player using label style for the timecode

![Five labels set horizontally across the navigation bar.](../../../assets/images/d52e7ecc-mafuf50h-15.webp)

A navigation bar using label style for the destination text

## Typesetting

Vertical typesetting relies on padding, bounding boxes, and baselines to ensure text legibility at any size.

Take engineering considerations and the conventions of your platform into account when making decisions for typesetting, text resizing, density, and using text in adaptive layouts.

### Using padding and bounding boxes

Use this method for web products, and iOS products, where applicable. Note that some design tools also use bounding boxes for typesetting, but their methods vary and will need to be reconciled with the engineering implementation.

In web UIs, the line height and bounding box height are the same. Text is vertically centered within the bounding box, following the “[half-leading](https://www.w3.org/TR/css-inline-3/#leading-trim)” behavior established by CSS.

The vertical position of the text isn’t controlled directly, but through the combination of the bounding box and font metrics.

![Diagram of bounding box equaling line height.](../../../assets/images/e39ef2e7-mackyuk9-16.webp)

The bounding box height is defined by the line height specified, with equal space placed above and below the text

Padding is the space between UI elements, such as between an image and a bounding box, or between the inner edge of the bounding box and the text.

![Diagram of 20 dp padding above text.](../../../assets/images/f4c28697-macl0ia5-17.webp)

The padding surrounding the text bounding box

Specify the distance of UI elements from fixed reference points, such as the container edge. For the web, automate this calculation using Sass or CSS.

::: tip Do
![Measurements of label text padding.](../../../assets/images/8673bb86-macl33y5-18.webp)

Use line-height, padding, and container measurements for setting typography on the web and iOS
:::

Vertical alignment using padding and bounding boxes:

1. **Line height** 

   <br>

   Measure the height of the bounding box.
2. **Centering** 

   <br>

   Ensure equal top and bottom padding around the inner edge of the bounding box by using center align
3. **Spacing** 

   <br>

   Use the height of the bounding box, and top and bottom padding to determine spacing

![Diagram of using padding and bounding boxes to measure line height, alignment, and spacing,](../../../assets/images/35586afa-macl7cnr-19.webp)

<br>

### Using the baseline

Use this method for Android products or platform-agnostic specs.

The baseline is the invisible line upon which a line of text rests. In Material Design, the baseline is an important specification in measuring the vertical distance between text and an element.

![Diagram indicating the baseline of text.](../../../assets/images/d21fa355-macldncz-20.webp)

A line of text rests on the invisible baseline

For Android, specifying distances relative to baseline enables accurate implementation.

The baseline can also be used to communicate text position between designers in a way that's agnostic to the platform or design tool.

::: tip Do
![Diagram of the distances between overline and container edge, plus subhead, overline, and caption text.](../../../assets/images/ea7ef6fc-mafug7pc-21.webp)

Android screens rely on distance to baselines for spacing
:::

Vertical alignment using the baseline: 

1. **Line height&#x2028;**

   <br>

   Measure distance from the text baseline of one line to the text baseline of the next line
2. **Centering** 

   <br>

   Specify center alignment as a reference instead of measuring the distance to the text baseline
3. **Spacing** 

   <br>

   Use the distance from a reference point to the text baseline

![Diagram of using distance to baseline to measure line height, alignment, and spacing.](../../../assets/images/1e7b6c0d-macln6jx-22.webp)

<br>

## Ensuring readability

**Line height**

Line height is the space between each line of text and is directly connected to type size.

Material’s type tokens are optimized for intended size and use.

![An example of larger type with a line height ratio of 1.2](../../../assets/images/13def3ec-macludjq-23.webp)

For larger type legibility using styles like title, headline, and display, we recommend a line height ratio of 1.2 times the type size

![An example of body type with a line height ratio of 1.5.](../../../assets/images/c7ca385e-maclv7q4-24.webp)

For smaller body copy using styles like body and label, we recommend a line height ratio around 1.5 times the type size. If your line height is too tight, you’ll undermine the flow of the text. Too loose, and the lines won’t feel cohesive.

<a id="f0f79df7-3174-4012-871e-93ce9a89d08b"></a>

**Tabular numbers**

Use tabular figures (also known as monospaced numbers) rather than proportional digits in tables or places where values may change often, such as clocks.

Use monospaced tabular numbers to keep values optically aligned for better scanning.

![Vertical view showing the spacing variation in proportional numbers versus monospacing of tabular numbers.](../../../assets/images/f6814eb3-macly990-25.webp)

1. Proportional numbers
2. Monospaced tabular numbers

<br>

![Times displayed in tabular numbers.](../../../assets/images/327d91ca-maclzivd-26.webp)

Use tabular numbers to prevent layout shifting when values change, such as in a clock UI

## Using Material Symbols with typography

Properly aligning typography with Material Symbols can improve cohesion and unity in your product. [Learn more about matching icons and text](../icons/applying-icons.md#f9db4adc-ca78-473f-85eb-a351b73c39ac)

## Accessibility

### Color & contrast

Support visual accessibility by choosing the appropriate **color contrast** between your product’s text and background. Contrast is the perceived difference between the lightness or darkness of two colors, and is quantified by a **contrast ratio**.

![Contrast between two colors, quantified by a contrast ratio, supports visual accessibility.](../../../assets/images/217e881f-madkak1u-27.webp)

Label styles should enable quick reading at small sizes, such as in buttons

Text should achieve sufficient contrast between its color and that of its background. 

Material aims for two main text contrast levels:

- 3:1 for large text
- 4.5:1 for small text

[Learn more about contrast ratios](../../foundations/designing/color-contrast.md#b248ecd2-9abd-4877-8f5e-ebfbb87e2048)

![Large text should achieve a contrast ratio of 3:1.](../../../assets/images/63e18ee7-madpdpks-28.webp)

Large text should achieve a contrast ratio of 3:1

![Small text should achieve a contrast ratio of 4.5:1.](../../../assets/images/e8787836-madpf3uf-29.webp)

Small text should achieve a contrast ratio of 4.5:1

The default color for typography is **on surface**, although **on surface variant** is a strong alternative.

![Diagram showing the default color for text is "on surface."](../../../assets/images/57fcac4d-madpks74-30.webp)

Default typography colors

<a id="24856f70-f759-45df-a06c-92018f286083"></a>

For hyperlinked text appearing on top of a surface color, use primary. However, tertiary can be used to make links less prominent.

Hyperlinked text must also be underlined.

![In a paragraph, md.sys.color.primary color is applied to an underlined hyperlink.](../../../assets/images/b8dfba30-madprtta-31.webp)

Hyperlinks should be underlined and use primary or tertiary color

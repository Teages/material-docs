---
title: Icons
slug: styles/icons/applying-icons
section: styles
source: https://m3.material.io/styles/icons/applying-icons
updated: 2026-07-17T05:07:13.788Z
tab: Applying icons
description: Icons are small symbols to easily identify actions and categories
header_image: ../../../assets/images/511d9036-mroe74iw-customizing-material.webp
---

# Icons

Icons are small symbols to easily identify actions and categories

[Overview](overview.md) · [Designing icons](designing-icons.md) · **Applying icons**

## Icon & Material Symbol styles

Material Symbols are the new default, and are available in three styles: **outlined, rounded,&#xA0;**&#x61;n&#x64;**&#xA0;sharp**. (The legacy Material Icons continue to be available, but don’t have the variable font capabilities of Material Symbols.)

### Outlined style 

Outlined symbols use stroke and fill attributes for a light, clean style that works well in dense UIs. The stroke weight of outlined icons can be adjusted to complement or contrast the weight of your typography.

![Examples of outlined symbols with stroke and fill attributes.](../../../assets/images/73972abf-mltewg4l-3p-icons-simple-sm.webp)

Outlined style

![Outlined icon set on grid.](../../../assets/images/a610f808-mlteyie2-3p-icons-simple-sm-1.webp)

2dp outlined icons remain readable across sizes and applications

![Four filled symbols showing full body human and proprietary icons.](../../../assets/images/cca181af-mltezfir-3p-icons-simple-sm-2.webp)

For optimal legibility and recognition, some symbols should remain filled, such as full body human icons or proprietary icons

![Thin-lined outlined symbols correspond to app typography.](../../../assets/images/45bc9858-mltf0cys-3p-icons-simple-sm-3.webp)

The lighter stroke weight of these outlined symbols mirrors the thin lines of the app’s typography

### Rounded and sharp styles

Rounded symbols use a corner radius that pairs well with brands that use heavier typography, curved logos, or circular elements to express their style.

Sharp symbols display corners with straight edges, for a crisp style that remains legible even at smaller scales. These rectangular shapes can support brand styles that aren’t well-reflected by rounded shapes.

![Examples of rounded-style icons.](../../../assets/images/8a1b7427-mltf1xps-3p-icons-simple-sm-4.webp)

Rounded-style icons

![Examples of sharp-style icons.](../../../assets/images/b8e4c480-mltf2lz3-3p-icons-simple-sm-5.webp)

Sharp-style icons

![Plus icon as a round icon.](../../../assets/images/1f6da9ad-mltf3wv6-3p-icons-simple-sm-6.webp)

Corner radii for round icons

![Plus icon as a sharp icon.](../../../assets/images/85382b1a-mltf4gzj-3p-icons-simple-sm-7.webp)

Square corner radii for sharp icons

![Travel app with rounded buttons and rounded icons.](../../../assets/images/c0ba1df7-mltf5q1f-3p-icons-rounded.webp)

This app uses rounded buttons and round icons

![Six icons implementing sharp style.](../../../assets/images/9284bd59-mltf6rl4-3p-icons-sharp.webp)

The 0dp corner radius of the sharp icon set echoes this app’s rectangular design details

## Customizing Symbols

Material Symbols have four adjustable stylistic variable font attributes called **axes**. An axis is a typographic term referring to the attribute of a symbol that can be altered to create visual variations. 

Each style symbol contains four axes: **weight, fill, grade,** and **optical size**.

### Weight

Weight defines the symbol’s stroke weight, with a range of weights between thin (100) and bold (700). Weight can also affect the overall size of the symbol.

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flxyimvha-GM3-Styles-Icons-GoogleSymbols-2-v01.mp4?alt=media" aria-label="Gradual increase of symbols from thin to bold."></video>

A symbol in a range of weights

![400 regular-weight icons used in standard navigation drawer and modal navigation drawer.](../../../assets/images/98a991d2-mltfgz8n-4.webp)

400 regular-weight symbols

::: danger Don't
![Photo gallery using 100 weight icons.](../../../assets/images/531239d2-mltfibed-5.webp)

Don't use the lightest weight for standard-size (24dp) icons. The minimum weight for this size should be 200.
:::

::: warning Caution
![Three side-by-side 24p standard symbols.](../../../assets/images/9312aeb5-mltfjhty-6.webp)

Be careful using excessive weight for standard 24dp symbols
:::

::: tip Do
![Navigation rail with consistent symbol weights.](../../../assets/images/4eb1002b-mltfkfrj-7.webp)

Apply weights consistently
:::

::: danger Don't
![Navigation rail with varying symbol weights.](../../../assets/images/7aaa05a6-mltfkvco-8.webp)

Don’t mix different weights
:::

### Fill

Fill gives you the ability to transition from a more outlined style to a reversed or more filled style.

A fill attribute can be used to convey a state of transition, such as unfilled and filled states. Values range from 0 to 1, with 1 being completely filled. Along with weight, fill is a primary attribute that impacts the overall look of a symbol.

![Unfilled icons.](../../../assets/images/ed832a78-mltfngpy-9.webp)

Unfilled symbols with fill set to 0

![Set of filled icons.](../../../assets/images/679b6f74-m0zq1u30-10.webp)

Filled symbols with fill set to 1

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flxyion1g-GM3-Styles-Icons-GoogleSymbols-5-v01.mp4?alt=media" aria-label="Four filled symbols in selected and unselected states set in bottom navigation."></video>

Bottom navigation with filled symbols in selected and unselected states

### Grade

Weight and grade affect a symbol’s thickness. Adjustments to grade are more granular than adjustments to weight and have a smaller impact on the size of the symbol.

Grade is also available in some text fonts. Grade levels between text and symbols can be matched for a harmonious visual effect. For example, if the text font has a -25 grade value, the symbols can match it with a suitable value of -25.

![Symbol thickness at grade 0 and at negative grade.](../../../assets/images/ef52ba87-mltfqxv6-12.webp)

1. At grade 0, the thickness of the symbol does not change
2. At negative grade, the thickness of the symbol appears lighter

Grade can also compensate fo&#x72;**&#xA0;visual bleed**, which is when images can look bigger or smaller depending on the color contrast. To match the apparent icon size, the default grade for a dark icon on a light background is 0, and -25 for a light icon on a dark background.

![Button with icon and text in light UI.](../../../assets/images/17e3cacb-mltfs7t4-13.webp)

Icon button featuring a 0 default grade symbol in light UI

![Button with icon and text in dark UI.](../../../assets/images/c20caa3f-mltfsk4i-14.webp)

Icon button featuring a negative grade symbol in dark UI

To make strokes heavier and more emphasized, use positive value grade, such as when representing an active icon state.

![Photo icon in active state appearing bolder.](../../../assets/images/55e83d1a-mltftgny-15.webp)

An icon with active state using positive value grade for emphasis

### Optical sizes

Optical sizes range from 20dp to 48dp.

For the image to look the same at different sizes, the stroke weight (thickness) changes as the icon size scales. Optical size offers a way to automatically adjust the stroke weight when you increase or decrease the symbol size.

![Four icons gradually increasing in optical size.](../../../assets/images/292319a3-mltfunii-16.webp)

Four optical sizes, 20dp, 24dp, 40dp, 48dp

Traditionally, icons are resized from a 24dp source vector, resulting in a large scaled icon that’s too heavy compared to the original. With the optical size axis, you can maintain the stroke weight (thickness) as the icon size grows.

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flxyiqgos-GM3-Styles-Icons-GoogleSymbols-6-v01.mp4?alt=media" aria-label="Side-by-side scaling view showing a Material icon and a Material Symbol."></video>

1. Material icon
2. Material Symbol

![Desktop dropdown menu with icon in active state.](../../../assets/images/73bcdf41-mlhj7jch-18.webp)

Use 20dp optical size value for dense layouts on desktop

![Forward and reverse symbols highlighted on device.](../../../assets/images/05f2817f-mlhj7te6-19.webp)

Use larger size 40dp–48dp symbols when primary actions need to be highlighted

<a id="f9db4adc-ca78-473f-85eb-a351b73c39ac"></a>

## Using Material Symbols with typography

Material Symbols are designed with similar considerations to typefaces, and often appear alongside text. Choosing the right icon set can tie the content of an interface together, enhancing the cohesive branded feel of your product.

![Selections of icons and typography examples in different contexts where weights and sizes are paired.](../../../assets/images/f2d39ea9-mltfz81y-29-alt.webp)

Match the optical weight and size of text and icon to ensure consistency

::: tip Do
![Text and icon that are the same size.](../../../assets/images/89dd1a55-mlhjbtka-30-do.webp)

Use the same size for your Material Symbols and text
:::

::: danger Don't
![A small icon mismatched with larger text.](../../../assets/images/5552005a-mlhjcgls-31-dont.webp)

Don’t mix the sizes of your symbol and text
:::

::: tip Do
![An icon and text that are the same optical weight.](../../../assets/images/6312eac8-mlhjcu6l-21-do.webp)

Use the same optical weight for your symbol and text
:::

::: danger Don't
![An icon and text that have mismatched optical weight.](../../../assets/images/38d21598-mlhjd06m-22-dont.webp)

Don’t use different optical weights for Material Symbols and text
:::

::: tip Do
![Icon that has had its baseline shifted down 11.5%.](../../../assets/images/39cc5e4d-mlhjdahx-23.webp)

Shift down the baseline of symbols to approximately 11.5% of the text size
:::

::: danger Don't
![Icon and text that are using the same baseline.](../../../assets/images/08701f02-mlhjdnhz-24.webp)

Don’t use the same baseline for Material Symbols and text
:::

## Accessibility

Learn more about making your icons more accessible.

### Icons with a label text

Label text provides short, meaningful descriptions when symbols are more abstract. This can prove helpful in the case of navigation.

![Navigation bar showing four destinations, with 1 active destination featuring both icon and text label.](../../../assets/images/6f1b67c6-mltg9l6i-25.webp)

Label text provides short descriptions, especially useful for navigation

![Navigation bar with four destinations with only icons, no labels.](../../../assets/images/d38504e9-mltgabid-26.webp)

Use caution if icons are displayed without labels. Icon meaning should always be unambiguous and accessible for all users. Text labels can be omitted in specific circumstances where reduced visual impact is necessary.

### Small icons

Material Symbols can scale up or down in size without a loss of fidelity. Simple symbols, like stars for ratings, can be used on their own at any size, as long as they remain identifiable.<br><br>Other symbols should have an accompanying text label below 20dp to ensure their meaning is clear and to maintain accessibility. These symbols include:

- Complex icons, which are highly detailed or have multiple parts
- Icons with a key action, which are essential to using the product

### Target size

Adequate space should surround icons to allow legibility and interaction.

Symbols of 24dp should have a target size of 48dp by default.

![1. 24dp add symbol inside 48dp red square, 2. mobile UI with attach, add, and more symbols.](../../../assets/images/db2a6a87-mlthiy3k-27.webp)

1. Measurements
2. Placement

When a mouse and keyboard are the primary input methods, measurements may be condensed to accommodate denser layouts.

A 20dp size symbol can use a target size of 40dp.

![1. 24dp add symbol inside 48dp red square, 2. desktop UI with attach, add, and more symbols.](../../../assets/images/d8334a62-mlthk52l-28.webp)

1. Measurements
2. Placement

## Localizing icons

To make sure iconography translates effectively in local markets, test it across age groups, cultures, and languages, and follow these best practices:

- Use labels when icons and symbols are more abstract
- Remember that navigation items must have labels for clarity and accessibility
- Consider tech knowledge: people who use the internet a lot may have different understandings of icons than people who use the internet less

![Comparison of three UIs showing add to cart, add to bag, and add to basket.](../../../assets/images/91c2ec2d-mlthlq1i-icons-localizing.webp)

Translate icons for local markets. For example, different locales may prefer a cart, bag, or basket for checkout experiences.

### Cultural influence of colors and symbols

Color carries cultural significance and can convey different emotions in different cultures. White is commonly associated with purity in western cultures but symbolizes mourning in some eastern cultures.<br><br>Consider cultural interpretations of symbols. In many western cultures, owls represent wisdom, while some eastern cultures view them as a negative omen. When using or creating symbols, be mindful that their meanings can vary significantly across cultures.

![Comparison of UIs where red and green are warning colors.](../../../assets/images/a728b1af-mlthn4xa-colors-localizing.webp)

Think about how color translates. Some locales use red as a warning color, while others use green.

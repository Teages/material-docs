---
title: Color system
slug: styles/color/system/how-the-system-works
section: styles
source: https://m3.material.io/styles/color/system/how-the-system-works
updated: 2026-09-25T15:27:44.928Z
tab: How the system works
description: Create accessible, personal color schemes communicating your product's hierarchy, state, and brand
header_image: ../../../../assets/images/c104f12e-mroe1r89-color.webp
---

# Color system

Create accessible, personal color schemes communicating your product's hierarchy, state, and brand

[Overview](overview.md) · **How the system works**

## It's like paint-by-number

Imagine your product screen as a paint-by-number canvas:

- Each element on the screen has a number
- Each number is assigned a color

![UI in "x-ray" view where each element has a number instead of a color](../../../../assets/images/2cedc7f3-m4mxjs2l-1.webp)

Each part of a UI is assigned a "number," and each "number" is assigned a color

You can hand-pick a color for every "number" to create a static color scheme.

![Green icon button in the UI, assigned a hand-picked color using a color picker](../../../../assets/images/5ca5547e-m4mxjwiz-2.webp)

Static colors are hand-picked, like this green icon button

But now, you can also use Material's dynamic color system to automatically generate an entire palette of accessible colors for each "number" from a single source.

This source can be a user's wallpaper, or in-app content like imagery. If the source changes, the product colors update to match.

![Image showcasing how a source color is automatically applied to each "number"](../../../../assets/images/b006bab4-m4mxk5mu-3.webp)

Colors are generated dynamically from a user's wallpaper or in-app content

You can customize how dynamic color appears in your product by:

- Setting the color source
- Adding static or harmonized colors
- Changing which "numbers" are assigned to which elements

[Learn about advanced customizations](../advanced/define-new-colors.md)

![Image showing a color wheel where a light red color is picked, which then populates the UI. In this example, some UI elements have been mapped to different "numbers"](../../../../assets/images/cde329e6-m4mxkasm-4.webp)

The color source can be changed, automatically changing the color scheme. The UI elements can have other "numbers" assigned to them.

## Essential terms

### Color role 

Like the "numbers" on a paint-by-number canvas, color roles are assigned to specific UI elements. They have semantic names like **primary**, **on primary**, and **primary container,** and matching color tokens. [See all color roles](../roles.md)

### Dynamic color

Dynamic color takes a single color from a user's wallpaper or in-app content and creates an accessible color scheme assigned to elements in the UI. If the user's wallpaper or the in-app content changes, the colors in the UI will change to match.

### Static color

UI colors that don't change based on the user's wallpaper or in-app content. Static colors can be hand-picked or generated in design tools like the [Material Theme Builder](https://www.figma.com/community/plugin/1034969338659738588/material-theme-builder "Material Theme Builder (MTB) is a Figma plugin that allows markers to emulate the color extraction process for dynamic color and create custom tonal schemes."). Once assigned to their respective color roles and UX elements, the colors remain constant.

#### **Baseline static color**

The default static color scheme for Material products. [See the baseline color scheme](../static/baseline.md)

![Diagram illustrating the steps from source color to key colors to tonal palettes to color roles to the UI](../../../../assets/images/eb3dd870-ln9uzzb5-from-source-color-to-ui.webp)

The dynamic color process is automatic. A single source color is used to generate five key colors, which are used to make tonal palettes. Tones from the palettes are then assigned to color roles, which are in turn assigned to elements of the UI.

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgm3sandbox%2Fimages%2Flinbo537-MAT020.03-v3.mp4?alt=media" aria-label="How dynamic color schemes are created."></video>

The system generates dynamic color schemes using colors from images like wallpapers and in-app content

## How dynamic color generates color schemes

### 1. It starts with a source color

There are three ways to get a source color.

#### **A. Generate it from a wallpaper**

User-generated color is sourced from a user's personal wallpaper. The wallpaper is digitally analyzed through a process called quantization, and a single color is selected as the source color.

![Red source color is extracted from a wallpaper](../../../../assets/images/6f28989d-ln9v1jfc-wallpaper-source-color.webp)

Source color from a user's wallpaper

#### **B. Generate it from in-app content**

Content-based color is sources from in-app content, like an album thumbnail image, logo, or video preview. 

Like user-generated color, the image is digitally analyzed through quantization, and a single color selected as the source color.

![Blue source color is extracted from an podcast cover](../../../../assets/images/f5c9b4d0-ln9v2356-in-app-content.webp)

Source color from in-app-content

#### **C. Pick it by hand**

A hand-picked source color is deliberately selected by a designer.

**Did you know?&#xA0;**&#x54;he [baseline static color scheme](../static/baseline.md "Baseline is the default static color scheme for Material products. It includes colors for both light and dark themes.") uses a hand-picked source color.

![Green source color selected from a color picker](../../../../assets/images/6a5f1b2b-ln9v32x5-hand-picked-color.webp)

Source color hand-picked by a designer

### 2. Feed the source color into an algorithm

Dynamic color is powered by the [Material Color Utilities](https://github.com/material-foundation/material-color-utilities) (MCU), a set of color libraries containing algorithms and utilities that develop color themes and schemes in your app.

There are many color algorithms, but the most common ones are:

- **User-generated color algorithm<br>**&#x55;ses personal wallpaper to identify source color. Maps colors of specific tones (lighter or darker) into the scheme according to a combination of system design choices and user preferences.

  <br>
- **Content-based color algorithm**

  <br>

  Uses image for source color. Tones are adjusted to match the appearance of the source image, while maintaining accessible contrast. 

  <br>
- **Custom colors&#x2028;**

  <br>

  Colors closely match the chosen input colors, such as those representing brand or semantic meaning.

![Color palette made by the user-generated algorithm](../../../../assets/images/cb842834-ln9v56si-content-vs-user-left-user.webp)

1\. When run through the **user-generated color** algorithm, the source color is turned into a full color scheme

![Color palette made by the content-based algorithm](../../../../assets/images/b2bd1027-ln9v5j63-content-vs-user-right-content.webp)

2\. When run through **content-based color** algorithm, the same source color creates a slightly different color scheme. Some tones are adjusted to better match the appearance of the source image.

![Color palette made by the custom color algorithm](../../../../assets/images/c79e5024-lnc8pq3o-content-vs-user-right-content.webp)

3\. Custom colors, such as brand colors, can individually run through the algorithm to create a custom scheme that matches the brand

### 3. The algorithm generates key colors

Material's color algorithms manipulate the source color's [hue](#395813c8-b314-48d1-bb55-266f421eb3a4 "Hue is the perception of a color as red, orange, yellow, green, blue, violet, and so on.") and [chroma](#395813c8-b314-48d1-bb55-266f421eb3a4 "Chroma is how colorful or neutral (grey, black or white) a color appears.") to generate **five complimentary key colors**.

1. Primary
2. Secondary
3. Tertiary
4. Neutral
5. Neutral variant

![Diagram of a source color generating five key colors: primary, secondary, tertiary, neutral and neutral variant](../../../../assets/images/58c20f6f-ln9w1sps-from-source-color-to-key-colors.webp)

A source color generates five key colors

### 4. The algorithm creates tonal palettes

The system then manipulates [tone](#dc7848f3-b094-4f9a-9e50-bfa5a5029617 "Tone is how light or dark a color appears. Tone is sometimes also referred to as luminance.") and [chroma](#e4d1c787-e92f-4d6e-a757-cd6d5c3b298e "Chroma is how colorful or neutral (grey, black or white) a color appears.") values to create a **tonal palette** for each key color. Colors in these palettes are given a number from 0 to 100 in increments of 10, as well as 95, 98, and 99. Some palettes include more values.

![Primary, secondary, tertiary, neutral and neutral variant tonal palettes, consisting of 13 tonal steps](../../../../assets/images/d2b6150a-m612xcmj-13.webp)

The smaller the tonal value, the darker the color

### 5. The algorithm assigns tones to color roles

The algorithm uses [accessible color relationships](#e1e92a3b-8702-46b6-8132-58321aa600bd "For example, a dark surface color is algorithmically paired with a light text label color so the UI automatically meets contrast requirements.") to **assign specific tones to the 26&#xA0;**__[color roles](../roles.md "Color roles are assigned to UI elements based on emphasis, container type, and relationship with other elements. This ensures proper contrast and usage in any color scheme.")__ in both light and dark theme.

For example, the algorithm assigns the color tone primary40 to the **p**__rimary__ role and the tone primary100 to the **o**__n primary__ role.

[See all color roles](../roles.md)

![Diagram mapping color tones to roles](../../../../assets/images/ec608116-m612xkza-14.webp)

Tones from the tonal palette are assigned to different roles

![Diagram of tonal palettes mapped to all color roles across light and dark themes](../../../../assets/images/dc61ac72-m612xrj4-15.webp)

Colors from the five tonal palettes are assigned to color roles. For example, primary roles are picked from the primary tonal palette, while surface roles are picked from the neutral tonal palette.

Dark theme colors are also automatically assigned so that apps receive both light and dark themes through a single set of color roles.

![Diagram of dark theme colors](../../../../assets/images/def73115-lnem28e4-color-roles-dark-theme.webp)

The same color roles are used in light and dark themes

### 6. The new colors are applied to the UI

The 26 standard color roles are already assigned to elements of the UI. When a new source color is picked, the UI dynamically changes color.

![Diagram of all the color roles with an example of how it would look applied to a UI](../../../../assets/images/b5851694-lna5nn2o-color-roles-ui-elements.webp)

Color roles assigned to the UI

<a id="0207ef40-7f0d-4da8-9280-f062aa6b3e04"></a>

## Color roles support three levels of contrast

In addition to light and dark theme, color roles also support three levels of contrast. This helps people select the contrast setting that best suits their vision needs:

- Standard (default)
- Medium
- High

The standard contrast emphasizes visual hierarchy using high and low contrast elements. People with vision disabilities may choose medium or high contrast options for better support.

![Email app in standard contrast.](../../../../assets/images/d34a9edb-mrwa95yk-18.webp)

**Standard contrast**

The baseline color scheme already uses mixed levels of contrast to reduce cognitive load

![Email app in medium contrast.](../../../../assets/images/6c89551a-mrwa99t2-19.webp)

**Medium contrast**

Provides a minimum contrast ratio of 3:1 for those who need more contrast, but may experience visual discomfort with higher contrasts from effects like halation.

![Email app in high contrast.](../../../../assets/images/4b720885-mrwa9f4u-20.webp)

**High contrast**

Further emphasizes essential elements with a 7:1 contrast ratio to reduce visual distractions and enable users to focus. For example, high contrast is applied to the content in a card but not the card container.

The contrast settings are automatically applied to both light and dark themes.

![The same mail app at three contrast levels, all in light theme.](../../../../assets/images/3b9be5e0-mrwa9ldv-21.webp)

Light theme

![The same mail app at three contrast levels, all in dark theme.](../../../../assets/images/53a6acce-mrwa9q8s-22.webp)

Dark theme

Custom components can support contrast levels by using Material's appropriate [color roles](../roles.md "Color roles are assigned to UI elements based on emphasis, container type, and relationship with other elements. This ensures proper contrast and usage in any color scheme."). For example, use **primary container** and **on primary container**.

Use [design tokens](../../../foundations/design-tokens/overview.md "Design tokens are the building blocks of all UI elements. The same tokens are used in designs, tools, and code.") to apply color roles to custom components.

![Custom volume slider component using Primary Container and On Primary Container roles, whose colors change automatically at standard contrast.](../../../../assets/images/540bfe57-lna5s0mi-user-controlled-contrast_12.webp)

A custom volume slider can use **p**__rimary container__ and **on primary container&#xA0;**&#x63;olor roles to support contrast levels

![Custom volume slider component using Primary Container and On Primary Container roles, whose colors change automatically at standard contrast.](../../../../assets/images/48da814f-lna5shuk-user-controlled-contrast_13.webp)

At medium and other contrast levels, those color roles apply the necessary new color values

<a id="e1e92a3b-8702-46b6-8132-58321aa600bd"></a>

## Pairing accessible tones

The system manipulates hue, chroma, and tone ([HCT) values](#395813c8-b314-48d1-bb55-266f421eb3a4 "HCT is a color space which defines all colors by assigning number values for three dimensions: hue, chroma, and tone.") to **create a tonal palette for each color** with tones ranging from 0 to 100.

Color has physical limitations—whether it's actual physics, our own biological visual limitations, or the limitations of on-screen color rendering. For example, some hues cannot exist with certain chroma or tones. Color limitations are the reason colors such as bright light blue or bright light red are not quite possible. This is why the chroma value may increase or decrease for some tones in a tonal palette.

![13 tones derived from a key color.](../../../../assets/images/ac8b7381-m612y8rt-25.webp)

Tonal values range from 0 (black) to 100 (white). The smaller the tonal value, the darker the color.

Material's color algorithms use these palettes to find and **pair contrasting tones,&#xA0;**&#x63;reating accessible color combinations.

Because tone can describe the lightness or darkness of a color, it's used to define accessible color relationships. Those relationships are built into Material's color algorithms.

For example, the algorithms assign a dark tone to a button's container color and a light tone to its label color, ensuring that the colors have a 3:1 contrast.

![Colors of tones 50 and 98 used for button fill color and background fill color, which create a contrast greater than 3:1 between a button and its background.](../../../../assets/images/cb00d814-m612yd3c-26.webp)

Using tones 50 and 98 for a button and its label creates an accessible 3:1 contrast

For even more contrast, the algorithms assign tones even farther apart, achieving a 7:1 contrast.

This is the concept powering **user-controlled contrast** features.

![Colors of tones 30 and 98 used for button fill color and background fill color, which create a contrast greater than 7:1 between a button and its background.](../../../../assets/images/06e13dba-m6134eza-27.webp)

Using colors of tones 30 and 98 for a button and its label create a 7:1 contrast

## Defining colors with hue, chroma, and tone (HCT)

**The system uses a color space called HCT**, which defines all colors using three dimensions: hue, chroma, and tone.

Changing HCT values lets you manipulate colors in flexible but predictable ways. Unlike other color spaces (like HSL or RGB), HCT allows the manipulation of a color's hue and chroma without affecting its tone. Watch to learn more:

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Four-fake-design-system%2Fimages%2Flfmpm0pq-MAT020.02-v3.mp4?alt=media" aria-label="Animated video explaining the three color dimensions (hue, chroma, and tone) and how they relate to accessible color schemes."></video>

Hue, chroma, and tone are the three color dimensions used to create accessible color schemes

### Hue

Hue is the perception of a color as red, orange, yellow, green, blue, violet, and so on. Hue is quantified by a number ranging from 0-360 and is a circular spectrum (values 0 and 360 are the same hue).

![The hue spectrum looks like a rainbow circle.](../../../../assets/images/c3cbbf32-lna5w3u0-hue.webp)

360 degree **hue** spectrum

### Chroma

Chroma is how colorful or neutral (grey, black or white) a color appears. Chroma is quantified by a number ranging from 0 (completely grey, black or white) to infinity (most vibrant), though Chroma values in HCT top out at roughly 120.

Because of biological and screen rendering limitations, different hues and different tones will have different maximal chroma values.

![Diagram showing chroma range from 120 (maximum intensity) to 0 (pure grey). A second diagram shows how pure black and pure white also correspond to 0 chroma](../../../../assets/images/8d411478-lna5x1is-chroma.webp)

1. The higher the color purity, the higher the **chroma**
2. Note how lightening and darkening a hue also affects its **chroma** value

### Tone

Tone is how light or dark a color appears. Tone is sometimes also referred to as luminance. Tone is quantified by a number ranging from 0 (pure black, no luminance) to 100 (pure white, complete luminance).

Tone is crucial for visual accessibility because it determines contrast. Colors with a greater difference in tone create higher contrast, while those with a smaller difference create lower contrast.

![Gradient showing the range of tones from 1 (black) to 100 (white)](../../../../assets/images/f9ad14db-lna5xncz-tone.webp)

The 100 **tone** is always 100% white, the lightest **tone** in the range; the 0 **tone** is 100% black, the darkes&#x74;**&#xA0;tone** in the range

### HCT isn't interchangeable with other color spaces

Values from models like hue, saturation, and lightness (HSL) won't perfectly map to Material's hue, chroma, and tone (HCT). Don’t conflate color spaces when inspecting or adjusting colors.

For example, colors with the same perceived brightness share the same tone value in HCT, but can have different HSL lightness values.

![3 color dots with the same HCT tone of 78, and varying HSL lightness values of 83, 65, and 77.](../../../../assets/images/5c4267a6-mrwafnpo-31.webp)

HCT tone values remain constant when they have the same perceived brightness, while HSL lightness values can vary

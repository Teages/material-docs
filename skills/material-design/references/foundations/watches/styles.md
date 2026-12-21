---
title: Design for watches
slug: foundations/watches/styles
section: foundations
source: https://m3.material.io/foundations/watches/styles
updated: 2026-07-17T05:36:26.485Z
tab: Styles
description: Watches have special design considerations and interaction patterns
header_image: ../../../assets/images/729910f3-mroczzd8-foundations.webp
---

# Design for watches

Watches have special design considerations and interaction patterns

[Overview](overview.md) · [Foundations](foundations.md) · **Styles** · [Layout](layout.md)

## Resources

| Type           | Resource                                                                                                 |
| -------------- | -------------------------------------------------------------------------------------------------------- |
| Design         | [M3 Expressive on Wear OS](https://developer.android.com/design/ui/wear/guides/get-started)              |
| Design         | [Typography for Wear OS](https://developer.android.com/design/ui/wear/guides/styles/typography)          |
| Design         | [Color for Wear OS](https://developer.android.com/design/ui/wear/guides/styles/color)                    |
| Design         | [Motion for Wear OS](https://developer.android.com/design/ui/wear/guides/get-started/apply#shape-motion) |
| Implementation | [Android Developers: Wear OS](https://developer.android.com/training/wearables)                          |
| Implementation | [Jetpack Compose for Wear OS](https://developer.android.com/training/wearables/compose?version=3)        |

## Typography

GM3 Expressive adds two type styles specially designed for watches. [More on the type scale for Wear OS](https://developer.android.com/design/ui/wear/guides/styles/typography/type-scale-tokens)

### Numerals

Numeral text styles display numbers, usually only a few digits at a time. This text can take on more expressive properties at larger display sizes without the accommodations usually required by text that must be localized.

![A watch face with an indication for the numeral text style used to show the time.](../../../assets/images/93f21399-mp4bxhlf-22.webp)

1. Numeral Large

### Arc text

Arc text is specially designed for text following a curved path on a round screen, such as page titles, confirmation overlays, or a call to action. It optimizes character spacing for text displayed along a curve at the top or bottom of a round screen.

![A close-up of a watch face with arc text showing “check your phone” hugging the bottom bevel of a round screen.](../../../assets/images/c4863249-mp4byceo-23.webp)

1. Arc Large

## Color

Material for Wear OS provides a custom [color system](https://developer.android.com/design/ui/wear/guides/styles/color/system) to create vibrant experiences and clear visual hierarchy.

### Build from black

Watches are designed with a black background, instead of the tinted background that phones use.

![2 watch screens showing sleeping app and a number picker.](../../../assets/images/d474d678-mp4bz1nw-1.webp)

Watches use a black background to conserve battery

### Color roles

Since watches are used throughout the day, color [tokens](../design-tokens/overview.md "Design tokens are the building blocks of all UI elements. The same tokens are used in designs, tools, and code.") for Wear OS are specifically tailored for dark themes in low-light environments and light themes for daylight environments.

[More on color roles for Wear OS](https://developer.android.com/design/ui/wear/guides/styles/color/roles-tokens)

::: tip Do
![3 examples of “Accept” and “Decline” buttons that are legible.](../../../assets/images/ed83dd11-mp4bzy9c-21.webp)

Buttons with (2) **on primary** on (1) **primary** and (4) **on** **primary container** on (3) **primary container** stay legible as the contrast level changes
:::

::: danger Don't
![Buttons with (2) primary dim on (1) primary or (4) primary dim on (3) primary container become illegible as contrast levels shift](../../../assets/images/17aeafb2-mp4c1f7y-22.webp)

Buttons with (2) **primary dim** on (1) **primary** or (4) **primary dim** on (3) **primary container** become illegible as contrast levels shift
:::

### Recommended color combinations for Wear OS

Below are some common color pairings that can help establish priority, function, and elevation.

- Use **primary dim** to highlight important elements and **tertiary** to provide standout feedback, such as tap responses
- When the main action isn't clear, use **tertiary** and **primary** for main actions and **secondary container** for complementary actions
- Use **secondary** and **primary container** to show two equally important options or containers, while maintaining contrast

![Three buttons, with the center one in Primary and side ones in Primary Dim.](../../../assets/images/60281aa0-mp4c3ekq-23.webp)

1. Primary
2. Primary dim

![A number pad with most keys in Primary Dim and the pressed key in Tertiary.](../../../assets/images/2f0fa44c-mp4c4fsb-24.webp)

1. Primary dim
2. Tertiary

![Call button in tertiary color, open button in primary color and open on phone button in secondary-container.](../../../assets/images/f82426c1-mp4c72hg-28.webp)

1. Tertiary
2. Primary
3. Secondary container

![accept button in primary and delete button in primary container.](../../../assets/images/c9680104-mp4c6oau-30.webp)

1. Primary
2. Tertiary
3. Primary container

![Plus button in primary color, date button is in tertiary color and appointment summary is in primary container color.](../../../assets/images/6b92034e-mp4cam7e-27.webp)

1. Primary dim
2. Tertiary dim

![Bicycle button in primary, weight button in tertiary dim.](../../../assets/images/d8aa4f42-mp4c7zvn-31.webp)

1. Primary
2. Tertiary dim

## Motion and transitions

Expressive motion makes interactions feel more alive, fluid, and natural. Use transitions give intuitive feedback to show how an app works, such as standard patterns for changes in state or hierarchy.<br><br>[More on shape and motion for Wear OS](https://developer.android.com/design/ui/wear/guides/get-started/apply#shape-motion)

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmq5ib9cq-Platforms%20-%20WearOS%20-%20Overview%2002%20-%20IA%20-V01.mp4?alt=media" aria-label="A settings screen scrolling through options."></video>

Use expressive motion to show items selected

## Haptics

Haptics are tactile effects used to grab a person’s attention for something important, or add emphasis to an interaction on the screen. You can use haptics to provide responsive feedback to scrolling and selecting items from a list, or controlling volume.

Use system-defined patterns and tokens (when available) to reinforce interaction expectations. Synchronize haptics with UI motion and sound to provide richer feedback.

- Use stronger haptics for key interactions, such as a payment confirmation
- Use subtler haptics for precision interactions, such as scrolling through a list

[More on haptics for Wear OS](https://developer.android.com/develop/ui/views/haptics/haptics-principles)

![2 watch faces with lines indicating haptics for a payment being accepted and scrolling through notifications.](../../../assets/images/2a1ff6f0-mp4c8vp7-x.webp)

Use stronger haptics for key interactions and subtler feedback for precision interactions

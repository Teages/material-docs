---
title: Elevation
slug: styles/elevation/applying-elevation
section: styles
source: https://m3.material.io/styles/elevation/applying-elevation
updated: 2026-12-01T21:06:02.547Z
tab: Applying elevation
description: Elevation is the distance between two surfaces on the z-axis
header_image: ../../../assets/images/861cb0a4-mroe5jof-elevation.webp
---

# Elevation

Elevation is the distance between two surfaces on the z-axis

[Overview](overview.md) · **Applying elevation** · [Tokens](tokens.md)

Material 3’s elevation system is deliberately limited to just a handful of levels. This creative constraint means you need to make thoughtful decisions about your UI’s elevation story.

![Diagram showing the 5 elevation levels and their respective dp values.](../../../assets/images/df988704-mx54xj31-1.webp)

Material uses six levels of elevation, each with a corresponding dp value. These values are named for their relative distance above the UI’s surface: 0, +1, +2, +3, +4, and +5. An element’s resting state can be on levels 0 to +3, while levels +4 and +5 are reserved for user-interacted states such as hover and dragged.

## Depicting elevation

Elevation can be depicted using shadows or other visual cues, such as surface fills with a tone difference or scrims.

To successfully depict elevation, a surface must show:

- Surface edges, contrasting the surface from its surroundings
- Overlap with other surfaces, either at rest or in motion
- Distance from other surfaces

![3 images. The first shows a violet square overlapping a white square. The second shows 2 overlapping squares with the same color, but with shadows beneath the top square. The third shows a violet square overlapping a dark gray square.](../../../assets/images/73adf32c-mx54zfbv-2.webp)

1. Two overlapping surfaces with distinct tonal values
2. Two overlapping surfaces with the same tonal values separated via shadow
3. Two overlapping surfaces with the same tonal values separated via scrim

### Tonal difference

Tonal difference between surfaces helps to express the tactile quality of Material surfaces. It shows where one surface ends and another begins by separating different parts of a UI into identifiable components. For example, the edges of an [app bar](../../components/app-bars/overview.md "App bars contain page navigation and information at the top of a screen.") show that it's separate from a [list](../../components/lists/overview.md "Lists are continuous, vertical indexes of text and images."), communicating to a person that the list scrolls independently of the app bar.

By default, Material 3's surfaces use tonal difference to indicate separation. Other methods can be used to indicate edges, such as:

- Giving surfaces a drop shadow
- Placing a scrim behind a surface

![Elevation, scrim, and tonal differences used to indicate separation.](../../../assets/images/9ac4df62-mkdnbs00-3.webp)

1. A FAB's elevation helps separate it from body content
2. A scrim appears below a modal to communicate importance
3. Tonal differences between a navigation bar and body content indicate separate surfaces

For interactive components, edges must create sufficient contrast between surfaces (by meeting or exceeding accessible contrast ratios) for them to be seen as separate from one another.

::: tip Do
![FAB separated from the surface beneath it using a shadow.](../../../assets/images/f37abf3f-mkdohtwk-4_do.webp)

Ensure floating elements have sufficient contrast with surfaces beneath
:::

::: danger Don't
![FAB without shadows, insufficiently separated from the surface beneath it.](../../../assets/images/9e8184d7-mkdoi8yi-5_dont.webp)

Don't use colors with insufficient contrast. The relationship between surfaces must be clear.
:::

### Surface color roles & elevation

You can pick from a range of surface and surface container color roles. These roles are not tied to elevation, and provide flexibility for defining containment areas.<br><br>Any overlapping containment areas or components should have different color roles in order to visually communicate separation.<br><br>[More on surface color roles](../color/roles.md#89f972b1-e372-494c-aabc-69aea34ed591)

![Diagram of email home screen with "1" indicating the list item background color and "2" indicating the navigation bar background color.](../../../assets/images/a0624b60-mkdoj7cu-6.webp)

1. Surface
2. Surface container

## Shadows

Shadows can express the degree of elevation between surfaces in ways that other techniques can't.

Both a shadow’s size and amount of softness or diffusion express the degree of distance between two surfaces. For example, a surface with a shadow that's small and sharp indicates a surface’s close proximity to the surface behind it. Larger, softer shadows express more distance.

![Podcast app with each show displayed as a card separated from the background using small dark shadows.](../../../assets/images/680b9ef1-mx55axgg-7.webp)

Smaller, sharper shadows indicate a surface’s close proximity to the surface behind it

![Podcast app with each show displayed as a card separated from the background using more fuzzy and diffused shadows.](../../../assets/images/4f618239-mx55b275-8.webp)

Larger, softer shadows express more distance between a surface and the one behind it

When it comes to applying shadows, less is more. The fewer levels in your UI, the more power they have to direct attention and action.

### When to use visible shadows

#### Protect elements

When a background is patterned or visually busy, the hairline style might not provide sufficient protection. In these cases, use elevation to separate and emphasize elements such as [cards](../../components/cards/overview.md "Cards display content and actions about a single subject."), [chips](../../components/chips/overview.md "Chips help people enter information, make selections, filter content, or trigger actions."), or [buttons](../../components/buttons/overview.md "Buttons let people take action and make choices with one tap.").

![Buttons with shadows separating them from a background image.](../../../assets/images/aa1b3ff7-mkdol9kk-9.webp)

Interactive elements are emphasized with elevation

#### Encourage interaction

Elements can temporarily lift on focus, selection, or another kind of interaction, like swipe. A raised element can also lower when a higher element appears.

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwynmywr-GM3-Styles-Elevation-Applying_Elevation-1-v01.mp4?alt=media" aria-label="Screen in an email app in which sliding over an email card allows you to delete it."></video>

Elevation encourages interaction

## Scrims

A scrim can bring focus to specific elements by increasing the visual contrast of a large layered surface. Use the scrim beneath elements like modals and expanded navigation menus.

Scrims use the scrim color role at an opacity of 32%.

![Large screen news app with a navigation rail separated from the body content by a scrim.](../../../assets/images/6f87e080-mx55dzip-11.webp)

Scrims help bring focus to important elements like the navigation rail

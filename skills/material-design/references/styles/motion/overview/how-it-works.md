---
title: Motion physics system
slug: styles/motion/overview/how-it-works
section: styles
source: https://m3.material.io/styles/motion/overview/how-it-works
updated: 2026-07-17T05:25:55.367Z
tab: How it works
description: The motion physics system makes a UI expressive and easy to use
header_image: ../../../../assets/images/61e083a5-mroe7x9e-motion.webp
---

# Motion physics system

The motion physics system makes a UI expressive and easy to use

**How it works** · [Specs](specs.md)

![Motion physics system](../../../../assets/images/61e083a5-mroe7x9e-motion.webp)

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm9d3dbjl-00_Hero%20Expressive%20New_Export.mp4?alt=media" aria-label="Showcase of expressive components and motion curves."></video>

<br>

## A motion system designed for expression

**May 2025**

Material introduced the **motion physics system** with M3 Expressive. This new physics-based system makes interactions and transitions feel more alive, fluid, and natural. It represents a new motion language for Google products, and is easier to implement and customize than ever before. 

The physics system is replacing the previous system based on [easing and duration](../easing-and-duration/applying-easing-and-duration.md).

[More on M3 Expressive](https://m3.material.io/blog/building-with-m3-expressive)

## Availability & resources

| **Type**       |                                                               **Link**                                                               |                         **Status**                        |
| -------------- | :----------------------------------------------------------------------------------------------------------------------------------: | :-------------------------------------------------------: |
| Implementation | [Android Views (MDC-Android)](https://github.com/material-components/material-components-android/blob/master/docs/theming/Motion.md) | Available. Not added to components. [See specs](specs.md) |
| Implementation |                                                                Flutter                                                               |                        Unavailable                        |
| Implementation |               [Jetpack Compose](https://developer.android.com/reference/kotlin/androidx/compose/material3/MotionScheme)              |                         Available                         |
| Implementation |                                                                  Web                                                                 |   Compatible with Compose springs. [See specs](specs.md)  |

## The basics: Motion schemes

The physics system has two preset motion schemes: **expressive** and **standard**. The motion scheme you choose defines how your product feels. While most motion in a product should use the same scheme, products can make [advanced customizations](#fef83d57-b139-4c40-b538-9f1e9872df1b) to swap the scheme to emphasize key moments.

**Expressive** is Material’s opinionated motion scheme, and should be used for most situations, particularly hero moments and key interactions.

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0g74buu-00_Scheme_Spring%20Expressive%20Export.mp4?alt=media" aria-label="A circle moves across the screen with expressive motion. It has a trail showing the level of bounce applied."></video>

The expressive motion scheme overshoots the final values to add bounce

**Standard** feels more functional with minimal bounce, and should be used for utilitarian products.

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0g75t7b-00_Scheme_Spring%20Standard%20Export.mp4?alt=media" aria-label="A circle moves across the screen with standard motion. It has a trail showing the lack of bounce applied."></video>

The standard motion scheme eases into the final values

Need something other than the preset schemes? [Create your own!](#f4ec8b84-3e39-4699-bba3-0fe7ec5cb79e) The physics system makes it easy to create custom motion schemes beyond expressive and standard, while still leveraging theming. Schemes can be easily switched between expressive, standard, or custom as needed.

## How it works: Springs

Motion schemes use **springs**. A spring is a combination of three attributes which control all motion behavior: stiffness, damping, and initial velocity.

**Springs are versatile**. One spring can apply to many situations, such as transitions, button effects, or gestures. This makes the motion and expression feel consistent throughout the product.

**Springs feel natural**. Springs are designed to be predictable, like how objects move and bounce. They handle gestures, interruptions, and retargeting animations seamlessly.

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0g79o8z-00_Versatile%20Export.mp4?alt=media" aria-label="Buttons, FAB menus, and toolbars moving with expressive motion springs."></video>

All component motion is driven by two tokens: expressive fast spatial and expressive fast effects

## Spring tokens

On Jetpack Compose and Android Views (MDC-Android), these springs are available as [spring tokens](specs.md)**.** Use tokens to easily apply motion to any element, making all motion feel predictable and consistent across multiple platforms. See [specs](specs.md) for how to convert springs to other platforms like Web.

There are tokens for **spatial** movement and **effects**, with three durations each: **default**, **fast**, and **slow**.

For example, to apply fast, spatial, expressive motion, call the "expressive" motion scheme, then use the token: `md.sys.motion.spring.fast.spatial`.

Notice that the "expressive" scheme isn't part of the token itself. Rather, it's called at the product level and applied to all tokens. This makes it easier to swap schemes without changing assigned tokens.

![A chart of the token structure. A scheme has 3 speeds. Each speed has a spatial token and an effects token.](../../../../assets/images/0d0bffe5-m8or28vc-5.webp)

Each scheme (expressive, standard) has three speeds (fast, default, slow) for two types of movement (spatial, effects)

### Style

**Spatial** spring tokens are used for animations that move something on screen, for example the x and y position, rotation, size, rounded corners. This spring overshoots the final value and bounces into place.

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0g7et1l-00_Tokens%20Spatial%20Pos%20Export.mp4?alt=media" aria-label="A moving shape bounces into place."></video>

Spatial springs apply to movement

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0g8hvpt-00_Tokens%20Spatial%20Rotation%20Export.mp4?alt=media" aria-label="A spinning shape bounces into place."></video>

Spatial springs apply to rotation

**Effects** spring tokens are used to animate properties such as color and opacity animations, where there shouldn’t be any overshoot.

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0g8j35o-00_Tokens%20Effects%20Opacity%20Export.mp4?alt=media" aria-label="A shape fades in and eases into view."></video>

Effects springs applied to opacity

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0g8k2bk-00_Tokens%20Effects%20Color%20Export.mp4?alt=media" aria-label="A shape changes color and eases into the final result."></video>

Effects springs applied to color

### Speed

Spatial and effect spring tokens come in three speeds: **default**, **fast**, and **slow**. Most motion should use the default speed, while smaller elements may use fast and larger elements may use slow.

| Speed   | Spatial example                                                                                                                                                                                                                                       | Effects example                                                                                                                                                                |
| ------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Default | Animations that partially cover the screen, such as [bottom sheet](../../../components/bottom-sheets/overview.md "Bottom sheets show secondary content anchored to the bottom of the screen.") and expanded navigation rail                           | Opacity of the content within a [navigation rail](../../../components/navigation-rail/overview.md "Navigation rails let people switch between UI views on mid-sized devices.") |
| Fast    | Small components, such as [switches](../../../components/switch/overview.md "Switches toggle the state of an item on or off.") and [buttons](../../../components/buttons/overview.md "Buttons let people take action and make choices with one tap.") | Color change of the [switch](../../../components/switch/overview.md "Switches toggle the state of an item on or off.") handle                                                  |
| Slow    | Full-screen animations                                                                                                                                                                                                                                | Full-screen content refresh                                                                                                                                                    |

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0g8v98f-00_AllSpeeds_Expressive%20Export.mp4?alt=media" aria-label="Effects motion in fast, default, and slow speeds"></video>

Spatial motion in fast, default, and slow speeds

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0g8u69a-00_AllSpeeds_Standard%20Export.mp4?alt=media" aria-label="Spatial motion in fast, default, and slow speeds"></video>

Effects motion in fast, default, and slow speeds

Spring tokens work across devices. For example, the spatial fast token will always be faster than default or slow, but the exact values of each token differ depending on if the device is a wearable, phone, or tablet. This ensures the movement feels fast in the context of the device.

## Application

### Components

On Jetpack Compose, 21 Material components use the motion physics system by default. Android Views (MDC-Android) support is coming soon. To add the motion physics system to other components, including custom-built components, use spring tokens. [View full specs](specs.md)

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0g8ypfu-00_Components%20Export.mp4?alt=media" aria-label="A collection of expressive components in motion."></video>

Material components use the physics motion system to feel more expressive

<a id="fef83d57-b139-4c40-b538-9f1e9872df1b"></a>

## Advanced customizations

There are a few different levels for applying motion. Choose the level that applies best to your product or specific component.

### Level 1: Use a default motion scheme

The expressive and standard schemes should be sufficient for all motion needs. On Jetpack Compose, components use these schemes by default.

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0g90urt-00_Customization%20Switch%20Expressive%20Export.mp4?alt=media" aria-label="Switch using the expressive motion scheme."></video>

Switch using the expressive motion scheme

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0qp1jmp-00_Customization%20Switch%20Standard%20Export.mp4?alt=media" aria-label="Switch using the standard motion scheme."></video>

Switch using the standard motion scheme

<a id="f4ec8b84-3e39-4699-bba3-0fe7ec5cb79e"></a>

### Level 2: Create a custom motion scheme

On Jetpack Compose, to change the default motion scheme that all components and transitions use, create a custom MotionScheme object, and return different AnimationSpec for each property of the motion scheme.

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0g93afq-00_Customization%20Fab%20Instant%20Export.mp4?alt=media" aria-label="FAB menu with an extra stiff custom scheme."></video>

FAB menu with an extra stiff custom scheme

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm0g946r2-00_Customization%20Fab%20Soft%20Export.mp4?alt=media" aria-label="FAB menu with a minimally stiff custom scheme."></video>

FAB menu with very low stiffness custom scheme

### Level 3: Swap the default motion scheme per element

Why use just one scheme when you can use multiple? On Jetpack Compose, to use one scheme for most of the product, such as **expressive**, but on certain elements swap it for another scheme, like **standard**, override the CompositionLocal for that particular composable, screen, or element.

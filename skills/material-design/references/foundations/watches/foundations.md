---
title: Design for watches
slug: foundations/watches/foundations
section: foundations
source: https://m3.material.io/foundations/watches/foundations
updated: 2026-07-17T05:36:36.316Z
tab: Foundations
description: Watches have special design considerations and interaction patterns
header_image: ../../../assets/images/729910f3-mroczzd8-foundations.webp
---

# Design for watches

Watches have special design considerations and interaction patterns

[Overview](overview.md) · **Foundations** · [Styles](styles.md) · [Layout](layout.md)

## Resources

| Type           | Resource                                                                                                      |
| -------------- | ------------------------------------------------------------------------------------------------------------- |
| Design         | [Get Started with M3 Expressive](https://m3.material.io/get-started)                                          |
| Design         | [UI Design for Wear OS](https://developer.android.com/design/ui/wear/guides/get-started/design-for-wearables) |
| Design         | [Figma Design Kits for Wear OS](https://developer.android.com/design/ui/wear/guides/get-started/design-kits)  |
| Implementation | [Android Developers: Wear OS](https://developer.android.com/training/wearables)                               |
| Implementation | [Jetpack Compose for Wear OS](https://developer.android.com/training/wearables/compose?version=3)             |

## Anatomy

### The watch face

Watch faces display the time, as well as  other information and can provide access to other functions through apps and tiles.<br><br>They can also include complications, self-contained details that can show contextual info like heart rate or progress.<br><br>Ongoing activities on the watch face show in-progress actions, like a stopwatch countdown or a workout timer.

![A watch face with hands showing analog time readout, and complications showing the date in a calendar, heart rate, water consumption, and weather.](../../../assets/images/7445dcee-mp4b8pnm-01.webp)

**Complications** are details on the watch face that can be customized for style or function

![A watch face with an entry point for an ongoing exercise activity.](../../../assets/images/c6e77232-mp4b9kvw-02.webp)

**1. Ongoing activities**, like timers, media players, or workouts, can be accessed from the watch face

### Physical buttons

Wearable devices can have a variety input surfaces, which include physical buttons and controls.

![3 watch faces with indications showing the locations of a rotating side button, system button, and multifuction button.](../../../assets/images/23ee313e-mp4bb056-04.webp)

1. Rotating side buttons: Used for volume control, or to scroll through options or lists
2. System buttons: Dedicated to OS functions like powering on and off, and cannot be customized
3. Multifunction buttons: Used by apps for custom actions like starting and stopping a stopwatch

## Design principles

- Tailor layouts for different screen sizes with [adaptive design](https://developer.android.com/design/ui/wear/guides/foundations/adaptive-design)
- Design for short interactions to conserve battery
- Focus on one or two tasks at a time rather than a full app experience
- Test designs in situations that involve movement to make sure the design is usable at a glance

::: tip Do
![Calendar screen with date, time of dentist appointment, and more button.](../../../assets/images/42e89d54-mp4bcxbd-05-do.webp)

At-a-glance views allow people to quickly see calendar events
:::

::: danger Don't
![3 columns with times, dates, and appointment names cut off.](../../../assets/images/117355ab-mp4bdrul-06-dont.webp)

Don't create complex and detailed apps such as a calendar grid
:::

### Always relevant

Watches are always with people. Consider how to update app content based on context, such as time, place, and activity.

![A map search for a garden’s location on a watch and on a phone.](../../../assets/images/e1cdea95-mp4befpv-07.webp)

Navigation on a watch complements the experience on a phone

### Works offline

Design for slow connections and offline use, such as exercising and commuting.

![2 watches: 1 with offline music downloads list. 1 with a dialog about no internet connection with dismiss and accept buttons.](../../../assets/images/6b5c3860-mp4bf7c4-08.webp)

The network state can be communicated through:

1. An offline icon
2. A dialog

## Interaction patterns

### Cross-device experiences

Watches are often dependent on connected phones for functionality or complex interactions. In some cases, a watch and a phone are used together to accomplish different parts of the same task.

Consider how experiences can be consistent and complement the strengths of each device.

[More on multidevice development for Android](https://developer.android.com/multi-device-development)

::: tip Do
![A contact entry shown on a phone and a watch, with options to call or message.](../../../assets/images/b3537818-mp4bg988-09-do.webp)

Consider which actions are appropriate for each device
:::

### Always on displays

Watches can have always on displays, which allow ambient content to be shown when the watch isn’t in use.

This are especially helpful for ongoing experiences like a timer or a workout that should remain in view. Because they remain on the screen for long time periods, consider limiting the number of pixels that are illuminated.

[More on always-on apps and system ambient mode in Wear OS](https://developer.android.com/training/wearables/always-on)

![A watch face showing progress through a task and the current time.](../../../assets/images/b9441431-mp4bgxlg-10.webp)

Limit the number of illuminated pixels for a display that's always on

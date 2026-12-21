---
title: Loading indicator
slug: components/loading-indicator/accessibility
section: components
source: https://m3.material.io/components/loading-indicator/accessibility
updated: 2026-07-29T13:35:03.854Z
tab: Accessibility
description: Loading indicators show the progress of a process for a short wait time
header_image: ../../../assets/images/9db90a3a-mroll4xd-loading-indicator.webp
---

# Loading indicator

Loading indicators show the progress of a process for a short wait time

[Overview](overview.md) · [Specs](specs.md) · [Guidelines](guidelines.md) · **Accessibility**

## Use cases

People should be able to do the following with assistive technology:

- Navigate to the loading indicator
- Understand what progress the indicator is communicating
- Initiate a content refresh without relying on a gesture

## Interaction & style

The active indicator, which displays progress, provides visual contrast of at least 3:1 against most container and surface colors.<br><br>The indicator itself must have 3:1 contrast with the background, but the container does not.

![Loading indicator with 3:1 color contrast.](../../../assets/images/248f6aae-magv3srk-1.webp)

The loading indicator provides visual contrast of at least 3:1 against most background colors

When integrated into another component, such as a button, make sure that the active indicator provides a visual contrast of at least 3:1 against the other component.

::: tip Do
![Loading indicator with correct color contrast.](../../../assets/images/77367e10-maguuv6h-2_do.webp)

Ensure at least 3:1 contrast between the indicator and the surface it's on
:::

::: danger Don't
![Loading indicator with incorrect color contrast.](../../../assets/images/367ad047-maguuziu-3_dont.webp)

Avoid using when the contrast is under 3:1
:::

Pull-to-refresh interactions can’t be accessible by just swiping. Provide an alternate way to refresh the content with a single pointer, such as placing a refresh button in a menu or directly alongside the content.

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmbf509tn-GM3_Expressive_Loading-Indicator_Accesibility_16_04_v01.mp4?alt=media" aria-label="Refreshing content initiated by an app bar action."></video>

The refresh action can be in an app bar

## Labeling elements

Since the loading indicator is a visual cue, it needs an accessibility label to assist people who can't rely on visuals.<br><br>It should use the **progress bar** accessibility role. Write a label describing the purpose of the loading indicator, such as **loading news article** or **refreshing page**.

![Loading indicator accessibility label and role.](../../../assets/images/1a8fb15d-m0cb8rsa-5.webp)

Loading indicator labels should explain which items are loading

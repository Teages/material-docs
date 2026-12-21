---
title: Badges
slug: components/badges/accessibility
section: components
source: https://m3.material.io/components/badges/accessibility
updated: 2026-07-17T06:58:33.953Z
tab: Accessibility
description: Badges are used as indicators to convey dynamic information, such as counts or status. A badge can include labels or numbers.
header_image: ../../../assets/images/2f85757a-mrokq7vv-badge.webp
---

# Badges

Badges are used as indicators to convey dynamic information, such as counts or status. A badge can include labels or numbers.

[Overview](overview.md) · [Specs](specs.md) · [Guidelines](guidelines.md) · **Accessibility**

## Use cases

People should be able to use assistive technology to:

- Understand the dynamic information conveyed in badges, such as counts or labels
- Address badge announcements by selecting corresponding navigation destinations

## Interaction & style

Badges are most commonly used within other components, such as [navigation bar](../navigation-bar/overview.md "Navigation bars let people switch between UI views on smaller devices."), [navigation rail](../navigation-rail/overview.md "Navigation rails let people switch between UI views on mid-sized devices."), [app bars](../app-bars/overview.md "App bars display navigation, actions, and text at the top of a screen."), and [tabs](../tabs/overview.md "Tabs organize content across different screens and views.").<br><br>When a badge is used to indicate an unread notification, the badge gets hidden once it's selected.

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flvp03lg1-GM3-Components-Badges-Accessibility-1-v01.mp4?alt=media" aria-label="An animation of a badge disappearing once it's tapped."></video>

## Visual indicators

Badges use a color intended to stand out against labels, icons, and navigation elements. Use the default color mapping to avoid color conflict issues.

::: tip Do
![Diagram of large and small badges showing that they need to pass 3 to 1 contrast.](../../../assets/images/aaef888a-mg0x2h51-02_do.webp)

Badges must use default color with at least 3:1 contrast
:::

::: danger Don't
![Diagram of large and small badges not passing 3 to 1 contrast.](../../../assets/images/a631e8cd-mg0x2kti-03_dont.webp)

Avoid using custom color roles for the badge container and label text. If custom roles are necessary, make sure they have contrast of at least 3:1.
:::

## Labeling elements

The [accessibility](../../foundations/overview/principles.md "Accessible design makes products usable for people with all kinds of abilities.") label for a badge item will be read after its navigation destination. Any numerical badges will have their number read, while non-counting badges will simply announce **New notification**.

![Navigation bar highlighting numerical badge.](../../../assets/images/e48d7d19-me8l8lhl-04.webp)

Numerical badges will have their number read

![Navigation bar highlighting non-counting badge.](../../../assets/images/43fad44f-me8l9na6-05.webp)

Non-counting badges will simply announce **New notification**

---
title: Design for desktop
slug: foundations/desktop/overview
section: foundations
source: https://m3.material.io/foundations/desktop/overview
updated: 2026-11-16T07:26:16.407Z
tab: Overview
description: Create desktop experiences with adaptive layouts and multiple inputs
header_image: ../../../assets/images/268d31af-mwixvvcf-foundations.webp
---

# Design for desktop

Create desktop experiences with adaptive layouts and multiple inputs

**Overview** · [Layout](layout.md) · [Components](components.md) · [Interaction](interaction.md)

![Design for desktop](../../../assets/images/268d31af-mwixvvcf-foundations.webp)

- People can use any Android app in a desktop environment by opening it on a Chromebook or Googlebook, docking a tablet to a folio, or connecting a phone to an external monitor
- Design apps so they’re easy to use on desktop, rather than feeling like a stretched mobile app
- Take advantage of the expanded space and longer viewing distances, and consider denser layouts that show more information at once
- Use adaptive [components](components.md) and [layouts](../layout/layout-overview/adaptive-design.md) so apps scale smoothly across [breakpoints](../layout/breakpoints/overview.md "Breakpoints are opinionated window sizes where a layout changes to match available space, device conventions, and ergonomics (previously window size classes).")
- Support external devices for efficient navigation across every input type, including mice, trackpads, and physical keyboards

## Availability & resources

| Type           | Resource                                                                                         | Status    |
| -------------- | ------------------------------------------------------------------------------------------------ | --------- |
| Design         | [M3 Design Kit](https://www.figma.com/community/file/1035203688168086460) (Figma)                | Available |
| Design         | [Android design guidelines](https://developer.android.com/design/ui/desktop)                     | Available |
| Design         | [Material layout guidelines](../layout/layout-overview/overview.md)                              | Available |
| Implementation | [Android large screen dev docs](https://developer.android.com/guide/topics/large-screens)        | Available |
| Implementation | [Jetpack Compose](https://developer.android.com/jetpack/androidx/releases/compose-material3)     | Available |
| Implementation | [Android media query API](https://developer.android.com/develop/adaptive-apps/guides/mediaquery) | Available |

## Design principles

### Adaptive from the start

Adapting an app to the desktop experience shouldn’t be an afterthought. Design an app's layout and information hierarchy in a flexible and modular way, so it can seamlessly adapt from mobile to a larger screen.

[More on adaptive design](../layout/layout-overview/adaptive-design.md)

![4 devices: tablet, mobile, laptop, and desktop.](../../../assets/images/ca5e2440-mvpre9e5-01_vqa.webp)

Design layouts to adapt seamlessly from mobile to expanded windows

### More screen, more done

Use the expanded window to show more information in a denser layout. Don’t simply scale elements to fill empty space.<br><br>[More on desktop layouts](layout.md)

![Desktop document editor showing full-page text beside an open comments side panel in a single expanded window.](../../../assets/images/c60b8485-mvprefje-02_vqa.webp)

On desktop, use dense layouts to take advantage of the large screen

### Refine the motion

Desktop transitions can be faster with small elements and short distances because the screen is unobstructed. When moving large elements across long distances, slow down or simplify transitions to prevent visual overwhelm.

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmvjpxskt-GM3%20-%20Desktop%20-%20Overview%20-%20Refine%20motion%20-%20IA%20-%20v06.mp4?alt=media" aria-label="In mobile and desktop email views, a navigation rail collapses and expands at different speeds."></video>

Motion duration should adjust based on distance and element size

### Multitasking at the core

People expect to work on more than one thing at a time on desktop. While the multi-window OS supports working across apps, allow people to multitask within an app too.

![Overlapping desktop windows showing a multi-pane email app and a video playing in the left corner.](../../../assets/images/aaedcaf0-mvpremlj-04-static_vqa.webp)

In-app panels and multi-window views support concurrent workflows

### Balance efficiency with simplicity

While mobile design focuses on simplicity, people expect to accomplish more in fewer steps on desktop.

Balance shorter task flows with clear layouts to avoid overwhelming people with information.

![Desktop photo app with a collapsed navigation rail, organized multi-column image grid in the primary pane, and item details in a supporting pane.](../../../assets/images/a807d7b1-mvpretu4-05_vqa.webp)

Desktop workflows should balance density with visual clarity

### All input types are equally important

People frequently switch between touch, pointer, and physical keyboard inputs while on desktop. Support pointer and keyboard interactions to ensure efficient navigation across every input type.<br><br>[More on desktop interactions](interaction.md)

![3 inputs: hands using touch on a screen, typing on a physical keyboard, and controlling a mouse.](../../../assets/images/06691fa8-mvprf1h8-06_vqa.webp)

Support all input types, including touch, keyboard, and pointer

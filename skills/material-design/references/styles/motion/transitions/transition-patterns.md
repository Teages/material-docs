---
title: Transitions
slug: styles/motion/transitions/transition-patterns
section: styles
source: https://m3.material.io/styles/motion/transitions/transition-patterns
updated: 2026-07-17T05:34:42.925Z
tab: Transition patterns
description: Transitions help guide people as they navigate an app
header_image: ../../../../assets/images/61e083a5-mroe7x9e-motion.webp
---

# Transitions

Transitions help guide people as they navigate an app

**Transition patterns** · [Applying transitions](applying-transitions.md)

![Transitions](../../../../assets/images/61e083a5-mroe7x9e-motion.webp)

::: info Note
M3 transitions use the legacy easing and duration system. They'll eventually be updated to use the motion physics system.
:::

Transitions are short animations that connect individual elements or full-screen views of an app. They are fundamental to a great user experience because they help users understand how an app works. Well-designed transitions makes an experience feel high quality and expressive. They should be the top priority for a strong motion implementation. 

These are six common transition patterns:

1. [Container transform](#b67cba74-6240-4663-a423-d537b6d21187)
2. [Forward and backward](#df9c7d76-1454-47f3-ad1c-268a31f58bad)
3. [Lateral](#8d4ec98f-60dc-47a9-901e-88fa2c43f18a)
4. [Top level](#f852afd2-396f-49fd-a265-5f6d96680e16)
5. [Enter and exit](#e1c2a650-d7a4-4a6d-9025-e6b7845291ed)
6. [Skeleton loaders](#b39a0641-1b44-4864-83f5-fac38e0bd94a)

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flyfqbdij-GM3-Transitions-TransitionPatterns-1-v01.mp4?alt=media" aria-label="Small, colorful blobs are animated with different motion styles corresponding to the six transition patterns."></video>

<a id="b67cba74-6240-4663-a423-d537b6d21187"></a>

## Container transform

This pattern is used to seamlessly transform an element to show more detail, like a Card expanding into a details page.

- **Commonly used with:** Cards, lists, image galleries, search boxes, sheets, FABs, and chips
- **Read more:** [UX Research](https://material.io/blog/motion-research-container-transform), [Guidelines](applying-transitions.md#50f9fc3f-c7e2-4099-b614-7c36b1c5285d), [Android implementation](https://github.com/material-components/material-components-android/blob/master/docs/theming/Motion.md#container-transform)

Persistent elements are used to seamlessly connect the start and end state of the transition. The most common persistent element is a container, which is a shape used to represent an enclosed area. It can also be an important element, like a hero image. Of all transition patterns, this one creates the strongest relationship between elements. It's also perceived to be the most expressive.

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flyfqc556-GM3-Transitions-TransitionPatterns-2-v01.mp4?alt=media" aria-label="Podcast app is selected from home screen, then individual card is selected, both taking over the screen."></video>

A container transform is used when opening an app and a card. This makes the relationship between screens clear and gives an expressive quality to the transition.

#### Between full-screen views

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flyfqdipk-GM3-Transitions-TransitionPatterns-3-1-v01.mp4?alt=media" aria-label="1-year memory of flowers is selected within a carousel and takes over screen."></video>

A container transform is used to expand this image to a fullscreen view

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flyfrbw3w-GM3-Transitions-TransitionPatterns-3-2-v01.mp4?alt=media" aria-label="Individual message is selected in messaging app and expands to view complete message."></video>

A container transform is used to expand this List item to a fullscreen view

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flyfrcr6e-GM3-Transitions-TransitionPatterns-3-3-v01.mp4?alt=media" aria-label="Grocery list is selected within notes and expands to take over screen."></video>

A container transform is used to expand this Card and Search box to a fullscreen view

#### Within a screen

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flyfrdrxa-GM3-Transitions-TransitionPatterns-3-4-v01.mp4?alt=media" aria-label="Search box for replies within messaging app expands to reveal recent searches and contacts."></video>

A container transform is used to expand this search box

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flyfrem0q-GM3-Transitions-TransitionPatterns-3-5-v01.mp4?alt=media" aria-label="FAB is selected and expands to reveal  Compose Now action and shortlist of contacts."></video>

This container transform FAB transition has a persistent container and icon

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flyfrf9ld-GM3-Transitions-TransitionPatterns-3-6-v01.mp4?alt=media" aria-label="Song is selected from banner on bottom of screen and expands to take over."></video>

A container transform is used on an expanding Sheet

<a id="df9c7d76-1454-47f3-ad1c-268a31f58bad"></a>

## Forward and backward

This pattern is used for navigating between screens at consecutive levels of hierarchy, like navigating from an inbox to a message thread.

- **Commonly used with**: Lists, cards, buttons, links
- **Read more:** [Guidelines](applying-transitions.md#41b11a78-b88f-4972-904c-880bc348acc8), [Android implementation](https://github.com/material-components/material-components-android/blob/master/docs/theming/Motion.md#shared-axis)

A horizontal sliding motion indicates moving forward or backward between screens. Android and iOS have different default styles:

**1. Android** uses a fade as screens slide. This reduces the amount of motion, since the screens don't have to slide the full width of the device.

**2.&#xA0;**__iOS__ uses a parallax effect, meaning the background slides slower than the foreground. This also reduces the amount of motion.

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flyfrilua-GM3-Transitions-TransitionPatterns-4-v01.mp4?alt=media" aria-label="Two motions contrasted in messaging app, with top showing Android’s fading movement and bottom showing iOS’s swiftly moving foreground transition."></video>

1. Android’s default forward and backward transition
2. iOS’ default forward and backward transition

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flyfrjhm3-GM3-Transitions-TransitionPatterns-4-1-v01.mp4?alt=media" aria-label="WiFi set-up screen demonstrates Android fade effect when next button is selected."></video>

A filled button on Android uses a forward and backward transition

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flyfrkcfn-GM3-Transitions-TransitionPatterns-4-2-v01.mp4?alt=media" aria-label="Music card uses iOS transition to move back to music app."></video>

A card on iOS uses a forward and backward transition

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flyfrldpn-GM3-Transitions-TransitionPatterns-4-3-v01.mp4?alt=media" aria-label="Fading transitions between photos app search bar and selection of Family &amp;amp; friends option."></video>

A search icon button in Android uses a forward and backward transition

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flyfrmnfg-GM3-Transitions-TransitionPatterns-4-4-v01.mp4?alt=media" aria-label="Email is selected from inbox demonstrating Android transition."></video>

Tapping a list item on a tablet uses a forward and backward transition

<a id="8d4ec98f-60dc-47a9-901e-88fa2c43f18a"></a>

## Lateral

This pattern is used for navigating between peer content at the same level of hierarchy, like swiping between tabs of a content library.

- **Commonly used with:&#xA0;**&#x54;abs, carousels, and image galleries
- **Read more:** [Guidelines](applying-transitions.md#3d5c16ce-7350-4a33-9d2b-598a7591d4e6)

Lateral transitions use a sliding motion similar to a forward and backward pattern, but it does not use a fade or parallax effect. Instead elements are grouped and slide in unison, creating a strong peer relationship. This also hints at being able to gesturally swipe elements to navigate.

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flyfrnslm-GM3-Transitions-TransitionPatterns-5-1-v01.mp4?alt=media" aria-label="Toggling between tabs for artists and albums in music app reveals lateral movement."></video>

A lateral transition is used when tapping or swiping a Tab component

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flyfroshf-GM3-Transitions-TransitionPatterns-5-2-v01.mp4?alt=media" aria-label="Photos are swiped through horizontally, each filling the screen."></video>

A lateral transition is used when swiping through a photo album

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flyfrpmn2-GM3-Transitions-TransitionPatterns-5-3-v01.mp4?alt=media" aria-label="Carousel is scrolled through horizontally without use of fades."></video>

A lateral transition used with a Carousel component

<a id="f852afd2-396f-49fd-a265-5f6d96680e16"></a>

## Top level

This pattern is used to navigate between top-level destinations of an app, like tapping a destination in a Navigation bar.

- **Commonly used with:** Navigation bar, navigation rail, and navigation drawer
- **Read more:** [Guidelines](applying-transitions.md#ab8885f6-5517-419d-80de-bea50cd10467), [Android implementation](https://github.com/material-components/material-components-android/blob/master/docs/theming/Motion.md#fade-through)

The exiting screen quickly fades out and then the entering screen fades in. Since the content of top level destinations isn't necessarily related, the motion intentionally does not use grouping or persistent elements to create a strong relationship between screens.

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flyfrrw39-GM3-Transitions-TransitionPatterns-6-1-v01.mp4?alt=media" aria-label="Home and Music options in the navigation are toggled between with fading indicating distinctness of items."></video>

A navigation bar uses a top level transition

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flyfs0nn2-GM3-Transitions-TransitionPatterns-6-2-v01.mp4?alt=media" aria-label="Inbox menu item selected fades to reveal inbox contents."></video>

Tapping an item in a navigation drawer uses a top level transition to move between destinations

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flyfs1jfp-GM3-Transitions-TransitionPatterns-6-3-v01.mp4?alt=media" aria-label="Chat and Mail options in navigation both produce swift transitions."></video>

A navigation rail uses a top level transition

<a id="e1c2a650-d7a4-4a6d-9025-e6b7845291ed"></a>

## Enter and exit

This pattern is used to introduce or remove a component on the screen. Components can enter and exit within the screen bounds, like a dialog appearing over an app. They can also enter and exit by crossing the screen bounds, like a navigation drawer or bottom sheet that slides on and off screen.

### Within screen bounds

- **Commonly used with:** FABs, dialogs, menus, snackbars, time pickers and tooltips
- **Read more:&#xA0;**[Guidelines](applying-transitions.md#56675bd6-5e69-4fa8-b075-d694e8cb3ad4)

**Android** components expand and collapse along the x or y axis as they enter and exit. Scale and z-axis motion is avoided since they imply elevation change, which doesn't match M3's reduced elevation model.

**iOS** components uniformly scale as they enter and fade out to exit.

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flyfs2znj-GM3-Transitions-TransitionPatterns-7-1-v01.mp4?alt=media" aria-label="Message to permanently delete an email pops up without elevation for both Android and iOS."></video>

1. Android enter and exit transitions 
2. iOS enter and exit transitions

The direction a component enters is informed by their location on screen, expanding away from the device edge. A menu at the top of the screen expands downwards, and a snackbar at the bottom of the screen expands upwards.

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flyfs4dk9-GM3-Transitions-TransitionPatterns-7-2-v01.mp4?alt=media" aria-label="Image menu in upper right corner expands downward."></video>

A menu at the top of the screen expands downwards as it enters

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flyfs56ki-GM3-Transitions-TransitionPatterns-7-3-v01.mp4?alt=media" aria-label="A snackbar alert pops up from bottom of inbox screen and FAB emerges from lower right."></video>

A snackbar and FAB use an enter and exit transition

### Beyond screen bounds

- **Commonly used with:&#xA0;**&#x41;pp bars, banners, navigation bar, navigation rail, navigation drawer, and sheets
- **Read more:** [Guidelines](applying-transitions.md#1b704202-167d-48d5-bca1-614cf050de1b)

**Android** components expand and collapse along the x or y axis as they slide on and off screen. This emphasizes their shape, making an otherwise simple transition more expressive.

**iOS** components slide on and off screen without changing shape.

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flyfs6out-GM3-Transitions-TransitionPatterns-7-4-v01.mp4?alt=media" aria-label="Android and iOS demonstrations of navigation emerging from left edge and new message alert emerging from top edge."></video>

1. Android enter and exit transitions 
2. iOS enter and exit transitions

Components like a side sheet can also enter and exit at the same elevation as the main content. Coplanar sheets shrink the available area for content.

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flygxnh2p-GM3-Transitions-TransitionPatterns-7-5-v01.mp4?alt=media" aria-label="Selection of comments icon shrinks the main draft field."></video>

A coplanar side sheet uses an enter and exit transition

Components can enter and exit from beyond the screen bounds based on a scroll gesture. This allows for more screen space to browse.

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flygxorck-GM3-Transitions-TransitionPatterns-7-6-v01.mp4?alt=media" aria-label="Top Stories header disappears as user scrolls deeper into news."></video>

A top app bar slides off and on screen during a scroll

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flygxpdy1-GM3-Transitions-TransitionPatterns-7-7-v01.mp4?alt=media" aria-label="Scrolling lower through photos hides navigation, saving room for browsing."></video>

A navigation bar slides off and on screen during a scroll

The location components enter and exit help establish a coherent spatial model of an app:

1. A **notification** enters from the top indicating the notification drawer can also be pulled down from the top
2. A **nav drawer** enters from the left helping users understand where it's located when it's off screen
3. A **bottom sheet** and the keyboard enters from the bottom of the screen. This is a sensible default location for sheets to enter since the bottom of the screen is easiest to reach.

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flygxqtbv-GM3-Transitions-TransitionPatterns-7-8-v01.mp4?alt=media" aria-label="Email notification emerges from top of screen, navigation emerges from left, and keyboard enter from below, all in sequence."></video>

The direction of enter and exit transitions help establish a coherent spatial model

<a id="b39a0641-1b44-4864-83f5-fac38e0bd94a"></a>

## Skeleton loaders

This pattern is used to transition from a temporary loading state to a fully loaded UI.

- **Read more**: [Guidelines](applying-transitions.md#b82b5150-609b-4540-903b-2b900ef830aa)

Skeleton loaders are UI abstractions that hint at where content will appear once it's loaded. They're used in combination with other transitions to reduce perceived latency and stabilize layouts as content loads.

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flygxs24v-GM3-Transitions-TransitionPatterns-8-1-v01.mp4?alt=media" aria-label="Music app is selected, producing a skeleton soon populated by individual music items in each corresponding outline."></video>

A skeleton loader is used after an app launches to indicate content is loading

Skeleton loaders have a subtle pulsing animation to indicate indeterminate progress. It starts at the top left of the screen and moves down to the bottom right.

Once content is loaded, it quickly fades in on top of the skeleton loader.

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flygxtkjx-GM3-Transitions-TransitionPatterns-8-2-v01.mp4?alt=media" aria-label="Transitions video"></video>

A pulsing animation indicates indeterminant loading

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flygxuime-GM3-Transitions-TransitionPatterns-8-3-v01.mp4?alt=media" aria-label="Transitions video"></video>

Content quickly fades in once it's loaded

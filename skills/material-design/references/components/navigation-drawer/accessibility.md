---
title: Navigation drawer
slug: components/navigation-drawer/accessibility
section: components
source: https://m3.material.io/components/navigation-drawer/accessibility
updated: 2026-07-30T05:22:52.002Z
tab: Accessibility
description: Navigation drawers let people switch between UI views on larger devices. Navigation drawers provide access to destinations in your app.
header_image: ../../../assets/images/d8c55002-mrolqnn9-nav-drawer.webp
---

# Navigation drawer

Navigation drawers let people switch between UI views on larger devices. Navigation drawers provide access to destinations in your app.

[Overview](overview.md) · [Specs](specs.md) · [Guidelines](guidelines.md) · **Accessibility**

::: info Note
The navigation drawer is no longer recommended in the Material 3 Expressive update. For those who have updated, use an [expanded navigation rail](../navigation-rail/overview.md), which has mostly the same functionality of the navigation drawer and adapts better across window size classes.
:::

## Use cases

Users should be able to: 

- Move between navigation destinations with assistive technology
- Select a particular navigation destination from a set
- Get appropriate feedback based on [input](../../foundations/interaction/inputs.md "Device inputs provide interactive control of an app. Common inputs include a mouse, keyboard, and touchpad.") type

## Interaction & style

**Touch**

- When a navigation item is tapped, the active indicator appears in place, providing feedback to the user that it is selected
- A touch ripple passes through the indicator
- The icon switches from outlined to filled
- The icon changes color, becoming darker

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwoqqvsf-GM3-Components-NavDrawer-Accessibility-1-v01.mp4?alt=media" aria-label="Active indicator and other visual cues appear when nav drawers are tapped."></video>

Touch: Tap

**Cursor**

- When hovered, the [hover](../../foundations/interaction/states/applying-states.md#71c347c2-dd75-485b-892e-04d2900bd844 "A hover state communicates when a user has placed a cursor above an interactive element.") indicator appears providing a visual cue that the destination is interactive
- When clicked, a ripple passes through the indicator
- The icon switches from outlined to filled
- The icon changes color, becoming darker in light theme and lighter in dark theme, to increase the contrast

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwoqr8nd-GM3-Components-NavDrawer-Accessibility-2-v01.mp4?alt=media" aria-label="When a cursor goes over a navigation drawer, a hover indicator appears. When tapped, the active indicator appears."></video>

Cursor: Hover, Click

## Initial focus

Initial focus lands directly on the first navigation item, since that is the first interactive element of the component.

![1. Tab lands on the first navigation item, Inbox. 2. Down arrow to get to the second navigation item, Outbox.](../../../assets/images/dc2804e3-lworf9hl-3.webp)

Focus lands on first navigation item

## Closing

The modal navigation drawer can be dismissed by selecting the scrim that covers the rest of the screen.

![A navigation drawer with a scrim covering the body content. A touch target is selecting the scrim.](../../../assets/images/e44d1a49-m36co6ff-navdrawer-tablet-do-md.webp)

Select the scrim to close the navigation drawer

## Visual indicators

Icons are the primary focus of the navigation and such give the dominant cue of its [state](../../foundations/interaction/states/overview.md "States show the interaction status of a component or UI element."). Use a filled icon for the selected destination to differentiate from the outlined icons of non-selected destinations.

![Space + enter is used to select the navigation item inbox.](../../../assets/images/405333ae-lworgt4a-4.webp)

The navigation item is selected via **Space**/**Enter**

::: tip Do
![A navigation drawer with the home destination using a filled icon.](../../../assets/images/1fb5411c-lworfw7l-5.webp)

Use a filled icon for the selected navigation destination to differentiate from the other destinations
:::

::: danger Don't
![A navigation drawer with the home destination using an outlined icon.](../../../assets/images/001b0d2f-lworg85u-6.webp)

Avoid keeping the icon style for the selected navigation destination the same as unselected destination's icons. This removes an important visual indicator of which destination is active.
:::

![A selected home icon using a filled icon and active indicator and a unselected home icon using an outlined icon.](../../../assets/images/237c8ad8-lworh5ui-7.webp)

When selected, the icon fills, darkens in light theme (or lightens in dark theme), and is backed by an active indicator shape

## Keyboard navigation

| **Keys**       | **Actions**                                                                                                                                                                                                                                                                                                                       |
| -------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Tab            | Focus lands on the first navigation destination                                                                                                                                                                                                                                                                                   |
| Space or Enter | Selects the [focused](../../foundations/interaction/states/applying-states.md#bfc1624f-6bcc-4306-b0c1-425e2d8a1bf9 "A focused state communicates when a user has highlighted an element, using an input method such as a keyboard or voice.") navigation destination, and focus moves to the newly opened section (if applicable) |
| Arrow          | Navigate between destinations within the navigation drawer                                                                                                                                                                                                                                                                        |

## Labeling elements

The [accessibility](../../foundations/overview/principles.md "Accessible design makes products usable for people with all kinds of abilities.") label for a navigation item is typically the same as the destination name.<br><br>If the UI text is correctly linked, assistive tech (such as a screenreader) will read the UI text followed by the component’s role.<br><br>For Android Views (MDC-Android), a more descriptive accessibility label is not available to be set and the role is not announced.

![A navigation drawer item’s label text and accessibility label both read “photos.” The role is “tab.”](../../../assets/images/7c5b2623-lworho52-8.webp)

A navigation drawer’s accessibility label can incorporate its adjacent UI text

When the visible UI text is ambiguous, accessibility labels need to be more descriptive. For example, a navigation destination visibly labeled **Recents** would benefit from additional information in its accessibility label to clarify the destination’s intent.

![A navigation drawer item’s label text is “recents”, the accessibility label is “recent images.” The role is “tab.”](../../../assets/images/c3125aec-lwori08q-9.webp)

While the visible label text reads **Recents,** the accessibility label for this destination clarifies its function: **Recent images**

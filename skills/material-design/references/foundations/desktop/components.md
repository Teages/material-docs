---
title: Design for desktop
slug: foundations/desktop/components
section: foundations
source: https://m3.material.io/foundations/desktop/components
updated: 2026-11-16T07:26:16.407Z
tab: Components
description: Create desktop experiences with adaptive layouts and multiple inputs
header_image: ../../../assets/images/268d31af-mwixvvcf-foundations.webp
---

# Design for desktop

Create desktop experiences with adaptive layouts and multiple inputs

[Overview](overview.md) · [Layout](layout.md) · **Components** · [Interaction](interaction.md)

## Adapt components for desktop experiences

Components like [navigation rails](../../components/navigation-rail/overview.md "Navigation rails let people switch between UI views on mid-sized devices."), [menus](../../components/menus/overview.md "Menus display a list of choices on a temporary surface."), [side sheets](../../components/side-sheets/overview.md "Side sheets show secondary content anchored to the side of the screen."), [dialogs](../../components/dialogs/overview.md "Dialogs provide important prompts in a user flow."), and [carousels](../../components/carousel/overview.md "Carousels show a collection of items that can be scrolled on and off the screen.") are optimized for larger screens and desktop inputs.

### Don’t overstretch components

While full-width [buttons](../../components/buttons/overview.md "Buttons let people take action and make choices with one tap.") and [text fields](../../components/text-fields/overview.md "Text fields let users enter text into a UI.") work well on mobile, they can feel imprecise on large screens. On desktop, maintain default component widths and padding, and don’t stretch these components to fill the pane.

### Use navigation rails

If a mobile app uses a [navigation bar](../../components/navigation-bar/overview.md "Navigation bars let people switch between UI views on smaller devices."), switch to a navigation rail at [medium breakpoints](../layout/breakpoints/medium.md "Window widths from 600dp to 839dp, such as a tablet or foldable in portrait orientation.") and above.   

At [extra-large breakpoints](../layout/breakpoints/large-extra-large.md "Window widths 1600dp and larger, such as ultra-wide monitors."), consider expanding the navigation rail by default to improve label readability.

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmvjtxssk-GM3_Expressive_Nav-Rail_Guidelines_27_IA_V07.mp4?alt=media" aria-label="A collapsed navigation rail in a clock app expands and shows more menu items."></video>

Use navigation rails at medium breakpoints and above, and consider expanding them by default at extra-large breakpoints

### Replace bottom sheets

On mobile, [bottom sheets](../../components/bottom-sheets/overview.md "Bottom sheets show secondary content anchored to the bottom of the screen.") are easy to reach, and their attachment to the device edge and scrim creates an immersive view.

However, on desktop, bottom sheets often require excessive cursor travel and can obstruct primary content. For an improved desktop experience, consider replacing bottom sheets with:

- Context menus
- Side sheets
- Dialogs

If using a bottom sheet on desktop, it must be detached from the bottom edge of the window.

![Mobile map UI with a bottom sheet anchored to the bottom edge with 6 actions.](../../../assets/images/4950a3e9-mvjtyb09-03.webp)

Bottom sheets provide an easy-to-reach view on mobile devices

#### Context menus

Use right-click [context menus](../../components/menus/overview.md "Context menus provide actions for a specific element, like an image or highlighted text, and usually open with a secondary click.") when replacing bottom sheets triggered by press-and-hold or overflow actions on mobile.

![Satellite map on desktop with a context menu with 5 actions next to a pointer cursor.](../../../assets/images/60403fe0-mvl2iup2-04.webp)

Replace press-and-hold bottom sheets with right-click context menus on desktop

#### Side sheets

Use a [side sheet](../../components/side-sheets/overview.md "Side sheets show secondary content anchored to the side of the screen.") with no scrim to show complex tools or configuration panels on desktop without obstructing the main content.

![Satellite map on desktop with a side sheet with 6 location options.](../../../assets/images/55305c95-mvl2j87m-05.webp)

On desktop, use side sheets to display tools or configuration panels alongside the main content

#### Dialogs

Use a [dialog](../../components/dialogs/overview.md "Dialogs provide important prompts in a user flow.") when replacing modal bottom sheets that require a decision, since attention on desktop is focused higher on the screen.

![Satellite map on desktop with a centered dialog displaying pin coordinates and 2 action buttons.](../../../assets/images/4b8e4ca9-mvl2jobv-06.webp)

On desktop, use a dialog to keep important decisions in the person's line of sight

### Ensure carousels work with desktop inputs

For better cursor and keyboard interaction control, [carousels](../../components/carousel/overview.md "Carousels show a collection of items that can be scrolled on and off the screen.") can display direct targets for navigation when [hovered](../interaction/states/applying-states.md#71c347c2-dd75-485b-892e-04d2900bd844 "A hover state communicates when a user has placed a cursor above an interactive element.").<br><br>Only hero carousels have built-in next and previous actions. If adding these buttons to other carousels, they should appear when the carousel is hovered or focused.<br><br>Consider adding a **Show all** button near the carousel to give people a persistent way to view all items.

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmvju3y1g-GM3-%20Desktop%20-%20Components%20-%20Carousel%20-%20IA%20-%20V02.mp4?alt=media" aria-label="Photo carousel on desktop that scrolls horizontally. When a pointer hovers on it, previous and next buttons appear at the leading and trailing edges."></video>

When hovered, a multi-browse carousel can show next and previous buttons

Hero and full-screen carousels can also include pagination dots for quicker navigation.<br><br>

![Photo carousel on desktop with a hero-centered item and dot pagination showing 5 total items.](../../../assets/images/231a2bcf-mvju2q8t-08.webp)

A hero-centered carousel can show dot pagination

#### Scrolling carousels on desktop

People can use a mouse wheel to scroll vertical hero carousels, or hold **Shift** to scroll horizontal carousels. On touchpad, people can scroll using a two-finger swipe. A single-pointer alternative is also required.

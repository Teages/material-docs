---
title: Split buttons
slug: components/split-button/guidelines
section: components
source: https://m3.material.io/components/split-button/guidelines
updated: 2026-09-08T09:29:35.572Z
tab: Guidelines
description: Split buttons combine a primary action with a secondary action in a single component.
header_image: ../../../assets/images/46f7ba45-mrol53tq-split-buttons.webp
---

# Split buttons

Split buttons combine a primary action with a secondary action in a single component.

[Overview](overview.md) · [Specs](specs.md) · **Guidelines** · [Accessibility](accessibility.md)

![Split buttons of many colors and sizes scattered.](../../../assets/images/d253b438-m36akp9w-1.webp)

Split buttons come in many sizes and colors

## Usage

Split buttons are used to add a [menu](../menus/overview.md "Menus display a list of choices on a temporary surface.") of actions alongside a main action. This reduces visual complexity by hiding extra options. Split buttons work well alone or alongside [common buttons](../buttons/overview.md "Buttons let people take action and make choices with one tap.") and [icon buttons](../icon-buttons/overview.md "Icon buttons help people take minor actions with one tap.").

![A split button applied a filter of “Canada” to a list of activities. Three narrow buttons are next to it to share, favorite, and bookmark.](../../../assets/images/656ca5ba-maei547w-2-alt.webp)

Split buttons on their own can grab attention

Split buttons have five recommended sizes. These sizes match the sizes offered on buttons and icon buttons:

- Extra small
- Small (default)
- Medium
- Large
- Extra large

Scale up the split button in large breakpoints, or to create more emphasis in smaller windows.

![A large split button in a compact window draws attention to buying an enamel mug in an online store.](../../../assets/images/f15f820c-m0dosrjf-3.webp)

Using large split buttons on small screens can add extra emphasis for hero moments

Split buttons can be used alongside other buttons and button groups.

![A vibrant split button for starting a car drive is next to 2 muted icon buttons for bookmarking and sharing the trip.](../../../assets/images/536b1600-maehs3k3-4_alt.webp)

Split buttons work harmoniously with regular buttons

Split buttons can be of different sizes from other buttons on the page, especially since they take up more space.

![A media player has a split button for changing the speed quickly, or opening a menu of options.](../../../assets/images/81a99e95-maehumyk-5-alt.webp)

The most prominent controls can be larger while secondary controls in a split button can be smaller

The split button typically opens a [menu](../menus/overview.md "Menus display a list of choices on a temporary surface."), but can be customized to open other components like [cards](../cards/overview.md "Cards display content and actions about a single subject.").

::: tip Do
![A split button opens a menu with a vibrant color scheme.](../../../assets/images/2ecfd42c-m4il1tni-6-alt.webp)

Open a menu from a split button
:::

::: danger Don't
![A split button opens a menu with an irregular shape highlighting the selected item.](../../../assets/images/8faf6cee-m4il1xwy-7-alt.webp)

Avoid modifying the menu in unusual ways
:::

## Anatomy

![4 elements of a split button.](../../../assets/images/090498d9-m0dp22eb-8.webp)

1. Leading button
2. Icon
3. Label text
4. Trailing button

The leading button should be brief, just one or two words, with an icon that best matches the action.<br><br>The trailing button should always have the expand and collapse icon since it rotates when selected. Avoid modifying the icon.

::: danger Don't
![A split button for starting driving directions has a label “32 minutes away” and a refresh icon instead of a menu icon.](../../../assets/images/b774e031-m0dxuxjz-9.webp)

Avoid using very long labels or changing the trailing icon
:::

In right-to-left languages, the component layout is mirrored.

![The split button elements are reversed in a right-to-left language.](../../../assets/images/6eb00caa-mtsg1tzf-10.webp)

Split buttons mirror the order of elements in right-to-left languages

## Behavior

The split button uses the standard motion scheme (not the expressive motion scheme) when rotating the menu button.

The menu button rotates inwards 180° when opened and closed.

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fm4ilqjvz-Split-Button-B.mp4?alt=media" aria-label="The trailing menu button spins 180° to point up, and applies a 10% state layer when selected."></video>

Selecting the menu button rotates the icon inwards and applies shape morph

### Menu placement

When using the split button with a [menu](../menus/overview.md "Menus display a list of choices on a temporary surface."), align the menu with the trailing button when possible.

![A split button with an open menu. The leading edge of the menu is aligned to the leading edge of the menu button.](../../../assets/images/42262d2c-m4il8isz-12.webp)

Align the menu with the trailing button

If there’s not enough room, align the menu to one of the sides of the button.

![A split button with an open menu. The trailing edge of the menu is aligned to the trailing edge of the menu button.](../../../assets/images/42c14699-m4ilatqh-13.webp)

If not possible, align the menu to the side of the leading or trailing button

Depending on breakpoint, scroll position, and other factors, the menu may need to appear elsewhere around the button. Always try to align it with one of the edges of the button.

The menu should be 4dp from the split button.

![6 other ways the menu can align to the split button.](../../../assets/images/fab228b7-m4iz4b9v-14.webp)

1. Top aligned to trailing button
2. Bottom aligned to trailing button
3. Top right-aligned
4. Top left-aligned
5. Bottom right-aligned 
6. Bottom left-aligned

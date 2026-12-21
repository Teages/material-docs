---
title: Tabs
slug: components/tabs/guidelines
section: components
source: https://m3.material.io/components/tabs/guidelines
updated: 2026-12-02T21:09:34.091Z
tab: Guidelines
description: Tabs organize content across different screens, data sets, and other interactions.
header_image: ../../../assets/images/2b3549ca-mrol7c2h-tabs.webp
---

# Tabs

Tabs organize content across different screens, data sets, and other interactions.

[Overview](overview.md) · [Specs](specs.md) · **Guidelines** · [Accessibility](accessibility.md)

## Usage

Tabs organize groups of related content that are at the same level of hierarchy.

![Mobile screen with 3 tabs: video, photos and audio. Each tab has an an icon and text.](../../../assets/images/c0e5b816-mlamvmq3-01.webp)

Tab labels can include icons and text. Text labels should be short.

There are two variants of tabs:

1. Primary tabs
2. Secondary tabs

Primary tabs are placed at the top of the content [pane](../../foundations/layout/scaffold/panes.md "Panes are layout containers that house other components and elements within a single app. A pane can be: fixed, flexible, floating, or semi permanent.") under [app bars](../app-bars/overview.md "App bars contain page navigation and information at the top of a screen."). They display the main content destinations.<br><br>Secondary tabs are used within a content area to further separate related content and establish hierarchy.

![3 primary tabs above 3 secondary tabs.](../../../assets/images/60f46c4a-mlamxbti-02.webp)

1. Primary tabs
2. Secondary tabs

### Related content<br>

Use tabs to group related content, not *sequential* content.

::: tip Do
![Scrolling up and down through content, then swiping left through tabs.](../../../assets/images/2ce2d66b-mlamyk1x-03_do.webp)

Utilize tabs to categorize related groups of content into clearly defined sets
:::

::: danger Don't
![Mobile screen with scrollable tabs of sequential content: Chapter 1, Chapter 2, Chapter 3 and Chapter 4.](../../../assets/images/1365eb7b-mlamztcr-04_don-t.webp)

Don’t use tabs to move through sequential content that needs to be read in a particular order. Instead, create hierarchy within the content using techniques like typography style and open space.
:::

## Anatomy

![6 components of tabs.](../../../assets/images/98fd0b3f-mlan0qct-05.webp)

1. Container
2. Icon (optional)
3. Badge (optional)
4. Label
5. Divider
6. Active indicator

### Container

The container holds multiple tabs. Its contents can be fixed or scrollable.

It should always extend the full width of the window, with each tab equal in size.

The container is defined by a [divider](../divider/overview.md "Dividers are thin lines that group content in lists or other containers.") on the bottom edge to separate it from the content below. Content may scroll under the container.

![Mobile screen with fixed tabs with a dotted border to illustrate the container area.](../../../assets/images/cf536c51-mlan29sj-06.webp)

The container should span the full width of the window

### Icon (optional)

Icons communicate the kind of content within a tab. Icons should be simple and recognizable.

![Media screen with primary tabs with icons and labels.](../../../assets/images/9957e3ec-mlan4cgy-07.webp)

Tabs can use a combination of labels and icons

Icons alone aren’t as effective as text labels at communicating complex content.

Use caution when representing tab content with icons alone, as an icon’s meaning may not be clear.

::: tip Do
![Mobile screen with tabs represented by icons for “wishlist” and “location”.](../../../assets/images/33fb0891-mlanptij-08_do.webp)

Use icons that are globally recognized when using icons alone
:::

::: danger Don't
![Mobile screen with 1 tab labeled “Wishlist” and a second tab labeled “Orders” with an icon.](../../../assets/images/948fcd6d-mlan6pjz-09_don-t.webp)

Don’t use tabs with both icons and text labels on only some tabs, but not others
:::

### Label

Text labels should clearly and succinctly describe the content within the tab.

Tab labels appear in a single row. Labels can use a second line if needed, with truncated text. Alternatively, scrollable tabs can allow room for longer titles.

![A mobile app with the header “Fungi types” and primary tabs listing types of fungus.](../../../assets/images/bab1bb05-mlans72y-10.webp)

Tab labels should be short and succinct. There should be a clear relationship to the title above.

When using scrollable tabs, the first visible tab should be offset by 52dp from the left side of the device for both web and mobile. The width of each tab is defined by the length of its text label.

Avoid using inconsistent padding on each tab.

::: tip Do
![Screen with scrollable tabs offset from the leading edge by 52dp.](../../../assets/images/27b55774-mlanton0-11_do.webp)

Offset the first scrollable tab 52dp from the leading edge so it's clear that more content is available
:::

::: danger Don't
![Screen with scrollable tabs, with labels truncated with ellipsis.](../../../assets/images/8483397c-mlanu9st-12_don-t.webp)

Don’t truncate labels unless required, as truncated text can impede comprehension
:::

### Badge (optional) 

[Badges](../badges/overview.md "Badges show notifications, counts, or status information on navigation items and icons.") can be used on primary or secondary tabs to show notifications or updates related to a specific tab. Limit badge content to four characters, including a "+".

Once the user views the relevant content in the tab, the badge value should update or the badge should disappear entirely.

Small and large badges can both be used with tabs. Read the [badge guidance](../badges/overview.md) for more details.

![Media app with 3 tabs labeled “Video”, “Photos”, and “Audio”. “Photos” is badged with “999+”.](../../../assets/images/46ba630a-mlanw05n-13.webp)

Badges are used to highlight notifications related to tab specific content

### Active indicator

To differentiate an active tab from an inactive tab, apply an underline and color change to the active tab’s text and icon.

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlanxmxd-GM3%20-%20Tabs%20-%20Guidelines%2014%20-%20DG%20-%20v01.mp4?alt=media" aria-label="Screen showing the changing selection of a active tab."></video>

An underline and color change differentiate an active tab from the inactive ones

## Choosing the tab variant

Primary tabs should be used when just one set of tabs is needed.<br><br>Secondary tabs are necessary when a screen requires more than one level of tabs. These tabs use a simpler style of indicator, but their function is identical to primary tabs.

![Mobile screen with primary tabs near the top of the screen.](../../../assets/images/9fa948c1-mlao01uj-15.webp)

Tabs can be joined with components like app bars, embedded in a specific UI region, or nested into components like cards and sheets. Tabs control the UI region displayed below them.

## Placement

Tabs are displayed in a single row, with each tab connected to the content it represents. As a set, all tabs are unified by a shared topic.<br><br>Secondary tabs should always be placed below primary tabs.

![Mobile screen with secondary tabs below the primary tabs.](../../../assets/images/3893aaab-mlao1t0g-16.webp)

Secondary tabs are found within other content to assist users with greater detail

## Adaptive design

### Compact

For fixed tabs, the maximum width for each tab should be determined by the width of the widest tab. The group of tabs should use a fluid [margin](../../styles/spacing/overview.md#753cb18a-b6ba-4727-87b3-cb1b7b497a9a "Margins are the spaces between the edge of a nested element and its parent element, such as the space between a button's label text and the edge of its container.") and align to the center or leading edge of the body region.

Avoid using more than four tabs at once. At five or more tabs, the container becomes cramped.

![4 fixed tabs spaced to match one another.](../../../assets/images/56525818-mlao4fqu-17.webp)

Tabs can grow in width in relation to the number of items contained within

## Behavior

### States

By default, tabs inherit [enabled](../../foundations/interaction/states/applying-states.md#39b2fc90-01db-41b5-b6f8-47be61ed1479 "An enabled state communicates an interactive component or element.") [states](../../foundations/interaction/states/overview.md "States show the interaction status of a component or UI element.") with one active state.

The inactive and active states of a tab can inherit a [hover](../../foundations/interaction/states/applying-states.md#71c347c2-dd75-485b-892e-04d2900bd844 "A hover state communicates when a user has placed a cursor above an interactive element."), [focus](../../foundations/interaction/states/applying-states.md#bc6d6853-48ef-490e-8076-448e89e69f0f "A focused state communicates when a user has highlighted an element, using an input method such as a keyboard or voice."), and [pressed](../../foundations/interaction/states/applying-states.md#c3690714-b741-492d-97b0-5fc1960e43e6 "A pressed state communicates a user tap.") state.

![4 states of an active tab.](../../../assets/images/612eb5ad-mx6lmh7p-18.webp)

Enabled, hovered, focused, and pressed states for an active tab

### Fixed tabs

Fixed tabs display all tabs in a set simultaneously. They are best for switching between related content quickly, such as between transportation methods in a map. To navigate between fixed tabs, tap an individual tab, or swipe left or right in the content area.

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlao7yb9-GM3%20-%20Tabs%20-%20Guidelines%2019%20-%20DG%20-%20v01.mp4?alt=media" aria-label="Mobile screen with fixed tabs, text only."></video>

Fixed tabs allow users to see all possible kinds of content available

### Tap a tab

Tapping a tab selects it.

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlao9y9w-GM3%20-%20Tabs%20-%20Guidelines%2020%20-%20DG%20-%20v01.mp4?alt=media" aria-label="Tapping a tab selects it."></video>

Tapping on a tab directly

### Swipe within the content area

To navigate between tabs, users can swipe left or right within the content area.

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlaob2bc-GM3%20-%20Tabs%20-%20Guidelines%2021%20-%20DG%20-%20v01.mp4?alt=media" aria-label="Swiping left or right on the content area moves the focus between fixed tabs."></video>

Users can swipe between fixed tabs to see related content quickly

Use caution when placing other swipeable content (such as interactive maps or [list](../lists/overview.md "Lists are continuous, vertical indexes of text and images.") items) in the content area.

::: tip Do
<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlaoeoc5-GM3%20-%20Tabs%20-%20Guidelines%2022%20-%20DG%20-%20v01.mp4?alt=media" aria-label="Scrolling up and down through content, then swiping left through tabs."></video>

Use different gesture directions when using tabs
:::

::: danger Don't
<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlaosxdw-GM3%20-%20Tabs%20-%20Guidelines%2023%20-%20DG%20-%20v01.mp4?alt=media" aria-label="When scrolling up through content, tabs scroll behind the top app bar then reappear when scrolling back down."></video>

Avoid placing swipeable items in the content area of a UI that has tabs, as the user may mistakenly swipe the wrong component
:::

### Scrollable tabs

When a set of tabs can't fit on screen, use scrollable tabs. Scrollable tabs can use longer text labels and a larger number of tabs. They are best used for browsing on touch interfaces.

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlaomg2j-GM3%20-%20Tab%20-%20Guidelines%2024%20-%20IA%20-%20v01%20(1).mp4?alt=media" aria-label="Scrolling left and right on scrollable tabs."></video>

Padding should remain the same when using scrolllable tabs and long labels

### Scrolling content

When a screen scrolls up and down through content, tabs can either be fixed to the top of the screen, or scroll off the screen. If they scroll off the screen, they will return when the user scrolls upward.

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlaooj30-GM3%20-%20Tabs%20-%20Guidelines%2025%20-%20DG%20-%20v01.mp4?alt=media" aria-label="A music app with fixed tabs at top of the screen, and cards scroll beneath the tabs."></video>

Tabs can be used to create elevation

::: tip Do
<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlaoqcl6-GM3%20-%20Tabs%20-%20Guidelines%2026%20-%20DG%20-%20v01.mp4?alt=media" aria-label="When scrolling up through content, tabs scroll off screen, then reappear when scrolling back down."></video>

Tabs can scroll offscreen on scroll, and reappear when the page is scrolled up
:::

::: danger Don't
<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmlaou87b-GM3_Tab_Guidelines_27_IA_v01.mp4?alt=media" aria-label="Tabs hidden behind an app bar while scrolling."></video>

Don’t scroll tabs behind app bars. When tabs are attached to a component, they should appear and move as a single unit.
:::

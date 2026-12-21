---
title: Cards
slug: components/cards/guidelines
section: components
source: https://m3.material.io/components/cards/guidelines
updated: 2026-07-24T06:14:05.288Z
tab: Guidelines
description: Cards display content and actions about a single subject.
header_image: ../../../assets/images/e6cac4be-mrol77ga-card.webp
---

# Cards

Cards display content and actions about a single subject.

[Overview](overview.md) · [Specs](specs.md) · **Guidelines** · [Accessibility](accessibility.md)

![3 variants of cards: elevated, filled, and outlined.](../../../assets/images/61af4851-lwujy207-1.webp)

## Usage

Use a card to display content and actions on a single topic.

Cards should be easy to scan for relevant and actionable information. 

Elements like text and images should be placed on cards in a way that clearly indicates hierarchy.

![Example card containing an image, title, text, and button.](../../../assets/images/8112fa80-lwujyk5p-2.webp)

Cards can display content and actions on a single topic

Cards can serve as entry points into deeper levels of detail or navigation, such as a music album or details on an upcoming vacation.

![Example world tour card.](../../../assets/images/2372e06c-lwujz8zw-3.webp)

Card text and image show a clear hierarchy

![Card displaying connected details about a world tour.](../../../assets/images/21b7259c-lwujzmmd-4.webp)

Use cards to display related information on a single subject

Cards can be displayed together in a grid, vertical list, or [carousel](../carousel/overview.md "Carousels show a collection of items that can be scrolled on and off the screen.").

::: tip Do
![4 cards together in a grid layout.](../../../assets/images/b6765677-lwuk08jk-5.webp)

Cards can be shown together
:::

::: danger Don't
![5 albums in a vertical list of cards.](../../../assets/images/df9978be-lwuk0pob-6.webp)

Don't force content into cards when spacing, headlines, or dividers would create a simpler visual hierarchy
:::

There are three card variants:

- Elevated
- Filled
- Outlined

Each provides the same legibility and functionality, so the variant you use depends on style alone.

![3 variants of cards.](../../../assets/images/7fdd77da-lwuk16p3-7.webp)

1. Elevated card
2. Filled card 
3. Outlined card

![Example elevated card.](../../../assets/images/dfc6f94c-lwuk25nc-8.webp)

Elevated cards have a drop shadow, providing more separation from the background than filled cards, but less than outlined cards

![Example filled card.](../../../assets/images/f76d51ec-lwuk2m44-9.webp)

Filled cards provide subtle separation from the background. This has less emphasis than elevated or outlined cards.

![Example outlined card.](../../../assets/images/8e51736b-lwuk337j-10.webp)

Outlined cards have a visual boundary around the container. This can provide greater emphasis than the other variants.

## Anatomy

The card container is the only required element in a card. Card layouts can vary to support the kinds of content they contain. Below is a common configuration of elements.

![Diagram labeling the 6 parts of card anatomy.](../../../assets/images/23bb4866-mk6jnfqn-11.webp)

1. Container
2. Image
3. Button
4. Supporting text
5. Subhead
6. Headline

### Container

Card containers hold all card elements. Their size is determined by the space those elements occupy. Card elevation is expressed by the container.

The card container is the only required element of a card. All other elements are optional.

![3 card containers with various elements: 1 with all elements except a button. 1 with a container, headline, supporting text, button. 1 with a container, headline, supporting text, 2 buttons.](../../../assets/images/45744abf-lwuk4ddn-12.webp)

Card size is determined by the elements it contains

### Content blocks

Card contents are grouped into blocks. Content can have different levels of visual emphasis depending on importance.

Card layouts vary to support the kinds of content they contain.

![Diagram of card content blocks.](../../../assets/images/239a4c44-lwuk4w24-13.webp)

Cards can contain a headline, subhead, supporting text, media, and actions

### Dividers

[Dividers](../divider/specs.md) can separate regions in cards or indicate areas of a card that can expand.

![A divider running the entire width of the card.](../../../assets/images/e6a4d7eb-lwuk5dl8-14.webp)

1\. Use full-width dividers for content that can be expanded

![An inset divider indented from the edge of card.](../../../assets/images/63c13f54-lwuk5r9g-15.webp)

1\. Use inset dividers, which don’t run the full width of a card, to separate related content

### Media

**Thumbnail**<br>Cards can include thumbnails for an avatar or logo.

**Image**<br>Cards can include photos, illustrations, and other graphics, such as weather icons.

**Video**<br>Cards can include video.

![A mobile chat app with: 5 cards with images, 1 card with a thumbnail avatar, and 1 card with a video.](../../../assets/images/c900198a-lwuk7ixf-16.webp)

Cards can contain thumbnails, images, and video

### Text

**Headline**<br>Headline text often communicates the subject of the card, such as the name of a photo album or article.

**Subhead**<br>Subheads are smaller text elements, such as an article byline or a tagged location.

**Supporting text**<br>Supporting text includes body content, such as an article summary or a restaurant description.

![card container with several elementsA tablet email app with an email summary card with multiple text elements.](../../../assets/images/19cedf6c-lwukrum6-17.webp)

Headline, subhead, and supporting text in a card

#### Layering text, icons, and images

It isn’t recommended to place text or icons on images. If it’s necessary, ensure the background image provides sufficient contrast for the text to meet [accessibility](accessibility.md "Accessible design makes products usable for people with all kinds of abilities.") standards.

Add a translucent scrim or bounding shape beneath the text or icon to help ensure proper contrast.

::: warning Caution
![Layered text contrasts with the background image.](../../../assets/images/fd5b0104-lwuke2rr-18.webp)

Ensure that text on images meets accessible contrast standards
:::

::: warning Caution
![Icon within a bounding shape, placed on an image.](../../../assets/images/dc85678d-lwukejwa-19.webp)

When placing text or icons on images, consider using a bounding shape to ensure proper contrast
:::

### Actions

#### **Primary action area**

Cards can be one large touch target triggering an expanded detail screen.

![The action area of a card contains rich media and supporting text.](../../../assets/images/1fd46ee2-lwukf67i-20.webp)

Cards can include a primary action area that expands into a full-screen view

**Buttons**<br>Cards can include [buttons](../buttons/overview.md "Buttons let people take action and make choices with one tap.") for actions such as **Learn more** or **Add to cart**.

**Icon buttons**<br>Cards can include [icon buttons](../icon-buttons/overview.md "Icon buttons help people take minor actions with one tap.") for actions such as **Save**, **Heart**, or **Leave a 4-star review**.

**Selection controls**<br>Cards can also include [chips](../chips/overview.md "Chips help people enter information, make selections, filter content, or trigger actions."), [sliders](../sliders/overview.md "Sliders let users make selections from a range of values."), [checkboxes](../checkbox/overview.md "Checkboxes let users select one or more items from a list, or turn an item on or off."), and other selection controls.

**Linked text**<br>There can be a link in the supporting text on a card.

![Supplemental text and actions at the top and bottom of the card.](../../../assets/images/610cc7c2-lwukfjtw-21.webp)

Cards can include multiple action areas containing buttons, links, and other controls

![Album card with an option to give a star rating.](../../../assets/images/658f60d6-lwukg62l-22.webp)

Cards can contain icon buttons like stars to rate content

![Card to purchase tickets with choice chips for 3 event times.](../../../assets/images/ae50ba76-lwukgix5-23.webp)

Cards can contain choice chips in the action area

![Card with slider to control a song’s volume.](../../../assets/images/b04838e8-lwukgu3i-24.webp)

Cards can contain a slider control in the action area

**Overflow menu**<br>Overflow menus contain related actions. They are typically placed in the upper-right or lower-right corner of a card.

![2 cards: 1 with an overflow menu in the upper-right corner, the other with it in the lower right.](../../../assets/images/b49d386c-lwukh83p-25.webp)

Overflow menus are usually located in the upper-right or lower-right corner of a card

## Cards in a collection

Multiple cards can be grouped together into collections displayed in a grid, [list](../lists/overview.md "Lists are continuous, vertical indexes of text and images."), or [carousel](../carousel/overview.md "Carousels show a collection of items that can be scrolled on and off the screen."). 

By default, cards in a collection are coplanar. They share the same resting elevation unless they're picked up or [dragged](../../foundations/interaction/states/applying-states.md#198c29c7-771e-4264-91e9-70c32b8902ec "A dragged state communicates when a user presses and moves an element.").

![9 cards in a grid layout.](../../../assets/images/5f7af054-lwukhv18-26.webp)

Multiple cards can be grouped into collections with a shared resting elevation

#### Filtering and sorting

Card collections can be filtered in a variety of ways, including by date or alphabetical order. If a collection can be filtered, the filter must apply to each card in the collection. 

Filter or sorting options should be placed outside of the card collection.

![A sort-by-date option placed above a card collection.](../../../assets/images/b7fb57d5-lwukig38-27.webp)

Card collections can be filtered in a variety of ways, including by date:<br>1. A sort-by-date option is placed outside of the card collection

Organize card collections so that they'e easy to use. Their [layout](../../foundations/layout/layout-overview/overview.md "Layout is the visual arrangement of elements on the screen.") affects how they are perceived.

![A template for an 8-card collection layout.](../../../assets/images/4f589b8d-lwukiwuu-28.webp)

Place cards in a collection in a straightforward, easy-to-use manner

### Grid

Cards can be displayed together in a grid.

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwumleea-GM3-Components-Cards-Guidelines-1-v01.mp4?alt=media" aria-label="A set of 4 cards in a grid."></video>

Cards displayed in a grid

The default grid can be customized in code to show cards in staggered or mosaic grids.

![5 menu item cards in a mosaic grid.](../../../assets/images/1213c6d2-lwukjfiq-30.webp)

Custom mosaic grid

![4 menu item cards in a staggered grid.](../../../assets/images/3863be19-lwukk75c-31.webp)

Custom staggered grid

### Vertical list

Cards can be displayed together in a vertical list.

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwummhcq-GM3-Components-Cards-Guidelines-2-v01.mp4?alt=media" aria-label="3 cards in vertical list."></video>

Cards can be shown in a vertical list

### Carousel

Cards can be displayed together in a horizontal row or [carousel](../carousel/overview.md "Carousels show a collection of items that can be scrolled on and off the screen.").

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwumodmh-GM3-Components-Cards-Guidelines-3-v01.mp4?alt=media" aria-label="3 event reservation cards in a horizontal row."></video>

Cards displayed together in a horizontal row or carousel

<a id="99e8d17d-5bde-4bb9-8784-0ca403325b10"></a>

## Adaptive design

As cards scale to adapt to different [breakpoints](../../foundations/layout/breakpoints/overview.md), their position and alignment can also change.

Cards and their elements can align left, right, or center as the layout scales.

![2 cards on a mobile screen row expand to 4 cards on a tablet screen row.](../../../assets/images/efa1ad02-lwukkvy8-34.webp)

Card position and alignment changes as the screen size changes

### Ergonomics

Adjust the [layout](../../foundations/layout/layout-overview/overview.md "Layout is the visual arrangement of elements on the screen.") of cards to meet the ergonomic needs of large screens. <br><br>For example, a horizontally-oriented card in a [compact breakpoint](../../foundations/layout/breakpoints/compact.md "Window widths smaller than 600dp, such as a phone in portrait orientation.") may become a larger, vertically-oriented card in an [expanded breakpoint](../../foundations/layout/breakpoints/expanded.md "Window widths 840dp to 1199dp, such as a tablet or foldable in landscape orientation, or desktop."), with more space for images and text on the larger screen.

![Card sizes change from mobile to tablet, with larger images in the tablet layout.](../../../assets/images/00bf15f9-lwuklb57-35.webp)

Adjust the card layout so content remains the main focus on large screens

### Visual presentation

To adjust the presentation of content-focused components, begin with spacing. 

Allow components like [lists](../lists/overview.md "Lists are continuous, vertical indexes of text and images."), cards, and images to optimize space while filling the region of a screen that suits a device breakpoint’s ergonomic needs.

![2 cards with optimized space: 1 narrow rectangle, 1 wide square.](../../../assets/images/1210f19b-lwukluzj-36.webp)

Spacing adjusts for components such as cards, lists, and images

![2 examples of the same card: 1 vertical with an image at the top, 1 horizontal with an image on the left.](../../../assets/images/f3529d5d-lwukmfqz-37.webp)

Example of the same card with two different orientations and element positioning

### Column-based layouts

In mobile layouts, components such as [lists](../lists/overview.md "Lists are continuous, vertical indexes of text and images.") or cards are stretched to fit the full width of the screen without compromising visual quality or user experience. When designing for large screens with an [expanded breakpoint](../../foundations/layout/breakpoints/expanded.md "Window widths 840dp to 1199dp, such as a tablet or foldable in landscape orientation, or desktop."), use multiple columns to display content.

Avoid extending UI elements across the screen when possible. On larger screens, rearrange groups of related cards into horizontal rows or [carousels](../carousel/overview.md "Carousels show a collection of items that can be scrolled on and off the screen."), to allow for better content organization.

![3 related cards in a carousel.](../../../assets/images/a3bff393-lwukn6ma-38.webp)

When designing for large screens, use multiple columns to display content

### Small screens

On smaller screens with the [compact breakpoint](../../foundations/layout/breakpoints/compact.md "Window widths smaller than 600dp, such as a phone in portrait orientation."), consider swapping cards for [lists](../lists/overview.md "Lists are continuous, vertical indexes of text and images."), which can display images and text in a more compact form. 

Make sure that controls, actions, and other component-specific elements are maintained.

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwumrs3a-GM3-Components-Cards-Guidelines-4-v01.mp4?alt=media" aria-label="Cards on a large screen adapt to a list on a small mobile screen."></video>

Certain devices or user contexts require different components to meet platform expectations

## Behavior

### Expanding

Cards can use a [container transform](../../styles/motion/transitions/transition-patterns.md#b67cba74-6240-4663-a423-d537b6d21187) transition pattern to reveal additional content. Reserve this pattern for hero moments that are meant to be expressive.

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwunn86t-GM3-Components-Cards-Guidelines-6-v01.mp4?alt=media" aria-label="An album card expands to fill the screen and shows additional related content."></video>

A card expands to fill the full screen using a parent-child transition

::: tip Do
<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwumvwvk-GM3-Components-Cards-Guidelines-7-1-v01.mp4?alt=media" aria-label="A card expands, showing all content at once."></video>

Expand a card to reveal information
:::

::: danger Don't
<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwumwjkp-GM3-Components-Cards-Guidelines-7-2-v01.mp4?alt=media" aria-label="A card expands, internally scrolling to only show some information."></video>

Don’t scroll within a card to reveal information
:::

### Navigation

Cards can use a [forward and backward](../../styles/motion/transitions/transition-patterns.md#df9c7d76-1454-47f3-ad1c-268a31f58bad) transition pattern to navigate between screens at consecutive levels of hierarchy. This pattern has a simpler motion style compared to container transform, which makes it suitable for common navigation transitions.

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwumxklj-GM3-Components-Cards-Guidelines-8-v01.mp4?alt=media" aria-label="Card interaction transitioning to full screen."></video>

Cards can use a forward and backward transition pattern to navigate between screens

### Gestures

#### Swipe

A swipe [gesture](../../foundations/interaction/gestures.md "Gestures are all the ways people interact with UI elements using touch.") can be performed on a single card at a time, anywhere on that card.

It can be used to:

- Dismiss a card
- Change the [state](../../foundations/interaction/states/overview.md "States show the interaction status of a component or UI element.") of a card, such as flagging or archiving it

::: tip Do
<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwumypwh-GM3-Components-Cards-Guidelines-9-1-v01.mp4?alt=media" aria-label="A card with 1 assigned swipe: to heart the entire card."></video>

A card should only have one swipe action assigned to it
:::

::: danger Don't
<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwumzbld-GM3-Components-Cards-Guidelines-9-2-v01.mp4?alt=media" aria-label="A card with an image carousel and a swipe motion to heart only the bottom text on the card."></video>

Cards shouldn’t contain content that can be swiped, such as an image carousel or pagination. Also, swipe gestures shouldn’t cause portions of cards to detach upon swiping.
:::

#### Pick up & move

The pick-up-and-move [gesture](../../foundations/interaction/gestures.md "Gestures are all the ways people interact with UI elements using touch.") allows users to move and reorder cards in a collection.

::: tip Do
<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwun0601-GM3-Components-Cards-Guidelines-10-1-v01.mp4?alt=media" aria-label="A card is elevated above all other cards when moved."></video>

When moving a card, increase its elevation
:::

::: danger Don't
<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwun0v03-GM3-Components-Cards-Guidelines-10-2-v01.mp4?alt=media" aria-label="A moved card bumps other cards around, and isn’t elevated above them."></video>

Don’t let cards bump other elements out of the way. When a card is picked up, it appears in front of all elements, except app bars and navigation.
:::

#### Scrolling

Card content that’s taller than the maximum card height is truncated and doesn’t scroll, but can be displayed by expanding the height of a card.  <br><br>A card can expand beyond the maximum height of the screen, in which case the card scrolls within the screen.

::: tip Do
<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwun21j4-GM3-Components-Cards-Guidelines-11-1-v01.mp4?alt=media" aria-label="Scrolling a page with an expanded card."></video>

On a mobile device, cards can expand to reveal more content, scrolling within the screen. Content within cards doesn’t scroll.
:::

::: danger Don't
<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwun2kqe-GM3-Components-Cards-Guidelines-11-2-v01.mp4?alt=media" aria-label="Expanded card on mobile with internal scrolling."></video>

On a mobile device, cards can't internally scroll, as it could cause two scroll bars to be displayed
:::

#### Scrolling on desktop

On a desktop device, card content can expand and scroll within a card.

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwun3hn1-GM3-Components-Cards-Guidelines-12-v01.mp4?alt=media" aria-label="Expanded card on desktop with internal scrolling."></video>

On a desktop, content can expand and scroll within a card

---
title: Divider
slug: components/divider/guidelines
section: components
source: https://m3.material.io/components/divider/guidelines
updated: 2026-12-03T16:23:15.925Z
tab: Guidelines
description: A divider is a thin line that groups content in lists and containers.
header_image: ../../../assets/images/a7c150fd-mrolhaoy-divider.webp
---

# Divider

A divider is a thin line that groups content in lists and containers.

[Overview](overview.md) · [Specs](specs.md) · **Guidelines** · [Accessibility](accessibility.md)

![Inbox app using full-width dividers to separate messages.](../../../assets/images/56cc07ae-mx7ptvb0-01.webp)

Full-width dividers

## Usage

Dividers are one way to visually group components and create hierarchy. They can also be used to imply nested parent and child relationships.<br><br>The divider can be used in two ways: 

1. Full width
2. Inset

![Inbox app using full-width dividers to separate messages.](../../../assets/images/c4c8a5d6-mx7pv37i-02.webp)

Full-width dividers

![Music app using inset dividers to separate songs in a playlist.](../../../assets/images/de709b30-mx7pvhkr-03.webp)

Inset dividers

## Anatomy

A divider is a simple line.

![Illustration of a divider.](../../../assets/images/1b7b9eb1-mx7pw244-04.webp)

1. Divider

## Full-width dividers

Use full-width dividers to separate larger sections of unrelated content. They can be used directly on a surface or inside other components like [cards](../cards/overview.md "Cards display content and actions about a single subject.") or [lists](../lists/overview.md "Lists are continuous, vertical indexes of text and images.").<br><br>Full-width dividers can also separate interactive areas from non-interactive areas. <br><br>They are used to group visual elements together, and indicate when elements are related to each other from an interaction perspective. <br>

![Inbox messages visually separated by full-width dividers for improved readability.](../../../assets/images/ae167360-mx7pxccs-05.webp)

Use full-width dividers to visually separate unrelated content

::: tip Do
![Non-interactive information on a card and a clickable read more link separated by a full-width divider.](../../../assets/images/4f0cded9-mx7q07er-06-do.webp)

Use full-width divider lines to separate interactive and non-interactive areas of a container such as a card
:::

::: warning Caution
![Full-width dividers used after every piece of content on a page.](../../../assets/images/afbdc599-mx7q0n5j-07-caution.webp)

Use full-width dividers sparingly. Too many divider lines will make an interface look cluttered.
:::

## Inset dividers

Use inset dividers to separate related content within a section.<br><br>Inset dividers are equally indented from both sides of the screen by default.

![2 different content sections separated by an inset divider.](../../../assets/images/3fc422cc-mx7q2acx-08.webp)

Inset dividers separate related content, such as emails in a list. They should be used with anchoring elements such as icons or avatars, and align with the leading edge of the screen.

![3 types of related content separated by inset dividers on a mobile screen.](../../../assets/images/4828b3f7-mx7q3lmy-09.webp)

Inset dividers in a list of related items

![Inset divider separating body text and selection chips.](../../../assets/images/d15422d1-mx7q3vvz-10.webp)

Inset dividers can be placed in the middle of a layout to separate elements such as body text from selection chips

### Using dividers both ways on the same screen

If dividers are used both ways in a UI, they must reinforce the hierarchy of information within different sections.

1. To separate a different kind of content, use a full-width divider
2. To separate nested content items, use inset dividers

::: tip Do
![Dividers used to show content hierarchy: full-width for sections, inset for related items.](../../../assets/images/d9f1964c-mx7q501h-11-do.webp)

Use a combination of inset and full-width dividers to reflect the hierarchy of information
:::

[List](../lists/overview.md "Lists are continuous, vertical indexes of text and images.") items with repetitive formats may not require an inset divider. Using only the [margin](../../styles/spacing/overview.md#753cb18a-b6ba-4727-87b3-cb1b7b497a9a "Margins are the spaces between the edge of a nested element and its parent element, such as the space between a button's label text and the edge of its container.") between items is acceptable.

::: tip Do
![List with repetitive item formats. Visual separation achieved through margins only.](../../../assets/images/bf43e7cb-mx7q7i2m-12-do.webp)

Content may not require a divider line
:::

## Vertical divider

A vertical divider can be used to arrange content on a larger screen, such as separating paragraph text from video or imagery media.

![Image and text side-by-side, separated by a vertical divider on a large screen.](../../../assets/images/86f5322d-mx7q98ha-13.webp)

Vertical divider in a large screen context

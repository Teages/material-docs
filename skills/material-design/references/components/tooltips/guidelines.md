---
title: Tooltips
slug: components/tooltips/guidelines
section: components
source: https://m3.material.io/components/tooltips/guidelines
updated: 2026-07-17T07:03:02.412Z
tab: Guidelines
description: Tooltips display brief labels or messages. Tooltips are informative, specific, and action-oriented text labels that provide contextual support
header_image: ../../../assets/images/85dcf0fb-mrokvaf6-tooltips.webp
---

# Tooltips

Tooltips display brief labels or messages. Tooltips are informative, specific, and action-oriented text labels that provide contextual support

[Overview](overview.md) · [Specs](specs.md) · **Guidelines** · [Accessibility](accessibility.md)

![A plain tooltip labeling a button, and a rich tooltip announcing new settings available.](../../../assets/images/3bcc1be6-me6qnzgx-01.webp)

Plain and rich tooltips serve different purposes

## Usage

A tooltip provides additional context for a UI element. 

**Plain tooltips**<br>Plain tooltips briefly describe a UI element. They're best used for labelling UI elements with no text, like icon-only [buttons](../buttons/overview.md "Buttons let people take action and make choices with one tap.") and fields.

**Rich tooltips**<br>Rich tooltips provide additional context about a UI element. They can optionally contain a subhead, buttons, and hyperlinks.

Rich tooltips are best used for longer text like definitions or explanations.

![2 variants of tooltips.](../../../assets/images/bf9212ea-me6qs96y-02.webp)

1. Plain tooltip
2. Rich tooltip

::: tip Do
![Plain tooltip labeling an icon-only button in Google Meet as "Present now".](../../../assets/images/3c10c2e4-me6qu5gx-03-do.webp)

Use plain tooltips to label icon-only buttons
:::

::: danger Don't
![Button with an icon and label text saying "Edit". It has a plain tooltip on hover that also says "Edit".](../../../assets/images/6f091f24-me6quvhe-04-dont.webp)

Plain tooltips aren't needed when the UI element already has label text
:::

::: tip Do
![Rich tooltip describing a new button for adding people. It has a subhead, description, and a button to learn more.](../../../assets/images/f839ce9b-me6qx7on-05-do.webp)

Use rich tooltips to provide extra information and actions about a UI element or new feature
:::

::: danger Don't
![Rich tooltip explaining that an action is destructive and permanently deletes files.](../../../assets/images/ffc79bb6-me6qywbu-6-dont.webp)

Don't hide critical information within tooltips as it’s easy to miss. Use an interruptive dialog instead.
:::

## Anatomy

### Plain tooltip

![2 elements of a plain tooltip.](../../../assets/images/539ade3d-me6r0a08-07.webp)

1. Container
2. Supporting text

### Supporting text

::: tip Do
![Plain tooltip for an icon-only button shaped like a gear. The tooltip text is "Settings".](../../../assets/images/50a60ebe-me6r2ci0-08-do.webp)

Briefly describe a UI element
:::

::: warning Caution
![Plain tooltip for the account switcher. The supporting text includes the user's name and email address on new lines.](../../../assets/images/606d1aee-me6r3rse-09-caution.webp)

Avoid wrapping text to multiple lines or including many pieces of information
:::

### Rich tooltip

![4 elements of a rich tooltip.](../../../assets/images/62ae771b-mk6kierd-10.webp)

1. Subhead (optional)
2. Container
3. Supporting text
4. Text button (optional)

### Subhead (optional)

Keep subheads brief, ideally to one line. They should summarize or describe the message of the rich tooltip.

Subheads are important to include when the rich tooltip appears automatically, like when the page loads.

::: tip Do
![Rich tooltip with a brief subhead, supporting text, and a text button.](../../../assets/images/bba3fb00-me6r9edz-11-do.webp)

Summarize the message in a few words
:::

::: danger Don't
![Rich tooltip with a subhead wrapping to multiple lines.](../../../assets/images/b343da92-me6ra39j-12-dont.webp)

Avoid wrapping to more than one line
:::

### Text buttons (optional)

Rich tooltips can have up to two text [buttons](../buttons/overview.md "Buttons let people take action and make choices with one tap."). These should be brief and relevant to the message in the supporting text.

Keep buttons short so they can be side by side. Avoid stacking them when possible.

::: warning Caution
![Rich tooltip with 2 buttons stacked on each other.](../../../assets/images/8e6e4310-me6rdax0-13-caution.webp)

Avoid stacking buttons
:::

## Placement

### Plain tooltips

By default, plain tooltips are positioned directly above the parent element. 

- If there's a visual boundary, like a button, the distance is 4dp
- If there's no visual boundary, like with text baselines, the distance is 8dp

If the element is in an [app bar](../app-bars/overview.md "App bars contain page navigation and information at the top of a screen."), the plain tooltip appears below the element at the same distance.

![Plain tooltip appearing 4dp below a button with a clear visual boundary.](../../../assets/images/51b42f4f-me6rg1hz-14.webp)

Plain tooltip with a 4dp distance between the target and tooltip

### Rich tooltips

By default, rich tooltips are positioned to the bottom right of the parent element. They adjust position to avoid going off screen.  Tooltips shouldn't cover the parent element. 

**Dynamic positioning**<br>The position of the tooltip adjusts in increments of 8dp to avoid going off-screen.

**Desktop placement**<br>On desktop, tooltips may appear centered below the parent element and remain visible while moving within the target region.

![A rich tooltip in 4 different corners. It changes position to remain fully on screen.](../../../assets/images/fe88698e-me6riq0z-15.webp)

Four different rich tooltip locations based on dynamic positioning

## Behavior

To show a tooltip, [hover](../../foundations/interaction/states/applying-states.md#71c347c2-dd75-485b-892e-04d2900bd844 "A hover state communicates when a user has placed a cursor above an interactive element.") on the parent element on desktop, or tap and hold the element on mobile. Persistent rich tooltips only appear when clicked or tapped.

### Transient by default

Both plain and rich tooltips disappear 1.5 seconds after navigating away from the target region.

Triggering a new tooltip immediately closes any other open tooltip.

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwj9io0m-GM3-Components-ToolTips-Guidelines-1-v01.mp4?alt=media" aria-label="Hovering and moving from a button with a plain tooltip."></video>

Tooltips disappear after a 1.5 second delay when no other element is hovered

::: danger Don't
![2 buttons both showing plain tooltips at once.](../../../assets/images/00349e79-me6ro0ii-17-dont.webp)

Only display one tooltip at a time
:::

### Persistent rich tooltips

Persistent rich tooltips appear when either:

- The parent element is clicked
- The page loads and a new feature is being explained

Persistent rich tooltips remain active even when leaving the target region. They only disappear once a person interacts with another UI element. Hovering doesn't trigger the tooltip.

When appearing on page load, the tooltip can introduce and explain new features on various parent elements.

Avoid using persistent rich tooltips on icon buttons.

::: danger Don't
![Persistent rich tooltip about a new sharing feature in the Photos app. The button says "Learn more.”](../../../assets/images/55ab666d-me6rq50p-18-dont.webp)

Don’t use a persistent rich tooltip on icon buttons
:::

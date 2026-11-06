---
title: Switch
slug: components/switch/accessibility
section: components
source: https://m3.material.io/components/switch/accessibility
updated: 2026-07-17T07:03:01.922Z
tab: Accessibility
description: Switches toggle the selection of an item on or off. Switches are the best way to let users adjust settings.
header_image: ../../../assets/images/78ac94dc-mrol9oru-switch.webp
---

# Switch

Switches toggle the selection of an item on or off. Switches are the best way to let users adjust settings.

[Overview](overview.md) · [Specs](specs.md) · [Guidelines](guidelines.md) · **Accessibility**

## Use cases

People should be able to do the following with assistive technology:

- Navigate to a switch with a keyboard or switch input
- Toggle the switch on and off
- Get appropriate feedback based on input type documented under [Interaction & style](#c0e9fae1-48df-428b-b028-4f7be071ada3)

<a id="c0e9fae1-48df-428b-b028-4f7be071ada3"></a>

## Interaction & style

The switch handle increases in size to indicate interactivity for both touch and cursor control interactions.

**Touch**<br>When tapped or [dragged](../../foundations/interaction/states/applying-states.md#c97582c4-5fef-42ce-9c34-71f8dcc5b8ad "A dragged state communicates when a user presses and moves an element."), the handle size grows, providing interaction feedback.

**Cursor**<br>When hovered (in both on and off [states](../../foundations/interaction/states/overview.md "States show the interaction status of a component or UI element.")), the [hover](../../foundations/interaction/states/applying-states.md#71c347c2-dd75-485b-892e-04d2900bd844 "A hover state communicates when a user has placed a cursor above an interactive element.") area grows, providing a visual cue that the handle is interactive. When clicked, the handle size grows.

![The switch handle increases in size when tapped and dragged.](../../../assets/images/46b8a2e2-mg68ycaw-01.webp)

Touch: Tap, Drag

![The cursor changes from an arrow to a hand pointer when hovering over and clicking the switch.](../../../assets/images/6a84afa3-mg68z1uk-02.webp)

Cursor: Hover, Click

### Avoid applying density by default

Don't apply density to switches by default — this lowers their targets below our best practice of 48x48 CSS pixels. Instead, give people a way to choose a higher density, like selecting a denser layout or changing the theme.

To ensure that this density setting can easily be reverted when it's active, keep all targets to change it at a minimum 48x48 CSS pixels each.

## Initial focus

Initial focus lands directly on the switch’s handle, since it’s the primary interactive element of the component.

![The focus is on the switch handle, which is toggled on.](../../../assets/images/d3d7394d-mg692flh-03.webp)

Focus lands on the switch handle

![Space or Enter is used to toggle the switch off.](../../../assets/images/9c1ed9e0-mg692zv4-04.webp)

The switch is toggled using **Space** or **Enter**

## Keyboard navigation

| Keys                                       | Actions                          |
| ------------------------------------------ | -------------------------------- |
| **Tab**                                    | Focus lands on the switch handle |
| **Space&#x20;**&#x6F;&#x72;**&#xA0;Enter** | Toggles the handle on and off    |

## Labeling elements

The [accessibility](../../foundations/overview/principles.md "Accessible design makes products usable for people with all kinds of abilities.") label for a switch uses the adjacent label text if implemented correctly. 

Assistive tech such as a screen reader will read the UI text followed by the component’s role.

![“Dark theme” is the switch’s adjacent label text and the accessibility label.](../../../assets/images/e06fdca8-mg695w5m-05.webp)

A switch’s accessibility label can incorporate its adjacent UI text

When the visible UI text is ambiguous, accessibility labels need to be more descriptive. For example, a switch visibly labelled **Photo album** would benefit from additional information to clarify the switch’s function.

Consider making the adjacent label text more descriptive when possible. This reduces the need for different accessibility text.

![The accessibility label for the switch is “Photo album access” though the label text is “photo album.”](../../../assets/images/b870e75e-mg698bn2-06.webp)

While the visible label text reads **Photo album**, the accessibility label for this switch clarifies its function: **Photo album access**

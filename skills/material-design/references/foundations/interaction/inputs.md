---
title: Inputs
slug: foundations/interaction/inputs
section: foundations
source: https://m3.material.io/foundations/interaction/inputs
updated: 2026-07-17T05:07:20.540Z
description: Inputs are devices that provide interactive control of an app. Common inputs include a mouse, keyboard, or touchpad.
header_image: ../../../assets/images/5ed4705d-mrodtmx2-gestures.webp
---

# Inputs

Inputs are devices that provide interactive control of an app. Common inputs include a mouse, keyboard, or touchpad.

![Inputs](../../../assets/images/5ed4705d-mrodtmx2-gestures.webp)

- Design for touch, keyboard, and mouse interactions
- Embrace multiple input methods and gestures within your app

![Editing interface on a large screen device. The selected text is highlighted and the text cursor is visible.](../../../assets/images/cf9b559a-lwvoasbb-1.webp)

Designing for inputs allows people to use the inputs they prefer, like a mouse to highlight text on a tablet

## External inputs for devices

People can use external inputs like a mouse, keyboard, or stylus with their phone, tablet, foldable, TV, laptop, or desktop computer. When someone connects an external input to their device, they expect it to behave in familiar and useful ways. Designing for different input methods can make a product more usable and accessible on all screen sizes.

### Common features of external inputs

#### **Mouse**

- Left and right click
- Mouse wheel
- Extra buttons

#### **Trackpad**

- Left and right click
- Gestures
- Haptics

#### **Physical keyboard**

- Replaces virtual keyboard
- Media keys
- Modifier keys

![Image of a mouse.](../../../assets/images/8826f039-m4781mpt-2.webp)

![Image of a laptop keyboard and trackpad.](../../../assets/images/98b4dea6-lwvoce8y-3.webp)

![Image of a keyboard.](../../../assets/images/5f1ea4dd-lwvocxli-4.webp)

### Input device behaviors

Depending on the input device, designers and developers can implement behaviors that meet standard conventions and user expectations.

| Input device action                      | Anticipated behavior                             |
| ---------------------------------------- | ------------------------------------------------ |
| Mouse and trackpad movement              | Show a mouse cursor on the screen                |
| Primary click                            | Treat mouse clicks differently than touch events |
| Secondary click                          | Activate context menus                           |
| Hover                                    | Change component states                          |
| Highlight                                | Allow text to be selected by the mouse cursor    |
| Mouse wheel and trackpad two finger drag | Scroll list vertically and horizontally          |
| Trackpad pinch                           | Zoom an element or page                          |
| Physical keyboard                        | Hide and show on screen keyboard                 |

## Mouse and cursor interactions

When an external mouse input device is used, a mouse cursor should be shown, regardless of the device type. <br><br>A mouse may be connected to tablets, laptops, phones, foldables, and more. On some devices, it's possible to use an external input device simultaneously with touch input. <br><br>On devices that don't specifically recognize mouse or stylus input, the mouse is treated as touch input.

### Primary click

A mouse click or stylus tap should demonstrate the same feedback as touch input. One example of this is showing the ripple for a pressed state.

![A view of a display with a visible mouse cursor.](../../../assets/images/7d3f5f69-m47884lw-frame-1321316889.webp)

A visible mouse cursor is seen when the external input is connected

### Secondary click

#### Context menus

A secondary click (whether using a single button or two fingers on a trackpad) should activate a context menu. The context menu shows additional options for the object that's clicked. See [menus](../../components/menus/overview.md) for more usage and guidelines.

![A context menu pop up from a link with the options: Open link in new window, Save link as, Copy link location, and Inspect.](../../../assets/images/ee9d8b0b-lwvoetuu-6.webp)

The context menu should appear when right clicking with a mouse or trackpad

### Hover

When using a mouse cursor, help users discover interactive objects by enabling visual changes. When the mouse rests on an interactive element, the hover state is a valuable cue for interaction. See [states](states/applying-states.md#71c347c2-dd75-485b-892e-04d2900bd844) for styles and guidelines.<br><br>Hovering with a cursor (or stylus) should also invoke tooltips when applicable. See [tooltips](../../components/tooltips/overview.md) for guidance.

<br>

![Icon button, floating action button, and menu items in their hovered and not hovered states.](../../../assets/images/7dbb9be8-lwvofwmm-7.webp)

1. Components without a hover state
2. Components with a hover state change applied

### Cursors

Cursors appear when using external input devices like a mouse or trackpad. The cursor can change to communicate more information about interactive elements.

#### Pointer

By default, external input control should be rendered as a pointer.

![A cursor rendered as a pointer.](../../../assets/images/fc848a83-m478zll6-8.webp)

1. A pointer provides a visible indicator for input controls

#### Hand

The cursor should appear as a hand to indicate links or linked images.

![A link cursor (hand) shown when hovering over a linked image.](../../../assets/images/61180dd7-lwvogkod-8.webp)

1. The hand cursor is used for links and clickable images

#### Resize arrows

The cursor should change to resize arrows on the boundaries of resizable elements.

![A cursor at the edge of the screen as resize arrows.](../../../assets/images/508d1eb5-m4793i0f-8-1.webp)

1. Resize arrows indicate an element can be resized

#### I-beam

The cursor should appear as an I-beam when hovering on text. When manipulating editable text, the following interactions apply:<br>

- Single click places the cursor
- Double click selects a word
- Triple click selects a paragraph
- Single click deselects text and repositions the cursor

![I-beam cursor hovering over selectable text.](../../../assets/images/07c41f52-m4798kwo-9.webp)

1. An I-beam cursor indicates selectable text

### Text selection

When selecting text using a mouse, trackpad, or stylus:<br>

- Highlight the selected area using a single color
- Don’t show touch controls next to the highlighted area

![Highlighted text in a single color.](../../../assets/images/dca234ca-m479c91z-12-1.webp)

1. Selected text shows a visible highlight

### Text selection with touch control

When interacting using touch, always show touch controls, even if other inputs are connected.<br><br>When using a mouse, trackpad, or stylus, show the I-beam and context menu, even if it's a touch device.

![Touch controls are produced on selected text, with mouse and trackpad detected.](../../../assets/images/0e79ddb0-m48p2zdz-13-2.webp)

When using a touchscreen to select text, show touch controls

![Selected text with a context menu, with mouse and trackpad detected.](../../../assets/images/bf823dd7-m48p38qk-14-2.webp)

When using a mouse, trackpad, or stylus to select text, use the right-click context menu

### Stylus input

When using a stylus, cursors are usually not necessary, unless they communicate tool properties such as brush size or shape.

![A cursor rendered as a circle.](../../../assets/images/7a239190-m48p68lr-12-2.webp)

1. The circle cursor indicates the selected stylus tool and size

## Mouse wheel and trackpad gestures

When an external mouse or touchpad is used, the mouse wheel and trackpad gesture allow more actions.

### Vertical scroll

When a cursor is positioned on a list, the mouse wheel and two-finger touchpad gesture should allow vertical scrolling of the list.

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwyimd28-GM3-Foundations-Interaction-Inputs-Guidelines-1-v01.mp4?alt=media" aria-label="Stationary cursor over a scrolling field controlled by a mouse wheel or trackpad."></video>

Scrolling a vertical list using the mouse wheel or trackpad gestures. Note that only the detail panel under the cursor scrolls.

### Touch scroll & mouse text selection

Upon touch and drag gesture, the text area will scroll. With a mouse interaction, dragging in a text area will select the text.

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwyinkvl-GM3-Foundations-Interaction-Inputs-Guidelines-2-1-v01.mp4?alt=media" aria-label="Animation of a swipe gesture to scroll the screen."></video>

On a touch screen, dragging upward scrolls the field down

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwyioh3s-GM3-Foundations-Interaction-Inputs-Guidelines-2-2-v01.mp4?alt=media" aria-label="Animation showing a dragging gesture with a mouse to select text and image."></video>

When using a mouse, dragging upward selects text and images

### Horizontal scroll

Mouse users should be able to scroll with a mouse wheel to navigate horizontally scrolling fields. Trackpad users should be able to scroll using a two-finger horizontal gesture.

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwyipb8r-GM3-Foundations-Interaction-Inputs-Guidelines-3-v01.mp4?alt=media" aria-label="A news feed of horizontally scrolling cards."></video>

Carousels can scroll horizontally using a scroll wheel or trackpad

## Physical keyboard

When a physical keyboard is connected to a device, either externally or as a built-in laptop keyboard, users should be able to perform any actions that the virtual keyboard provides, and more.

### Show and hide virtual keyboard

A virtual keyboard should appear or hide in response to the presence of a physical keyboard.

::: tip Do
![Text being entered into a field with no on-screen keyboard displayed.](../../../assets/images/0c630bf7-m0b7vzhy-19.webp)

When a physical keyboard is attached, hide the virtual keyboard
:::

::: tip Do
![Text being entered into a field with an on-screen keyboard.](../../../assets/images/8cc3df1b-m0b7w8fa-20.webp)

When a physical keyboard is removed, show the virtual keyboard
:::

### Common keyboard interactions

#### Enter key

People typically expect the **E**__nter__ key on a physical keyboard to be enabled by developers to allow a common function like sending a message.

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwyiq9rm-GM3-Foundations-Interaction-Inputs-Guidelines-4-v01.mp4?alt=media" aria-label="A message being typed into a chat, and sent using the Enter key."></video>

Th&#x65;**&#xA0;Enter&#x20;**&#x6B;ey typically triggers actions like sending a message

#### Spacebar control

People typically expect the **Spacebar** (or available media keys) to be enabled to play and pause music or video.

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwyirw27-GM3-Foundations-Interaction-Inputs-Guidelines-5-v01.mp4?alt=media" aria-label="A video being paused and resumed by pressing the Spacebar."></video>

Pressing **Space** usually pauses and plays media

#### Tab focus

When keyboard users navigate a page using **Tab**, the focus on interactive items must follow a logical order. On most pages, that means left to right, top to bottom.<br><br>When focused from a keyboard or other input device, the focus state includes a ring-like keyboard focus indicator.

![Tab focus is on “small,” which is one of four size options for sweatshirts at an online store.](../../../assets/images/e19b132d-m0b7yvt7-23.webp)

Tab focus includes a visible keyboard focus indicator

![Tab focus is on “medium,” which is one of four size options for sweatshirts at an online store.](../../../assets/images/7b2064f0-m0b7zlqx-24.webp)

The focus state moves elements as the user presses **Tab** on their keyboard

#### Escape key

People typically expect the **Escape** key on a physical keyboard to dismiss elements, remove focus, or clear selections.

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fm3%2Fimages%2Fmb9r9yci-G_Foundations_Interaction%2BInputs_1_IA_v04%20(1).mp4?alt=media" aria-label="Escape key dismisses menu."></video>

The **Escape** key should dismiss any visible modal elements like menus, dialogs, or bottom sheets

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fm3%2Fimages%2Fmb9rakzb-G_Foundations_Interaction%2BInputs_2_IA_v02%20(1).mp4?alt=media" aria-label="Escape key removes focus indicator from icon."></video>

The **Escape** key should remove any visible focus indicators and set the focus order to 0

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fm3%2Fimages%2Fmb9rbhsj-G_Foundations_Interaction%2BInputs_3%20_IA_v02%20(1).mp4?alt=media" aria-label="Escape key dismisses text cursor and leaves text itself unchanged."></video>

The **Escape** key should remove the text cursor when typing, but should not remove already-typed text

---
title: Inputs
slug: foundations/interaction/inputs
section: foundations
source: https://m3.material.io/foundations/interaction/inputs
updated: 2026-12-01T23:43:01.155Z
description: Inputs are devices that provide interactive control of an app. Common inputs include a mouse, keyboard, or touchpad.
header_image: ../../../assets/images/5ed4705d-mrodtmx2-gestures.webp
---

# Inputs

Inputs are devices that provide interactive control of an app. Common inputs include a mouse, keyboard, or touchpad.

![Inputs](../../../assets/images/5ed4705d-mrodtmx2-gestures.webp)

- Design for touch, keyboard, and mouse interactions
- Embrace multiple input methods and gestures within your app

![Editing interface on a large screen device. The selected text is highlighted and the text cursor is visible.](../../../assets/images/ae4f92e6-mx59xvm6-01.webp)

Designing for inputs allows people to use the inputs they prefer, like a mouse to highlight text on a tablet

## External inputs for devices

People can use external inputs like a mouse, keyboard, or stylus with their phone, tablet, foldable, TV, laptop, desktop computer, or XR device. When someone connects an external input to their device, they expect it to behave in familiar and useful ways. Designing for different input methods can make a product more usable and accessible on all screen sizes.

### Common features of external inputs

#### Mouse

- Left and right click
- Mouse wheel
- Extra buttons

#### Trackpad

- Left and right click
- Gestures
- Haptics

#### Physical keyboard

- Replaces virtual keyboard
- Media keys
- Modifier keys

![A mouse with a scroll wheel.](../../../assets/images/d8291796-mx59zmq7-02.webp)

![A laptop keyboard with its trackpad highlighted.](../../../assets/images/a9de732e-mx59zqhq-03.webp)

![A keyboard with its keys highlighted.](../../../assets/images/4eb9f3b9-mx59zu37-04.webp)

### Input device behaviors

Depending on the input device, designers and developers can implement behaviors that meet standard conventions and user expectations.

| **Input device action**                  | **Anticipated behavior**                         |
| ---------------------------------------- | ------------------------------------------------ |
| Mouse and trackpad movement              | Show a mouse cursor on the screen                |
| Primary click                            | Treat mouse clicks differently than touch events |
| Secondary click                          | Activate context menus                           |
| Hover                                    | Change component states                          |
| Highlight                                | Allow text to be selected by the mouse cursor    |
| Mouse wheel and trackpad two-finger drag | Scroll list vertically and horizontally          |
| Trackpad pinch                           | Zoom an element or page                          |
| Physical keyboard                        | Hide and show on screen keyboard                 |

## Mouse & cursor interactions

When an external mouse is used, a mouse cursor should be shown, regardless of the device type. <br><br>A mouse may be connected to tablets, laptops, phones, foldables, and more. On some devices, it's possible to use an external input device simultaneously with touch input. <br>

### Primary click

On devices that don't specifically recognize mouse input, the mouse cursor input is mapped to touch input.

A mouse click should demonstrate the same feedback as touch input. For example, showing a ripple to indicate a [pressed state](states/applying-states.md#c3690714-b741-492d-97b0-5fc1960e43e6 "A pressed state communicates a user tap.").

![A view of a display with a visible mouse cursor.](../../../assets/images/30d13536-mx5a5xnl-05.webp)

A visible mouse cursor is seen when the external input is connected

### Secondary click

#### Context menus

The secondary button of an external input device should activate a [context menu](../../components/menus/overview.md "Context menus provide actions for a specific element, like an image or highlighted text, and usually open with a secondary click."). The context menu shows additional options for the object that's clicked.

![A context menu pop up from a link with the options: Open link in new window, Save link as, Copy link address, and Inspect.](../../../assets/images/0c0243ae-mx5a95bh-06.webp)

The context menu should appear when right clicking with a mouse or trackpad

### Hover

Help people discover interactive objects by enabling visual changes when using a mouse cursor. When the mouse rests on an interactive element, the [hover state](states/applying-states.md#71c347c2-dd75-485b-892e-04d2900bd844 "A hover state communicates when a user has placed a cursor above an interactive element.") is a valuable cue for interaction.<br><br>Hovering with a cursor or stylus should also invoke [tooltips](../../components/tooltips/overview.md "Tooltips display brief labels or messages.") when applicable.

![Icon button, floating action button, and menu items in their enabled and hovered states.](../../../assets/images/44f9d55a-mx5a8vjy-07.webp)

1. Components without a hover state
2. Components with a hover state change applied

### Cursors

Cursors appear when using external input devices like a mouse or trackpad. The cursor can change to communicate more information about interactive elements. See cursor code for [Android Views](https://developer.android.com/reference/android/view/PointerIcon) and [Jetpack Compose](https://developer.android.com/reference/kotlin/androidx/compose/ui/input/pointer/PointerIcon)

#### Pointer

By default, an external input control should be rendered as a pointer.

![A cursor rendered as a pointer.](../../../assets/images/ea56648b-mx5aak04-08.webp)

1. A pointer provides a visible indicator for input controls

#### Hand

The cursor should appear as a hand to indicate links or linked images.

![A link cursor (hand) shown when hovering over a linked image.](../../../assets/images/985896cd-mx5adl0l-09.webp)

1. The hand cursor is used for links and clickable images

#### Resize arrows

The cursor should change to resize arrows on the boundaries of resizable elements.

![A cursor at the edge of the screen as resize arrows.](../../../assets/images/f293bf92-mkfbifg1-10.webp)

1. Resize arrows indicate an element can be resized

#### I-beam

The cursor should appear as an I-beam when hovering on text. When manipulating editable text, the following interactions apply:<br>

- Single click places the cursor
- Double click selects a word
- Triple click selects a paragraph
- Single click deselects text and repositions the cursor

![I-beam cursor hovering over selectable text.](../../../assets/images/eb2c08d9-mx5aec2o-11.webp)

1. An I-beam cursor indicates selectable text

### Text selection

When selecting text using a mouse, trackpad, or stylus:<br>

- Highlight the selected area using a single color
- Don’t show touch controls next to the highlighted area

![Highlighted text in a single color.](../../../assets/images/bf36b4c7-mx5af7ab-12.webp)

1. Selected text shows a visible highlight

### Text selection with touch control

When interacting using touch, always show touch controls, even if other inputs are connected.<br><br>When using a mouse, trackpad, or stylus, show the I-beam and context menu, even if it's a touch device.

![Touch controls are produced on selected text, with mouse and trackpad detected.](../../../assets/images/a0777c25-mkfbnvv3-13.webp)

When using a touchscreen to select text, show touch controls

![Selected text with a context menu, with mouse and trackpad detected.](../../../assets/images/5ab5e351-mkfbousu-14.webp)

When using a mouse, trackpad, or stylus to select text, use the right-click context menu

### Stylus input

When using a stylus, cursors are usually not necessary, unless they communicate tool properties such as brush size or shape.

![A cursor rendered as a circle.](../../../assets/images/6722f44f-mkfbq2pf-15.webp)

1. The circle cursor indicates the selected stylus tool and size

## Mouse wheel & trackpad gestures

When an external mouse or touchpad is used, the mouse wheel and trackpad gesture allow more actions.

### Vertical scroll

When a cursor is positioned on a [list](../../components/lists/overview.md "Lists are continuous, vertical indexes of text and images."), the mouse wheel and two-finger touchpad gesture should allow vertical scrolling of the list.

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwyimd28-GM3-Foundations-Interaction-Inputs-Guidelines-1-v01.mp4?alt=media" aria-label="Stationary cursor over a scrolling field controlled by a mouse wheel or trackpad."></video>

Scrolling a vertical list using the mouse wheel or trackpad gestures. Note that only the detail panel under the cursor scrolls.

### Touch scroll & mouse text selection

Upon touch and drag gesture, the text area will scroll. With a mouse interaction, dragging in a text area will select the text.

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwyinkvl-GM3-Foundations-Interaction-Inputs-Guidelines-2-1-v01.mp4?alt=media" aria-label="Animation of a swipe gesture to scroll the screen."></video>

On a touch screen, dragging upward scrolls the field down

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwyioh3s-GM3-Foundations-Interaction-Inputs-Guidelines-2-2-v01.mp4?alt=media" aria-label="Animation showing a dragging gesture with a mouse to select text and image."></video>

When using a mouse, dragging upward selects text and images

### Horizontal scroll

People should be able to scroll horizontally using a mouse wheel or a two-finger trackpad gesture.

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwyipb8r-GM3-Foundations-Interaction-Inputs-Guidelines-3-v01.mp4?alt=media" aria-label="A news feed of horizontally scrolling cards."></video>

Carousels can scroll horizontally using a scroll wheel or trackpad

## Physical keyboard

When a physical keyboard is connected to a device, either externally or as a built-in laptop keyboard, people should be able to perform any actions that the virtual keyboard provides, and more.

### Show & hide virtual keyboard

A virtual keyboard should appear or hide in response to the presence of a physical keyboard.

::: tip Do
![Text being entered into a field with no on-screen keyboard displayed.](../../../assets/images/dc687b05-mx5ank98-20-do.webp)

When a physical keyboard is attached, hide the virtual keyboard
:::

::: tip Do
![Text being entered into a field with an on-screen keyboard.](../../../assets/images/140903ad-mx5anp7j-21-do.webp)

When a physical keyboard is removed, show the virtual keyboard
:::

### Common keyboard interactions

#### Enter key

People typically expect the **Enter** key on a physical keyboard to be enabled to allow a common function like sending a message.

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwyiq9rm-GM3-Foundations-Interaction-Inputs-Guidelines-4-v01.mp4?alt=media" aria-label="A message being typed into a chat, and sent using the Enter key."></video>

Th&#x65;**&#xA0;Enter&#x20;**&#x6B;ey typically triggers actions like sending a message

#### Spacebar control

People typically expect the **Spacebar** (or available media keys) to be enabled to play and pause music or video.

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flwyirw27-GM3-Foundations-Interaction-Inputs-Guidelines-5-v01.mp4?alt=media" aria-label="A video being paused and resumed by pressing the Spacebar."></video>

Pressing **Space** usually pauses and plays media

#### Tab focus

When people use a keyboard to navigate a page using **Tab**, the focus on interactive items must follow a logical order. On most pages, that means left to right, top to bottom.<br><br>When focused from a keyboard or other input device, the [focused state](states/applying-states.md#bc6d6853-48ef-490e-8076-448e89e69f0f "A focused state communicates when a user has highlighted an element, using an input method such as a keyboard or voice.") includes a ring-like keyboard focus indicator.

![Tab focus is on “small,” 1 of 4 size options for sweatshirts in an online store.](../../../assets/images/618cdcf4-mx5ark82-24.webp)

**Tab** focus includes a visible keyboard focus indicator

![Tab focus is on “medium,” 1 of 4 size options for sweatshirts in an online store.](../../../assets/images/161850f1-mx5arnq3-25.webp)

The focused state moves elements as the person presses **Tab** on their keyboard

#### Escape key

People typically expect the **Escape** key on a physical keyboard to dismiss elements, remove focus, or clear selections.

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fm3%2Fimages%2Fmb9r9yci-G_Foundations_Interaction%2BInputs_1_IA_v04%20(1).mp4?alt=media" aria-label="Escape key dismisses menu."></video>

The **Escape** key should dismiss any visible modal elements like menus, dialogs, or bottom sheets

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fm3%2Fimages%2Fmb9rakzb-G_Foundations_Interaction%2BInputs_2_IA_v02%20(1).mp4?alt=media" aria-label="Escape key removes focus indicator from icon."></video>

The **Escape** key should remove any visible focus indicators and set the focus order to 0

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fm3%2Fimages%2Fmb9rbhsj-G_Foundations_Interaction%2BInputs_3%20_IA_v02%20(1).mp4?alt=media" aria-label="Escape key dismisses text cursor and leaves text itself unchanged."></video>

The **Escape** key should remove the text cursor when typing, but should not remove already-typed text

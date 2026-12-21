---
title: Menus
slug: components/menus/guidelines
section: components
source: https://m3.material.io/components/menus/guidelines
updated: 2026-11-23T18:36:53.462Z
tab: Guidelines
description: Menus display a list of choices on a temporary surface. Menus can open from a variety of components, including icon buttons and text fields.
header_image: ../../../assets/images/28de6038-mrolo9uj-menu.webp
---

# Menus

Menus display a list of choices on a temporary surface. Menus can open from a variety of components, including icon buttons and text fields.

[Overview](overview.md) · [Specs](specs.md) · **Guidelines** · [Accessibility](accessibility.md)

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmhlk1jwz-GM3_Menus_Guidelines%2001_IA_v01.mp4?alt=media" aria-label="2 vertical menus, 1 with vibrant colors, 1 with standard colors and grouped items."></video>

A menu in the **vibrant** color style is more expressive, and one with **standard** colors is more utilitarian

## Usage

Use a menu to show a temporary set of actions. To show actions on screen at all times, use a [toolbar](../toolbars/overview.md "Toolbars display frequently used actions relevant to the current page.") instead. 

A menu takes up less space than a set of [radio buttons](../radio-button/overview.md "Radio buttons let people select one option from a set of options.") or [chips](../chips/overview.md "Chips help people enter information, make selections, filter content, or trigger actions."). 

### Color options

Menus have two color mappings:

- Standard: Surface-based, lower visual emphasis
- Vibrant: Tertiary-based, higher visual emphasis

Vibrant menus are more prominent, and should be used sparingly.

![Menu shows item “Line spacing” opening a submenu. In the second menu, “Custom 1.2” is selected with vibrant color.](../../../assets/images/35a114ea-mi5nyyrq-02.webp)

On web, menus can open submenus

### Opening menus

Menus temporarily appear in front of all other permanent UI elements.

A menu should open when a person:

- Selects an element, such as an icon, [button](../buttons/overview.md "Buttons let people take action and make choices with one tap."), or text field
- Performs a specific action to trigger the menu, like right-click or press-and-hold

Use menus in situations that need extra actions, like: 

- Overflow menus
- Text field dropdown menus
- Select menus
- Context menus

![A grouped menu with Undo, Redo, Cut, Copy, and Paste options appear over highlighted text in an ebook.](../../../assets/images/a85009a1-mhlkhju5-04.webp)

Menus appear in front of all other UI elements

### Menu groups

Vertical menu items can be grouped by adding a divider or small gap. Use groups to bundle similar actions together.  

[Gaps and dividers guidelines](#d75ac70c-9122-4b4c-bd60-b856bc66c9bc)

![2 vertical menus: a standard menu with no gap and a grouped menu with 1 gap.](../../../assets/images/b28ac528-mi5o0xc8-05.webp)

Menu items can be grouped to be more scannable:

1. Standard vertical menu
2. Grouped vertical menu

### Context menus

Context menus provide a list of additional actions a person can take on an item. A secondary click, like a right-click on a mouse or a two-finger tap on a trackpad, opens a context menu.

![A context menu pops up from a newspaper link. The menu items are: Open in new window, Save link as, Copy address, and Inspect.](../../../assets/images/d8f42e72-mhlkwxab-06.webp)

A context menu appears when right clicking with a mouse or trackpad. It can reveal key actions related to the associated content.

## Anatomy

![Diagram outlining 11 elements of a menu’s anatomy.](../../../assets/images/f4d3405c-migxx4lp-07.webp)

1. Menu item 
2. Leading icon (optional)
3. Menu item text
4. Trailing icon (optional)
5. Badge (optional)
6. Trailing text (optional)
7. Container
8. Supporting text (optional)
9. Label text (optional)
10. Gap (optional)
11. Divider (optional)

### Menu items

Menu items can include label text, leading icons, trailing icons, and keyboard commands. 

When a menu item can only be used under specific conditions, it should appear [disabled](../../foundations/interaction/states/applying-states.md#4aff9c51-d20f-4580-a510-862d2e25e931 "A disabled state communicates a non-interactive component or element.") rather than be removed.

![Menu shows 1 item that’s disabled, “Redo”. The text color of the disabled item is lighter than the active items.](../../../assets/images/84a51c3f-mhll6qil-08.webp)

The **Redo** action is disabled when that action isn’t available

<a id="d75ac70c-9122-4b4c-bd60-b856bc66c9bc"></a>

### Gaps & dividers (optional)

Gaps and dividers can be used to separate and group menu items.

**Gaps**

Use a gap to visually divide menu items into distinct groups. Gaps are more expressive than dividers and make the relationship between items clear.

- Avoid changing the size of the gap
- Limit the number of gaps in a menu to one or two
- Don’t use gaps in scrollable menus

![2 vertical menus with 5 items. A gap separates items into a group of 3 and group of 2.](../../../assets/images/c9af2ef7-mi5o2orv-09.webp)

Gaps separate menu items using expressive shapes

::: info Note
Gaps are not currently available on web
:::

**Dividers** 

Dividers create a more subtle separation between items. Use a divider for:

- Scrollable menus
- Text fields with a dropdown menu, where a grouped treatment isn’t appropriate

On web, use a divider to separate menu items.

![A menu on a web interface with items separated by a divider line.](../../../assets/images/b5ffa810-migxyr8q-10.webp)

Dividers separate menu items in baseline menus and on web

<a id="8a1684bb-99a5-4a73-91a0-068d0b406127"></a>

## Flexibility & slots

Menus have custom slots that support more flexible item layouts.

When creating a complicated menu, think of the menu item as a container with a swappable slot.

Slots work best with simple content such as:

- Images
- Progress indicators
- Color swatches

![A menu showing an undefined slot that could be used for a different element, such as an image.](../../../assets/images/8875d69c-mhllndkg-11.webp)

Slots can appear anywhere in a menu

**Slot accessibility**<br><br>Use caution when adding slots to menus:

- Make sure the menu remains accessible
- Elements must follow the rules and interaction patterns of the menu component
- Keep the same menu item padding
- Targets should be 48x48dp or larger

Don't add buttons, switches, or other direct actions into the menu item. Nested elements should only perform one action. Adding multiple actions can break keyboard navigation and screen reader functionality.

[More on required accessibility guidelines](accessibility.md)

::: warning Caution
![1 diagram and 1 menu showing icons in each item’s leading slot.](../../../assets/images/6e40b9aa-mhllqs3p-12-alt.webp)

Reserve the use of slots for use cases that maintain the menu’s accessibility and functionality
:::

## Placement

A menu is positioned relative to the window edge. It typically appears below, next to, or in front of the element that generates it.

If a menu is in a position to be cut off, it should automatically reposition to appear to the left, right, or above the element that generates it.

![6 abstract shapes showing how a menu can extend from the edge of the screen.](../../../assets/images/71ea448c-mhllv77j-13.webp)

Menus can appear around or in front of the element that opened them

<a id="5b3a92ec-a694-4ea7-87ad-0fbf87344cab"></a>

### Submenus

Submenus should open next to the parent menu item without overlapping it.

Submenus are best used on large screens where there's space. [See adaptive guidance](#e588ae16-7a76-4bf9-8532-8d931a13ca35) for alternatives on mobile.

![A submenu opens to the right of its parent menu item, and doesn’t cover it. A selected submenu item includes a checkmark and vibrant highlight.](../../../assets/images/aa1ccece-mhlm1f1q-15.webp)

Position submenus to the side of the parent item

::: info Note
Submenus are not currently available on Jetpack Compose
:::

<a id="e588ae16-7a76-4bf9-8532-8d931a13ca35"></a>

## Adaptive design

### Compact breakpoints

Consider adapting menus into [bottom sheets](../bottom-sheets/overview.md "Bottom sheets show secondary content anchored to the bottom of the screen.") on small screens. They have more space to display additional items and longer labels.

![A bottom sheet shows longer labels and improved readability on a compact window.](../../../assets/images/923c4e4c-mhlm7yx1-16.webp)

A bottom sheet can replace a menu on smaller screens

### Other breakpoints

On [medium](../../foundations/layout/breakpoints/medium.md "Window widths from 600dp to 839dp, such as a tablet or foldable in portrait orientation.") and [expanded](../../foundations/layout/breakpoints/expanded.md "Window widths 840dp to 1199dp, such as a tablet or foldable in landscape orientation, or desktop.") windows, menus are most effective as they appear in context with the content. On larger screens, menus can also display more items, and can use submenus to organize complex sets of options.

![A menu with vibrant color on a mid-size screen, with the same elements as a bottom sheet.](../../../assets/images/650a6912-mhlmbxni-17.webp)

On large screens, a menu is often more appropriate than a bottom sheet

## Behavior

### Appearing

A menu can appear when a person interacts with an element on the page, like a button, text field, filter chip, or highlighted text.

A menu’s position on screen affects where and how it appears. If opened at the top of the screen, it expands downwards to avoid being cropped.

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmhln3y77-GM3_Menus_Guidelines%2018_IA_v02.mp4?alt=media" aria-label="A menu activated at the top of the screen expands downwards, then a menu opened at the bottom of the screen expands upward."></video>

Menus at different positions on a screen open in different directions, adapting to the available space

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmhln8qym-GM3_Menus_Guidelines%2019_IA_v01.mp4?alt=media" aria-label="A menu expands downward from the top of the screen, appearing below a split button."></video>

A menu can open from a split button

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmhlna20p-GM3_Menus_Guidelines%2020_IA_v02.mp4?alt=media" aria-label="A menu expands both above and below a line of selected text, separated by a gap."></video>

A menu can appear in context, like next to highlighted text or a selected image

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmhlnd4tn-GM3_Menus_Guidelines%2021_IA_v01.mp4?alt=media" aria-label="Selecting the “Phone type” text field reveals a menu with multiple options: Business, Mobile (selected), and Home."></video>

A menu can open from a text field

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmhlnelhq-GM3_Menus_Guidelines%2022_IA_v02.mp4?alt=media" aria-label="A filter chip for “Cycling” in a map UI reveals more menus items: Running, Walking, and Hiking."></video>

A menu can open from a filter chip

**Motion**

Menus use an enter and exit transition. This animation creates a relationship between the menu and the element that generates it.

When a menu expands, the trigger element becomes pressed. When an item is selected, a ripple appears on touch.

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmhlnmpgd-GM3_Menus_Guidelines%2024_IA_v02.mp4?alt=media" aria-label="An animation for entering a new contact’s address. The state selection menu expands and the state California is selected."></video>

A menu expands when opened, and has a ripple when an item is selected

In dense products, such as on desktop, menus can open instantly to reduce motion.

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmhlnu8z2-GM3_Menus_Guidelines%2023_IA_v01.mp4?alt=media" aria-label="A menu for changing a font type opens instantly on a desktop UI."></video>

Desktop menus can open instantly

### Searching and filtering

A menu can be paired with a text field to help people choose the right option. This pattern is also known as a combo box or autocomplete.<br><br>As text is entered, the list highlights the nearest matching value, or filters to the items matching the input.<br><br>[More on this pattern at the W3C](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/)

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fm3%2Fimages%2Fmufvcs9i-Baseline%20%20-%20ComboBox%20-%20Guidelines%2013%20-%20IA%20-V01%20(1).mp4?alt=media" aria-label="An animation showing a text field being typed into. As text is added, the list of menu items below filters down to show only matching options."></video>

As a person types in the text field, the menu options filter to match the input

### Scrolling

Menus can scroll when all menu items can’t display at once. In this state, menus show a persistent scrollbar.

Don’t use gaps if a menu scrolls; this is currently unsupported.

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmhloe6n0-GM3_Menus_Guidelines%2027_IA_v01.mp4?alt=media" aria-label="A font menu on a document shows a scrollbar to access font options not currently visible."></video>

When content is scrollable, menus display scrollbars

### Selecting

When a menu is opened, the corresponding [button](../buttons/overview.md "Buttons let people take action and make choices with one tap.") or [icon button](../icon-buttons/overview.md "Icon buttons help people take minor actions with one tap.") should remain the same visually, with the addition of a pressed state.

This should happen even when opening from a keyboard shortcut.

<br>

![The overflow icon remains the same, even after the menu is opened.](../../../assets/images/5731041d-mhlohkz8-28.webp)

Tapping the icon triggers a menu. Choosing a menu option doesn’t change the icon generating the menu.

### Single- and multi-select menus

Menus can allow either single-select or multi-select actions:

- **Single-select** menus can have one item selected at a time. When a new item is selected, the previously selected item is automatically unselected.
- **Multi-select** menus can have many selected items. They stay open until the person dismisses the menu.

[More on selection accessibility requirements](accessibility.md#149778c9-eb42-4a56-8a0b-9932181ac2cd)

![1 menu for dietary options shows a single selection, Vegan. Another menu shows Vegan and Nut-free selections at the same time.](../../../assets/images/c03208b1-mhkpbo8d-30.webp)

Menus can be single- or multi-select

<a id="7cc1d01b-a454-48c7-8306-e60347ffd17f"></a>

## Focus

When a menu has multiple submenus, focus follows the current hovered or focused submenu. 

**Shape morphing**

As a person moves from one submenu to the next, the corners of the focused submenu become more rounded, while the unfocused submenu becomes less rounded. This adds a dynamic quality to menu interactions.

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmhloky2g-GM3_Menus_Guidelines%2031_IA_v01.mp4?alt=media" aria-label="On a submenu next to a main menu, a selected item’s corner shape expands for added emphasis."></video>

On a custom menu, the corner shape changes to indicate focus as the cursor moves across submenus

## Density

On web only, density levels control the spacing between elements. Increasing density decreases the top and bottom padding. [More on layout density](../../foundations/layout/layout-overview/overview.md)

![4 menus becoming increasingly dense and compressed.](../../../assets/images/8d3ecda7-mhloonkj-32.webp)

Density of menus from 0 to -3

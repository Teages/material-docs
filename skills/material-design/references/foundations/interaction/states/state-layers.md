---
title: States
slug: foundations/interaction/states/state-layers
section: foundations
source: https://m3.material.io/foundations/interaction/states/state-layers
updated: 2026-07-17T05:30:14.238Z
tab: State layers
description: States show the interaction status of a component or UI element
header_image: ../../../../assets/images/5ed4705d-mrodtmx2-gestures.webp
---

# States

States show the interaction status of a component or UI element

[Overview](overview.md) · **State layers** · [Applying states](applying-states.md)

## State layers

A state layer is a semi-transparent covering on an element that indicates its state. State layers provide a systematic approach to visualizing states by using opacity. A layer can be applied to an entire element or in a circular shape and only one state layer can be applied at a given time.

To transition from an enabled style to a stateful style requires the addition of a state layer.

The state layer is an overlay with a fixed opacity for each state and uses the same color as the content. 

For example, if the enabled style uses the **secondary container** color for the container and **on secondary container** for content, the state layer will be an overlay using the **on secondary container** color.  

If the enabled style uses the **surface** color for the container and the **primary** color role for content, then the state layer will be an overlay using the **primary** color.

![State layer sandwiched between the container and content.](../../../../assets/images/59149f55-ly2qh1yi-1p_state-layers_1.webp)

1. Container
2. State layer
3. Content

The size of state layers is 40dp while the interactive target size is 48dp.

![Interaction target is larger than the state layer.](../../../../assets/images/ab4d7647-ly2qhye4-1p_state-layers_2.webp)

1. State layer
2. Interactive target

### On colors

By default, a component’s state layer color is derived from the color of its content, either the color of an icon or label text if no icon is present.

An [on color](../../../styles/color/roles.md#19e75989-7485-4f5b-a769-940c4e4364bc) is a color role used by the content. Each container color has its own corresponding on color. <br><br>For example, if a container color is **secondary container**, the content will use the **on secondary container** color role.

![State layer sandwiched between the content and container.](../../../../assets/images/f55c3a7b-ly2qisol-1p_on_colors.webp)

Order of surface layers shows the state layer (2) between the container (1) and content (3) layers

### State layer tokens & values

The state layer uses a fixed percentage for the opacity for each state. A state layer uses the color used by content (usually the [on color](../../../styles/color/roles.md#19e75989-7485-4f5b-a769-940c4e4364bc)) and the percentage opacity for its respective state.

![The opacity values of four overlay states.](../../../../assets/images/418cc96a-ly2qnx2g-1p_state_layer_tokens-value.webp)

Four overlay states and their values:

1. Hover +8% opacity 
2. Focus +10% opacity 
3. Press +10% opacity
4. Drag +16% opacity

<br>

::: token-table interaction-states-state-layers
**State opacities tokens** · 1 token set · 5 tokens · [live token table](https://m3.material.io/foundations/interaction/states/state-layers) · [full token data](../../../../tokens/raws/interaction-states-state-layers.json) · DSDB `TOKEN_TYPE_UNSPECIFIED.20543ce18892f7d9`

- Default context: none
- Not configurable here (group default used): Theme: Light · Platform: Android · Audience: 1P Baseline · Motion scheme: Standard · Font: Static · Contrast: Default · iOS dark theme elevation: None · iOS weight setting: Default · Language height: Small · Device: Mobile
- Reference chain: aliases from the token to its source value (`token → alias → … → value`). "—" means the token holds a literal value.

**State opacities** · `md.sys.state` · 5 tokens

Opacity values for state layers.

| Group | Token | Type | Reference chain | Resolved value |
| --- | --- | --- | --- | --- |
| All tokens | `md.sys.state.dragged.state-layer-opacity` | Opacity | — | `0.16` |
| All tokens | `md.sys.state.pressed.state-layer-opacity` | Opacity | — | `0.1` |
| All tokens | `md.sys.state.focus.state-layer-opacity` | Opacity | — | `0.1` |
| All tokens | `md.sys.state.hover.state-layer-opacity` | Opacity | — | `0.08` |
| All tokens | `md.sys.state.disabled.state-layer-opacity` | Opacity | — | `0.38` |
:::

---
title: Usability
slug: foundations/usability/applying-m3-expressive
section: foundations
source: https://m3.material.io/foundations/usability/applying-m3-expressive
updated: 2026-07-17T05:36:26.485Z
tab: Applying M3 Expressive
description: Usability focuses on making products intuitive and easy to understand for everyone
header_image: ../../../assets/images/729910f3-mroczzd8-foundations.webp
---

# Usability

Usability focuses on making products intuitive and easy to understand for everyone

[Overview](overview.md) · **Applying M3 Expressive**

## Aura: An example app showcasing usability with M3 Expressive

![Four key screens of the breathing app.](../../../assets/images/e2f91b30-mhjgyvci-core-flow.webp)

The four goals in the Aura breathing app:

1. Start a breathing session
2. Experience and complete a breathing session
3. View the breathing session results
4. Check progress towards personal goals

Aura is a conceptual breathing app that illustrates how [Material 3 (M3) Expressive design tactics](https://m3.material.io/blog/building-with-m3-expressive#what-rsquo-s-in-the-update) can make an app more usable and draw the user’s attention to the most important actions. It’s used with a smart watch to measure heart rate. It was created based on the [eye tracking and focus group research](https://design.google/library/expressive-material-design-google-research) that played a key role in the creation of M3 Expressive. Research showed that participants were able to spot key UI elements up to **four times faster** in the M3 Expressive designs compared to other designs.  

Examples include:

- Using scale, color, and containment to guide people to start a breathing session
- Using shape, color, and empty space to guide people to breathe slowly and with intention
- Minimizing cognitive load by using empty space and fewer actions, so people can stay focused on their breath
- Balancing primary tasks with supportive data to show progress and impact of a session

## Example 1: Start a breathing session

Starting the session is the primary goal when opening the app. Size, placement, color, and contrast guide the user to the **Start breathing** button. The button’s large size and low placement makes it easy to reach when holding a phone.

The **settings** use a secondary color to draw attention, but they’re not as emphasized as the button.

The **daily message** is the least emphasized, but uses large containment and type to draw attention.

Expressive components used:

- [Extra large button](../../components/buttons/overview.md)
- [Button groups](../../components/button-groups/overview.md)
- [Switch](../../components/switch/overview.md)
- [Navigation bar](../../components/navigation-bar/overview.md)

![3 elements of the landing page of a breathing app.](../../../assets/images/da2e71eb-mejir1iw-visual-hierarchy-1.webp)

App elements in order of emphasis:

1. The **Start breathing** button is the primary goal of the app 
2. Breathing session settings 
3. Daily welcome message

### Usability design tactics

| Color & contrast           | The prominent dark purple **Start breathing** button (1) on a soft light purple background uses [Material primary color roles](../../styles/color/roles.md) to create high contrast, making the button easy to find and remember.                                                |
| -------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Hierarchy                  | The main goal is to tap the large **Start breathing** button (1). The daily message (3) and settings (2) are in lighter colors and in subtle containers because they are supportive actions, but not required.                                                                   |
| Placement                  | The button (1) is close to the bottom so it’s easy to reach. It’s the final, most prominent element in the vertical flow, naturally guiding the eye down the screen without competing with other content.                                                                        |
| Shape                      | The rounded button form reinforces it as a distinct, touchable control.                                                                                                                                                                                                          |
| Size                       | The button (1) is extra large to make it the most emphasized element on the screen.                                                                                                                                                                                              |
| Spacing                    | Generous spacing separates the button (1) from the message (3) and settings (2).                                                                                                                                                                                                 |
| Typography                 | The button (1) has larger text to emphasize the primary action.                                                                                                                                                                                                                  |
| Visual harmony & hierarchy | The daily message is placed at the top in a soft blue container with medium sized text, setting a reflective tone without drawing too much focus.<br>The hierarchy guides the user from the daily message (3) to settings (2) and finally to the **Start breathing** button (1). |

## Example 2: Breathing session (inhale & exhale)

The guided breathing exercise is the [hero moment](https://m3.material.io/blog/building-with-m3-expressive). A large central flower expands and contracts, serving as the visual guide for each breath, while a countdown shows remaining seconds for inhaling, exhaling, and holding the breath. 

The **pause** and **stop** buttons are less prominent than the flower to encourage people to focus on the session. The buttons are placed at the bottom so they’re easy to reach.

Expressive components and styles used:

- [Large buttons](../../components/buttons/overview.md) in a [button group](../../components/button-groups/overview.md)
- [Material shape library](../../styles/shape/overview-principles.md#579dd4ba-39f3-4e60-bd9b-1d97ed6ef1bf) (“flower” and “sunny”)
- [Emphasized typography](../../styles/typography/type-scale-tokens.md#c898d7e2-4833-440c-9dba-9a95c8f50ac9)

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fm3%2Fimages%2Fmhjh7by4-GM3_Usability_Aura%20app_Hold%20included_IA_v02.mp4?alt=media" aria-label="A flower shape getting larger as a user inhales, and smaller as they exhale."></video>

The flower’s shape, size, and movement guide the user to inhale, exhale, and hold the breath.

### Usability design tactics

| Color & contrast | The vibrant yellow appears when inhaling to contrast the soft purple background and be obvious.                                                                                                                                                   |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Motion           | The flower expands and contracts to guide the pace of the breath. The motion uses[ Material Spring Motion Tokens](https://figma.com/community/plugin/1397759704974764283/material-motion).                                                        |
| Placement        | The **pause** and **stop** buttons are at the bottom, spaced away from the flower, but easy to reach. The navigation bar hides during the breathing journey.                                                                                      |
| Shape            | The flower uses the “flower” and “sunny” [Material shapes](../../styles/shape/overview-principles.md#579dd4ba-39f3-4e60-bd9b-1d97ed6ef1bf) to draw attention and clearly stand apart from the simple **pause** and **stop** buttons.              |
| Size             | The size of the animating, breathing flower dominates the screen to draw attention.                                                                                                                                                               |
| Typography       | The countdown numbers are very large in comparison to the **inhale**, **hold**, and **exhale** text to focus attention on the exercise. This provides strong visual contrast, while still keeping the instructions associated with the countdown. |

## Example 3: Breathing report

The breathing report comes after the breathing exercise. It’s the secondary goal in the app, not the primary hero moment, so it uses fewer design tactics to reduce cognitive load.

It draws attention to each data point on the page using shapes and decreasing size. The button is less emphasized than the **Start breathing** button on the landing page.

Expressive components and elements used:

- [Medium button](../../components/buttons/overview.md)
- [Material shape library](../../styles/shape/overview-principles.md#579dd4ba-39f3-4e60-bd9b-1d97ed6ef1bf)
- [Emphasized typography](../../styles/typography/type-scale-tokens.md#c898d7e2-4833-440c-9dba-9a95c8f50ac9)

![The breathing report provides data (total breaths taken, exercise duration, heart rate/beats per minute (BPM), and breaths per minute) from the user’s breathing session.](../../../assets/images/1f5a76dd-mejiz13p-breathing-report-do.webp)

Shapes and smaller sizes emphasize key information and draw attention down the screen to the **Finish** button

### Usability design tactics

| Color & contrast   | Dark text on the light flower shapes creates a strong contrast, making each metric easy to read at a glance.<br>The solid, dark purple **Finish** button stands out clearly against the light purple background, guiding users to the next step. |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Placement          | The metrics are spread out across the screen in a loose cluster, guiding the user from one to the next.<br>The **Finish** button is centered at the bottom so it’s easy to reach.                                                                |
| Shape              | The metrics are inside Material flower shapes, making achievements stand out. The use of flower shapes make the design look consistent.                                                                                                          |
| Size & typography  | Key numbers like **18** and **3min** are larger and use emphasized styles, making it easy to scan the most important data.                                                                                                                       |
| Spacing & grouping | Ample spacing around each metric avoids clutter, while making the layout tide any scannable.<br>Playful Material shapes serve as clear containers, making the grouping feel lively.                                                              |

## Example 4: Check progress

The progress report is a tertiary goal in the app to track statistics and see progress over a monthly view. Since it’s not a primary goal or hero moment, it uses more subtle design tactics to make the app usable and draw more attention.

The key data is dark on a light background to draw attention, while the yellow shapes on the calendar highlight completed sessions.

Expressive components and elements used:

- [App bar](../../components/app-bars/overview.md)
- [Progress indicator](../../components/progress-indicators/overview.md)
- [Medium button](../../components/buttons/overview.md)
- [Navigation bar](../../components/navigation-bar/overview.md)
- [Material shape library](../../styles/shape/overview-principles.md#579dd4ba-39f3-4e60-bd9b-1d97ed6ef1bf)
- [Emphasized typography](../../styles/typography/type-scale-tokens.md#c898d7e2-4833-440c-9dba-9a95c8f50ac9)

![A progress screen shows data in dark primary colors, then statuses in secondary yellow colors in a progress bar and calendar view.](../../../assets/images/b7da50d2-mejj1yj5-progress-wip.webp)

Large text and colorful completed sessions draw attention to the key progress information

### Usability design tactics

| Color & contrast   | The data uses the **primary** role to be darker than all other elements and draw attention.<br>The yellow accents on the daily goal bar and calendar use the **secondary** roles to highlight progress. |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Grouping & spacing | The metrics (days, breaths, and minutes) are grouped together. The equal vertical spacing between elements makes it easy to scan data.                                                                  |
| Shape              | The rounded Material flower shape on the highlighted days in the calendar makes data more expressive.<br>The flower shapes remind the user of the breathing exercise visualization.                     |
| Size               | Custom-scaled numbers for key statistics such as days, breaths, and minutes are large enough to scan, but they don’t dominate the screen.                                                               |

## Testing & iteration improves the experience

By testing the experience with users, it’s easy to identify usability issues and address them. From version 1 to 2, the design shifts from cluttered to calm and simplified.

![A button to start breathing followed by loosely-grouped settings for duration, sound, and haptics, all with their own styles.](../../../assets/images/009ec67b-mejj3nr8-home-caution-uglyfied.webp)

Version 1: No containment, similar sizes, and inconsistent colors

![A list of settings consistently styled followed by an extra large button to start breathing.](../../../assets/images/8148d8db-mejj4ua6-home-right.webp)

Version 2: Neatly grouped settings, an extra large button, and consistent secondary color usage

Version 1 loaded the screen with settings for duration, sound, and haptics all fighting for attention, creating unnecessary complexity. In Version 2, these options are neatly grouped as list items above the main action. The focus stays on starting the breathing session.

By carefully using hierarchy, containment, shape, and color, the final design is easier to follow and more intuitive. Exploring different design refinements can result in an experience that feels intuitive and easy for the user to follow.

## Best practices for applying usability design tactics

### Use clear scale and placement

Avoid crowding the screen with too many large or equally prominent elements. Scale and placement create a clear focal point.

::: warning Caution
![The aura app home page with similar-sized elements competing for attention.](../../../assets/images/8756e571-mejj6t5h-home-caution-uglyfied-deux.webp)

- All the elements were large and competed for attention
- The visual hierarchy was unclear
- The settings weren’t grouped together
:::

::: tip Do
![The aura app home page with a clear visual hierarchy and appropriate emphasis per element.](../../../assets/images/288d1d2e-mejj8ce1-frame-2147228808.webp)

- The large **Start breathing** button is a strong visual focal point
- The supporting controls are clear, but less prominent than the **Start breathing** button
:::

### Reinforce with consistent color roles

Use different color roles for actions and data to create a visual hierarchy that makes it simple for users to identify what they can do.

::: warning Caution
![3 color roles incorrectly used in the aura app.](../../../assets/images/28476939-mejjaaz6-before-primary-secondary-roles.webp)

- The same color roles, primary (1, 2) and primary container (3), are used for all actions and data
:::

::: tip Do
![3 color roles used in the aura app.](../../../assets/images/78caedb0-mejjb7xf-after-primary-secondary-roles.webp)

- The primary color role (1) makes the button clear and prominent
- The secondary color on selected settings (2) and secondary container color on the dates (3) contrast with the background and primary colors
:::

### Create calm, balanced layouts

Use uniform shapes and sizes. Add space between shapes and data to make it simple to compare data. Create gentle visual rhythm by aligning elements in a consistent flow to support a serene, focused experience.

::: warning Caution
![Breathing report statistics in containers that overlap each other.](../../../assets/images/03e7f10c-mejjcz6i-breathing-report-caution.webp)

- The shapes have different forms and sizes 
- The shapes overlap
:::

::: tip Do
![Breathing reports statistics in containers neatly organized on the page.](../../../assets/images/0fbc8edd-mejjk8lk-breathing-report-do-1.webp)

- There’s more even spacing between shapes
- The shapes are uniform
:::

::: warning Caution
<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fm3%2Fimages%2Fmhjhu4pj-GM3_Usability_Aura%20app%20Caution_IA_v01.mp4?alt=media" aria-label="Arrows, countdown numbers and text move along with the purple and yellow flower that opens and compresses."></video>

- The text shifts from very condensed (inhale) and expanded (exhale) while the large arrows animate at the same time as the moving flower
:::

::: tip Do
<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fm3%2Fimages%2Fmhjhxmxp-GM3_Usability_Aura%20app%20Do_IA_v02.mp4?alt=media" aria-label="The purple and yellow flower expands and contracts, numbers appear for the exhale, hold and inhale"></video>

- The text spacing is consistent so the user can focus on the flower’s pulsating and morphing shape guiding the pace of breathing
:::

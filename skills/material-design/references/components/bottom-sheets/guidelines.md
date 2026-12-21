---
title: Bottom sheets
slug: components/bottom-sheets/guidelines
section: components
source: https://m3.material.io/components/bottom-sheets/guidelines
updated: 2026-12-03T19:30:55.621Z
tab: Guidelines
description: Bottom sheets are surfaces containing supplementary content, anchored to the bottom of the screen.
header_image: ../../../assets/images/6c46e006-mrolk9tf-bottom-sheet.webp
---

# Bottom sheets

Bottom sheets are surfaces containing supplementary content, anchored to the bottom of the screen.

[Overview](overview.md) · [Specs](specs.md) · **Guidelines** · [Accessibility](accessibility.md)

![2 variants of bottom sheets.](../../../assets/images/eb8ece10-mx7uf26j-01.webp)

1. Standard bottom sheets
2. Modal bottom sheets

## Usage

Bottom sheets display supplementary content and actions on a mobile screen.

![Photo sharing bottom sheet with contact list, app icons, and action buttons.](../../../assets/images/4ab42378-mx7ufuxc-02.webp)

Bottom sheet containing contacts and applications

Bottom sheets are a versatile component that can contain a wide variety of information and [layouts](../../foundations/layout/layout-overview/overview.md "Layout is the visual arrangement of elements on the screen."), including [menu](../menus/overview.md "Menus display a list of choices on a temporary surface.") items (in [list](../lists/overview.md "Lists are continuous, vertical indexes of text and images.") or grid layouts), actions, and supplemental content.

![Bottom sheet displaying 3 menu options.](../../../assets/images/db0eccd6-mx7uggqu-03.webp)

Bottom sheet with menu items in a list

## Anatomy

A container is the only required element of a bottom sheet. Bottom sheet layouts can vary widely to support the kinds of content they contain.

![3 elements of a bottom sheet.](../../../assets/images/3d8264e9-mx7uj0gs-04.webp)

1. Container
2. Drag handle (optional)
3. Scrim (modal only)

<br>

### Container

Bottom sheet containers hold all bottom sheet elements. Their size is determined by the space those elements occupy.

The container is the only required element of a bottom sheet. All other elements are optional.

<br>

![Empty bottom sheet container.](../../../assets/images/f5316d81-mx7ujuqe-05.webp)

Bottom sheets are flexible containers that adapt to their content and available space

### List items (optional)

[Lists](../lists/overview.md "Lists are continuous, vertical indexes of text and images.") are a continuous group of text or images. List items can include label text, icons, and text [buttons](../buttons/overview.md "Buttons let people take action and make choices with one tap."), among other elements.

![A bottom sheet displaying a list of actions for a song.](../../../assets/images/c1ec1e2f-mx7uo82c-06.webp)

Bottom sheet containing a list with icons

### Dividers (optional)

[Dividers](../divider/overview.md "Dividers are thin lines that group content in lists or other containers.") can be used to separate related content in bottom sheets.

![Bottom sheet with image action buttons and contact list separated by an inset divider.](../../../assets/images/00ce3e6a-mx7upd5x-07.webp)

Bottom sheet with a divider separating kinds of actions

### Media (optional)

**Thumbnail**<br>Bottom sheets can include thumbnails for an avatar or logo.

**Image**<br>Bottom sheets can include photos, illustrations, and other graphics, such as weather icons.

**Video**<br>Bottom sheets can include video.

![A bottom sheet displaying various media formats, including thumbnails and images.](../../../assets/images/ad27e752-mx7urluo-08.webp)

Bottom sheets can contain thumbnails, images, and video

## Standard bottom sheets

Standard bottom sheets co-exist with the screen’s main UI region and allow for simultaneously viewing and interacting with both regions, especially when the main UI region is frequently scrolled or panned.

Use a standard bottom sheet to display content that complements the screen’s primary content, such as an audio player in a music app.

![Bottom sheet with music player controls visible while browsing albums.](../../../assets/images/df46dcb9-mx7ut6bu-09.webp)

The music player in this standard bottom sheet allows people to control their music while browsing albums

At full-screen height, standard bottom sheets contain a collapse icon in an [app bar](../app-bars/overview.md "App bars contain page navigation and information at the top of a screen.") to return to their initial position.

Standard bottom sheets can contain supplementary content that continues below the screen, such as location information over a map.

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmx7uvceh-GM3%20-%20Botton%20sheet%20-%20Guidelines%2010-%20v01.mp4?alt=media" aria-label="A standard bottom sheet over a map covers the full screen. The collapsible icon on the sheet is used to scroll it down."></video>

A bottom sheet can have preset positions from full-screen height to preview

## Modal bottom sheets

Like [dialogs](../dialogs/overview.md "Dialogs provide important prompts in a user flow."), modal bottom sheets appear in front of app content, disabling all other app functionality when they appear, and remaining on screen until confirmed, dismissed, or a required action has been taken.

![A modal sheet with filter options to categorize files in the app.](../../../assets/images/b2fca3e9-mx7uye9k-11.webp)

A modal bottom sheet must be interacted with or dismissed. Its blocking behavior makes it suitable for a menu, such as in this files app, to help people focus on their available choices.

Use a modal bottom sheet as an alternative to inline [menus](../menus/overview.md "Menus display a list of choices on a temporary surface.") or simple dialogs on mobile, especially when offering a long list of action items, or when items require longer descriptions and icons.

Modal bottom sheets are used in mobile apps only.

![A modal bottom sheet displayed as an alternative to a traditional menu, presenting a list of actions.](../../../assets/images/ba923d01-mx7v11xz-12.webp)

Modal bottom sheets can be used instead of menus to present additional actions

### Visibility

To provide access to its top actions, the initial vertical position of modal bottom sheets is capped at 50% of the screen height.

Modal bottom sheets whose contents exceed 50% of the screen height can then be pulled across the full screen and scrolled internally to access their remaining items.

![A modal bottom sheet covering half of the screen, so both images and actions are accessible.](../../../assets/images/347276df-mx7v2oki-14.webp)

The initial vertical position of modal bottom sheets can't exceed 50% of the screen height

Modal bottom sheets appear when triggered by an action, such as tapping a [button](../buttons/overview.md "Buttons let people take action and make choices with one tap.") or an overflow icon. They can be dismissed by:

- Tapping a menu item or action within the bottom sheet
- Tapping the scrim
- Swiping the sheet down
- Using a close affordance within the bottom sheet’s [app bar](../app-bars/overview.md "App bars contain page navigation and information at the top of a screen."), if available

Display a close affordance in a full-screen modal bottom sheet.

![A modal bottom sheet disappearing by tapping the scrim.](../../../assets/images/bacb059f-mx7v5qgk-15.webp)

Tapping the scrim dismisses a modal bottom sheet

![A modal bottom sheet disappearing by swiping the sheet down.](../../../assets/images/23e39cb6-mx7v651r-16.webp)

A modal bottom sheet can be dismissed by swiping the sheet down

## Adaptive design

### Compact breakpoints

At a [compact breakpoint](../../foundations/layout/breakpoints/compact.md "Window widths smaller than 600dp, such as a phone in portrait orientation."), like on mobile devices, bottom sheets extend across the width of a screen and are elevated above the primary content.

![A bottom sheet extended to the width of a mobile screen.](../../../assets/images/ddfc2be0-mx7v9pa1-17.webp)

Bottom sheets should extend to the width of the screen on mobile

### Medium & expanded breakpoints

For larger screens at [medium](../../foundations/layout/breakpoints/medium.md "Window widths from 600dp to 839dp, such as a tablet or foldable in portrait orientation.") and [expanded breakpoints](../../foundations/layout/breakpoints/expanded.md "Window widths 840dp to 1199dp, such as a tablet or foldable in landscape orientation, or desktop."), bottom sheets have a default max-width to prevent undesired [layouts](../../foundations/layout/layout-overview/overview.md "Layout is the visual arrangement of elements on the screen.") and awkward spacing. However, this can be overridden if needed. For more complex tasks and flows, consider using a non-transient surface such as a floating sheet.

![A bottom sheet extended to its max-width on a large screen device, not spanning the full screen.](../../../assets/images/f31228a0-mx7vaf4n-18.webp)

Bottom sheets on larger screens like tablet have a max width that can be overridden

At expanded breakpoints and larger, like on desktop, a bottom sheet can be swapped for a [side sheet](../side-sheets/overview.md "Side sheets show secondary content anchored to the side of the screen.") that shows similar content.

![A side sheet on desktop.](../../../assets/images/ba238d57-mx7vffyf-19.webp)

Side sheets can contain the same content as bottom sheets and may be more suitable for desktop

## Behavior

Bottom sheets can offer an expansion option where the sheet is fully raised and toggled between a collapsed and expanded [state](../../foundations/interaction/states/overview.md "States show the interaction status of a component or UI element."). This provides a more predictable footprint of the sheet, and can be set by the system or toggled by the user.

![Bottom sheet fully raised, showing photo actions, sharing options, and albums to add the photo to.](../../../assets/images/02ab517d-mx7vhqha-20.webp)

A bottom sheet for sharing can appear fully raised if needed

![Collapsed bottom sheet, showing a focused set of options.](../../../assets/images/0a0d7b2c-mx7vi2ab-21.webp)

Alternately, a bottom sheet for sharing can appear collapsed for a more focused set of actions

### Custom positioning

The drag handle can be dragged or selected to change the bottom sheet height. <br><br>Sheets should be able to cycle through preset heights and close completely without dragging. Selecting the drag handle should toggle through preset heights or close the sheet, while selecting the scrim should always close the bottom sheet.<br><br>If the bottom sheet has multiple preset heights but can’t use a drag handle, Material requires the inclusion of a single-pointer alternative to change height.

![Bottom sheet with a visible drag handle that can be used to adjust its height.](../../../assets/images/0b6a0931-mx7vjm67-22.webp)

Interacting with the drag handle can quickly move a bottom sheet through preset heights

![A bottom sheet automatically resized to fit 1 row of photos.](../../../assets/images/e332e727-mx7vkdv0-23.webp)

A bottom sheet can automatically resize to another height after interacting with the drag handle

### Scrolling

Bottom sheets can be horizontally scrolled, independent of the rest of the screen’s content.

![Bottom sheet that can be scrolled horizontally.](../../../assets/images/674c9c1e-mx7vp4rc-24.webp)

Bottom sheets should be scrollable when their content exceeds the initial viewable area

### Back

On Android, a [gesture](../../foundations/interaction/gestures.md "Gestures are all the ways people interact with UI elements using touch.") called [predictive back](https://developer.android.com/develop/ui/compose/system/predictive-back) allows a person to swipe left or right on the bottom sheet. 

- Bottom sheet detaches from the left and right edges of the screen to signal it will close
- Previous screen is revealed in a preview

A list of compatible components is available in the [gestures article](../../foundations/interaction/gestures.md).

<video controls src="https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Fmx7vrnow-GM3%20-%20Botton%20sheet%20-%20Guidelines%2026-%20v01.mp4?alt=media" aria-label="A bottom sheet is opened on a mobile photo app, then closed using a predictive back gesture."></video>

Preview of the result of the gesture, **release** to commit, **fling** to commit, and **cancel**

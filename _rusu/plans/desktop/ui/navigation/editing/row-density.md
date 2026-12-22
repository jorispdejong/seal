# The row's density

## What & why

A row can be revealed, edited, renamed, commented out, duplicated, moved and deleted. Drawn side by side, those controls have no hierarchy, and a destructive verb sits one misclick from a benign one. That misclick can cost a secret that exists nowhere else.

The cost also repeats per variable. With a handful of tab stops in every row, a file of hundreds of variables puts thousands of them between the top of the file and the save.

This plan is how the row presents its vocabulary: which operations hold a slot, how the set is reached by keyboard, and how the kinds of row read as one surface. What the operations do belongs to [surface.md](surface.md), and the value's own control to [value-as-button.md](value-as-button.md).

## Approach

### The value and one menu

An ordinary row holds the value and one overflow menu, and no other control. The menu holds everything else in this order: **Rename**, **Duplicate**, **Comment out** or **Uncomment**, **Move up**, **Move down**, **Move to top**, **Move to bottom**, a separator, and **Delete** styled as destructive.

Nothing virtualizes ([file.md](../file.md)), so a control added to the row is first measured at hundreds of rows.

Commenting out is a state as well as a command. So the row itself shows the state, and the menu item is a switch whose `aria-checked` says whether the variable is commented out.

The menu is the shared `Overflow` component, on [the disclosure primitive](../disclosure-primitive.md). A user learns the gesture once, and it works on every tile and row in the product.

### The row's controls are one toolbar

The value and the menu form a `role="toolbar"` with one tab stop. Tab moves between rows, and Left and Right move within one and wrap at the ends. Home and End reach the first and last control. Entering a toolbar lands on the control last focused there, or on the first. The items of an open menu are controls of the toolbar too, so the same keys reach them.

Left and Right stay with the caret while an input in the toolbar has focus. Home and End leave that input for the ends of the toolbar.

A key input sits outside the toolbar and is a tab stop of its own. So a row being named or renamed has two, and a malformed row has one for each of its controls.

### Every control is visible at rest

Hover changes emphasis and never existence. Hover-only functionality fails WCAG 2.1.1 and does not exist on touch.

Every interactive target is at least 24 by 24px (WCAG 2.5.8). The menu's trigger is held to it explicitly, because a dense row is where icon buttons shrink below it.

### The kinds of row, in one language

- **Ordinary.** The key, the masked value and the menu.
- **Disabled.** The same, with the key struck through and drawn fainter, so the file's shape is readable at a glance. Dimming usually says that a control is unavailable. Here it states a fact about the file, because the variable is inactive in it.
- **Being edited or renamed.** The row takes a raised background, so a user can see that it is editable.
- **Created.** Key and value are both plain inputs, because there is no stored secret behind them. The menu has no Rename, because the key already is an input.
- **Marked for deletion.** The key is struck through on the danger surface. The row states that it will be deleted on save, and a single **Undo** takes the place of its controls.
- **Malformed.** The raw text sits in an input across the row, with **Correct** and **Delete** beside it. Two actions stay inline, and a third would move them into a menu.

### The row's own geometry

The row is one line of at least 44px. The key has a fixed column of 230px and truncates with an ellipsis. The value takes the space that remains, and the menu is sized to its content.

A short mask sits in a value column wide enough for a connection string, so the column looks empty. The width is reserved, so revealing a value does not reflow the row. A value longer than the column truncates.

Below 40rem the row stacks, with the key on its own line and the value and menu beneath. Nothing scrolls sideways.

## Steps

- [x] The overflow menu, carrying every verb but reveal and edit.
- [x] The toolbar with one tab stop and roving focus.
- [x] The edit-mode treatment, and the target-size floor on the trigger.
- [x] Tests, including the tab-stop count and that the destructive verb stays out of the row.
- [x] A driven run that measures the row's height, stacking and target sizes in the real window.
- [ ] The deletion mark and its Undo on a malformed row. The row is drawn unchanged, although the save removes it.

## Open threads

- Whether Home and End should move the caret while a value is being edited, as Left and Right do.

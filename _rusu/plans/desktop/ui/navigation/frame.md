# The window frame

## What & why

Every screen needs the same top edge, the same height and the same way to move the window. A screen that draws its own frame can forget any of these. The window then cannot be dragged from that screen, or its content slides under the platform's window controls.

An exposed file has a related problem. The user can be deep inside one repository while a secret in another one is readable, and nothing on the screen in front of them shows it.

This plan ends at the frame and what sits in its strip. [title-bar.md](title-bar.md) owns how the strip moves and zooms the window, [breadcrumbs.md](breadcrumbs.md) owns the trail, and [theme.md](theme.md) owns the theme control.

## Approach

### The shell owns the window, and every surface renders inside it

The shell is unconditional. It always draws the title strip and always sets the window's height. A surface is content within it and never a replacement for it. So no surface can skip the strip, because no surface draws the frame.

`.shell` is the sole `100vh` element. A surface that fills the window resolves its height against the shell's main region. That is what lets a surface be a fixed frame with one scrolling band inside it. The content of any other surface scrolls in the main region, below the strip.

### What can stand above a surface

At an altitude the main region can open with a notice above the surface. One says that a password change stopped halfway and offers to finish it, which belongs to [password-change.md](../password-change.md). The other is the problem banner of [errors.md](../errors.md).

### What the strip holds

The strip's contents vary and its presence does not. The trail and the session controls belong to an unlocked session at an altitude. The locked screen, the manage surface and the password change carry an empty strip, which is the drag region and the inset for the window controls. The background and the divider are the same everywhere, so the window's top edge has one shape.

At an altitude the strip holds these, from its leading edge to its trailing edge.

- The trail, after the inset the window controls occupy.
- The exposure indicator, when there is one.
- The theme control.
- Lock.
- An overflow menu with the master-password change.

The product name is not in the strip, because the trail's first segment says where the user is.

### The exposure indicator

It says how many repositories hold an exposed file, and a press navigates to the first of them. It is absent when there is none. It is also absent at the repositories altitude, where [the repository's own row](repositories.md) is the stronger statement of the same thing.

It is never a banner across the surface. A consequence that appears everywhere and displaces the content beneath it becomes wallpaper.

## Steps

- [x] The shell around every surface, with the strip always drawn.
- [x] The strip's contents at an altitude, and an empty strip everywhere else.
- [x] The exposure indicator below the repositories altitude.
- [x] Tests for when the indicator is drawn, and driven checks of the frame on the locked screen, the manage surface and the password change.

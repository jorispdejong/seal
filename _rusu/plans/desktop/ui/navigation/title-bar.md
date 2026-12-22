# The title bar

## What & why

The window has an overlay title bar ([shell.md](../../shell.md)), so the interface draws its own strip where the platform's title bar would be. The interface then has to supply what the platform's title bar gives for free. A window that cannot be moved by its top edge reads as broken.

This plan is dragging the window by the strip, zooming it by a double-click, and the position of the window controls of the platform. What the strip contains belongs to [frame.md](frame.md).

## Approach

### Dragging is decided by the attribute

The framework injects a script that walks the composed path of every mouse press and decides whether that press starts a drag.

The strip carries `data-tauri-drag-region="deep"`. That value drags on a press anywhere in the subtree of the strip. [MEMORY.md](MEMORY.md) holds why the bare attribute and the CSS app-region property do not work here.

Interactive children exclude themselves. The walk stops at the first clickable element it meets, such as a button, an input, a link, or anything with a non-negative `tabindex` or an interactive role. So no control in the strip carries an exclusion of its own.

### Double-click to zoom

The same script handles it on the same decision. A double press inside a drag region toggles the window's maximised state, and on macOS that waits for the release so a drag can cancel it.

### The window controls are positioned from Rust

The platform draws its close, minimise and zoom buttons at an offset suited to a standard title bar. This strip is taller, so they would sit above its centre. At startup the three button views are shifted to the strip's centre. The horizontal inset equals the vertical one, which is the relationship the platform itself uses between the window's corner and the button group.

The framework's `trafficLightPosition` option does not do this for an overlay window created from configuration. [MEMORY.md](MEMORY.md) holds the measurement.

The strip is `46px` tall. That height exists in two places, the stylesheet that draws it and `STRIP_HEIGHT` in Rust that centres against it. A unit test reads the first grid row of the shell, which is stated in `rem`, and fails when the two disagree, because nothing else shows it until someone looks at the corner of a running window. The constant exists on every platform while the centring is macOS-only, so the test runs in the Linux build too.

`unsafe` marks only the calls that need it, which are the cast from the window handle to an `NSWindow` and the read of the buttons' container view. The other button calls are safe in the bindings and are written without it, so the keyword keeps pointing at the lines that need care.

### The strip is chrome, not content

Its text cannot be selected, and the pointer over it stays an arrow.

## Steps

- [x] The strip as a subtree drag region, with its controls excluding themselves.
- [x] No text selection and no text cursor on the strip.
- [x] The window controls centred against the strip, with a test coupling the two heights.
- [x] Driven checks that every strip control responds and that the strip's text is not selectable.

## Open threads

- The drag has no automated proof, for the reason in [MEMORY.md](MEMORY.md), so a person confirms it. Automating it needs a native event source driving a real mouse, or a framework hook that reports the decision at press time.
- The centring is verified by reading positions through the accessibility interface. The rendered pixels are unchecked.

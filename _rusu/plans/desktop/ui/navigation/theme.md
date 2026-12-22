# The themes

## What & why

A person works in a light or a dark environment and wants Seal to match it, by following the system or by an explicit choice that outlives quitting the application.

The window persists nothing. The webview's data store is memory-only ([shell.md](../../shell.md)), which stops the interface from leaving anything about the user's secrets on disk. So a preference kept in the webview is gone at the next launch.

This plan is the themes, the mode that follows the system, the control that switches between them, and the store that keeps the choice. The values of the tokens belong to [palette.md](palette.md).

## Approach

### Three modes, two themes

The mode is what the user chooses: `system`, `light` or `dark`. The theme is what gets drawn: `light` or `dark`. In `system` mode the theme follows the operating system and changes with it live. In the other two the theme is the mode.

`system` is the default and the value a fresh install starts from.

### The theme is an attribute, and the tokens resolve from it

The resolved theme is a `data-theme` attribute on the document root. The token block declares one set of values per theme. No other rule in the stylesheet knows which theme is active, because a rule that branches on the theme will be wrong in one of them.

`color-scheme` is set to match, so the platform's own form controls and scrollbars follow the interface.

### Persistence goes through Rust

Two commands read and write the mode. It is stored as its own small file in the application's configuration directory, beside the registry. It is not in the registry, because that is the user's managed state and a display preference is not reconciled against disk.

A missing, unreadable or unrecognised stored value resolves to `system`. A display preference never stops the application from starting. A failed write is silent, and the chosen theme stays for the session.

The stored value is not a secret and is not covered by the session. It is readable whether or not Seal is unlocked, and a theme survives a lock.

The mode is read once when the interface starts.

### The control

A single button in the title bar's trailing group, beside Lock. Pressing it advances system, light, dark and back to system. It is a cycle through three modes and not a toggle, because a toggle cannot express `system`.

It carries the icon of the mode in force, which is a monitor, a sun or a moon. Its accessible name states the mode now and the mode a press moves to. Choosing a mode applies it immediately and writes it, with no confirmation.

## Steps

- [x] The two token sets, and the `data-theme` attribute they resolve from.
- [x] The Rust store with its read and write commands, defaulting on anything unreadable.
- [x] Following the system setting live in `system` mode.
- [x] The control in the title bar.
- [ ] The stored mode applied before the first paint. The interface paints first and reads the mode after, so a user whose choice differs from the system can see the other theme for a moment at launch.
- [x] Tests: the store's round trip and its defaults, the control's cycle, and starting from the stored mode.

## Open threads

- Whether the light theme looks like the same product as the dark one. It wants judging at a real window size.

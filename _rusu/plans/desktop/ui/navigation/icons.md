# The icons

## What & why

A text character standing in for an icon inherits font metrics. It sits off the centre of its button, renders differently across fonts and platforms, and cannot be sized or stroked to match its surface.

[A strict CSP](../../shell.md) blocks every external resource, so an icon has to come from the bundle.

This plan is what draws a glyph, and how one is added. Which icon a control carries belongs to the plan that owns the control.

## Approach

One component, `Icon`, holds a table of paths keyed by name. It renders one `<svg>` on a fixed `0 0 20 20` grid, `16px` on screen, stroked in `currentColor` at `1.8`. An entry is a list of paths, because a glyph can be several strokes. A padlock is a body and a shackle.

The glyphs are hand-rolled and not vendored. The set is small and closed, and a dependency would cost more in bundle and supply chain than it saves. Inline SVG needs no build step and no fetch. Adding a glyph is adding a name and its paths to the table.

The padlock pair means the same everywhere. A control that draws an icon for Seal draws the closed padlock, and one that draws an icon for Unseal draws the open one, at every altitude. The two differ only in the shackle, so a user who has learned one has learned the other. The entries of an overflow menu carry words alone.

The glyphs are `aria-hidden` and not focusable. The control beside or around a glyph carries the accessible name, so an icon that announced itself would double it.

A name says what the icon is and not what it does, such as `chevron-up-down`, so one entry serves every caller that needs that shape. `lock` and `unlock` are the one pair whose name is also the verb.

These marks are drawn outside the component. The manage tree's checkbox draws its own tick and dash in CSS, because it is a native input. The toggletip's trigger is an italic letter `i`. The mark on the locked screen is the product's own mark and not a glyph.

## Steps

- [x] The `Icon` component and its path table.
- [x] The padlock pair and the reveal eye.

## Open threads

- Whether the toggletip's trigger takes the `info` glyph. The table holds that glyph, and no control draws it.

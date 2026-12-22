# The palette

## What & why

A security product has one signal a user must never misread, which is whether a file is protected. A colour that also marks the focused field, the hovered row and the Save button says nothing.

The product owner specified the character of the palette: a shade of white, a shade of black, one accent and one primary, applied consistently everywhere.

This plan is the palette and where each colour may appear. The token mechanism belongs to [shape.md](shape.md), and how a theme is chosen to [theme.md](theme.md).

## Approach

The values are the product owner's design. [_docs/palette-research.md](_docs/palette-research.md) surveys established minimal palettes and reads WCAG 2.1, and it is what a change to a value is reasoned with.

Minimal is the specification, so every token argues for itself. Both themes are authored, and neither is derived from the other. Contrast is measured for every pair. A value that misses a floor is put to the product owner and not quietly corrected.

### Copper means sealed, and the primary is ink

`--accent` is oxidized copper, and its one meaning is that this file is sealed. It is the state bar on a sealed row, the wash under one (`--accent-surface`), a sealed tick, and a converted file in the password change. Nothing else takes it, whether focus, hover, selection, the primary action or interactive text.

`--primary` is ink, the same value as `--text`, with `--on-primary` on top of it. It fills the most important action on a view and a ticked checkbox. The most prominent button is therefore neutral, which leaves the one saturated colour free to mean one thing.

`--danger` is red, and it marks what went wrong or destroys. It is the broken seal, with `--danger-surface` as the wash. It is also a failure the user has to act on, such as a file that would not open, a stale list or a password change that stopped halfway, and a verb that destroys. It is never the ordinary unsealed state. A file the developer chose to leave readable is a resting state, and red would make it look like an emergency.

`--faint` is a third neutral, and it carries absence. It is the bar and tick of a file that is not sealed, a disabled control, a variable that is commented out, and a name the interface has nothing to say about. A file Seal could not read takes `--line-strong` instead, which is one step quieter.

`--faint` sits between `--muted` and `--line-strong`. [MEMORY.md](MEMORY.md) holds why it is not fainter.

A file gone from disk has its filename struck through in `--muted` and not in `--faint`. The strikethrough says gone, and the colour keeps the name readable, because that name is how a user knows which file vanished.

### The role rule

A surface picks by answering, in order:

1. **Is this file sealed?** `--accent` as the bar, `--accent-surface` as the wash.
2. **Did something break, or does this verb destroy?** `--danger` as text, bar or border, and `--danger-surface` as the wash. Always with words beside it.
3. **Is it the most important action on this view?** `--primary` as the fill with `--on-primary` on top. At most one per view.
4. **Is it absent or disabled?** `--faint`, or `--line-strong` when Seal could not read the file.
5. **Is it focused or hovered?** A `--text` ring for focus. For hover, the `--hover` overlay on a control and `--raised` under a row.
6. **Is it a surface, a boundary or a label?** The neutral ramp.
7. **None of these?** It is neutral. Colour is not the default.

**Colour is never the sole carrier of meaning.** A tick's height tells sealed, not sealed and broken apart. On a file's line the broken bar runs the full height, only a file that is not sealed or whose seal broke offers `Seal`, and a file gone from disk is struck through.

### Two boundary tokens, because WCAG 1.4.11 asks for two things

A boundary must clear 3:1 only when it is the sole means of identifying a control. A divider between two rows identifies nothing, so `--line` stays subtle and is exempt. A text input's border is the only thing saying a user may type there, so it is `--line-strong`, the token that has to clear the floor. The border of a secondary button and of an empty checkbox takes it too.

### Dark is a palette swap and nothing else

Every role keeps its meaning, and every layout and metric is identical. Copper and red are both lifted so they hold on the dark ground. `--primary` inverts to light on dark, because the filled button is the ink of its theme.

The locked screen has colours of its own, the `--sand-*` tokens, which match the sand simulation. [The interface memory](../MEMORY.md) says why they do not follow the palette.

## Steps

- [x] The palette in both themes, applied through the stylesheet.
- [x] `--accent` reserved for the sealed condition.

## Open threads

- On a repository's row, one step of grey is all that separates the tick of an unreadable file from that of an unsealed one. The accessible name of the ticks says it in words. On a wash, the quieter grey also falls below 3:1. Whether it wants a shape of its own is not settled.
- The palette is checked against the grounds the interface has, which are the page, the raised surface and the two washes. Any new wash reopens every non-text pair, because the washes are what set `--faint`.

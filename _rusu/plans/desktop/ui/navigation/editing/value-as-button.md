# The value as a button

## What & why

A row repeats once per variable, so a control beside the value is multiplied by the length of the file. Revealing and editing are both acts on the value.

Looking at a secret must never count as changing it. With both acts on one element they sit a single press apart, which is where that is easiest to break.

This plan is the value as the row's control. The rest of the row's vocabulary belongs to [row-density.md](row-density.md), and what an edit sends to [draft.md](draft.md). Masking a value again when Seal stops holding the file belongs to [freshness.md](../freshness.md), and coming back to it after unlocking to [file.md](../file.md).

## Approach

### A button and an input

The value is **masked**, **revealed** or being **edited**.

Masked and revealed are one button, which draws the mask or the value. An eye appears beside the mask on hover and on keyboard focus, as a hint that the text is a control. It is decoration, so nothing is lost where hover never happens.

Editing is an input that replaces that button and holds the plaintext. So the element is always either a two-state toggle or a text input.

### The reveal contract

- **State lives in `aria-pressed`**, and not in a label or a glyph.
- **The accessible name says what a press does and to which variable.** It is *Reveal value for DATABASE_URL* when masked and *Edit DATABASE_URL* when revealed. Every row has this control, so a screen-reader user needs the variable to tell them apart.
- **The state is announced** through a live region that names the variable.
- **Revealing is never an edit**, because a revealed value is held outside the [draft](draft.md). It lives in the state of the editor and nowhere else.

The mask has a fixed length, so it says nothing about the value. A press while a reveal is in flight does nothing, and the button stays enabled for the reason in [MEMORY.md](MEMORY.md).

The text of a revealed value can be selected, so the system's own copy reaches it. [MEMORY.md](MEMORY.md) holds why the row offers no copy of its own.

### Hiding a value again

Escape hides a revealed value while its button has focus. It is the conventional dismissal, and it costs no control in the row. A secret on screen can therefore be put away the moment somebody walks over.

This holds for a revealed value only. A value being edited stays in its input until the save lands or the changes are discarded.

### A new view hides every value

A value is held by row id, and a save can change which id names which row. So the editor drops every revealed value when it receives a new view of the file, and every row is masked again. It also drops the answer to a reveal that was asked under the earlier view. Otherwise the secret of one variable is drawn on another, and an edit there saves it into that variable.

## Steps

- [x] The value as the only reveal and edit control of the row, with the reveal contract held in that shape.
- [x] Tests: both directions of "revealing is never an edit", and that Escape hides the value.
- [x] Revealed values, and answers still on their way, dropped when the editor receives a new view. A test holds each of the two.
- [ ] A value drawn in Geist Mono, and in the full text colour once revealed. A later block of `.secret-value` rules in the stylesheet sets the platform's monospace face and mutes it.

## Open threads

No open threads yet.

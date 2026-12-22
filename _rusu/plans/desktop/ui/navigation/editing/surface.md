# The surface

## What & why

A user changes variables in several ways, and every change waits for the save. Until then the screen and the file differ. A change that does not show leaves the user guessing what the save will do. A name the file cannot hold is cheapest to correct while it is typed.

This plan is what each verb does to a row, when a name is refused, and what stands between a change and its save. These plans hold what lies beside it.

- [draft.md](draft.md) holds the pending state and the edit list derived from it.
- [reordering.md](reordering.md) holds moving a row.
- [destructive-save.md](destructive-save.md) holds the confirmation.
- [row-density.md](row-density.md) holds where each verb sits and how each kind of row is drawn.
- [value-as-button.md](value-as-button.md) holds the value's own control.
- [file.md](../file.md) holds the frame around the rows.

## Approach

### The change count

Every verb changes the [draft](draft.md), and nothing reaches disk until save. The footer counts the operations of the edit list. A created row, a removed row, a renamed key, a toggled row and a changed value each count one. A new order counts one, however many rows moved.

### The verbs on a row

- **Rename.** The key becomes an input in place, until that input loses focus.
- **Comment out** and **Uncomment.** The row's disabled state is flipped. Its value stays masked and revealable, because a commented-out variable is still a secret.
- **Delete.** The row stays in the list, marked, until the save. The mark shows what will happen, and its **Undo** is the way back. A created row is simply dropped, because nothing on disk is involved.
- **Duplicate.** A new row appears directly after the source, with its value and disabled state. Its key is a free one derived from the source's ([draft.md](draft.md)). The key is legal on arrival, so a duplicate never starts in an error state.
- **Add variable.** A control at the end of the list appends an empty row.

An unnamed new row is called *not named yet*, or by its number when there are several. Once a key is typed, the row is called by that key. So the inputs of several new rows can be told apart.

### Keys

A created or renamed key is checked as the user types, against the rule for a key in [model.md](model.md). An invalid key marks its input `aria-invalid`, states why on the row, and disables the save. The boundary would refuse the whole list, and pressing save is a poor way to discover that.

A duplicate key is not an error. A notice above the rows names the keys the opened file defines more than once. It says that both lines are kept, because tools disagree about which wins. A duplicate made in the editor is allowed too, and the notice names it once the save has landed.

### The malformed row

A malformed line keeps its place in the list, and its raw text is corrected there.

**Correct** checks the text for the shape `NAME=value`, with an optional `export` and a valid key. On success the row becomes an ordinary variable row, and the save sends the text for the model to parse. On failure the row says that the text still is not a variable and shows the shape one takes. Seal never guesses.

Text typed into the row is not a change until **Correct** accepts it. It does not count in the footer, and a save drops it.

Deleting the row is the only way to remove a line Seal cannot parse. The row itself is the notice, because the user sees the line and can act on it.

### The states around a save

- **All rows marked for deletion.** Every row is struck through and the save is enabled. This is not an empty state, because the file still holds those variables until the save lands.
- **Saving.** The save is disabled until the write returns.
- **Save refused.** The draft survives, except when the refusal locks the application ([file.md](../file.md)).

Every other state of the surface belongs to [file.md](../file.md).

## Steps

- [x] The change count in the footer.
- [x] The row verbs: edit, rename, comment out, delete with undo, duplicate, add.
- [x] Key validation as typed, blocking the save.
- [x] The malformed row with its text input and Correct.
- [x] Tests, with the rule that revealing is not an edit asserted across the verbs.
- [ ] A duplicate that carries a value nobody revealed. The new row starts with an empty value, and nothing says so.
- [ ] Focus moved into the input that Add, Rename and Edit open.

## Open threads

- A rename is unremarkable inside the file and consequential outside it, because nothing that reads the variable knows it moved. Whether the surface should say so wants a real user meeting the case.
- Whether the duplicate-key notice should count a commented-out variable. It does, although no tool reads that line.

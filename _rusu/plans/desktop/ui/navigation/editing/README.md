Part of [the navigation plan](../README.md).

# Intent

## What & why

A variable that Seal cannot change is a variable the user changes in a text editor. For a sealed file that means unsealing it first, which undoes the protection the product exists to provide.

A user stops reaching for the editor only when Seal can express everything the file can express. These guarantees of the product hold for every one of those changes.

- **Byte-exactness**, held by [dotenv.md](../../../dotenv.md). An untouched file round-trips byte-identical. An edited one differs only where the user changed something.
- **Revealing a value is never an edit**, held by [value-as-button.md](value-as-button.md).
- **A save preserves the file's on-disk state**, held by [file-operations.md](../../../file-operations.md).

The concern spans the surface at the file altitude ([file.md](../file.md)), the operations on a managed file ([file-operations.md](../../../file-operations.md)), the boundary ([commands.md](../../../commands.md)) and the line model ([dotenv.md](../../../dotenv.md)). Every verb has to hold in all of these layers.

The concern is done when a user manages environment variables entirely in Seal, and every state the surface can occupy is designed.

## Approach

The vocabulary is create, read, edit, rename, delete, reorder, duplicate, and comment out. It is expressed as a structural edit list against stable row identity. The list is applied to the line model and committed by one deliberate save.

### What becomes a row

An assignment is a row. A commented-out assignment is a **disabled variable** and is a row too. A **malformed line** is a row that shows its raw text and can be corrected. Ordinary comments and blank lines are carried and never drawn, and they keep their positions in the file. [model.md](model.md) holds the rule that tells these apart.

### Identity and order

Every row has a **stable id**, and every edit names its row by that id. [MEMORY.md](MEMORY.md) holds why the id is neither the key nor the position.

Reordering permutes the rows among the positions they already occupy. A comment heading keeps its place, so a reorder can leave it above other variables. [MEMORY.md](MEMORY.md) holds why.

### How an edit crosses the boundary

The interface sends an **edit list** and never the document. A line that no operation names is never re-rendered, so byte-exactness holds by construction. A document sent back whole would need reconciliation logic that stays right on every edit.

### One deliberate save

Every operation changes local state only, and nothing reaches disk until the user saves. On a sealed file every commit is a full unseal, modify and reseal. A batch therefore costs one cycle, however many gestures it holds.

The surface draws every pending change. A row marked for deletion stays visible as marked, and a pending order is the order shown.

### What a destructive save costs

Deleting a row raises no dialog. The save raises one plain confirmation when its batch removes anything. Ceremony sits where the irreversible act is, and [destructive-save.md](destructive-save.md) holds it.

# Plans

- [~] [model.md](model.md) -> the line model: stable row identity, the disabled-variable rule, malformed rows, and an edit list applied byte-exactly
- [~] [boundary.md](boundary.md) -> the edit list that `save` carries, and what opening a file returns
- [~] [draft.md](draft.md) -> the pending state of the editor, and the edit list derived from it at save
- [~] [surface.md](surface.md) -> what each verb does to a row, the check on a name, and the states around a save
- [x] [reordering.md](reordering.md) -> moving a row through the commands in its menu
- [x] [destructive-save.md](destructive-save.md) -> the one confirmation in front of a save that removes variables
- [~] [row-density.md](row-density.md) -> how each kind of row is drawn, on a single line with one menu and one toolbar
- [ ] [bulk-entry.md](bulk-entry.md) -> entering a pasted block of `KEY=value` lines
- [~] [value-as-button.md](value-as-button.md) -> the value itself as the control: one press reveals, a second edits, Escape hides it again

# Cursor

[value-as-button.md](value-as-button.md) is next, because a revealed value can end up in the wrong variable after a save. The open steps of [draft.md](draft.md), [model.md](model.md), [boundary.md](boundary.md), [surface.md](surface.md) and [row-density.md](row-density.md) follow. [bulk-entry.md](bulk-entry.md) starts with research.

# Open threads

- A user can still want to edit a comment or search within a large file. Whether replacing the editor needs either is open.

# Supporting docs

- Before changing which controls the row holds, read [row-density-research.md](_docs/row-density-research.md).

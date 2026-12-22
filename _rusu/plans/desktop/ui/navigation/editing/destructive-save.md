# The destructive save

## What & why

A save that removes a variable destroys a secret that may exist nowhere else. Seal keeps no history and no backup. A user of software with a trash can will reasonably assume one exists.

This plan is the confirmation in front of such a save, when it appears and what it says. The delete verb and its undo belong to [surface.md](surface.md).

## Approach

### The batch decides, not the click

Deleting a row raises no dialog. The save inspects its own batch. When any row is marked for deletion, one confirmation appears before anything is written. Otherwise the save proceeds directly.

One dialog covers however many rows the batch removes. [MEMORY.md](MEMORY.md) holds why it sits at the save, and [ceremony.md](../ceremony.md) holds the rule for every confirmation.

### What it says

The title counts what goes. It reads *Delete this variable?* for one and *Delete 3 variables?* for more.

The body lists what will be removed, so a user can check it against what they meant to do. A variable is listed by the key it has in the file, and a malformed line by its original text. The list stops after eight and states the remainder, so the dialog never outgrows the window.

The body also states that Seal keeps no history and no backup, so the values cannot be recovered.

The dialog is a plain confirm-and-cancel. The typed phrase belongs to [the acknowledgement gate](../../screens.md), which a user meets once.

The confirming control names the outcome, *Delete and save*. The declining one is *Keep editing*.

### When it stays away

A save that only changes values, renames, comments out, reorders or creates raises no confirmation. A created row that is deleted before saving never appears in one, because nothing on disk is involved.

Declining leaves the whole draft intact, deletions included.

## Steps

- [x] The batch inspection and the confirmation it raises.
- [x] The listing with its truncation, and the unrecoverability statement.
- [x] Tests: raised on removal, absent otherwise, declining preserves the draft.

## Open threads

No open threads yet.

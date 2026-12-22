# The draft

## What & why

A user arranges, renames and removes variables freely before saving. The save needs exact operations against the file as it is on disk. Something has to hold the pending state and turn it into those operations without sending more than the user meant.

This plan ends at the edit list. What each verb does on a row belongs to [surface.md](surface.md), what carries the list to Rust to [boundary.md](boundary.md), and how the list is applied to [model.md](model.md).

## Approach

### One pending model for every verb

The editor holds a **draft**, which is the rows as the user has arranged them. It is derived from the opened view, with variables and malformed lines sorted by id into the order of the file. Every verb changes the draft locally, and nothing reaches disk until save.

The edit list is derived from the difference between the draft and the view it started from. It is never accumulated as the user works. So undoing is a change of the draft and not a compensating operation, and a change made and taken back leaves nothing to send.

A reveal stays outside the draft, in the editor's own state. Only the draft feeds the change count and the save. [value-as-button.md](value-as-button.md) holds the rule that revealing is never an edit.

A new view replaces the draft. That happens after every save, because the save returns the reparsed file.

### The order of the edit list

The reorder comes first, then the changes and removals of the variables, then those of the malformed lines, then the inserts.

A changed variable sends one operation each for its key, its value and its disabled state. A removed row sends only its removal.

### The reorder is a permutation

The draft's order is compared with the order of the file. When they differ, one `reorder` operation carries the id of every managed row in its new order. The model refuses a partial list.

- **Rows marked for deletion are part of the permutation,** because they are in the file until the save lands.
- **Created rows are not,** because the file does not hold them. Each is placed by its anchor.
- **The reorder precedes every removal,** so the permutation matches the file it is checked against.

### Where a created row lands

An insert is anchored to the nearest row above it that the file holds and that is not being removed. With no such row it goes to the top. Consecutive new rows share one anchor, and each lands directly after it. So they are sent in reverse, and they come out in the order the user arranged them.

### Keys

A key is checked here against the rule for a plausible key in [model.md](model.md), and each way of failing it has its own message.

The key of a duplicate is the source's with `_COPY` appended, then `_COPY_2` and upward until no row of the draft holds it.

## Steps

- [x] The draft derived from the view, with reveal held outside it.
- [x] The edit list derived by difference, in its fixed order.
- [x] The full permutation, ordered before the removals.
- [x] The anchoring of created rows.
- [x] The check on a key, and the key of a duplicate.
- [x] Tests: the order of the list, the full permutation, and that revealing sends nothing.
- [ ] A corrected malformed row that behaves as a variable from then on. Only its corrected text is sent, so a later change to its key, value or disabled state is lost at the save. Deleted, it is an empty item in the [confirmation](destructive-save.md).
- [ ] A value that counts as changed only when it differs from the one in the file. Opening a value for editing sends it before anything is typed.

## Open threads

No open threads yet.

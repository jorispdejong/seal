# The line model

## What & why

A file is a sequence of lines, and a structural edit moves the lines around it. Inserting or removing one line shifts every line below. Re-rendering a line can change bytes the user never touched. The lines hold secrets, so an edit that lands on the wrong one is unrecoverable.

This plan is the line model and its mutation, in pure Rust with no Tauri and no session. The parsing and quoting of a single line belong to [dotenv.md](../../../dotenv.md), what the command carries to [boundary.md](boundary.md), and what the interface draws to [surface.md](surface.md).

## Approach

### Lines

A file is a sequence of rows, each a line with an id. A line is `Blank`, `Comment`, `Entry` or `Malformed`. The entries, enabled and disabled, and the malformed lines are the **managed** rows.

`Entry` holds an `edited` flag, and rendering returns the untouched original text whenever that flag is clear. **That flag is the byte-exactness guarantee.** Setting a value, key or state to what it already is leaves the flag clear.

`Malformed` keeps its raw text verbatim, and that text can be replaced.

### Identity

Every line gets a `RowId`, an opaque `u32`. Blank lines and comments get one too, so a position can be expressed relative to any line.

An id is unique within one parsed file and is never reused as lines are added and removed. Ids ascend in file order at parse. [MEMORY.md](MEMORY.md) holds why neither the key nor the position is the identity.

### Disabled entries

A line that is a valid assignment once its leading run of `#` and the whitespace after it are stripped is that assignment, with `disabled` set. The number of `#` characters and the amount of whitespace do not matter. So `# FOO=bar`, `#FOO=bar` and `##  FOO=bar` are all `FOO`, disabled.

The remainder goes through the parser of an ordinary line, so both paths accept the same forms. Anything that does not parse as an entry stays a `Comment`. The rule fails towards prose. `# Set DEBUG=true to enable verbose logging` stays a comment, because a key holds no whitespace.

The stripped prefix is not kept. An edited disabled entry renders with exactly one `# ` before the assignment, after any leading whitespace. So `## FOO=bar`, enabled and disabled again, settles at `# FOO=bar`.

### The operations

`apply` takes a list of operations, applies them in order, and returns the ids of the rows it inserted.

- **`SetValue { row, value }`** replaces an entry's value.
- **`SetKey { row, key }`** renames in place. The row keeps its value, position, quoting, `export` prefix, trailing comment and disabled state.
- **`SetDisabled { row, disabled }`** comments an entry out or back in.
- **`Insert { after, key, value, disabled }`** places a new entry directly after the given row, or at the top of the file when `after` is `None`.
- **`Remove { row }`** removes the line entirely.
- **`ReplaceMalformed { row, text }`** parses the text and replaces the malformed row with the resulting entry, which counts as edited. It refuses text that does not parse as one, because a best guess at a malformed secret is how a wrong value reaches a sealed file.
- **`Reorder { rows }`** gives the managed rows in their intended order.

A key is plausible when it is non-empty and holds no whitespace and no `#`.

### Refusals

- **`UnknownRow`** means an operation names an id the file does not hold.
- **`InvalidKey`** means an inserted or renamed key is not plausible.
- **`NotAnEntry`** and **`NotMalformed`** mean the row is of another kind than the operation needs.
- **`StillMalformed`** means the replacement text is not a variable.
- **`IncompleteOrder`** means the order is not exactly the file's managed rows, each once. So a row leaves the file only through `Remove`.

The ids and keys of the whole list are checked before the first operation runs. So an unknown id or an implausible key leaves the parsed file unchanged, and an operation cannot name a row the same list inserts.

The other refusals depend on the state the earlier operations left, and they surface while the list is being applied. They can leave the parsed file partly changed, so the caller applies a list to a copy it can drop ([boundary.md](boundary.md)).

### What reordering moves

The positions occupied by managed rows are collected, and the reordered rows are written back into exactly those positions. Every blank line and ordinary comment stays at its own index. So a comment heading stays where it is when the variables it labels move.

### What byte-exactness means

- A file rendered with no operations applied is byte-identical.
- A file with operations applied differs only at the lines those operations named, plus the positions changed by an insertion, a removal or a reorder.
- An edited entry is rendered from its parts, which are its leading whitespace, the canonical prefix when it is disabled, `export`, the key, the value in its quoting and the trailing comment. Any other spelling is lost, such as spaces around the `=`. So commenting a line out and back can return other bytes than the original.

## Steps

- [x] Row ids, allocated at parse, with id-addressed lookup.
- [x] Disabled entries, with the strict parse that reuses the ordinary parser, and canonical rendering.
- [x] Malformed rows whose text can be replaced, refusing invalid text.
- [x] The operation list, with its ids and keys checked before anything is applied.
- [x] Reordering over managed rows, holding every other line in place and refusing a non-permutation.
- [x] Tests: the round-trip suite, each operation's contract and each refusal.
- [ ] A line ending kept per line. A file that mixes them renders with Windows line endings throughout, so any save changes lines that no operation named.
- [ ] A key that holds an `=` refused. A row renamed to `A=B` is written as `A=B=value`, which reads back as `A`.

## Open threads

- Which characters a key may hold waits for the answer to q-1aef. A commented link such as `# https://example.com/?page=2` reads as a disabled variable.

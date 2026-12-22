# The boundary

## What & why

The rows are drawn in the interface, and the file they come from is held in Rust. The two can disagree, because a view can be older than the file. A key does not settle which row is meant, because a file can define one key twice. Every value that crosses is a secret that has left the session.

This plan is the view an open returns, the edit list `save` carries, and how `reveal` addresses a value. The line model beneath it is [model.md](model.md), the interface above it is [surface.md](surface.md), and the gates every command shares are [commands.md](../../../commands.md).

## Approach

### The view carries rows

Opening an env file returns its path, its variables, its malformed lines and its duplicate keys. The path lets the interface tie the view to the file.

- **A variable** carries its `id`, its key, a fixed mask, whether its value is empty, and whether it is disabled. The value itself never crosses.
- **A malformed line** carries its `id` and its raw text. That text is shown and edited as it stands, so it crosses unmasked.

Variables and malformed lines are separate lists, each in file order. Ids ascend in file order, so sorting both lists by id restores the order of the file.

A duplicate key is one that more than one variable holds. A commented-out variable counts.

### Addressing by id

`reveal` takes a row id. When a file defines a key twice, each of those rows reveals its own value. A reveal by key would give the second row the first row's secret.

`save` takes the edit list, serialized as a union tagged by `kind`. The boundary owns that wire type and converts it to the model's operations. So [the model's crate](../../../dotenv.md) carries no serialization and stays testable in isolation.

Ids hold for one view only. So `save` answers with a fresh view, and [file-operations.md](../../../file-operations.md) holds what a save writes and returns.

### What the boundary refuses

- **`unknownRow`** means the list does not fit the file the session holds, which is the shape a stale view produces. It covers an unknown id, a row of the wrong kind and an incomplete order. A `reveal` of a row that is not a variable gets it too.
- **`invalidKey`** means a created or renamed key is not plausible. The interface checks the key first, so this refusal means the two checks disagree.
- **`stillMalformed`** means a corrected line still is not a variable.

The list is applied to a fresh parse of the held plaintext, and a refusal drops that parse. So a refused list writes nothing.

## Steps

- [x] Variables with an id and a disabled state, and malformed lines beside them.
- [x] `reveal` addressing by row id.
- [x] `save` carrying the edit list.
- [x] The error kinds, and the TypeScript boundary types to match.
- [x] Tests: the view's shape, the duplicate-key reveal, and each refusal.
- [ ] A file with bytes that are not valid UTF-8 kept intact by a save. Those bytes are replaced when the file is read, so a save writes the replacements to disk.

## Open threads

- The view also carries `unparseableLines`, which always equals the number of malformed lines. The interface does not read it.

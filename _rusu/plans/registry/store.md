# The state file

## What & why

The registry has to survive a crash in the middle of a write, two processes writing at once, and a file that another version of Seal wrote. Its content is an index of where every secret file on the machine lives, so it is sensitive although it holds no secret.

This plan holds the shape of the state and how it is loaded and stored. [reconcile.md](reconcile.md) compares the state with the disk.

## Approach

### What is stored, and where

One JSON file, `registry.json`, in the directory the caller supplies. It holds a schema version, a monotonic revision counter, the list of registered repos, and whether the user acknowledged that sealing is irreversible, which [lifecycle.md](../desktop/lifecycle.md) owns. Each repo carries its absolute path, whether it uses a passphrase override, and its managed files. Each managed file carries its path relative to the repo root, its last-known state (sealed, plaintext, missing or unknown), and optionally the identity fingerprint of the file as Seal wrote it. The desktop application records every repo without an override and every file without a fingerprint.

JSON rather than a configuration-oriented format because this is machine-written state that a user reads only when diagnosing something, not a file they hand-author: it round-trips losslessly, imposes no restrictions on top-level shape or absent values, and nobody expects comments in it. One file rather than a file per repo because writes are whole-registry operations and sharding multiplies the concurrency surface without removing it. The state contains **no secrets**, but it is security-relevant in its own right, because it is an index of exactly where every secret file on the machine lives. So its directory and the file itself are owner-only, explicitly rather than by inheriting a default that would leave them world-readable.

An absent file loads as an empty registry. A file that cannot be parsed is an error and never an empty registry.

### Surviving its own future versions

The file carries a version number, and every added field tolerates absence, so an ordinary addition needs no migration. A change that a default cannot absorb gets a migration step, applied **in memory on load** and written back only when there is something else to write. A version-too-new file is readable but never rewritten, so an older Seal can still list the repos of a file a newer one wrote instead of destroying it.

Unknown fields are captured at every level of the file and written back rather than dropped. Two versions of Seal can meet on one machine, and silently discarding fields the running version does not recognize is live data loss. Unknown fields are never rejected outright, since refusing to read a file from the future turns forward-compatibility into a crash.

### Concurrent writers

Every write goes to a temporary file in the same directory, is flushed, and is renamed over the registry. The previous copy is kept beside it as `registry.json.previous`, so a person can recover a corrupt state file. Seal itself never reads that copy.

Atomicity is not sufficient on its own, and this is the part worth stating plainly: two processes that each read the state, change different parts of it, and each write atomically produce a file where the second silently erased the first's change. Atomic replacement prevents a torn file, not a lost update. The registry therefore guards an update with the revision counter. An update reads the state, applies the change of the caller to it, and reads the revision again just before it writes. When the revision moved, it starts over from the new state. After the number of attempts the caller allows, it refuses with a contention error rather than overwriting.

The check and the rename are separate steps, so a write that lands between them is still lost. The counter also protects only a change that is applied to the state the update hands over. This is chosen over file locking deliberately: advisory locks bind only cooperating processes, and they are ignored outright by at least one common file-syncing mechanism that users routinely keep their projects inside.

## Steps

- [x] Define the state shape, the versioning, and the unknown-field passthrough.
- [x] Implement load and store: atomic replacement, owner-only permissions, previous-good copy, and the revision compare-and-retry.
- [x] Unit tests: a file without the later fields, a file from a future version, unknown-field round-trip, a competing write inside an update, and permission assertions.

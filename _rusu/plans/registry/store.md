# The state file

## What & why

The registry has to survive a crash in the middle of a write, two processes writing at once, and a file that another version of Seal wrote. Its content is an index of where every secret file on the machine lives, so it is sensitive although it holds no secret.

This plan holds the shape of the state and how it is loaded and stored. [reconcile.md](reconcile.md) compares the state with the disk.

## Approach

### What is stored, and where

The state is one JSON file, `registry.json`, in the directory the caller supplies. So a test can point it at a temporary directory.

- **The root** holds a schema version, a revision counter that only rises, the list of registered repositories, and whether the user acknowledged that sealing is irreversible. [lifecycle.md](../desktop/lifecycle.md) owns that acknowledgement.
- **A repository** holds its absolute path, whether it uses a passphrase override, and its managed files.
- **A managed file** holds its path relative to the repository, its last-known state, and optionally a fingerprint. The state is sealed, plaintext, missing or unknown. The fingerprint is the identity the sealed file had when it was recorded, with every field that [replace.md](../engine/replace.md) names.

[lifecycle.md](../desktop/lifecycle.md) holds which of these the desktop application fills in.

The format is JSON because a machine writes this state, and a person reads it only to diagnose something. JSON round-trips losslessly and restricts neither the top-level shape nor absent values. The state is one file because every write covers the whole registry. A file per repository would multiply the places where writers collide and remove none.

The directory and the file are owner-only. Each write sets this explicitly, because an inherited default could leave them readable by every user of the machine.

An absent file loads as an empty registry. A file that cannot be parsed is an error and never an empty registry. A file without a schema version counts as one that cannot be parsed.

### Surviving other versions of Seal

Two versions of Seal can meet on one machine, so a file can come from an older or a newer one.

- **An older file** loads as it is, because every field added to the shape tolerates absence. A managed file without a last-known state reads as unknown. A change that a default cannot absorb gets a migration step. The step runs in memory on load, and its result reaches the disk with the next write.
- **A newer file** is readable and never rewritten. An older Seal can still list its repositories. An update of the file is refused, and so is storing the state that was loaded from it. The file is readable only while the newer shape adds fields. A last-known state that this version does not know makes the whole file an error.
- **An unknown field** on the root, a repository or a managed file is kept and written back. Dropping it would lose the data of the other version, and rejecting it would make the file unreadable. A fingerprint keeps only its own fields.

### Concurrent writers

Every write goes to a temporary file in the same directory, is flushed, and is renamed over the registry. The directory is flushed after the rename. The previous copy is kept beside it as `registry.json.previous`, so a person can recover a corrupt state file. Seal itself never reads that copy.

Atomic replacement protects against a torn file and not against a lost update. Two processes can each read the state, change different parts of it and write atomically. The second write then erases the change of the first. So the revision counter guards an update. An update reads the state, applies the change of the caller to it, raises the revision, and reads the stored revision again just before it writes. When the stored revision moved, it starts over from the new state. After the number of attempts the caller allows, which is at least one, it refuses with a contention error.

The guard has these limits.

- The check and the rename are separate steps, so a write that lands between them is still lost.
- All writers share one name for the temporary file, so two writes that overlap in that gap can also mix their content.
- The counter protects only a change that is applied to the state the update hands over.
- A state can also be stored directly, outside an update. That checks neither the revision nor the version of the file on disk, so a caller that shares the registry uses an update.

The guard is a counter and not a file lock. Advisory locks bind only cooperating processes. Users also keep projects inside synced folders, and at least one common syncing mechanism ignores such locks outright.

## Steps

- [x] Define the state shape, the versioning, and the unknown-field passthrough.
- [x] Implement load and store: atomic replacement, owner-only permissions, previous-good copy, and the revision compare-and-retry.
- [x] Unit tests: a file without the later fields, a file from a future version, unknown-field round-trip, a competing write inside an update, and permission assertions.

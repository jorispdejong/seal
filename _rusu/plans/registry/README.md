# Intent

## What & why

Seal manages the secret files of many repositories, and each file stays at its own path in its own repository. So the files themselves do not say which repositories belong to Seal, which of their files are managed, or what state a file was last in. A file can also change behind Seal at any moment, so what was recorded about it can be false.

## Approach

The registry is a Rust library that holds this state across repositories. It is independent of Tauri, so it is tested without a running application.

- **The state is one file without secrets.** It records the registered repositories, their managed files and the state each file was last known to be in.
- **The record is a claim and the disk is the truth.** The registry compares the two and reports every difference.
- **The scan proposes and the user decides.** It names the likely secret files of a folder, and only a confirmed one becomes managed.

The desktop application is its consumer. The passphrases belong to [its session](../desktop/session.md). Cryptography and file replacement belong to [the engine](../engine/README.md).

# Plans

- [x] [store.md](store.md) -> the state file: its shape, its versions, its permissions and concurrent writers
- [~] [reconcile.md](reconcile.md) -> comparing the recorded state of each managed file with the disk
- [x] [scan.md](scan.md) -> the directories the scan skips and the classification of a file by its name

# Cursor

Next is the open step of [reconcile.md](reconcile.md).

# Open threads

- Whether the fingerprint of a file and writing a result back stay in the library waits for the answer to q-7ec1. The desktop application uses neither.

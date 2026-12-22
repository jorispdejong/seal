# Intent

## What & why

Seal manages the secret files of many repositories, and each file stays at its own path in its own repository. So the files themselves do not say which repositories belong to Seal, which of their files are managed, or what state a file was last in. A file can also change behind Seal at any moment, so a stored answer to the last question can be false.

## Approach

The registry is a Rust library that holds this state across repositories. It has no dependency on Tauri and no path resolution of its own. Its caller supplies the directory it stores state in, so the library is testable against a temporary directory.

- **The state is one file without secrets.** It records the registered repositories, their managed files, the last-known state of each file, and whether a repository uses a passphrase override.
- **The record is a claim and the disk is the truth.** The registry compares the two and reports every difference.
- **The scan proposes and the user decides.** It names the likely secret files of a folder, and only a confirmed one becomes managed.

The desktop application is its consumer. [The command-line tool](../cli/README.md) resolves a file without reading the registry. Cryptography and file replacement belong to [the engine](../engine/README.md). The registry records that a repository has an override, and its consumer collects and applies the passphrases.

# Plans

- [x] [store.md](store.md) -> the state file: its shape, its versions, its permissions and concurrent writers
- [~] [reconcile.md](reconcile.md) -> comparing the recorded state of each managed file with the disk
- [x] [scan.md](scan.md) -> finding the candidate secret files of a folder and classifying their names

# Cursor

[reconcile.md](reconcile.md) holds the one open step, which is a missing file that is back on disk.

# Open threads

No open threads yet.

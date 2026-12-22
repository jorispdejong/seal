# Intent

## What & why

A secret file in a repository has to be unreadable at rest and still be the same file at the same path. Changing a file in place is where a secret is most easily lost or exposed. A crash halfway leaves a broken file. A careless replacement makes a private file readable to everyone. A second seal hides the content under two layers.

The password exists only in the user's head, and a lost password is a lost secret. A person who types a correct password and reads that it is wrong believes the secret is gone. A damaged file reported as a wrong password misleads the person in the same way.

The desktop application and the command-line tool both act on these files, in separate processes. Two implementations of the same act drift apart. Two processes on one file can undo each other.

## Approach

The engine is a standalone Rust library. It is independent of Tauri, of the registry and of any interface, so its behavior is testable without a runtime. Every other part of Seal is a consumer of it.

Given a path and passphrases, it can classify a file, seal it, and unseal it to a sink of the caller. It can also verify a passphrase, rewrite the file from memory, and release it to plaintext. Given a set of paths, it re-seals them under a new passphrase.

- **A sealed file is a standard age file.** The password and stock age tooling recover it when Seal itself is gone.
- **Reading never writes plaintext to disk.** Unsealing leaves the sealed file as it is and hands the plaintext to the caller. Writing plaintext to a managed path is a separate operation with its own name.
- **A write is whole or absent.** The path holds the complete old file or the complete new one at every instant. The replacement keeps the permissions and extended attributes of the original.
- **One lock spans a whole operation on a file.** It covers the check of the file's state and the write that rests on it.
- **The caller resolves the passphrase.** The engine accepts several candidates, because a repository can override the master password. It stores none of them.
- **An error tells the user what happened.** A wrong passphrase and a damaged file are distinct errors. No error carries secret material.

The engine reports the identity of each file it writes. [The registry](../registry/README.md) can hold that identity, and it finds a sealed file that something else overwrote. The unlocked session belongs to [the session of the desktop application](../desktop/session.md), and the prompt in a terminal belongs to [the command-line tool](../cli/README.md).

# Plans

- [x] [format.md](format.md) -> the sealed-file format, classification, and the age binding
- [x] [replace.md](replace.md) -> atomic file replacement that preserves the identity of the file
- [x] [lock.md](lock.md) -> the advisory lock that keeps two operations off one path
- [~] [operations.md](operations.md) -> the operations on one file, their guards, the candidate passphrases and the error taxonomy
- [x] [reseal.md](reseal.md) -> changing the passphrase of many files in a run that can be interrupted and repeated

# Cursor

[operations.md](operations.md) holds the open steps. The exercise of the real engine comes last, because it covers what the others change.

# Open threads

- Locking plaintext buffers into memory would keep them out of swap. The threat model leaves swap to full-disk encryption. Whether locking is cheap and reliable across platforms is unknown.

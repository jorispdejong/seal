# Reconciliation

## What & why

The recorded state of a managed file is what Seal last observed. What matters is what is on disk now, and the two drift apart in ordinary use. Files are deleted, moved, sealed with stock tooling, restored from a backup in the wrong state, or overwritten by a program that had them open. The divergence that costs the user something is a sealed file that became plaintext. The secret then sits in the clear in a repository, and nothing else tells them.

This plan holds how a divergence is found and reported. [store.md](store.md) holds the record it starts from. [freshness.md](../desktop/ui/navigation/freshness.md) holds when the application reconciles.

## Approach

### Comparing the record with the disk

Reconciliation takes the recorded state, classifies every managed file on disk again, and returns the differences with the number of files it checked. It changes neither the record nor a file.

Each divergence is reported with the recorded and the observed state.

- **Became plaintext.** A file recorded as sealed or unknown is readable. This is the only divergence that demands attention.
- **Became sealed.** A file recorded as plaintext or unknown is sealed.
- **Missing.** Nothing is at the path. It is reported until the record itself says missing.
- **Unreadable.** The file could not be classified, so the observed state is unknown. It is reported whatever the record says.

A file recorded as sealed that is now plaintext is the editor overwrite that [lifecycle.md](../desktop/lifecycle.md) describes. The classification alone detects it. When the record of that file holds a fingerprint, the finding also says whether any part of it changed. A fingerprint that cannot be read again counts as changed.

Reconciliation never seals a file again by itself, because an editor that still holds the plaintext open would overwrite it a second time.

### Writing a result back

The library can write a result back into a state. Each divergence replaces the recorded state with the observed one, and a file observed as sealed also gets its current fingerprint. The divergence that demands attention is always skipped, so an exposed secret is never quietly recorded as normal.

The desktop application only reads the findings, as [file-operations.md](../desktop/file-operations.md) says.

### Identity is the path

A managed file is identified by its path within its repository. The inode is part of the fingerprint and is never the key. Many editors, and in-place stream editing from a shell, replace a file on an ordinary save and so give it a new inode. It is still the same file to the user. A file that disappears from its path is reported as missing, and is not searched for elsewhere.

## Steps

- [x] Implement reconciliation against disk, returning a structured difference including the sealed-became-plaintext alert.
- [x] Unit tests: an overwritten, a missing and an externally sealed file.
- [x] Write a result back into a state, with a test that the divergence that demands attention is skipped.
- [ ] Report a file recorded as missing that is back on disk. Reconciliation finds no divergence there, so the file keeps reading as missing.

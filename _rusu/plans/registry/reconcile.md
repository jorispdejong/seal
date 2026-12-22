# Reconciliation

## What & why

The recorded state of a managed file is what Seal last observed. What matters is what is on disk now, and the two diverge in ordinary use. The divergence that costs the user something is a sealed file that became plaintext, because nothing else tells them.

This plan holds how a divergence is found and reported. [store.md](store.md) holds the record it starts from.

## Approach

### The recorded state is a claim, not the truth

The registry never trusts its own record of a file's state. Files are deleted, moved, renamed, sealed with stock tooling outside the app, restored from a backup in the wrong state, or silently overwritten by a program that had them open. Reconciliation is therefore a first-class operation rather than a repair path: given the recorded state it re-classifies every managed file and returns the differences as a structured result the UI presents and the user acts on.

Each divergence is reported with the recorded and the observed state.

- **Became plaintext.** A file recorded as sealed or unknown is readable. This is the only divergence that demands attention.
- **Became sealed.** A file recorded as plaintext or unknown is sealed.
- **Missing.** Nothing is at the path. It is reported until the record itself says missing.
- **Unreadable.** The file could not be classified. The observed state is unknown, whatever the record says.

The divergence that matters most is a file recorded as sealed that is now plaintext. This is the editor overwrite that [lifecycle.md](../desktop/lifecycle.md) reproduces: a program holding a managed file open when it is sealed overwrites the sealed file with plaintext on its next save, with no error and no conflict, because it is writing a buffer read before the seal. It is not an exotic case, because replacing a file rather than writing it in place is the default in many common editors and in ordinary in-place stream editing from a shell. A file found in this state is surfaced as an alert demanding attention, never quietly re-recorded, because the user's secret is now sitting in the clear in a repository.

The classification detects the divergence. When the record holds a fingerprint, the finding also says whether any part of it changed.

Reconciliation never seals a file again by itself, because an editor that still holds the plaintext open would overwrite it a second time. The user seals it from the row that reports it.

The library can write the benign divergences of a result back into a state. It always skips the one that demands attention. The desktop application reads the findings and leaves the record as it is.

When the application reconciles, and why it uses no filesystem watch, is in [freshness.md](../desktop/ui/navigation/freshness.md).

### Identity is the path

A managed file is identified by its path within its repo, and reconciliation is what keeps that honest. Inode-style identity is part of the fingerprint and is never the key: the tools users edit these files with routinely and legitimately give a file a new inode on an ordinary save, so treating that as "a different file" would be wrong far more often than right. A file that disappears from its path is reported as missing rather than hunted for.

## Steps

- [x] Implement reconciliation against disk, returning a structured difference including the sealed-became-plaintext alert.
- [x] Unit tests: an overwritten, a missing and an externally sealed file.
- [ ] Report a file recorded as missing that is back on disk. Reconciliation finds no divergence there, so the file keeps reading as missing.

# Into and out of management

## What & why

Sealing the wrong file breaks a build, and forgetting a sealed one leaves a file that nobody remembers how to open. A user also seals a first file without knowing that a forgotten password loses it for good, or that sealing cannot reach copies that already exist.

An editor adds a hazard of its own. It reads a file and closes it, Seal seals the file, and the user presses save. The editor then writes its in-memory buffer back, and the secret is in the clear on disk again.

This plan is the commands that move a file or a repository into and out of management, the acknowledgement before the first seal, and what can honestly be said about a file an editor may hold. The screens that drive these belong to [ui/](ui/README.md), and the operations on a file that is already managed to [file-operations.md](file-operations.md).

## Approach

### Bringing a repository under management

A repository enters by pointing at a folder. Seal scans it and proposes the likely secret files, and the files the user confirms become that repository's managed files. [scan.md](../registry/scan.md) holds how a file is classified, [scan-shape.md](ui/repo-layer/scan-shape.md) what the scan returns, and [adopting.md](ui/repo-layer/adopting.md) how the user selects.

Confirming refuses a root that is not a directory, and any path that is absolute or climbs out of the root. Each added file is recorded in the state it is found in on disk. One that cannot be read is recorded as missing. A repository is recorded without a passphrase override, and a file without a fingerprint.

Pointing Seal at a folder that is already registered merges into it. Files already managed keep their recorded state, and only new paths are added.

Adding files never seals anything. Sealing stays an explicit separate action, so pointing Seal at a folder can never encrypt a file the user did not choose.

### Removing a file from management

Removal takes the file out of the registry and, when the file is sealed, unseals it in place. The repository then keeps a working file. Left sealed, it would be an unreadable file that nothing has a record of. The plaintext is written by the release operation of [the engine](../engine/operations.md).

The command also takes the alternative, which drops the record and leaves the file sealed. A user can want to stop tracking a file without decrypting it. The caller must name which of the two it wants, so nothing decrypts by default. The interface only ever asks to unseal in place.

Removing the last file of a repository removes the repository's record too.

### The acknowledgement before the first seal

The user acknowledges the two absolute limits of the [root intent](../README.md) before anything is sealed, because no later action can undo either.

- **A forgotten password means the sealed data is gone permanently.**
- **Sealing cannot reach backwards,** so a credential that was exposed must be rotated.

The commands that seal and save refuse until the acknowledgement is recorded. Unsealing and releasing go ahead without it. A warning the interface only displays can be forgotten by a bug or a second frontend, and a refusal cannot.

The user acknowledges once per registry, and the record survives restarts. It is a fact about the installation, so it sits on the registry root. A registry without the record counts as not acknowledged.

### A file an editor may hold

**Seal does not claim to know whether a file is open somewhere.** Modern editors read a file into memory and close it at once, so an editor with many files open in tabs holds no descriptor on any of them. A check built on held descriptors would report "safe" at every moment of the overwrite. That turns an unknown into a false assurance.

**Detection after the fact is the safety net.** [Reconciliation](../registry/reconcile.md) finds a sealed file that became plaintext, and the interface raises it as an insistent alert.

**Recency is the one honest signal beforehand.** `seal_warning` compares the file's modification time with the moment of asking, and reports the gap when it is under 120 seconds. It never refuses.

**The interface does not ask that question.** [ceremony.md](ui/navigation/ceremony.md) holds why sealing proceeds without stopping.

## Steps

- [x] Record the acknowledgement in the registry state.
- [x] Implement the add, from the scan and its candidates to a confirmed selection merged into the registry.
- [x] Implement removal from management, in both the unseal-in-place and the leave-sealed form.
- [x] Implement the recency report and the acknowledgement gate on sealing.
- [x] Test that a fresh registry gains a repository through the add, and that adding twice merges.
- [x] Test that a removed file gets its plaintext back, that sealing refuses until acknowledged, and that a recently modified file is reported.

## Open threads

- Whether making a file readable warns when git tracks its path waits for the answer to q-53e5.
- Whether 120 seconds is a meaningful recency threshold. It wants a value judged against real editing behaviour.

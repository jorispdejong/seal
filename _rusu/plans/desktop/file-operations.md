# The operations on a managed file

## What & why

Opening, revealing, editing, sealing and unsealing a file each end in a value on screen or a changed file on disk. A value that crosses into the webview cannot be taken back. A file that is written wrongly, or whose state is recorded wrongly, leaves a secret readable or raises an alarm over the user's own choice.

This plan is what each operation does to the file, what it returns, and the state it records. Which commands exist, how they run and what their errors carry belong to [commands.md](commands.md). The wire shape of the view and of the edit list belongs to [boundary.md](ui/navigation/editing/boundary.md), and bringing a file into and out of management to [lifecycle.md](lifecycle.md).

## Approach

### Opening and revealing

**Only env files are editable, and the shape of the open result says so.** Opening a managed file returns either an editable env view or an opaque one. The opaque view carries only the path and the length of the plaintext. The name of the file decides which of the two it is, and its contents never do. An `.envrc` is opaque despite its name, because it is a shell script. [MEMORY.md](MEMORY.md) holds why the contents cannot decide. Reveal and save both refuse anything that is not an editable env file, so the rule does not rest on the interface.

**Opening an env file returns its structure.** The plaintext and its values stay in the session in Rust. [boundary.md](ui/navigation/editing/boundary.md) holds what the view carries, and the one content that crosses in it without being asked for.

**Opening reads the file as it is, so a managed file that is readable on disk opens too.** Open classifies the file first. A sealed file is unsealed into memory, and a readable one is read as it stands. From there both are treated the same. The session holds the plaintext, the view is masked, and the file on disk stays exactly as it was found.

**A value crosses only when asked for, and one at a time.** Reveal takes a single row and returns the bytes of its value. [boundary.md](ui/navigation/editing/boundary.md) holds how the row is named. Reveal reads only from plaintext the session already holds, so it fails on a file that is not open and never unseals one silently. The interface therefore gets nothing from a file the user has not opened, and only the values the user asked to see.

Hosted platforms with this kind of editor make their most sensitive values permanently unreadable once written. That is right for a service that stores a secret on someone's behalf. Seal edits a file the user owns, and a value that cannot be read back can only be overwritten blind. So every value can be revealed.

Revealed bytes are returned as a raw response, which keeps the value out of the JSON serialisation path.

### Saving

**A save sends back an edit list, never the file.** The plaintext held in Rust is edited through the lossless env model and written from memory, so the whole secret never makes the round trip. So a save fails on a file that is not open, as a reveal does. The list is applied all or nothing, because a partly applied edit on a sealed file is the failure with no recovery. [model.md](ui/navigation/editing/model.md) holds the operations, and [boundary.md](ui/navigation/editing/boundary.md) what makes a list refused.

**A save preserves the state it found.** It classifies the file before writing. A sealed file is sealed again under the passphrase of the session. A readable one is written back readable through the engine's plaintext writer. The recorded state follows what actually happened. Sealing on every save would silently reverse a deliberate unseal, which turns an edit into a state change the user never asked for.

**A save returns the reparsed view,** because the row ids of a view hold for that view only. The state after the save is then authoritative in one round trip. The session holds the plaintext that was written.

### Sealing and unsealing

**Sealing and unsealing are symmetric.** `unseal_file` restores the plaintext of the file at its own path, keeps the registry entry, and records the observed state as plaintext. Ending management is another act, the release of [lifecycle.md](lifecycle.md). Sealing and unsealing both close any plaintext the session holds for the file, so no held copy outlives the state change. Either one succeeds on a file that is already in the state it asks for, and records that state.

**The acknowledgement gates sealing and saving,** as [lifecycle.md](lifecycle.md) says.

**An operation over many files reports per file, and never aborts on the first failure.** Sealing or unsealing a chosen set and releasing a whole repository each run every member through the same path as a single file. So every check on a single file holds for every member. They return one outcome per path, which says whether it succeeded and, if not, which error kind stopped it. A failure on one member never prevents the members after it from being attempted.

The outcome carries a path and an error kind only, so it satisfies the secret-free rule of [commands.md](commands.md) by construction. The loop runs in Rust. A loop in the interface would move the gates to the caller, where a bug or a second frontend could skip them. Releasing a repository that Seal does not manage is refused as a whole.

### The overview

**The overview reports each file as the disk has it.** The cross-repository view reconciles every managed file against the disk as it is built, and reports the state that the reconciliation observed. So a file that was deleted, sealed or unsealed outside Seal reads as it actually is. The recorded state is the fallback for a file on which the reconciliation reports nothing. Building the view leaves the record as it is.

The exposure alert is a separate flag on top of that. "Recorded sealed, found readable" is another claim than the state itself, and it is the one case the registry deliberately refuses to absorb.

**Re-observation re-reads the registry from disk.** It returns a fresh overview, with whether a named file is still held. That is how the interface learns that a repository was added elsewhere or that an open file expired. It refuses while the session is locked.

## Steps

- [x] Enforce the boundary rule in the shape of the commands, with masked structure on open, raw bytes on the reveal of one row, and an edit list on save.
- [x] Test against a real engine and registry.

## Open threads

- Which folders the interface may name waits for the answer to q-1612. A scan and a manage accept any existing folder.
- Whether reveal should be rate-limited or bounded in number, so a compromised interface cannot walk a whole file one value at a time. The key derivation is paid once per file, on opening it, so it does not slow such a walk.

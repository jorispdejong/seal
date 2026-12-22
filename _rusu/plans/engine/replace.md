# Atomic replacement

## What & why

Sealing and unsealing change a file's bytes at its own path. A write in place that stops halfway leaves neither the old file nor the new one. For a sealed file that is a lost secret.

A rename is atomic and installs a new inode. Everything that belongs to the old inode goes with it, such as its permissions and extended attributes. A private file can then come out readable to everyone.

This plan holds the replacement of a file's contents, whatever those contents are. Whether the file should be replaced at all is the caller's decision. [operations.md](operations.md) makes it, and [lock.md](lock.md) keeps other writers away.

## Approach

The operation takes a target path, a streaming write and a durability setting. It returns the observed identity of the resulting file, which is its device, inode, size and modification time. A consumer that keeps the identity can later tell that something else changed or replaced the file.

### The sequence

1. Refuse the target when it is a symbolic link. The target has to exist, and an absent one fails here.
2. Capture its mode and extended attributes.
3. Create a temporary file in the target's own directory, named `.<name>.seal.tmp.<random>`. It is opened exclusively at mode `0600`. Another name is tried when one is taken, up to 64 times.
4. Stream the content into it.
5. Restore the captured mode and extended attributes onto it.
6. Flush it to durable storage.
7. Rename it over the target.
8. Sync the containing directory, so the rename itself is durable.
9. Read back the identity.

A guard removes the temporary file on every early return and while unwinding from a panic. It is released once the rename has committed.

### The crash contract

- **The target holds the complete old file or the complete new one at every instant.** Under full durability the old contents go only after the replacement is on durable storage.
- **A failure up to and including the rename leaves the target intact.** A failure after the rename keeps the new contents.
- **A crash leaves at most a temporary file.** It is inert and can be removed.
- **Unwinding stays enabled in every build profile.** A build that aborts on panic would leave a temporary file with partly written content.

### Durability

Durability is an explicit parameter without a default, so a new caller has to choose. Full durability flushes the file and syncs its directory. It uses the full flush of macOS and falls back to an ordinary sync where that is unsupported. The other setting skips both the flush and the directory sync.

### Symbolic links

A symbolic link is refused before anything is written, as an error of its own. Renaming replaces the path, so the link would be destroyed and the real secret left unprotected at its destination. A caller that wants the destination replaced names the destination.

### Errors

An error names the step that failed and the path it failed on. The step decides what a caller does next. A rename that never committed and a commit that could not be inspected afterwards call for opposite recoveries.

### The seam

Every step that touches the filesystem goes through one interface. The real implementation sits behind it, and a fault-injecting one wraps the real one and fails at a named step. That makes each part of the crash contract testable. The content write fails through the caller's own closure, and reading back the identity always passes through.

The captured metadata is an opaque value of the platform. An implementation for a platform without modes or extended attributes then changes no caller.

### Limits

- **The sequence alone is not safe for concurrent use.** Metadata is captured by path, and content is written to a separate handle. A target replaced between those moments has the old file's mode applied to the new content. The caller holds [the lock](lock.md) across its own check and this sequence.
- **Ownership, access control lists and creation time do not survive.** Restoring the ownership of a file the user does not own takes elevated privileges, and Seal runs without them.
- **An extended attribute the platform rejects fails the replacement.** Dropping a security-relevant label while reporting success would be worse. A filesystem without extended attributes is accepted, on the capture and on the restore.
- **A failed cleanup is not reported.** The error names the earlier failure, and the temporary file stays behind. The target is untouched.
- **A process that holds the old file open keeps reading it.** The old inode lives until the last descriptor on it closes. Replacement governs later opens.

### What the tests hold

A failure is injected at every step up to and including the rename. Each case asserts that the target keeps its contents and mode, and that no debris remains. The mode tests use modes the temporary file does not share, because a test on `0600` alone passes with the restore removed. The durability tests assert which flush and sync the replacement requests, because the effect on the medium cannot be observed.

## Steps

- [x] Define the seam with its real and its fault-injecting implementation.
- [x] Implement the sequence and the guard on the temporary file.
- [x] Test identity, metadata, the sibling file on the target's filesystem, both durability settings and the refusal of a link.
- [x] Test a failure at each step, a panicking writer and a cleanup that fails.

## Open threads

- Windows needs a second implementation of the seam. `ReplaceFileW` or `MoveFileExW` does the replacing there, and it has no directory sync, mode or extended attributes.
- Surfacing a leaked temporary file needs an error that holds a second failure without obscuring the first.
- Refusing on any rejected extended attribute may prove too strict for files with attributes in the system namespace. The replacement could then go on and report which attributes it dropped.
- `RENAME_SWAP` on macOS would retain the original inode for a rollback window. The plain rename is correct without it.

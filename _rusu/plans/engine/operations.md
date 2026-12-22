# The single-file operations

## What & why

The command-line tool and the desktop application act on files whose state can differ from what they believe. A file can be sealed already, be replaced from outside, or sit under another passphrase than expected. An operation that trusts its caller turns each of those surprises into a lost or exposed secret.

This plan holds the public operations on one file, their guards, how passphrases cross the boundary, and the errors a consumer matches on. They compose [format.md](format.md) and [replace.md](replace.md), under the lock of [lock.md](lock.md). [reseal.md](reseal.md) holds the run over many files. The caller collects the passphrase from the user and decides which one applies, because [the registry](../registry/README.md) owns the overrides.

## Approach

### Guards hold because the lock spans the operation

Every operation except classify acquires the lock before it opens the file, and holds it to the end. An operation that reads the file classifies on the same open handle it goes on to read, and rewinds that handle in between. So the check and the write are one act to every other operation of Seal. The lock is advisory, so a program outside Seal can still change the file in that time.

An operation on an absent path takes the lock, reports the path as absent, and leaves the lock file behind.

### The operations

- **Classify** reports a path as sealed or plaintext. It takes no lock and no passphrase.
- **Seal** refuses a file that is already sealed. It streams the content through the format writer into the atomic replacement. So it keeps the permissions and extended attributes of the file and holds the crash contract of [replace.md](replace.md). It returns the identity of the resulting file.
- **Unseal to a sink** refuses a file that is not sealed. It streams the plaintext to a sink the caller supplies, and the file at the path stays sealed.
- **Verify** is an unseal to a sink that discards. It costs a full derivation and tells the caller only which candidate matched.
- **Release to plaintext** unseals a file into memory and writes the result over the path through the same atomic replacement, under one lock. It refuses a file that is not sealed. A passphrase that does not open the file leaves the file as it is.
- **Re-seal from memory** seals bytes held in memory over the path. It refuses a file that is not sealed, so a save cannot seal a file the user deliberately made readable.
- **Write plaintext** writes bytes held in memory over the path. It refuses a file that is sealed, so it can never overwrite a secret. It saves a file the user chose to keep readable.

Every operation that writes requests full durability from the replacement.

Only release to plaintext and write plaintext put plaintext at a managed path, and their names say so. A user who only looks at a secret leaves it sealed in the repository.

Classifying and unsealing to a sink follow a symbolic link, because they replace nothing. Every operation that writes refuses one, as [replace.md](replace.md) says.

Re-seal from memory and write plaintext use the same lock and the same replacement. Their guards are opposites. So a caller that is wrong about the state of a file gets a refusal, and the state of the file never changes as a side effect of a save.

### Candidate passphrases

The operations that open a file take an ordered list of candidates. Unsealing to a sink and verifying report the index of the one that matched. A repository can override the master passphrase, so a user can type a correct passphrase that belongs to another file. The index lets the caller say which one fits, instead of reporting a correct passphrase as wrong. Callers keep the list short, because each candidate costs a full derivation.

Passphrases cross the boundary as a protected string type that is wiped when dropped. Plaintext reaches the caller only through the sink, and wiping what the sink collected is the caller's part.

### Errors

An error names a path and one condition a user experiences.

- The file is already sealed, or is not sealed.
- The path is absent.
- The file is busy. The error names the lock file.
- No candidate passphrase opened the file.
- The file is damaged.
- The file carries an unacceptable work factor.
- The path is a symbolic link.
- Input or output failed. The error names the path it failed on.

A failure of input or output carries the underlying IO error. Its message never repeats the text of that error, and the replacement step it came from is dropped. A work factor that sealing refuses surfaces as this failure too, because the replacement reports every failure of its writer as IO. A failure of the age library is always mapped to one of these conditions.

No error value can carry secret material, and the test build enforces it. A check matches every variant and passes each payload through a marker trait. Only a path and an IO error implement that trait. So a variant that carries free-form text fails to compile, and whoever adds it must justify the payload.

The check lives inside the crate deliberately. The enum is non-exhaustive for external consumers, so a match in a separate test crate needs a wildcard arm. That arm would silently absorb the very variant the check exists to catch.

The IO error is the one payload that can hold text. It is an error of the operating system, an error of the caller's sink, or a message of the engine that holds neither content nor passphrase. A test asserts that real error messages contain neither the passphrase nor any line of the file's content.

## Steps

- [x] Define the errors and the public signatures, with a list of candidates and the observed identity a seal returns.
- [x] Implement the operations over the format and the replacement, holding the lock so each guard holds.
- [x] Test the guards of seal and unseal, the reported candidate, and an operation on a locked file.
- [x] Assert that no error value carries plaintext or passphrase material, by structure as well as by test.
- [ ] Test that re-seal from memory refuses a plaintext file.
- [ ] Wipe the plaintext that releasing holds in memory.
- [ ] Report a refused work factor on sealing as an unacceptable work factor.
- [ ] Exercise the real engine against a realistic tree of env files. It covers the happy path, large files, a corrupted sealed file, a file sealed under another passphrase than expected, wrong passphrases, and concurrent operations on one file from two processes.

## Open threads

- Full durability on write plaintext and release to plaintext has a cost. Forcing plaintext to the medium makes a secret harder to erase. Without the flush, a power loss can lose the only copy, because the rename has already replaced the old file. The choice waits for the answer to q-a0db.
- Writing plaintext to a path that git tracks puts a secret within reach of the next commit. The engine knows nothing of git, so a warning belongs to [the desktop application](../desktop/lifecycle.md). Whether Seal looks at git at all waits for the answer to q-53e5.

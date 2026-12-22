# Memory

## Dropping a file lock unlocks explicitly before the descriptor closes

`Drop for FileLock` calls `flock(fd, LOCK_UN)` and then lets the `File` close. **Why:** the kernel releases an `flock` on the last close, and that release is not ordered before an acquisition that follows at once. Without the explicit unlock, acquire, drop, acquire on one path intermittently reports `Busy`. It shows only under parallel load, within a few rounds, and passes in isolation. **Mistake it prevents:** simplifying the `Drop` body because closing a `File` obviously releases its lock.

## The lock file is never deleted

Releasing a lock leaves its hidden file in place. **Why:** the lock lives on the open file and not on the name. Deleting the file lets another process create a new one at the same path and lock that inode, so two writers proceed at once. Deleting it after closing leaves the same window. **Mistake it prevents:** removing the empty file to keep the directory tidy, which silently breaks mutual exclusion.

## The scrypt work factor is never left to the age library

Sealing always calls `age::scrypt::Recipient::set_work_factor`. **Why:** the default of the library is calibrated at runtime to about one second. It varies with the machine, its load and the build profile, so a slow or busy machine would write weakly sealed files. **Mistake it prevents:** dropping the call as redundant, or switching to `Encryptor::with_user_passphrase`.

## The work factor is range-checked before it reaches the age library

Sealing returns an error for a work factor outside the accepted range. **Why:** the library panics on a value outside its own bounds, which would take down the application. The re-seal operation accepts the factor from its caller. **Mistake it prevents:** removing the check because the value always comes from a constant.

## A sealed file's work factor is read through the armor decoder

The stanza is read through the armor-decoding reader. **Why:** armor base64-encodes the whole age header, so the `-> scrypt` line never appears as text in a file Seal writes. **Mistake it prevents:** simplifying the read to a scan of raw lines, which passes on binary fixtures and fails on every armored file.

## The temporary file lives in the target's own directory

A replacement never uses the system temporary directory. **Why:** a rename across filesystems fails with `EXDEV`. A development machine often has both on one volume, so the tests pass there. **Mistake it prevents:** tidying the temporary file into the system directory, which fails for a repository on an external drive, another volume or a network mount.

## Metadata is captured and restored explicitly

A replacement restores the mode and extended attributes before the rename. **Why:** the rename installs a new inode with the attributes of the temporary file. A replacement that trusts the platform can turn a `0600` file into a `0644` one. **Mistake it prevents:** dropping the capture and restore as needless. A test of the file's contents passes while the permission is widened.

## A symbolic link is refused and never resolved

A replacement refuses a target that is a symbolic link. **Why:** the rename replaces the path, so it destroys the link and leaves the real secret in the clear at its destination. **Mistake it prevents:** adding support for links as an improvement, which leaves the one file the user cared about unprotected.

## A bare filename has an empty parent, not a missing one

The containing directory of a target treats an empty parent as the current directory. **Why:** `parent()` returns `Some("")` for a bare relative filename, so `unwrap_or(".")` never applies. The directory sync then fails on the empty path, after the rename has committed. **Mistake it prevents:** simplifying the resolution to `parent().unwrap_or(".")`, which loses the sync for every such path.

## The identity of a file is compared as a whole

The identity holds device, inode, size and modification time, and a comparison uses all of them. **Why:** each field alone misses a case. An overwrite in place at the same length changes only the modification time. The modification time alone cannot tell an ordinary edit from a replaced file. **Mistake it prevents:** reducing the identity to the inode or the modification time.

## Interoperability tests must fail in continuous integration when they cannot run

`SEAL_REQUIRE_INTEROP` turns a skipped interoperability test into a failure, and the continuous-integration job sets it. **Why:** the tests skip where the stock `age` binary is missing. A broken install step would otherwise report success while it verified nothing. **Mistake it prevents:** removing the variable or its assertions as needless.

## Dependencies are optimized in debug builds

The dev and test profiles set an optimization level for all dependencies and leave Seal's own crates unoptimized. **Why:** the engine rests on a deliberately expensive key derivation, which runs roughly fifty times slower unoptimized. **Mistake it prevents:** removing the overrides as needless tuning, which makes the test suite too slow to run.

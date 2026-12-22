# The advisory lock

## What & why

The application and the command-line tool are separate processes, and both can act on one file at the same moment. Atomic replacement keeps such a file whole and gives no order between the writers. Two processes can both classify a file as plaintext and both seal it. The second rename then wins. When the two used different passphrases, the file is sealed under one its owner does not expect. That looks exactly like data loss, and nothing in the file shows what happened.

The replacement has the same gap between its own steps, as [replace.md](replace.md) says under Limits.

This plan ends at the lock itself. [operations.md](operations.md) says which operations hold it and for how long, and [replace.md](replace.md) holds the replacement it surrounds.

## Approach

The lock is an exclusive advisory `flock` on a hidden sibling file. For a target named `<name>` that file is `.<name>.seal.lock`, in the target's own directory.

It excludes other processes and other holders in the same process alike. A refused acquisition returns at once and tells the caller the file is busy.

Taking the lock creates the lock file, whether or not the target exists.

Dropping the handle unlocks first and closes the descriptor after. The next acquisition is then ordered after the release, for the reason in [MEMORY.md](MEMORY.md). The kernel drops the lock of a process that dies, so a file is free again after a crash.

The lock file stays as an empty hidden file beside the target and is never deleted, for the reason in [MEMORY.md](MEMORY.md).

A busy error, and an IO error of the lock itself, names the lock file rather than the target.

The tests hold the exclusion within one process and across two. The second process is a `python3` script. Its test skips with a message where `python3` is missing.

## Steps

- [x] Implement the sibling lock, which returns a busy result at once.
- [x] Test the exclusion within and across processes, the release, and the lock file that stays.

## Open threads

- The lock is Unix-only. Windows needs its own counterpart, beside a second implementation of the seam in [replace.md](replace.md).

# The session

## What & why

Seal holds the master password and the plaintext of open files in memory, for longer than a single operation. Whatever is held can be read out of the process for as long as it is there. A machine that sleeps, a clock that is corrected and a quit that runs no destructors each stretch that time without anyone noticing.

This plan is the session crate, which decides how long each secret is held and how it is wiped. When the application calls the wipe and the sweep belongs to [shell.md](shell.md), and what leaves Rust to [commands.md](commands.md).

## Approach

### The two lifetimes

The session and the files it holds open have different lifetimes.

**The session** holds the master password and any password overrides per repository. An override is set on a repository and covers every file inside it. When repositories are nested, the nearest enclosing one wins. The session lasts from unlock until it is ended by the lock action, by quitting, or by a sweep that cannot read the clock. It carries no deadline of its own, for the reason in [MEMORY.md](MEMORY.md).

**An open file** holds decrypted plaintext and carries a deadline, which is fifteen minutes by default. Reading the plaintext refreshes the deadline, so the bound is on idleness. A user who keeps revealing or saving keeps the file. A file left untouched expires whether or not the application is in the foreground. Asking whether a file is still held refreshes nothing, so the polling of the interface never extends the life of a secret.

A file that expires never ends the session. Ending the session always drops every open file.

### Expiry is a comparison on access, never a timer

Every deadline is a pair of one wall-clock and one monotonic component. It has passed when either component has passed. [MEMORY.md](MEMORY.md) holds the blind spot of each clock, which the other covers.

The check happens on the read path. So plaintext is never handed out after its deadline, whether or not any timer ran. The design therefore fails closed, where a timer that does not fire would fail open.

A failure to read the clock counts as expiry. Every access refuses while the clock is unreadable, and the next sweep wipes the session. Deadline arithmetic that would overflow yields no deadline, and the access refuses. It never wraps to a deadline in the past or the far future.

The clock is reached through a seam. Tests can therefore produce sleep, a frozen wall clock, a backwards jump and an unreadable clock directly.

A sweep drops the plaintext of expired files that nothing asks for any more. It also wipes the session when the clock has become unreadable. The sweep bounds how long an idle expired file stays in memory. The guarantee that no expired plaintext is handed out never depends on it.

### Clearing

Wiping is explicit. It drops the master password, every override and the plaintext of every open file, and returns the session to locked. A fresh unlock wipes before it installs a new password, so nothing from a previous unlock survives into the next one.

Plaintext buffers zero themselves on an explicit wipe and when dropped. The explicit wipe is the one to rely on, and [shell.md](shell.md) holds when it runs. Wiping on drop is a backstop, because a normal quit runs no destructors.

### The session's API

Held material is reached only through methods that can refuse, and its fields are private. So every read passes the expiry check, and no caller can hold a reference across the moment a secret expires. A password leaves the crate only in its secret wrapper, and no public method returns one as plain text. A helper that only unwraps it would be a leak even with a test as its one caller.

The session crate holds no Tauri types, so it is testable without a running application.

## Steps

- [x] Define the managed state, which is the session with the master password and any overrides, and the set of open files with their plaintext and deadlines.
- [x] Implement expiry as a fail-closed check on access that compares a wall-clock and a monotonic deadline and treats any error as expiry.
- [x] Implement explicit wiping on session end and before a new unlock, with wiping on drop as a backstop.
- [x] Add the coarse sweep, on which correctness does not rely.
- [x] Test wiping, and expiry after sleep, after monotonic time, under a backwards clock and under an unreadable clock.

## Open threads

- What the interface does when the contents of an open file have run out waits for the answer to q-f72d. It shows the lock screen, while the session keeps the master password and every other open file.
- Whether to lock the pages of the master password against swap. The work is small and bounded. The platform encrypts swap by default, so this is defence in depth, to settle with measurement.
- Whether the fifteen-minute lifetime should be configurable. The session crate takes it as a parameter, so the question belongs to the interface.

# Failures in plain language

## What & why

Every operation of the interface can fail. A file moved, a disk refused, a password was wrong. A failure that shows as nothing is a dead control, and a user who meets one stops trusting the product. [The first-run journey](../../journeys/first-run.md) rules out raw errors and internal terms, and asks for an explanation with a next step.

This plan is the words for each failure, the surface that shows them, and what happens when the session itself has ended. The exposure alert is a state and not a failure, so it belongs to [screens.md](screens.md). The error type belongs to [commands.md](../commands.md).

## Approach

### One explanation per kind

A pure mapping turns a command error into a sentence. It names the attempted action, the file where one is involved, and what happened in the user's words. It adds what to do next where there is something to do.

- It says what was not changed where that is the reassurance that matters. A failure of Seal's own records says that nothing in the repositories was touched.
- It never shows an internal term, an error code or the text of an underlying error. An error it does not recognise gets a safe generic sentence.

The mapping is typed over the closed set of kinds, so a kind without an explanation fails the type check.

### Where a failure shows

**The problem banner** carries it by default. It is an alert above the surface of [an altitude](navigation/README.md). The user can dismiss it, unlike the exposure alert. One problem shows at a time, and a newer one replaces it.

**The surface itself** carries a failure that leaves it with nothing to show, or that belongs to what the user is typing.

- A list that did not load says so in place ([repositories.md](navigation/repositories.md), [files.md](navigation/files.md)).
- A file that did not open says so in place ([file.md](navigation/file.md)).
- A scan that failed says so on [the manage surface](navigation/manage-surface.md).
- The password change says it under its fields ([password-change.md](password-change.md)).
- The unlock shield says it in its status ([unlock.md](unlock.md)).

A batch reports per file and not through the banner ([files.md](navigation/files.md)).

### An ended session is a lock and not a message

When a command the user invoked reports that the session is locked, or that the plaintext of the open file is gone, the application returns to the unlock shield. It closes every dialog and hands the shield a notice that Seal locked itself. [file.md](navigation/file.md) holds the notice and the resume that follow an expired file.

The poll that looks at the disk again is an exception. [MEMORY.md](MEMORY.md) holds why its failures are ignored.

The password change is another exception, which [password-change.md](password-change.md) holds.

### What a failure leaves alone

A failure leaves the user's work in place. The editor keeps its unsaved changes when a save fails, unless that failure locks the application.

Failures are handled in one place, because locking and switching screens are decisions of the whole application. A screen that has to react as well gets the failure after the application has shown it, and shows nothing of its own.

## Steps

- [x] The mapping, with every kind covered and a generic fallback.
- [x] The banner, dismissible, one at a time.
- [x] The lock on an ended session, with its notice.
- [x] Tests for the mapping, the banner and the lock.

## Open threads

No open threads yet.

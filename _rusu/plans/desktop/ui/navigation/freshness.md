# Freshness

## What & why

[Living with it](../../../journeys/living-with-it.md) asks one thing, which is whether everything that should be protected actually is. A user leaves Seal open all afternoon while their editor writes files behind it. An answer computed when they unlocked is then a confident false statement, and the exposure alert is computed from the same observation.

This plan is when the product looks at the disk again, and what it says about what it saw. What a divergence is and how it is detected belong to [reconcile.md](../../../registry/reconcile.md), how the command reports it to [file-operations.md](../../file-operations.md), and how a row draws a state to [repositories.md](repositories.md) and [files.md](files.md).

## Approach

### Re-observation is periodic and event-driven

Seal looks at the disk on unlock. It looks again when the window regains focus, when the page's visibility changes, every five seconds while it is unlocked, and after every operation it performed itself.

A look is one small header read and one `stat` per managed file. It decrypts nothing and walks no directory. It measures 6ms for 500 managed files and under 1ms for 50, so there is nothing to save by looking less often.

It never depends on a filesystem watch. A watch can stop noticing without saying so, while polling can only be late. [MEMORY.md](MEMORY.md) holds the ways a watch fails.

**The timer does not skip while the page reports itself hidden.** A window that is merely behind another one reports `document.hidden` as true, and a user working in their editor is exactly who this exists for. [The desktop memory](../../MEMORY.md) holds that measurement.

The timer lives in the interface and not in the background sweep that expires held plaintext. The sweep enforces a deadline whether or not anyone is looking. Looking again only keeps a visible interface honest. Coupling them would tie the expiry's cadence to a display concern.

An observation identical to the one on screen changes nothing. The interface compares the two and keeps what it has.

One poll runs at a time. A failed poll is ignored. It neither locks the window nor replaces what is shown, because a transient failure behind the user's back is no reason to take their screen away.

### The look covers the registry, not only the files in it

The list of repositories can be the stale thing. So `reobserve` reads the registry from disk again and reconciles against that. Reading only the files of the repository on screen would miss a repository that another process added to the registry.

The read on unlock and after Seal's own operations is narrower. It checks every file on disk against the registry already in memory, so a repository added elsewhere appears with the next poll.

### What the interface says when something changed

The interface updates silently, except where the user has to act.

- A sealed file that became readable is an exposure. Its alert is the statement, and nothing is added to it.
- A file that became sealed, or a repository that appeared, updates in place. Announcing it would train the user to dismiss notices.
- A file that went missing updates in place, and its own row says so.

The product owner decided that the absence of a warning is the answer. So the interface draws no positive assurance, such as a count, a badge or an "everything is protected".

### A revealed value is masked again when its plaintext expires

The expiry bounds how long a decrypted secret survives. A screen that keeps drawing the secret after Seal dropped it would make that bound true of memory and false of what an onlooker can read.

The row returns to its masked shape. The interface says why, which is that Seal stopped holding the file after a spell of inactivity. The interface volunteers this because the user did not make the change. It says nothing when nothing was revealed.

The interface learns of the expiry from the same look, which reports whether the open file is still held. Rust holds the deadline. A second clock in JavaScript would drift from it. **Asking whether a file is held does not refresh its deadline,** or a watched file would never expire.

A revealed value has no timer of its own, and the file stays open. [MEMORY.md](MEMORY.md) holds why.

### Never assert a state Seal cannot verify

A file Seal cannot classify is recorded as unknown, such as after a permissions failure or an I/O error. Asserting *sealed* on a file it cannot verify is the one error this product must never make.

*You have not sealed this* and *I cannot tell* are different facts. So a file that is unknown is drawn apart from one that is not sealed, on [the repository's row](repositories.md) and on [the file's own line](files.md).

## Steps

- [x] The four triggers, with the comparison that keeps an unchanged look silent.
- [x] The registry read again on every poll.
- [x] The masking on expiry, with its reason.
- [x] The unknown state for a file Seal cannot classify.
- [x] Tests for the held-file question and the masking, and driven checks for a file exposed or deleted while the window sits open.

## Open threads

- Whether five seconds is short enough for a user is unknown. The interval is a choice and not a measurement.

# The first open and every open after

## What & why

A password typed at a vault is only meaningful against something that can refuse it. Without a record of the master password, a first-time user is asked to unlock a vault that does not exist. Any password then opens an empty install, and a typo at the highest-stakes moment is accepted silently.

This plan is how Seal knows whether a master password exists, how one is established, and how it is verified on every open. The look of the unlock screen belongs to [unlock.md](ui/unlock.md), and bringing the first repository under Seal to [lifecycle.md](lifecycle.md).

## Approach

**The product is the same on the first open as on the hundredth.** Every open shows the unlock shield. If no master password exists, the open sets it, and otherwise the open checks it. What follows is the one interface, whose empty state carries the onboarding.

### The sentinel

A sealed sentinel file records that a master password exists. It is `password-check.age`, in the application's state directory beside the registry. It is an ordinary age file sealed under the master password, so stock age tooling can open it. Its content is fixed and holds no secret.

The sentinel exposes nothing that a sealed file does not expose already. An offline attacker can grind against the scrypt stanza of any sealed file. With the sentinel that is possible from the moment a password is established, which is before the first seal.

**Established means that the sentinel exists and classifies as sealed.** A plaintext file at the sentinel's path is the residue of a crash between writing the content and sealing it. It counts as not established, and the next establishment overwrites and seals it. So a half-written sentinel can never brick unlocking.

### Establishing

Establishment is refused when a sentinel already exists. Before creating one, if the registry records any file as sealed and that file is actually sealed on disk, the entered password must first open it. [MEMORY.md](MEMORY.md) holds what that prevents.

Then the state directory is created if needed, and the content of the sentinel is written and sealed in place under the standard work factor. The session is unlocked with that password last.

### Verifying

Unlock without a sentinel is refused as not established. With one, the entered password must unseal the sentinel. A failure is a wrong password, and the session stays locked. The session accepts a password only after it has been proven against the sentinel.

### The password change carries the sentinel

A password change lists the sentinel as its **first** entry, ahead of every managed file. The sentinel is an ordinary sealed file, so the engine reseals it like any other. The password that unlocks the application therefore moves to the new one as soon as a run begins. An interrupted run unlocks with the new password, and [password-change.md](ui/password-change.md) holds how it is finished.

### The two modes of the shield

The interface asks whether a password is established and renders the one unlock shield in one of two modes.

**Verify** is the ordinary unlock.

**Create** says that a password is being chosen. It states up front that the password can never be recovered, and that losing it loses everything sealed with it.

It then demands the password twice. The first Enter stores the candidate and asks for confirmation. A matching second Enter establishes the password, and a mismatch sets nothing and starts over. A typo at this moment must be caught, because it would silently lock the user out of everything they later protect. While the confirmation is outstanding, the hint asks for it and the status says that nothing is set until the two match. A failure in this mode says that nothing was changed.

Until the established answer arrives, only the window's empty frame is rendered, so the wrong mode can never flash. If the question itself fails, the shield falls back to verify, which cannot set anything.

The mode is expressed in the markup as well as in the copy, so a driven scenario can name it without depending on a sentence.

## Steps

- [x] Write the sealed sentinel and decide from it what counts as established.
- [x] Implement the establish and verify flows within the single shield.
- [x] Test the lifecycle of the sentinel and the create mode.
- [x] Drive the first-run journey against the built application, including how the empty state carries the onboarding.

## Open threads

No open threads yet.

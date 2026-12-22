# Re-sealing many files

## What & why

A sealed file carries its passphrase within itself, so changing a passphrase means re-sealing every file under it. A password manager has a cheap alternative, which re-wraps one key. The age format rules it out, because a passphrase stanza stands alone, as [format.md](format.md) says.

Re-sealing revokes the old passphrase for the files it rewrites. Re-wrapping leaves in force a key that an attacker may already hold.

Many separate files cannot change in one atomic step, so a run can stop halfway.

This plan ends at a list of paths. The engine has no concept of a repo, so the caller decides which files a run holds. [The password change](../desktop/ui/password-change.md) is that caller. [operations.md](operations.md) holds the single-file operations a run is made of.

## Approach

The operation takes the paths, the old passphrase, the new passphrase, a work factor and a bound on attempts. It returns a report with a result per file.

Both passphrases are needed for the whole run. The old one reads every file and the new one writes it. So a run cannot rescue a forgotten passphrase. The caller tells the user to remember both until the run completes.

### What makes a run safe to interrupt

- **Every file is wholly under exactly one passphrase.** The atomic replacement guarantees it, so a half-finished run is a split and never damage.
- **Progress is derived and never recorded.** Each file is unsealed with the new passphrase first and the old one second. A file that opens under the new one is already converted and is skipped. A file that opens under the old one is converted. The state comes from the files themselves, so it is always current.
- **Running again is always safe.** It converts exactly the remainder, so running again is how an interrupted run recovers.

### The guards before a run

Both guards run before any file is touched, in this order.

1. **The new passphrase and work factor survive a full round trip.** A known value is sealed and unsealed through the ordinary path, which costs two derivations. The round trip proves the passphrase as given and cannot detect a mistyped one. Confirming what the user meant is the caller's part.
2. **Every path is classified as sealed.** A file that is missing, unreadable or plaintext stops the run, and the error names it with the reason.

A file that opens under neither passphrase is found when the run reaches it. The run reports it and goes on.

### Failures within a run

A file that fails for a transient reason is retried, up to the bound the caller passes. A bound of zero counts as one. Transient means busy, interrupted, would-block, timed out or permission denied. Any other failure, such as a file under neither passphrase, is reported at once without using up attempts.

The report names every converted file, and says whether this run converted it or found it converted. It names every unfinished file with its reason and whether a retry is worth it, so the interface can offer that retry. The run is complete only when no file is unfinished.

### Reporting as files settle

The operation also reports each file to an observer the caller supplies, the moment that file settles. A caller that keeps a durable record, such as the desktop's rekey manifest, persists it per file through the observer. The engine itself records nothing. The plain entry point is the same operation with an observer that does nothing.

The plaintext a run holds is wiped on release.

### Limits

- **A conversion takes the lock twice,** once to unseal the file and once to write it. An edit that another process saves between the two is overwritten with the older contents.
- **The report carries the attempts allowed.** An unfinished file shows the bound of the run, also when it was tried only once.

## Steps

- [x] Implement the guards, the derived progress, the bounded retry and the report per file.
- [x] Report each file to an observer as it settles.
- [x] Test a whole set, a second run, a partially converted set, both guards, a locked file and a file under an unrelated passphrase.

## Open threads

- The retry loop makes its attempts back to back. A file held briefly by another process would benefit from a short pause between them. The right delay depends on what the interface does while it waits.
- Permission denied is the debatable member of the transient set. It is usually permanent, and it is also what a transiently locked file reports on some systems. Failures seen in real use settle it.
- One lock across the unseal and the write of a file would close the gap under Limits. The operations each take the lock themselves, so the way to share it is open.
- Whether the report should count the attempts made depends on what the interface shows of them.

# What asks for a confirmation

## What & why

Every single warning looks prudent, and the sum of them is a product whose users click through all of them, including the one that mattered. [The bad-day step](../../../journeys/living-with-it.md) asks that irreversible acts are ceremonious and that routine reversible ones are free of ceremony.

This plan is which acts the interface stops to confirm, and which it performs. What a dialog says belongs to the plan that owns the act. The one-time acknowledgement before the first seal belongs to [screens.md](../screens.md).

## Approach

### The rule

**A confirmation is warranted when the act destroys data, is irreversible, or is not the act the user asked for.** Everything else is performed.

The tests are about the act and not about how dangerous it feels. Feeling is what accretes ceremony.

A one-time acknowledgement of the product's terms is not a confirmation and is not governed by this rule.

### What is confirmed

- **Stopping management** of a file or a repository. It removes the protection and leaves plaintext at the path.
- **Deleting variables on save.** It removes lines from the user's file.
- **Discarding changes.** It throws away work the user typed.
- **The master-password change.** It encrypts every managed file again under a password the user has to remember. [password-change.md](../password-change.md) owns the typed phrase in front of it.

### What is performed

**Sealing** needs no question, also when the file changed a moment ago. An editor can still hold an unsaved buffer whose next save overwrites the sealed file with readable text. That hazard is reported when it happens and not guessed at beforehand.

- A sealed file overwritten in the clear is a divergence the registry detects. [freshness.md](freshness.md) notices it within five seconds with no user action. The row it lands on says so, with the fix beside it ([files.md](files.md)).
- The report never fires falsely. It also covers an editor that opens the file after the seal, which a warning before sealing misses.
- A warning would ask the user to close the file in their editor. A developer who just finished editing has already saved, and cannot tell from Seal whether the editor holds anything.
- Sealing is reversible from the row that performed it.

**Unsealing** is the act the user asked for, from the row that shows the state, and it is reversible from that same row. Its outcome is visible the moment it completes.

**Adding a repository Seal already manages** opens it, because there is nothing to choose between. [repositories.md](repositories.md) owns that.

### What must hold for this to stay safe

Sealing without a warning rests on the report existing and being current. [The desktop memory](../../MEMORY.md) holds what must not be made lazier for that reason.

## Steps

- [x] The rule, and the confirmations that pass it.
- [x] Sealing, unsealing and opening a known repository without a stop.
- [x] A driven check that a file modified a moment ago seals silently, and that an editor's overwrite afterwards raises the row with its explanation and its fix.

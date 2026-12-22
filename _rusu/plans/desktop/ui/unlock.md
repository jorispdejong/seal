# The unlock shield

## What & why

Nothing in Seal can be shown before the master password is entered, so the locked window is the first thing a user meets on every launch. Deriving the key takes long enough to look like a hang. A refused password looks the same as a broken application when the screen does not say which of the two it is.

This plan is the screen that takes the password. Whether the password is being chosen or checked belongs to [first-open.md](../first-open.md), and when the application returns here to [errors.md](errors.md).

## Approach

The locked window is a layer of fine sand over a lit ground. It carries establishing a password and entering one, and [first-open.md](../first-open.md) holds the two modes.

### The password is typed straight at the screen

The field is real and visually hidden. It has the focus on arrival, takes it back whenever it loses it, and a press anywhere returns to it. Enter is the only verb, and it does nothing while nothing is typed. The field submits on that key press itself, and never relies on the form to do it. While the key is derived the field is read-only, so it keeps the focus. [MEMORY.md](MEMORY.md) holds why each of these is so.

### The overlay

The overlay is the product's mark, the wordmark, a hint, a row of dots and a status.

- The screen carries no title for its own state, because the hint already says whether a password is being typed or chosen.
- A dot is pressed for every character, with the latest one darker. It confirms that a keystroke landed. The row stops at twenty dots.
- The mark and the status turn to the alarm colour when an attempt is refused. The line inside the mark takes the colour of the sand's ground, so it stays visible on the alarm colour. Nothing else in the overlay changes colour.
- While the key is derived the status says so, and the hint is gone.

### A refused attempt

A refused attempt clears itself, so typing again and pressing Enter always submits a fresh one. The status says that the password did not open the files. [first-open.md](../first-open.md) holds what is said when choosing a password fails.

### An outside notice

A notice from outside the shield, such as Seal having locked itself, stands in the status until typing starts.

### The sand

The pointer parts the grains and they close behind it. What shows in the opening is the ground, in the colour of the sand's own bed ([MEMORY.md](MEMORY.md) holds why). A character sparks a brief glow at a random place, so the light says nothing about what was typed. A refusal washes the shield in the alarm colour, and the sand trembles while the key is derived.

- Its colours follow the theme, also when the theme changes while it is on screen.
- Under reduced motion the loose grains, the pointer's trail and the trembling are gone, and the pointer still opens the sand.
- It stops drawing shortly after the pointer has left the window and the last glow or wash has faded.
- Where no drawing context exists it draws nothing, and the screen works without it.

## Steps

- [x] The hidden field, the overlay and the status, in both modes.
- [x] The sand, in both themes and under reduced motion.
- [x] Tests for the field, the refused attempt and the outside notice.
- [ ] An unlock that fails for another reason than the password says so. The shield reads every failure as a wrong password, so a damaged password check sends the user looking for a typing mistake.

## Open threads

No open threads yet.

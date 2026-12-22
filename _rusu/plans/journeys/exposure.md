# Who and why

Someone's protected secret is sitting readable on disk right now. Usually an editor had the file open when it was protected and later saved over it.

The whole promise of the product is on the line in this journey. The user did not choose to be in it. They opened Seal for some other reason and are about to be told that something is wrong.

# The path

1. **They find out.** They do not have to look for it. The product tells them wherever they happen to be, in a way they cannot miss or accidentally dismiss.

2. **They understand what it means.** They learn which file it is, what state it is in and why that matters. A secret that is meant to be protected is currently readable by anything on the machine.

3. **They understand how it happened.** Something else wrote over the protected file. They are told this so they can avoid repeating it, and not as blame.

4. **They fix it immediately.** The fix sits right next to the problem. It takes one action, with no navigation and no hunting.

5. **They learn the harder truth.** Protecting the file again does not undo the exposure. Anything that could read the file while it sat readable may have read it, so the credential needs rotating. This is unwelcome, and the product says it anyway.

6. **The warning goes away because it was fixed.** It is never dismissed, timed out or scrolled past. Its disappearance means the problem is gone.

7. **When nothing is wrong, nothing is shown.** A product that always displays a warning trains its users to ignore warnings.

# What good looks like

**Never happens:**

- A warning that can be dismissed or snoozed, or that hides itself, while the file is still exposed.
- A warning with no fix attached to it.
- The warning treatment used for anything that is not a genuine exposure. A missing file, or a file the user deliberately left readable, does not look like an emergency.
- The user told to rotate a credential without being told why.
- Exposure indicated only somewhere the user might not be looking.

**Obvious without explanation:**

- That this is urgent and different from ordinary status.
- Exactly which file it is, and where it is.
- What to do, in one action.
- That fixing it does not undo it.

**Never assumed:**

- That the user checks a dashboard. The product finds them.
- That the user understands why protecting the file again is not enough. The product says it plainly.

# Demonstration

The harness's `return-and-use` scenario (`bun run e2e:extended`) seals a file, overwrites it from outside with readable text, locks and unlocks. The `freshness` scenario (`bun run e2e:freshness`) overwrites a sealed file while the window sits open.

The runs show this:

- The file's row turns to the broken-seal treatment and names the file. With the window open this happens without any action of the user.
- The row carries an explanation. It says that something wrote plaintext over the sealed file, usually an editor that still had it open, and that the secret has been readable on disk.
- The same explanation says to rotate any exposed credential. It gives the reason, which is that sealing cannot undo an exposure that already happened.
- **Seal** sits on the row itself. It seals at once, with no dialog in between.
- The file is armored age text on disk afterwards, read from the filesystem and not from the interface.
- The broken-seal treatment goes away because the file is sealed again.

On the screens below the repositories, the indicator in the title bar also raises the exposure, as [the navigation plan](../desktop/ui/navigation/README.md) states. The interface tests cover that indicator, and the runs do not check it.

# Findings

None open.

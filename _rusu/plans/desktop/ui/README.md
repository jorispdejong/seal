# Intent

## What & why

The product's promise is only as good as what a person can see and do. Seal seals files in place across every repository on a machine, and none of that is visible in a file manager or an editor. A user has to see what is protected and what is not, bring files under Seal, change the variables in them, and change the password they all depend on.

Some of what they meet carries more weight than its screen suggests. A sealed file found readable is a secret exposed right now. A password change that stops halfway can lose data.

## Approach

A user does everything the [root intent](../../README.md) promises in this interface, without needing to know that a command line exists.

### One visual language, established here

This interface is where the visual language of the product is set. The rules that several surfaces share are therefore fixed once. [screens.md](screens.md) holds what is said about a file, [shape.md](navigation/shape.md) the look and [disclosure.md](disclosure.md) what is shown and what collapses.

### The surfaces

- **The repositories** are home. Every managed repository is a row, with the state of its files ([repositories.md](navigation/repositories.md)).
- **One repository** draws its managed files in its own directories ([files.md](navigation/files.md)).
- **One file** is the environment-variables editor for an env file. Any other file opens as a plain statement of what it is, with nothing to edit ([file.md](navigation/file.md)).
- **Managing files** draws the whole repository, with what Seal proposes to cover marked on it ([repo-layer/](repo-layer/README.md)).

The unlock shield stands before all of them ([unlock.md](unlock.md)), and the password change is a screen of its own ([password-change.md](password-change.md)).

### The alert is resolved, never dismissed

A file recorded as sealed and found readable means a secret is exposed now. Its alert has no close control, and it disappears when the file is sealed. [screens.md](screens.md) holds what raises it and what it carries.

### Friction is spent deliberately

A confirmation fails by habituation, so few acts stop to ask. [ceremony.md](navigation/ceremony.md) holds which ones do, and [dialogs.md](dialogs.md) what the dialogs guarantee and where a phrase has to be typed.

### Prose is a last resort

This rule is the product owner's, and it applies to every surface. **If the interface needs a sentence to explain itself, the interface is insufficient.** A subtitle, a helper text or an explanatory paragraph in the layout is evidence that the arrangement, the labels or the controls failed. The fix is the surface and not the sentence.

A full sentence is allowed in exactly two places.

- **Behind an info control the user chose to open.**
- **In a confirmation of a destructive act,** where it states the consequence the user is about to accept.

### What the interface never does

It holds no secret beyond what the user is looking at or typing. It persists nothing itself, so the one preference that outlives a restart, the theme, is kept by Rust ([theme.md](navigation/theme.md)). [value-as-button.md](navigation/editing/value-as-button.md) holds the rules of a reveal.

# Plans

- [x] [shell.md](shell.md) -> the page the webview loads, the build that produces it, and the typed command module
- [~] [unlock.md](unlock.md) -> the shield of the locked window, where a password is chosen or entered
- [~] [screens.md](screens.md) -> the rules every screen shares: the state of a file, the exposure alert, and the fields that take a secret
- [~] [dialogs.md](dialogs.md) -> the confirmation, the dialogs that stop management, and the acknowledgement before the first seal
- [~] [password-change.md](password-change.md) -> the supervised change of the master password, and its unfinished state
- [x] [errors.md](errors.md) -> how a failure reaches the user in plain language, and the lock on an ended session
- [x] [disclosure.md](disclosure.md) -> what collapses and what never does, with the toggletip and the overflow menu
- [~] [repo-layer/](repo-layer/README.md) -> making the product read as a layer over a repository the user still owns
- [~] [navigation/](navigation/README.md) -> breadcrumb routing over three full-width altitudes, the themes, and the title bar

# Cursor

[password-change.md](password-change.md) is next, because a change cannot finish while any managed file is readable or gone, and finishing one later can put files on a third password. [navigation/](navigation/README.md) follows with the largest open work, then [repo-layer/](repo-layer/README.md). The single steps of [unlock.md](unlock.md), [dialogs.md](dialogs.md) and [screens.md](screens.md) come last.

# Open threads

- Whether the plans of [repo-layer/](repo-layer/README.md) move into [navigation/](navigation/README.md) waits for the answer to q-afcf. Both folders describe the surface that adds a repository and the one that shows its files.
- What the interface offers for a repository whose folder has moved. Its files read as gone from disk, and the only way forward is to stop managing it and add it again.
- The rule on prose is not met everywhere. The password change opens with a paragraph, a file that is not an env file explains itself in one, and the notices of the editor and of a failed read are sentences. What the rule allows waits for the answer to q-c2a4.

# Supporting docs

- Before designing or changing a screen, read [ux-research.md](_docs/ux-research.md). It holds the tiered findings, the rules, and what is out of scope with the reasons.
- Before changing what is shown and what collapses, read [disclosure-research.md](_docs/disclosure-research.md). It holds the prior art behind the toggletip and the limits of hover.

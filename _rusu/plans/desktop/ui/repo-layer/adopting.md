# The adopting surface

## What & why

This is the screen that decides whether the product reads as a layer. A user meets it at the moment they decide whether to trust Seal with a credential.

It also holds the only dangerous interaction of [the parent concern](README.md). Sealing a file that was meant to stay readable breaks the user's build. A tree with folder checkboxes is one careless recursive select-all away from queueing a repository's entire source for that.

This plan is the tree a user meets when adding a repository or rescanning a known one. It shows the whole repository, with what Seal proposes to cover marked on it. It owns the contract of the tree, which is the row anatomy, the expansion model, the selection model, and the keyboard and assistive-technology contract.

- [scan-shape.md](scan-shape.md) owns what the scan returns.
- [vocabulary.md](vocabulary.md) owns the words on the surface.
- [manage-surface.md](../navigation/manage-surface.md) owns the surface's frame, states, filter and actions, and what a press on a row does.
- [managed-view.md](managed-view.md) owns the steady-state surface.

## Approach

### The row and its two channels

Every directory and file the scan returns is a row, at its real depth under its real parent. From left to right, a row carries an expansion twisty where it can open, a checkbox where it is selectable, its name, and its annotation. File names are monospaced and directory names are not.

Two visual channels are kept strictly separate, because collapsing them into one makes such a tree unreadable:

- **Management state** uses the accent. It marks a file Seal already manages.
- **Out of scope** is dimming, with no badge. It marks a file the scan did not detect.

An undetected file is dimmed and still selectable. Dimming is about attention and not permission. It says Seal has no opinion about this file. The checkbox says the user may still have one, as with a secret under an unusual name.

A detected file carries the scan's reason for proposing it on its own row, where the scan gives one.

Preselection is conservative. Only files the scan classified as genuinely secret, and that Seal does not already manage, are checked on arrival. [MEMORY.md](MEMORY.md) holds why it is this narrow. Ambiguous and template files are visible and unchecked.

An already managed file is marked as such and cannot be selected or cleared. A rescan only ever adds.

### A folder's checkbox selects the detected files beneath it

**A folder's checkbox selects the detected files beneath it, recursively, and never every file beneath it.** Checking `src/` in a monorepo selects the secrets under it and leaves a thousand source files untouched.

Selecting an undetected file is one click on its own row. The per-file route is easy because the user is naming one file. The bulk route is bounded because the user is naming a directory whose contents they are not reading.

A folder's state says whether none, some or all of its detected files are selected. The state is computed from the selection and never stored, so it cannot disagree with what it summarises. The middle state lets a branch stay collapsed without hiding a selection of detected files. A selected undetected file does not count towards it. The footer's tally states that one.

A folder reflects its contents and is never itself managed. Its middle state draws a dash in the checkbox, which no file's checkbox does.

A folder with no detected files beneath it has no checkbox.

### Expansion is computed, and pruned directories do not expand

The window persists nothing, so expansion is derived on arrival. The ancestors of every preselected file are expanded, and everything else is collapsed. The view is identical on every cold start.

Children are rendered only while their parent is expanded. A collapsed directory costs one row whatever it contains. This bounds the surface on a large repository without a cap, truncation or virtualization. Building every row and hiding the collapsed ones with styling would pay the full cost invisibly, which is 42,123 rows on the monorepo [scan-shape.md](scan-shape.md) measured. Expansion follows the secrets, so the enormous directories stay shut because they hold none.

The directories the scan did not walk are rows marked **not searched**. They are inert and draw no twisty.

### Expansion and selection stay separate

The twisty expands and the checkbox selects, and neither triggers the other. If browsing a branch also selected it, browsing could queue files for encryption.

### The assistive-technology contract

The tree is a `tree` widget that expresses its multi-selection through `aria-checked` only. No row carries `aria-selected`. A folder in its middle state carries `aria-checked="mixed"`.

The keyboard model is the standard tree one.

- Up and Down move focus between visible rows.
- Right and Left open and close the focused directory.
- Space toggles the focused row's checkbox.
- Enter activates the row.

Exactly one row is in the tab order, by a roving tabindex.

## Steps

- [x] The rows, the two visual channels, and expansion separate from selection.
- [x] Expansion computed from the preselected files' ancestors, with a collapsed directory rendering none of its children.
- [x] The selection model, with the folder-scoping invariant and the three folder states.
- [x] Pruned directories as inert, unexpandable, marked rows.
- [x] The `aria-checked` model, with `mixed` on partially selected folders and no `aria-selected` anywhere.
- [ ] The keyboard model. Up and Down move the tab stop without moving focus, so a second press goes no further and Space acts on the row that had focus first. A filter that hides the row holding the tab stop leaves no row in the tab order. Enter is not bound.
- [x] Tests that the folder checkbox reaches only detected files, that preselection stays with genuine secrets, that expansion leaves the selection alone, that no row carries `aria-selected`, and that a pruned directory refuses to expand.
- [ ] A test of the folder's middle state. The one that marks a partly selected folder differently from a full one only drives a folder with a single detected file, so `mixed` never appears.

## Open threads

- How a folder treats files Seal already manages waits for the answer to q-0b45. They count towards the folder's state and can never be selected. So on a rescan a folder that holds one never reads as fully selected, and its checkbox cannot clear the new files beneath it. A folder whose detected files are all managed draws a checkbox that does nothing.
- Whether real screen readers announce a mixed folder checkbox usefully. `aria-checked="mixed"` is well defined on a native checkbox and less certain on a tree row. Driving it with VoiceOver answers this.
- Whether path compression for single-child directory chains is worth it. VS Code has it on by default, and it shortens deep chains considerably. A compressed row's checkbox needs an unambiguous scope, because a folder's checkbox means something specific here.

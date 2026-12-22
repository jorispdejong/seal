# Intent

## What & why

Seal's premise is that secret files stay where they are. They are sealed in place, at their own paths, inside the user's own repository. A person cannot see that premise. They see only what the interface draws.

What they believe governs whether they trust the tool with the only copy of a credential. A user who thinks Seal took their files expects to get them back. A user who understands that Seal covers files in place already knows the files never went anywhere.

These things in an interface undermine that belief:

- **A list of paths.** A flat list divorced from the directory structure is an inventory. An inventory reads as files taken out of the repository.
- **A word that pulls things in**, such as *import*. It tells the user that their files went somewhere.

## Approach

Adopting a repository and living with one are views of the same thing. They differ in how much of the repository is drawn.

The approach holds when a user who has never seen Seal opens a repository and recognises it as their own. They see what Seal proposes to cover and what it leaves alone. Afterwards they can say, without being told, that their files did not move.

A view of the repository needs the scan to return the repository's structure, so the concern spans the interface and Rust. [scan-shape.md](scan-shape.md) owns the walk and the shape it hands the interface.

### Management is an annotation on the repository

Every surface that shows one repository's files draws the repository's own directory structure, with Seal's state as a mark on the rows.

- **Adopting or rescanning draws the whole repository.** What the scan detected is annotated in place, and every other file is there beside it. [adopting.md](adopting.md) owns this tree.
- **Living with it draws only what Seal manages.** The managed files sit in the same directory structure. [managed-view.md](managed-view.md) owns this surface's shape.

The scan's classification is a per-row annotation and never a grouping. Grouping by Seal's judgement makes the screen Seal's list. The tree makes it the user's repository with Seal's judgement written on it.

### A folder check reaches only detected files

Checking a folder selects the files the scan detected beneath it and leaves the rest alone. The rule guards against damage and not only confusion. [adopting.md](adopting.md) holds the selection contract.

### What Seal does not look in is shown, and says so

The build outputs and dependency trees the scan skips appear in the tree and are marked as skipped. A tree without them would not be the repository.

### The vocabulary is *manage*

The words describe something done to a file where it lies. [vocabulary.md](vocabulary.md) owns them, and the assurance that files stay where they are.

# Plans

- [x] [vocabulary.md](vocabulary.md) -> the words for bringing files under Seal, and the assurance that files do not move
- [x] [scan-shape.md](scan-shape.md) -> what the scan hands the interface: the structure of the repository with candidates marked on it
- [~] [adopting.md](adopting.md) -> the whole-repository tree: its rows, its selection, its expansion and its keyboard and assistive-technology contract
- [x] [managed-view.md](managed-view.md) -> the steady-state shape: the managed files drawn in the repository's own directories

# Cursor

The keyboard step of [adopting.md](adopting.md), then the test of the folder's middle state.

# Open threads

No open threads.

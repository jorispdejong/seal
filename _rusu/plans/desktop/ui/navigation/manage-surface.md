# The manage surface

## What & why

This is the screen on which a user decides whether to trust Seal with a credential. The product owner's standard for it is that a production interface shows elegance and minimalism while it still exposes every operation its subject affords. A cluttered panel fails that, and so does a surface too spare to act on.

This plan is the layout of the surface, its header and footer, its filter, and every state it can occupy. The contract of the tree belongs to [adopting.md](../repo-layer/adopting.md), what the scan returns to [scan-shape.md](../repo-layer/scan-shape.md), and the words on the surface to [vocabulary.md](../repo-layer/vocabulary.md).

## Approach

[_docs/tree-picker-research.md](_docs/tree-picker-research.md) surveys how other products build a tree picker.

### The surface is a frame, not a document

It is a grid at the window's full height, with a fixed header, one scrolling region and a fixed footer. The header holds what the user is acting on and the footer holds both actions. So the confirm button's count, which states the extent of the act, is visible at every scroll position.

The grid gets its height from [the shell](frame.md). The header's divider appears only once the tree has scrolled beneath it.

### The header

The heading names the act and the repository, and a rescan has a heading of its own ([vocabulary.md](../repo-layer/vocabulary.md)). A toggletip follows it, the path sits beneath it, and the filter is at the trailing edge.

The layout holds no sentence, because the toggletip carries the explanation. It holds the assurances of [vocabulary.md](../repo-layer/vocabulary.md), and says that a rescan changes nothing already managed. It also names every folder the scan skipped and says why.

### The footer

A tally at the leading edge states the selection, and how many files are already managed and left alone. `Cancel` and the confirm button sit at the trailing edge. The confirm button counts the files it will act on, and it is disabled while nothing is selected. Confirming opens the repository, because the next thing to do is there. `Escape` cancels when the focus is inside the surface.

### The row

A row is `40px`, with an indent, a twisty, a checkbox, a name and an annotation. The lanes before the name have fixed widths, so names at one depth start at the same place whatever kind of row they are on. A name takes the remaining width and truncates, and never wraps. The annotation sits at the trailing edge, so the eye reads the annotations as one column.

An already managed file draws the copper bar in the checkbox's lane, on the sealed wash, with *already managed* at the trailing edge. The *not searched* of a skipped folder ([adopting.md](../repo-layer/adopting.md)) sits there too.

A row draws a pointer exactly when a press on it does something. A press on a folder that holds detected files selects them, and a press on any other folder opens or closes it. A folder whose detected files are all managed is the exception, which [adopting.md](../repo-layer/adopting.md) holds as an open thread. A skipped folder and an already managed file draw no pointer and do not light up on hover.

### An annotation earns its place or is not drawn

The reason the scan gives for flagging a file is worth a column only where it says something the filename does not. A user cannot read *a private key* off `id_ed25519`. *An environment file* beside `.env` restates its own row, and it would be the most repeated text on the surface.

So the classifier gives no reason where the name is the reason. The tree does not suppress one it was given, because only the classifier knows that its answer adds nothing.

### The surface owns its own scan

It opens first and scans second, so the choice of folder is acknowledged at once.

- **Scanning** names the repository, after 250ms. A fast scan shows nothing, so nothing flashes.
- **Failed** is an alert inside the surface, with a retry on the folder the user already chose.
- **Nothing recognised** draws the whole tree with nothing checked, and the footer says so. The user can still choose any file.

### Finding a file the scan did not detect

The tree opens along the detected files, so the filter is how a user reaches any other.

- It matches case-insensitively on the path, so naming a folder reveals everything under it.
- It prunes to the matches and keeps their ancestors.
- Clearing it restores exactly the expansion in force before the first keystroke.
- It never touches the selection. The tally and the confirm button keep stating the whole selection, because a narrowed count would understate what confirming does.
- With no match the region says so and offers to clear the field.

The tree stays operable while filtered. The revealed folders are added to the user's own expansion and do not replace it. Handing the tree the revealed set alone would make every twisty inert, because a press would write to state the render ignores.

### A live selection outlives a background failure

The selection is the user's work. A look at the disk that fails or reports a lock while the surface is open changes nothing on it ([freshness.md](freshness.md)).

The scan and the confirm read the registry and not the session, so neither runs into a lock of its own accord. A confirm that did report one would lose the selection. The act it exists for cannot happen then, so the window locks and the user unlocks before adding anything.

## Steps

- [x] The frame, with the tree as the only scrolling region.
- [x] Every row that draws a pointer responds, and an inert row does not claim to.
- [x] The states: scanning, failed, nothing recognised and no match.
- [ ] The focus moved into the surface when it opens, onto the least destructive control. Nothing takes the focus, so `Escape` does nothing until the user presses something on the surface.
- [ ] A failed confirm that says so on the surface. The message goes to the problem banner, which is not drawn while the surface is open, so the user sees nothing happen.
- [ ] `Cancel` during a scan that stays cancelled. The surface closes, and opens again when the scan returns.
- [x] The filter.
- [x] The annotation as a column, and a skipped folder saying so on its row.
- [x] The heading and the footer of a rescan.
- [x] Tests for each rule above that is marked done, and driven checks of the frame, the filter and the row's geometry.

## Open threads

- Whether a press on a folder that holds detected files keeps selecting them waits for the answer to q-b3c5. [The research](_docs/tree-picker-research.md) recommends the checkbox as the only target that selects, because a press that can queue a directory's secrets should need aiming.

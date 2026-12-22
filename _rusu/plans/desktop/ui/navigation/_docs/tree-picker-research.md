# UX research: a file-tree picker with fixed chrome

The survey behind [manage-surface.md](../manage-surface.md), made by following [the research procedure](../../../../../conventions/ux-research.md). It works inside [adopting.md](../../repo-layer/adopting.md), which owns the tree's contract. A finding that would break that contract is refused in Tier 3.

# Concern

A checkbox tree draws the user's entire repository, with the files Seal detected as probable secrets already checked. The user reviews that proposal, adjusts it and confirms. Confirming records what Seal manages and encrypts nothing.

The surface has to read as trustworthy and precise, to be minimal, and still to offer every operation on what it shows. The question for the survey is what other products keep fixed around such a tree, and what each press on a row does.

# Sources surveyed

## VS Code's Explorer and Source Control view

VS Code is the reference implementation for a file tree with state per row and bulk actions.

- **Opening and expanding are separate settings.** `workbench.list.openMode` governs opening an item, and `workbench.tree.expandMode` governs expanding a folder. Both default to `singleClick`. Under `doubleClick` a click on the twisty itself still expands at once.
- **Indent guides** appear on hover by default (`workbench.tree.renderIndentGuides`), over an indent of 8px (`workbench.tree.indent`).
- **Compact folders** are on by default (`explorer.compactFolders`) and draw a chain without branches as one row. The documentation covers their cost at length, because each segment of such a row needs its own click, rename, drag and multi-select.
- **Sticky scroll** is on by default (`workbench.tree.enableStickyScroll`). It pins the ancestors of the topmost visible row, up to 7 of them and about 40% of the view's height.
- **Find** opens inside a focused tree with a toggle between filter and highlight. Filter prunes the tree to the matches and keeps their ancestors. Highlight leaves everything visible and cycles the matches.
- **The Source Control view** stages through a `+` revealed on hover, while a click on the row opens the diff. Rows carry a status letter (M, U, A, D) in a colour. `scm.defaultViewMode` picks a tree or a list. Bulk actions sit in the view's title bar.
- **The extension API** models a checkbox as `TreeItem.checkboxState`, which is a state apart from the selection of the row.

## GitHub's file tree

- **A chain of directories with one child each** collapses into one compound row, such as `foo/bar/baz`.
- **The filter over changed files** matches on path segments, so it shows every file under a matching folder.
- **The tree of a pull request** appears only above two changed files and at a sufficient window width.
- **Comment, error and warning indicators** sit in the rows, so a reviewer finds the files that need attention without opening each diff.
- **The viewed checkbox** sits on each file's header. It collapses the diff and feeds a progress bar. It clears itself with a badge when the file changes underneath it.
- **File headers stick** to the top while a diff of many files scrolls.
- **The panel is resizable.** An experimental virtualization mode disables the browser's own Find, which is a stated cost of virtualizing.

## GitHub Desktop

This is the closest analogue, and its behaviour is confirmed in its source.

- **A click on a row selects the file to show its diff and does not change its inclusion.** Space or Enter on the row does change it, through a separate code path. For a pointer the checkbox is the only control that changes what is committed.
- **The master checkbox has three states,** with an explicit `Mixed` value when some files are included.
- **The header counts the changed files,** as in "N changed files", or "M of N changed files" under a filter. It carries no count of the selected ones, and a request to add that was closed.
- **The commit button states the count and the destination,** as in "Commit 3 files to main".
- **The message box and that button sit in a fixed panel** below the scrolling list.
- **The list is flat.** A tree view is a much-requested feature that it lacks.

## Tower, GitKraken, Fork and Sublime Merge

These strong peers corroborate the same split.

- **Tower** has a checkbox per file with three states, and the half-checked one marks a partially staged file.
- **GitKraken** has no checkboxes. Staging is a button per row revealed on hover, plus a bulk action. Its documentation states that a click on a file opens its diff, which confirms that the row belongs to viewing.
- **Fork** has a toggle between tree and list on the file list.

All of them dock the commit message and its button in a persistent panel beside the scrolling files. None was confirmed to state a count on the button, so that appears to be GitHub Desktop's own refinement.

## Finder's list view and NSOpenPanel

This is the native expectation a user arrives with.

- **A click on a folder row selects it and does not expand it.** The disclosure triangle is a separate target that expands in place. `NSOutlineView`, on which the list view is built, documents the same separation.
- **Option-click on the triangle** expands the whole subtree.
- **A double-click** opens the folder in place of the window's contents.
- **Right Arrow** expands the selected folder without moving the selection, and Left Arrow collapses it.
- **`NSOpenPanel` has a fixed bottom bar** with Cancel and the action button. The action button is rightmost and bound to Return, and Escape dismisses.
- **The label of that button can be set** through the `prompt` property. So the native convention is that the button states what will happen.

## Backup and sync selection trees

- **Dropbox selective sync** is a checkbox tree in a dialog. Checking a parent includes everything beneath it, the triangle expands, and a fixed Update button applies the choice.
- **Arq** has a checkbox tree per backup folder, in which the user unchecks single items.
- **A mixed checkbox** means that the folder is selected and something under it is excluded. This is the standard idiom of the category.
- **Time Machine** uses a flat list with add and remove for its exclusions, and no checkbox tree.

None of the sync tools was confirmed to show a running total of what is selected. They state the extent of the act more weakly than the git clients do.

## Installer component trees

This is the classic shape of a fixed header, a scrolling body and a fixed footer. The Visual Studio Installer splits coarse workloads from a fine-grained tree of components. It keeps a running total of the required space beside the confirming action while the list scrolls. The Customize pane of the macOS installer is a checkbox tree driven by `choices-outline`.

The durable lesson is the shape and the running total.

## The ARIA Authoring Practices on trees and modal dialogs

For a tree:

- **One kind of selection state.** Some design systems use `aria-selected` for a single selection and `aria-checked` for several. The guide strongly recommends a tree that needs only one of them.
- **Enter** performs the default action of a node, which for a parent can be to open or close it.
- **Right Arrow** opens a closed node without moving the focus. **Left Arrow** closes an open node, or moves to the parent.
- **Home and End** move to the first and last focusable node and open nothing.
- **Space** toggles the selection of the focused node in the multi-select model.
- **`*`** is optional and expands all siblings of the current node.
- **Typeahead** is recommended. Typing a character moves the focus to the next node that starts with it.
- **Selection and focus are distinct.** Moving the focus does not change what is selected. The examples state no rule for the mouse.

For a modal dialog:

- The windows behind it are inert, and `aria-modal="true"` is claimed only when they are.
- Tab and Shift+Tab cycle within it, and Escape closes it.
- `aria-labelledby` points at a visible title.
- For an act of high consequence, the initial focus goes to the least destructive option.

## Material and Apple on fixed chrome over a scrolling body

Both converge on one treatment. In Material a dialog's title and actions stay fixed while the middle scrolls. A divider appears only once content has scrolled beneath the fixed part.

Apple's scroll edge effect is the native form of the same idea. It separates a toolbar from the content that scrolls behind it, in place of a permanent divider. The hard variant is mostly for macOS. It is applied once per view and is not decoration.

On macOS a sheet is always modal. The confirming button is rightmost with Cancel to its left, Return activates the default button and Escape dismisses.

## Nielsen Norman Group on response times

These limits decide the loading treatment.

- **Up to 0.1 seconds** feels instantaneous and needs no feedback.
- **Up to 1 second** keeps the user's flow of thought. A looped animation below this limit distracts, because the user cannot follow it.
- **Up to 10 seconds** keeps the user's attention. A light busy indicator suits the range from 1 to 10 seconds, and a progress bar suits anything longer.

Delaying a spinner by about 250 to 500ms keeps a fast operation from flashing one. That is a broad practice of the community and not a published number of this source.

# Findings

## Tier 1, table stakes

- **A click on a row does something, and in a browsing tree that is expansion.** VS Code expands on a single click. Finder selects on the row and expands on the triangle. No surveyed product has a row that swallows a click silently.
- **A fixed header, a scrolling body and a fixed footer.** Every git client docks its commit panel, every installer keeps its footer, and `NSOpenPanel` fixes its bottom bar. Material and Apple both specify it.
- **The action button states the extent of the act.** GitHub Desktop's button is the sharpest instance, `prompt` in `NSOpenPanel` is the native one, and the installer's running total is the same instinct. The count is the surface's whole safety statement, so it stays in view.
- **A separate twisty that always responds.** Finder, VS Code, Dropbox and every outline view give expansion its own target. A pruned row has no twisty at all.
- **Folder checkboxes with three states.** Tower, GitHub Desktop and the backup tools all have them.
- **The row click never changes what the operation acts on.** GitHub Desktop routes the click to viewing and the inclusion to the checkbox. GitKraken reserves the row for the diff without having a checkbox. The stakes are higher here than in any source, because the operation queues files for encryption.
- **Full keyboard operability against the ARIA tree model.** That is arrows to move and expand, Space to toggle, Enter for the default action, Home and End, a roving tabindex and a visible focus ring.
- **Every state designed in the surface's own language.**

## Tier 2, high value

- **A filter over the tree.** The two densest sources, VS Code and GitHub, both have one. The measurement decides it here. At 42,123 rows with a narrow expansion, a file the scan did not detect is reachable only by opening the chain of folders to it by hand. This is the strongest item of the tier, and the easiest to misjudge as polish.
- **Indent guides.** VS Code draws them on hover at an indent of 8px. Repositories measured for this product reach thirteen levels deep, where tracing a row to its parent is otherwise guesswork.
- **Sticky ancestors while scrolling.** VS Code pins up to 7, and GitHub pins its file headers. Losing the parents off the top of a long branch costs the user their orientation.
- **An annotation per row that says why a file was proposed.** GitHub's indicators in the tree confirm that the reason belongs on the row and not in a legend.
- **A count of what is below the fold,** as in GitHub Desktop's header.
- **A divider that appears only once content has scrolled under the fixed chrome,** as Material and Apple specify. It makes fixed chrome read as deliberate.
- **Real modal semantics.** These are `role="dialog"`, `aria-modal`, a focus trap, Escape to cancel, and the initial focus on the least destructive control.

## Tier 3, out of scope

- **Compact folder chains,** as in VS Code and GitHub. They are valuable at depth, and an open thread in [adopting.md](../../repo-layer/adopting.md). The scope of the checkbox on a compressed row is ambiguous, and each segment needs its own handling. That cost lands on the one invariant that guards against breaking a user's build.
- **Virtualization.** A collapsed directory costs one row, and the branches that stay collapsed are the enormous ones, because nothing in them is preselected. Virtualizing also costs GitHub the browser's own Find.
- **A toggle between tree and list,** as in Fork. The point of this surface is that the repository is drawn as itself, and a flat list takes that away.
- **Expanding everything at once,** by Option-click as in Finder or by the optional `*`. On a repository of 42,123 rows one keystroke would put thousands of rows in the document. That defeats the bound that makes the surface work.
- **Selecting parts of a file,** as in Sublime Merge and Tower. Seal manages whole files.
- **A vocabulary of status letters,** as in VS Code. The tree has two channels, which are the accent for management and dimming for out of scope. Coloured letters would be a third one, and clutter.
- **Selecting several rows by modifier-click, Shift-click, Shift+Arrow or Ctrl+A.** Selection here means checked for management, so the tree has no row selection to extend. `Ctrl+A` would check every file of the repository, which is the catastrophe the scope of the folder checkbox exists to prevent.
- **Persisting expansion, filter text or scroll position between visits.** The memory-only webview rules it out, and expansion is computed on arrival by design.
- **A tree pane that resizes by dragging,** as in GitHub. This surface has no second pane to trade width with.
- **A progress bar over the scan.** The scan measured 0.09 seconds on a monorepo of 42,123 rows, far below the 10 seconds at which a progress bar earns its place.

# Best-practice rules

1. **A row that draws `cursor: pointer` responds to a click.** A row that cannot act, such as a pruned directory, draws neither the pointer nor a twisty.
2. **A pointer changes what the operation acts on only through the checkbox.** This is GitHub Desktop's split, and it matters more here because the operation queues files for encryption. The manage surface differs on one point, a press on a folder that holds detected files, which is an open thread in [manage-surface.md](../manage-surface.md).
3. **Expansion and selection stay separate axes** for pointer, keyboard and assistive technology alike. Browsing never queues a file.
4. **A folder's checkbox reaches only the detected candidates beneath it, never every file.** No filter, keyboard accelerator or select-all widens a bulk selection past the detected set.
5. **The chrome is fixed and the tree is the only scrolling region.** The repository's identity and both actions are visible at every scroll position, in every state.
6. **The primary action names the operation and counts its objects,** so its extent is legible before the click.
7. **The divider between the fixed chrome and the tree appears only when content is scrolled beneath it.** A permanent border reads as a stuck bar.
8. **A collapsed directory renders none of its children,** also while filtered. A tree that builds every row and hides them with styling pays for all 42,123 invisibly.
9. **A filter changes what is visible, never what is selected.** Clearing it restores the expansion the user had before typing.
10. **The surface never states a fact it does not have.** Scanning, failed, no candidates and no files are different things, and each is drawn as itself.
11. **Selection is `aria-checked` alone, with `mixed` on a partially covered folder.** An `aria-selected="false"` on every row makes a screen reader announce "not selected" on all of them.
12. **The initial focus goes to the least destructive control,** and Escape cancels without confirming.
13. **The assurances live behind the info affordance, and no sentence sits in the layout.** They are that confirming encrypts nothing, that files stay where they are, and that a rescan changes nothing already managed. A sentence explaining the tree would be evidence that the tree had failed to explain itself.
14. **A loading treatment is delayed past the point where it would flash.** It never becomes a progress bar for an operation measured in tenths of a second.

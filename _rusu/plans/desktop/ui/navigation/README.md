# Intent

## What & why

What Seal manages sits at three altitudes: the repositories, the files inside one, and the contents of one file. Each altitude has work of its own. The repositories altitude answers whether anything is readable that should not be. The repository altitude acts on files. The file altitude edits variables. Each needs the whole window for that work, and the navigation between them is used only now and then.

An exposed file is the one fact that cannot wait for the person to navigate to it.

## Approach

[_docs/navigation-research.md](_docs/navigation-research.md) surveys the prior art. The product owner named two products as the reference: Supabase for moving between projects, and Vercel for editing environment variables.

### One route, three altitudes

Three full-width surfaces, one per altitude, sit under a breadcrumb trail in the title bar. The trail is the only navigation chrome.

- **Repositories** lists every managed repository as a full-width row.
- **Repository** draws one repository's managed files as a tree.
- **File** holds one file's contents, which for an env file is the variable editor.

Navigation is a route held in interface state. [breadcrumbs.md](breadcrumbs.md) owns the route and the trail that expresses it.

### One frame around every surface

The window has one frame, which is a title strip over a main region. Every surface renders inside it, and none draws its own. [frame.md](frame.md) owns the frame and what the strip holds.

### An exposure is raised at every altitude

[The exposure journey](../../../journeys/exposure.md) requires the product to raise an exposure wherever the user happens to be.

- **At the repositories altitude** the washed row says it, in place, with the fix beside it.
- **At the deeper altitudes** an indicator in the strip says it. [frame.md](frame.md) owns it.

### A surface's states are the same surface

A screen that says "nothing here" while it is still loading, or after a read failed, states a fact it does not have. So loading, empty and failed look different at every altitude. [states.md](states.md) holds the rule.

# Plans

- [x] [frame.md](frame.md) -> the frame every surface renders inside, what its strip holds, and the exposure indicator
- [x] [title-bar.md](title-bar.md) -> the title strip as a window control surface: drag, double-click zoom, and the centred window controls
- [~] [theme.md](theme.md) -> light, dark and system themes, and the store that keeps the choice between launches
- [~] [breadcrumbs.md](breadcrumbs.md) -> the route and the trail that expresses it
- [x] [repositories.md](repositories.md) -> the repositories altitude: rows, a tick per managed file, the filter, and adding
- [~] [files.md](files.md) -> the repository altitude: the managed files as a tree over their own directories
- [~] [file.md](file.md) -> the file altitude: the frame around the variable editor, its states, and the resume after a lock
- [~] [shape.md](shape.md) -> the shared visual language: typefaces, type scale, radii, row metrics and elevation
- [x] [states.md](states.md) -> the rule for the states beyond populated, at all three altitudes
- [x] [icons.md](icons.md) -> the icon component and its closed set of glyphs
- [x] [disclosure-primitive.md](disclosure-primitive.md) -> one implementation of the contract every popover follows
- [~] [manage-surface.md](manage-surface.md) -> the surface on which a repository is adopted or rescanned
- [x] [palette.md](palette.md) -> the palette, and the role rule that governs where each colour appears
- [x] [freshness.md](freshness.md) -> when the product looks at the disk again, and what it says about what it saw
- [~] [editing/](editing/README.md) -> the full editing vocabulary for an env file
- [x] [ceremony.md](ceremony.md) -> which acts the interface stops to confirm, and which it performs
- [x] [file-jump.md](file-jump.md) -> the trail's menu, which reaches a file in any repository
- [~] [seal-all.md](seal-all.md) -> sealing every unsealed file of a repository in one action

# Cursor

[editing/](editing/README.md) is next and holds the largest open work. [file.md](file.md) follows, because leaving a file can lose the edits of the user. That step waits for the answer to q-a1f3. Then comes [breadcrumbs.md](breadcrumbs.md), because a file that was left can stay decrypted in memory. The smaller steps are in [manage-surface.md](manage-surface.md), [files.md](files.md), [seal-all.md](seal-all.md), [theme.md](theme.md) and [shape.md](shape.md).

# Open threads

- The lists of repositories and files have fixed lanes, so only the name gives when the window narrows. The lanes are set against the default width and want judging at the minimum one.

# Supporting docs

- Before changing the navigation model, read [navigation-research.md](_docs/navigation-research.md). It holds the prior art behind the trail and what was refused.
- Before changing a colour's role, read [palette-research.md](_docs/palette-research.md). It holds the survey of minimal palettes and the contrast rules.
- Before changing how the manage surface's tree responds, read [tree-picker-research.md](_docs/tree-picker-research.md). It holds the survey of tree pickers.

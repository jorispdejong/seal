# The jump menu

## What & why

Crossing an altitude costs the altitude. To open a file in another repository, a person would go to that repository, wait for its surface, and pick the file there. The product owner asks for any file in any repository to be two gestures away from anywhere.

This plan is the menu of the trail, with the repositories in the first panel and the managed files of one repository in the second. The route and the trail belong to [breadcrumbs.md](breadcrumbs.md), and the file altitude to [file.md](file.md).

## Approach

The menu has the same content at every altitude. It holds every repository, and through each of them every managed file. Only the marking of *current* changes with the route. Nothing is marked at the repositories altitude, because that altitude is not one of the options.

It draws the observation the screens draw. One observation carries every repository with its full file list, so the menu needs no fetch, no loading state and no staleness rule of its own.

The first panel lists repositories, broken ones first, in the same order as [the repositories list](repositories.md). Each row carries the repository's own state bar. It is red if any file's seal broke, copper if any file is sealed, a quieter grey if Seal could read none of them, and faint otherwise. Pressing a repository opens it. `Add repository` closes the menu and starts the same add flow as the list. On a fresh install it is the only thing the menu offers.

The second panel opens beside the first and lists the repository's managed files, each wearing the state language of the file line. So a developer can see what is sealed across every repository without going anywhere.

The second panel groups by directory and does not recurse. It is 280px wide, so it draws one header row per directory that holds files, with the files a single step beneath. The header is labelled with the whole path, joined as `apps / app`. Every file sits one level down whatever its depth, and no row is pushed off the edge. Files at the repository's root come last. The headers collapse, as the folders of [the repository tree](files.md) do.

The two panels are siblings and align at the top. A second panel nested in a row of the first would be clipped, because the first panel scrolls. Aligning it to the hovered row would need a live measurement against scrolling and resizing. The row it belongs to is marked by its hover, its focus and `aria-expanded`.

Both surfaces the menu reaches have a filter, so the menu carries none. A jump control is for a user who knows where they are going. The panels scroll when they are long.

### Opening the second panel

The pointer opens it by hovering a repository. The keyboard opens it with `ArrowRight` and closes it with `ArrowLeft`, moving focus into and out of the second panel. `ArrowUp` and `ArrowDown` move through a panel and wrap. Moving to another repository closes the second panel. `Enter` and `Space` activate the focused row. `Escape` closes the menu and puts focus back on the chevron.

The menu handles `Enter` and `Space` itself, because a row with `role="menuitem"` does not get them from its native button. [The desktop memory](../../MEMORY.md) holds the reason.

The harness cannot produce hover ([the desktop memory](../../MEMORY.md)), so the keyboard path is the one with automated proof. It is the affordance that must not break, and hover is the enhancement.

## Steps

- [x] The two panels, the state language in both, and the keyboard contract.
- [x] Tests: the grouping by directory, the conditions, folding, and reaching a file in a repository the user is not standing in.
- [x] A driven check in the settling-in scenario that opens a file in the other repository by the keyboard, proven by the variable in it.

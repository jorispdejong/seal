# The repositories list

## What & why

A person has to see at a glance whether everything Seal manages is protected, across every repository. Every launch arrives here, so this is also the first screen of a fresh install, with nothing on it yet.

This plan is the list of repositories, its toolbar, the menu on each row, and the states that replace the list. The flow that adding a repository opens belongs to [manage-surface.md](manage-surface.md), and the trail above the list to [breadcrumbs.md](breadcrumbs.md).

## Approach

The surface is a list of full-width rows. [The research](_docs/navigation-research.md) holds the behaviour it draws on, and its layout and state language are the product owner's design.

The trail says where the user is, so the screen carries no title.

### The toolbar

A filter field sits at the leading edge and `Add repository` at the trailing edge. The list is small enough to scan, so it needs no sort control, status filter or view toggle.

`Add repository` is outlined here and filled only in the empty state. A screen with a list on it has more than one reasonable thing to do. A screen with nothing on it has one. The action is disabled only while loading.

The filter matches a case-insensitive substring of the repository's name or path. It filters and never reorders, so a row does not move under the pointer.

A repository whose seal broke sorts to the top, and nothing else reorders the list. The other repositories keep the registry's order. The sort is derived on every render and has no condition on when it may move, because such a condition would be a case in which the alarm is withheld.

`Add repository` asks for a folder and then scans it ([manage-surface.md](manage-surface.md)). Cancelling the folder dialog does nothing. Adding a folder Seal already manages opens that repository, and no scan runs. Bringing in a file Seal missed is `Scan for more files`.

### The row

A row is `72px`. Its lanes are the repository's name and path, its ticks, its actions, and the overflow menu. All but the first are fixed widths, so they line up down the list whether or not a row fills them.

A tick per managed file replaces every count. A sealed file is copper, a file that is not sealed is faint and shorter, and a broken seal is red and tallest. A file Seal could not read has the short tick in a quieter grey, and a file gone from disk leaves a gap. Height tells broken, sealed and not sealed apart, so the row is readable to someone who cannot separate the hues.

Nine ticks is the cap, and the remainder is counted as `+n`. Up to nine the ticks are in file order. **Beyond nine the broken ones come first,** so a broken seal always shows among the ticks.

The ticks carry an accessible name that states the count and the breakdown in words.

The whole row navigates. The name is a real button whose hit area is stretched over the row. The overflow menu and the row's own actions sit above that area, so opening the menu never also navigates.

A repository whose seal broke takes the red wash, a toggletip that explains what a broken seal is, and a `Seal` action that is drawn at rest and seals the broken files. A repository that only holds unsealed files takes no red, because that is a resting state the developer chose.

A repository whose files are all [unknown](freshness.md) says it could not be read. A single dash replaces its ticks, its name and path recede, and the row offers `Try again`. The dash carries that statement as its accessible name. The trigger is that all files are unknown and not that the overview failed, which is the error state below. Where only some files are unknown the ticks stay.

### The menu

The menu holds `Seal every file` where there is something to seal ([seal-all.md](seal-all.md)), `Scan for more files`, and `Stop managing this repository` in the danger treatment. Unsealing belongs to a file and is reached there ([files.md](files.md)).

### Every state the surface can occupy

- **Nothing yet** replaces the list and the toolbar with *Nothing is under Seal yet.* and the one action there is.
- **Loading** is three skeleton rows in the list's own shape, marked `aria-busy`. The filter is disabled. The skeleton's pulse is dropped under `prefers-reduced-motion`.
- **Error** replaces the list and the toolbar. It says that Seal could not read what it manages, that nothing on disk was touched, and that every sealed file is still sealed. It offers a retry. It is not red, because Seal failing to read its own records is not an exposure. [MEMORY.md](MEMORY.md) holds how the state is produced in a check.
- **No match** replaces the list with the statement, the text that matched nothing, and `Clear`.
- **Excessive** is more rows. A row keeps its height, and its name and path truncate at their end. The path carries its full value in a `title`.

The surface carries `data-surface="repositories"`, which the driven scenarios anchor on.

## Steps

- [x] The list and its row, with whole-row navigation and a tick per managed file.
- [x] The toolbar with the filter and the add action.
- [x] The menu with the repository's operations.
- [x] A repository whose seal broke at the top of the list.
- [x] The row of a repository Seal could not read.
- [x] Every state: nothing yet, loading, error, excessive and no match.
- [x] Tests for each rule above.

## Open threads

- Nothing virtualizes. Every row is in the document, which suits the handful of repositories a user has.

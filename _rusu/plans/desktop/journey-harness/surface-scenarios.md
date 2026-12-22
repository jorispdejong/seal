# The scenarios of a surface

## What & why

A surface can break at a size, a depth or a width that no task visits. Its stylesheet then reads as correct in the working and in the broken case, and a scenario that drives a task passes in both. Only the running layout tells the two apart.

This plan is the scenarios that measure a surface. How a run launches the application, and the rules a scenario follows, belong to [runner.md](runner.md). The scenarios that drive a journey are in [journey-scenarios.md](journey-scenarios.md).

## Approach

### `window-frame`

`bun run e2e:frame` drives the window's own frame across the locked screen, the manage surface and the password change.

- Each surface carries a drag region and starts below the platform's window controls.
- The strip on the locked screen draws the same bar and divider as elsewhere.
- On the manage surface, the tree region is the element that scrolls, and the document stays still. The surface is no taller than the window. Its header and footer stay in view with the tree scrolled to its end.

### `manage-filter`

`bun run e2e:filter` drives the filter of the manage surface. Its repository holds an undetected file three directories deep, in a chain nothing expands. The filter exists for that case. No journey walks it, because the fixture of every journey puts its secrets where the scan finds them.

- The filter reveals the file by its name and by the path above it, and prunes what does not match.
- The surface says so when nothing matches.
- The statement of what is selected keeps counting the whole selection, visible or not.
- Clearing the filter restores the tree and closes the folders that only the filter had opened.

### `manage-density`

`bun run e2e:density` drives a repository that holds rows of both kinds at the same depth, a pruned folder, and a 242-character name.

- The right edges of the annotations line up.
- Every name at one depth starts at the same x.
- The long name is one line high. The check also requires the name to be genuinely clipped, for the reason in [the navigation memory](../ui/navigation/MEMORY.md).
- The folder that was not searched says so on its own row.

### `manage-readable`

`bun run e2e:readable` drives readable files beside sealed ones.

- A readable file opens, its header offers sealing, and its footer enables `Save` only after a change. Revealing a value is not a change.
- Discarding asks first, and a confirmed discard leaves the file.
- A readable row offers `Seal` and a sealed row does not. Choosing files belongs to the manage surface, so no row carries a checkbox.
- Unsealing a file asks nothing, keeps it managed and raises no alert. The file can then be sealed again.
- One press seals every file that is left, and the menu stops offering it once nothing is.
- Adding a folder Seal already manages opens that repository, with no dialog.
- The click targets of a row, the heights of the breadcrumb menu's rows, the layout of the add action and the right edge of the toggletip are measured.

### `large-file`

`bun run e2e:largefile` seals and opens an env file of 400 variables. No journey uses a file of that size, and a surface can break at it.

- Every variable has a row, and the surface states no count.
- The surface keeps the height of the window, and the document does not scroll.
- The save control stays on screen with the rows scrolled to their end.

### `row-density`

`bun run e2e:density-row` measures the rows of an open file. It is run by hand and not by the workflow.

- A row costs one tab stop, and every control in it is at least 24px on both axes.
- A row is one line wherever it fits on one, and stacks once it does not.
- A row shows its reveal control and its menu, and no other control.

### `title-bar`

This scenario drives the strip as a window control surface. It measures that a drag moves the window, that the controls in the strip work, that the theme applies at a press, and that the text of the strip cannot be selected.

It is run by hand, by naming its spec to the shared configuration. Its drag check cannot pass under the harness ([the navigation memory](../ui/navigation/MEMORY.md)), so the workflow leaves it out.

## Steps

- [x] The scenarios of a surface

## Open threads

- Whether `row-density` can join the workflow. It sizes the window in device pixels, so the display scale of the hosted runner matters.

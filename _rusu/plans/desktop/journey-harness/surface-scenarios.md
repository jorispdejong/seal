# The scenarios of a surface

## What & why

These are not journeys. Each exists because a defect of its kind is invisible to every scenario that drives a *task*, and most measure geometry off the running layout, because the CSS reads as correct in both the working and the broken case.

How a run launches the application, and the rules a scenario follows, belong to [runner.md](runner.md). The scenarios that drive a journey are in [journey-scenarios.md](journey-scenarios.md).

## Approach

**`window-frame`** (`bun run e2e:frame`) drives the window's own frame across the locked screen, the manage surface and the password change. It asserts that each carries a drag region, starts below the platform's window controls, and, for the manage surface, that its tree region is the scrolling element while the document is not.

**`manage-filter`** (`bun run e2e:filter`) drives the manage surface's filter against a repository holding an undetected file three directories deep in a chain nothing expands. That is the case the filter exists for and the one no journey walks, since every journey's fixture puts its secrets where the scan finds them. It measures the pruning, the path match, that the selection statement does not narrow to the visible set, and that clearing restores the tree without leaving the filter's own expansion behind.

**`manage-density`** (`bun run e2e:density`) drives a repository holding rows of both kinds at the same depth, a pruned folder, and a 242-character name. It measures the annotations' right edges against each other, every name's x against its depth, the long name's height against its line height, and that the folder that was not searched says so on its own row. The truncation check measures the name and not the row, whose height is constant while the name overflows. It asserts both that the name is one line tall and that it is genuinely clipped, so a fixture that happens to fit fails rather than passes.

**`manage-readable`** (`bun run e2e:readable`) drives readable files beside sealed ones: opening a readable file, what its header and footer offer, the discard that asks first, and unsealing a file and sealing it again without an alert on the user's own choice. It also measures the click targets of a row and the heights of the breadcrumb menu's rows.

**`large-file`** (`bun run e2e:largefile`) seals and opens an env file of **400 variables**, because the size at which a surface breaks is not a size a journey uses. It measures every row present, the surface at the window's height rather than its content's, the document not scrolling, the save control on screen with the rows scrolled to their end, and no count stated.

**`editing`** (`bun run e2e:editing`) drives the whole edit vocabulary through one save and compares the file on disk with what the interface promised. It covers a disabled variable, prose that contains an equals sign, a malformed line that `Correct` refuses, and a readable file that stays readable.

**`row-density`** (`bun run e2e:density-row`) measures one tab stop per row, the target size of every control, one line per row wherever a row fits, and stacking once it cannot. It is not in the workflow.

**`title-bar`** drives the strip as a window control surface. It has no configuration of its own and is not in the workflow, because its drag check cannot pass under the harness ([ui/navigation/MEMORY.md](../ui/navigation/MEMORY.md)).

## Steps

- [x] The scenarios of a surface

## Open threads

No open threads yet.

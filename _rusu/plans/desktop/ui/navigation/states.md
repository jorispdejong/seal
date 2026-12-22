# The states beyond populated

## What & why

These are the states a person meets when they are least sure the product works, such as the first launch, a slow disk or a failed read. A product that says "nothing here" when it means "I do not know yet" is one a user stops trusting with their secrets.

This plan is the rule for the states beyond the populated one, which are empty, loading, error, excessive, degraded and unavailable. How each altitude draws its own states belongs to [repositories.md](repositories.md), [files.md](files.md) and [file.md](file.md).

## Approach

A surface's states are the same surface. Loading is skeleton rows and excessive is more rows. What changes is what the surface holds, and never its layout or its language. The exception is a state in which there is no list to draw: nothing managed yet, a read that failed, or a filter that matched nothing. Those replace the list, because a row-shaped placeholder would claim an answer the surface does not have.

**A surface never states a fact it does not have.** Absent, loading and failed are different things. A surface that awaits a call says it is working while it is. It says the call failed when it did, with the recovery where the user is standing.

A control that is unavailable has its reason in sight. A file gone from disk says why on its line, and `aria-describedby` ties that to the control. A save or a confirm that cannot run stands beside the tally that says nothing changed or nothing is selected, and an invalid name is explained on its row.

The rows are the count. No altitude states how many rows it holds, because a number above a list says the same thing twice.

Nothing grows to fit its content. Rows hold their size and text truncates.

A surface whose operations sit at its foot is a frame. The file editor and the manage surface take the window's height with one scrolling band inside it, so their foot stays reachable whatever they hold.

A state that cannot occur is not built. The plan of the altitude records it as not reachable, with the reason. An unreachable state left in the code reads as a live surface.

## Steps

- [x] Every reachable state at the repositories, repository and file altitudes.

## Open threads

- The path on a repository's row is the only truncated text that carries its full value in a `title`. Whether the other names and paths need one is not settled.

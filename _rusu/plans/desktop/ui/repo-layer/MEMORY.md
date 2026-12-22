# Memory

## A folder's checkbox selects the detected files beneath it, never every file beneath it

A press on a folder's checkbox reaches only the files the scan classified as candidates. **Why:** sealing a file that was meant to stay readable breaks the user's build. No other failure in this flow damages a working repository. A recursive select-all puts it one click away on a monorepo's `src/`. **Mistake it prevents:** implementing the checkbox as the recursive select-all that generic tree components have by default, or reading the narrower reach as a bug and widening it.

## The pruned directories are shown and deliberately cannot be expanded

A directory the scan skips is an inert row marked as not searched. **Why:** leaving it out hides the difference between a deliberate skip and a miss, which is a state [shell-layout.md](../shell-layout.md) forbids collapsing. Opening it means walking `node_modules`, and pruning exists to avoid that file count. **Mistake it prevents:** making these rows expandable like every other directory because the missing twisty looks like an omission, or dropping the rows because they do nothing.

## The tree carries `aria-checked` and never `aria-selected`

The tree is marked multi-selectable, and its rows express selection through `aria-checked` alone. **Why:** `aria-selected="false"` on every row makes screen readers announce "not selected" on all of them, and the ARIA practices call a tree that carries both attributes "extremely rare". **Mistake it prevents:** adding `aria-selected` because `aria-multiselectable` seems to require it.

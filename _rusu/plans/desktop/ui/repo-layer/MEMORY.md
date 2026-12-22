# Memory

## A folder's checkbox selects the detected files beneath it, never every file beneath it

A press on a folder's checkbox reaches only the files the scan classified as candidates. **Why:** sealing a file that was meant to stay readable breaks the user's build. No other failure in this flow damages a working repository. A recursive select-all puts it one click away on a monorepo's `src/`. **Mistake it prevents:** implementing the checkbox as the recursive select-all that generic tree components have by default, or reading the narrower reach as a bug and widening it.

## The pruned directories are shown and deliberately cannot be expanded

A directory the scan skips is an inert row marked as not searched. **Why:** leaving it out hides the difference between a deliberate skip and a miss, which is a state [disclosure.md](../disclosure.md) forbids collapsing. Opening it means walking `node_modules`, and pruning exists to avoid that file count. **Mistake it prevents:** making these rows expandable like every other directory because the missing twisty looks like an omission, or dropping the rows because they do nothing.

## The tree carries `aria-checked` and never `aria-selected`

The tree is marked multi-selectable, and its rows express selection through `aria-checked` alone. **Why:** `aria-selected="false"` on every row makes screen readers announce "not selected" on all of them, and the ARIA practices call a tree that carries both attributes "extremely rare". **Mistake it prevents:** adding `aria-selected` because `aria-multiselectable` seems to require it.

## The manage flow preselects only what the scan judged genuinely secret

Ambiguous files and templates arrive unchecked. **Why:** managing a file is the step before encrypting it, and encrypting a file that was meant to stay readable breaks the user's build with no obvious cause. A file that was left out can be added later. **Mistake it prevents:** adopting select-everything as the friendlier default. A backup tool can do that, because including too much costs it only storage.

## The tree's checkbox resets its padding, because the global input rule would otherwise inflate it

`.tree__check` carries `padding: 0` beside its `width: 15px`. **Why:** the stylesheet gives every `input` a horizontal padding of 12px a side, and under `box-sizing: border-box` a 15px box cannot hold it. The checkbox then renders 27px wide, so every file's name sits 12px to the right of every directory's. Only the driven `manage-density` check sees it. **Mistake it prevents:** removing the reset as redundant on a control that declares its own width.

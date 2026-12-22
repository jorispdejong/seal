# UX research: breadcrumb navigation, a project grid and an environment-variables surface

The survey behind [the navigation plan](../README.md), made by following [the research procedure](../../../../../conventions/ux-research.md). [disclosure-research.md](../../_docs/disclosure-research.md) holds the survey of progressive disclosure that this navigation follows.

# Concern

The product owner named the references. They are Supabase's breadcrumb trail over full-width surfaces, Supabase's project grid, and Vercel's environment-variables surface. The question is what those products do, which part of it is load-bearing, and where Seal has to differ. Copying a surface without knowing which parts carry its weight reproduces the look and loses the behaviour.

These constraints bound the answer.

- **The window persists nothing** ([shell.md](../../../shell.md)). No route, expansion or scroll position survives a restart, so every launch is a cold start.
- **No surface aggregates, previews or batches secret values.**
- **An exposure is resolved, never dismissed.**
- **Navigation adds no friction** ([ceremony.md](../ceremony.md)).
- **Prose is a last resort** ([the interface plan](../../README.md)).

# Sources surveyed

## Supabase's project grid

The [screenshot](reference/projects.png) shows a page titled `Projects` with a toolbar row over a responsive grid of tiles.

- The toolbar holds a search field, two filter and sort controls, a view toggle, and a primary `+ New project` button at the trailing edge.
- A tile is one large click target. It carries the project name, a line of metadata (`AWS | eu-north-1`) and a small badge (`SMALL`, `MICRO`).
- An ellipsis in the tile's top-right corner opens a menu of secondary operations (`Copy project ID`, `Settings`).
- A tile has much empty space below its content. It is sized for presence and scanning, and not packed with information.

The load-bearing parts are these. The whole tile navigates, and the ellipsis is the only competing hit target inside it. The primary add action is a button in the toolbar and not a ghost tile in the grid.

## Supabase's breadcrumb switcher

The [screenshot](reference/breadcrumbs.png) shows a header with a logo, an organisation marked `PRO`, a project, and a branch marked `PRODUCTION`. A small chevron-up-down glyph follows each segment.

Activating a segment opens a popover anchored under it. The popover holds a search field (`Find project...`), the list of siblings with a checkmark against the current one, and a footer action (`+ New project`) set apart from the list.

The load-bearing parts are these.

- Each segment has its own switcher, and no global picker exists.
- The search field has the focus on open.
- The current item is marked and not merely highlighted.
- The add action is inside the popover, so switching and creating are one gesture apart.

## Vercel's environment-variables surface

This is the named reference for the file altitude. Variables are rows with the key in monospace and the value masked behind a reveal per row. Edit and delete sit behind a control on the row. Adding a variable is prominent, and one save commits a set of changes.

Its most-copied property is that a value shows its plaintext only when asked, per row. That is the contract [value-as-button.md](../editing/value-as-button.md) holds.

## Nielsen Norman Group on breadcrumbs

This source supplies the limits.

- Breadcrumbs are a secondary aid. They never replace the primary navigation and are never the only way up a hierarchy.
- They show the full path, and the current page is the last element and cannot be clicked.
- They earn their place only in a hierarchy at least three levels deep. That is exactly Seal's depth, from repositories to repository to file, so the pattern fits.

## Progressive disclosure and hover

[disclosure-research.md](../../_docs/disclosure-research.md) holds these rules. Every disclosure is a real button with `aria-expanded` that Escape dismisses. Anything revealed on hover is revealed identically on focus, so nothing is reachable by hover alone.

## WAI-ARIA on a popover with a search field

A popover that holds a search field and a list of options is neither a `menu` nor a `listbox`. The authoring practices say that the items of a menu are commands, and that a `menu` must not contain a text field. A filter field over a set of options belongs to the combobox family.

Getting this wrong makes the search field unreachable by keyboard and screen reader, because the menu's roving focus captures the arrow keys.

# Findings

## Tier 1, table stakes

- **A breadcrumb trail as the navigation, with the current segment inert.** This is NN/g's stated contract.
- **Switching to a sibling without climbing first.** Supabase does it per segment. Seal puts it on one menu on the last segment, because [the menu](../file-jump.md) holds the same content at every altitude.
- **The whole tile navigates.** Its other controls are the only competing hit targets inside it.
- **The current item marked in the switcher list,** and not merely styled.
- **A primary add action at every altitude that has one.** It is reachable from both the surface and the popover, and resolves to one flow.
- **The exposure alert reachable from wherever the user is.** The persistent strip carries it. Copying the prior art is insufficient here, because neither Supabase nor Vercel has a safety state of this kind.
- **Full keyboard operability with a visible focus ring.**

## Tier 2, high value

- **A toolbar row above the grid** with the search field and the add button, as in Supabase. A filter over a set that is visible at once is worth having at a small scale.
- **A secondary line that carries what matters here.** The region and the plan size give way to the repository's path and the state of its files.
- **An ellipsis menu with the repository's secondary operations,** such as rescan and stop managing. 1Password and Supabase both have one.
- **Large row targets at the repository altitude.** Each file gets its name, its state and its own operations without crowding.

## Tier 3, out of scope

- **Persisting the route, the search text or the view mode of the grid.** The memory-only webview rules it out.
- **The toggle between grid and list** in Supabase's toolbar. It helps at dozens of projects, and Seal's user has a handful of repositories. A second layout to build and test buys nothing at that scale.
- **Sort and status filter controls.** The set is small enough to scan, so a sort control over six items is capability without a need.
- **A persistent sidebar of repositories.** Users of GitHub Desktop ask for one, because its dropdown makes moving between a few repositories awkward. A sidebar spends a permanent column on navigation that is used now and then, and squeezes every altitude into one narrow tree. The trail's menu answers the same need.
- **Three columns, for repositories, files and one file.** The rows of the variable editor are wide, and a third of the window crushes them.
- **Tabs for several open repositories.** They help where operations run long and interleave. Seal's operations are immediate.
- **Pinning, grouping and reordering repositories by hand.** Each needs a stored preference, and the window persists nothing.
- **A command palette.** The trail's menu covers the one accelerator that matters, which is reaching another repository or file without navigating.
- **Fuzzy matching in a filter.** The sets are small, and the user already knows the name they are looking for. Substring matching is predictable, which is worth more here than cleverness.

# Best-practice rules

1. **The breadcrumb is navigation, not decoration.** Every segment before the current one navigates. The current one is plain text.
2. **Every segment stays in the trail.** A segment that does not fit truncates its own text.
3. **A popover that holds a text field is never a `menu`.** A popover of commands alone is one.
4. **Navigating up discards what is below.**
5. **One add flow, whatever entry point started it.**
6. **Disclosure never hides an alert, a state or a consequence.**
7. **Every launch is a cold start.** The default landing is right every time.
8. **The state language is the same** on the row, in the menu and on the file.

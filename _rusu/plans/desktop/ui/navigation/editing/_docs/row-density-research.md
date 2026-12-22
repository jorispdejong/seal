# UX research: the density of a variable row

The survey behind [the row's density](../row-density.md). It follows [the research procedure](../../../../../../conventions/ux-research.md). The survey in [ux-research.md](../../../_docs/ux-research.md) covers what the editor means: masking, reveal, copy, validation and duplicates. This document covers only density.

# Concern

The surface is the environment-variable row, carrying the full editing vocabulary. There is one row per variable, in a list that is the only scrolling region of the window. The window can be 720px tall and roughly 800px wide. A file may hold four hundred variables, and a key may be sixty characters long.

These constraints make the surface unlike a generic data table.

- **A value is a secret.** It arrives masked and crosses the boundary one row at a time on explicit request. No affordance may cause a bulk crossing, and revealing must never count as an edit.
- **Everything is staged.** No operation touches disk until the user saves, and a save that removes anything confirms once. So a row's controls do not need the immediacy a settings toggle usually implies.
- **A row comes in several kinds.** It is an ordinary variable, a disabled one, one marked for deletion, or a malformed line. Each needs different controls, and they must read as one surface.

# Sources surveyed

## IBM Carbon

Carbon is the only source with a hard numeric threshold. Fewer than three row actions stay inline as icon buttons, and three or more go to an overflow menu.

Its overflow triggers are persistent by default, because a control that is always visible signals that actions exist at all. Revealing them on hover is an explicit choice. When any row is selected, the actions on single rows are disabled.

## Atlassian

The accessibility guidelines of Pragmatic drag-and-drop are the most prescriptive source on reordering. They advise against an arrow-key drag mode as the primary alternative to a drag. They prefer a menu of named outcomes, such as "Move up", "Move to top" and "Move to position". Directional movement forces a screen reader to change modes and does not always make sense.

A row has exactly one action button, and never both a "More" menu and a separate drag-handle menu. The drag-handle icon stays whether or not a menu exists. An announcement carries the name of the item, its old position and its new one.

## GitHub Primer

Primer holds the competing convention for reordering, a six-dot grab handle. Enter or Space picks the item up, the arrows move it, Enter or Space confirms, and Escape cancels.

Its `ActionBar` is a `role="toolbar"` with arrow-key navigation inside a single tab stop. Any number of row actions then costs one tab stop. It overflows by fit and not by count, and the menu preserves the source order.

## Linear

Linear has the highest ratio of density to clutter. Nearly every row action lives in a right-click context menu and a command menu, and the row itself is visually clean. The context menu also teaches, because each item displays its keyboard shortcut.

## Nielsen Norman Group

The group names the trade-off of actions on a single record. Shown, they are crowded, hard to click and hard to tell apart. Hidden behind a hover or a generic menu, they are hard to discover.

Its rule for editing in place is that the row looks different in edit mode, so the user can see what is editable.

## eBay Playbook and Nord

A switch is a trailing accessory in a list row. The leading edge belongs to the name a user scans for, and the leading position is reserved for selection checkboxes. State is shown visually, without an "On" or "Off" label beside it.

Off is not styled as disabled. A dimmed row that is off but available reads as unavailable.

## WCAG 2.2

The standard supplies the binding rules on hover, target size and dragging, listed below.

# Findings

## What the sources require

- **Three or more row actions belong in an overflow menu** (Carbon).
- **A destructive action never holds a permanent slot beside benign ones.**
- **Nothing may be reachable by hover alone** (WCAG 2.1.1). Hover does not exist on touch, so revealing on hover is no cure for clutter.
- **Targets are at least 24 by 24px** (WCAG 2.5.8 AA). Dense icon clusters routinely ship 16px hit areas.
- **Reordering has a single-pointer path without dragging** (WCAG 2.5.7 AA). A drag-only list is the canonical failing example.
- **The row looks different in edit mode** (Nielsen Norman Group), so a user can see what is editable and cannot edit by accident.

## What the sources recommend

- **One action button per row** (Atlassian), with the movement outcomes inside that menu.
- **A toolbar with arrow-key navigation in one tab stop** (Primer). At four hundred rows, seven controls per row is 2,800 tab stops before the footer, against 400.
- **Movement as named outcomes** (Atlassian), such as "Move up" and "Move to top".
- **Persistent controls** (Carbon's default), with hover raising emphasis.
- **Off is not styled as disabled** (eBay, Nord). A commented-out variable is the exception, because it is inactive in the file and the dimming states that fact.

## What the product leaves out, with reasons

- **A right-click menu carrying the full action set** (Linear). It is mouse-only and fails WCAG 2.1.1 alone, so it can only duplicate an accessible menu. Its teaching value depends on a keyboard shortcut for each action, and the verbs of a row have none.
- **Drag-and-drop with a grab handle** (Primer). An accessible one needs a parallel keyboard path and live announcements, and Atlassian prefers the menu of outcomes. It is also the path most likely to break inside one scrolling region at four hundred rows.
- **Bulk selection with checkboxes and a batch bar** (Carbon). Every verb of the surface acts on one row, so a selection would need a second vocabulary. Carbon's rule that a selection disables the actions on single rows makes it a mode over this surface.

# Disclosure

## What & why

A surface that shows every explanation and every operation hides the one thing that matters on it. A surface that hides too much can hide a readable secret, which is what the product exists to show. So where hiding stops is a decision, and it has to be the same on every surface.

This plan is what collapses and what never does, and the components that collapse it, which are the toggletip and the overflow menu. How a popover opens and closes belongs to [disclosure-primitive.md](navigation/disclosure-primitive.md). What a surface puts behind one belongs to the plan of that surface.

## Approach

The principle is the product owner's.

> The user should only see, or at least be pointed to, the UI that is most important on that screen at that time. Everything else that is extra should be expandable, but collapsed by default.

[The disclosure research](_docs/disclosure-research.md) holds the prior art.

### What collapses

- **Explanation collapses into a toggletip.** Examples are what watching a file means against protecting it, what managing files does, and what a broken seal is.
- **Secondary and destructive operations collapse into an overflow menu.** Examples are a rescan, stopping management and the master-password change. The extra press puts distance between a reflex and a consequence.

The same kind of explanation carries a toggletip wherever it occurs, so the absence of one means there is nothing to explain. A surface with nothing worth collapsing is simply quiet.

### What never collapses

**Disclosure defers explanation and secondary operations. It never defers an alert, a state or a consequence.** Whatever the user needs to avoid harm, or to do the main thing, is on the surface.

- **Alerts** are an exposed file ([screens.md](screens.md)) and an unfinished password change ([password-change.md](password-change.md)). Each takes up no space when there is nothing to report.
- **States** are the condition of every file and repository, and the path that tells two repositories of the same name apart.
- **Primary verbs** are `Seal`, `Add repository` and Lock.

### Where an operation lives

An operation lives at the altitude of the thing it acts on. An operation on one file sits on that file's line or on the opened file. An operation on a repository sits on that repository, and one on the session sits in the title strip. An operation that seems to want two homes is usually two operations.

### The toggletip

It is a button that opens a bubble on a press, as [disclosure-primitive.md](navigation/disclosure-primitive.md) holds for every popover. The content sits in a live region that has the role only while it is open. [MEMORY.md](MEMORY.md) holds why.

The trigger is never described with `aria-describedby`. A screen reader would then read the content before the press, and the press would appear to do nothing.

The bubble states which side it opens toward, and its caller chooses. It is a wide bubble on a narrow anchor, so near the right edge of the window it has to open leftwards. The caller passes this because it knows where its trigger sits, and measuring on every open would cost a reflow.

### The overflow menu

Its trigger is the ellipsis, with an accessible name that names what the operations act on. Its entries are plain buttons, and a press on any of them closes the menu. A destructive entry is red.

### What hover may do

Nothing is reachable by hover alone, because nothing announces that an element responds to hover and touch has none. What does appear on hover appears on keyboard focus too.

## Steps

- [x] The toggletip and the overflow menu.
- [x] The rules applied to every operation, alert and state.
- [x] Tests for the toggletip's contract, and for the operations that sit behind a menu.

## Open threads

No open threads yet.

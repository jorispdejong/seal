# UI improvements

Ordinary work is one plan worked deep. A round of UI improvements is many plans touched shallow, because a stream of small edits lands in files that many finished plans cover. The full care of a plan behind each tweak is ceremony. No care at all lets the plans stop describing the interface.

So each change is classified against its covering plan the moment it is made, and the close-out runs once for the whole round.

## What belongs in a round

- **An edit to interface code that plans already cover.** The plan tree does not grow, and a finished plan stays finished.
- **New scope is not an improvement.** A new page, a new capability or a flow that no What & why contains is placed as a plan of its own, with [INTAKE.md](../docs/recursive-planning/INTAKE.md).
- **One round runs at a time.** It touches the coverage of many plan folders, so a second task on interface files conflicts with it at the merge.

## Small in scope, never in finish

- **A surface is left at production depth or left alone.** A tweak can reveal that the empty, error or overflow state of a surface was never designed. That is a finding to report, not something to patch around.
- **A screenshot or a named product that came with the request is specification.** Read [ux-research.md](ux-research.md), under Building against a reference.
- **A change is driven in the running application.** A styling change nobody looked at is not made. Unit tests do not see it.
- **When a round needs a real design pass on one surface,** that surface is finished and the rest is reported as untouched.

## Classify each change while it is fresh

Find the covering plans with `rusu plans find <path>`. Keep one line per touched file in a scratch note outside `_rusu/`, with its plans and the class of the change. A changed file that no plan covers is new scope or a gap in coverage, so it is never skipped.

Read the Approach of each covering plan and ask whether the change alters anything the plan states.

- **Cosmetic.** Spacing, colour, typography, copy or a refactor of styling that leaves every stated behavior intact. The file only needs a new stamp.
- **Contract-touching.** It alters an interaction, a visible state, an edge case, a seam another concern reads, or a capability. The Approach of that plan is updated in the same session.
- **Design-shaped.** It implies a choice between directions that truly diverge, such as a data model or a persistence boundary. It leaves the round and becomes a question to the user.

A file covered by several plans is classified against each of them. A change that is cosmetic to one can be contract-touching to another.

## A rename retires vocabulary

A search for the old identifier finds only the lines that spell it. The plans also describe the surface in plain words, in memory entries and in sibling plans. Dropping an `Experimental` suffix retires the word "experimental" from every plan about that surface.

So after a contract-touching change, the affected sections of the plan are read whole. After a rename, the plans of the folder are also searched for the retired words, whatever their case.

## What the round leaves behind

- Markers and cursors normally do not move, because polish on a finished plan is not a step.
- `MEMORY.md` gains an entry only for something that looks wrong and is load-bearing, such as a z-index a later agent would clean up.
- Every file in the note is stamped under each covering plan, cosmetic changes included. A file that the drift check flags and the note missed is classified first and never stamped blindly.

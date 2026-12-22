# Auditing a surface that is already built

A surface can pass every test, satisfy its journeys and still be visibly amateur. Those checks answer whether the code does what the plan says. They cannot answer whether the surface is finished, because a plan that describes only the happy path is satisfied by a build that has only one. A person sees the gap the moment they open the application.

An audit finds that gap. It is the pass for "the UI looks unfinished" and "tell me what is missing here". It produces findings and framed plans, and no fixes.

## What an audit is

- **It looks for what is missing.** That is a state nobody designed, an element of the reference that was dropped, or an affordance that only approximates what was asked for.
- **It fixes nothing.** Fixing while auditing patches the first few findings and stays silent about the rest. The one exception is a change so small and so obviously right that framing it costs more than making it. That change follows [ui-improvements.md](ui-improvements.md).
- **It judges the running application,** launched as [RUNNING.md](../../docs/RUNNING.md) says. The code, the tests and the plans tell what was intended. Only the application tells what a user meets.
- **It counts only a state that was seen.** A scratch profile gives the empty state for free. The others are made to happen by adding one item, adding twenty, making a name absurdly long, disconnecting what a call depends on, or triggering the failure. A state that was reasoned about and never seen is not audited.

How the audit moves through a surface is your call. It is complete when every part below is covered.

## What is judged

### States

Each surface is held against the list of states in [ux-research.md](ux-research.md), under The states of a surface. Each state gets one verdict.

- **Designed.** It exists and belongs to the same product.
- **Absent.** It does not exist, or it falls back to something generic.
- **Not reachable.** It cannot occur, and the reason is given.

Two failures are common. The empty state speaks a different visual language, such as a grid whose empty case is a centered heading and a button. The excessive state was never tried, such as a hundred rows, an unbroken name of two hundred characters or a control that assumed a short label.

### Fidelity to the reference

A surface built against a screenshot or a named product is put next to it, element by element. Each element is present, approximated or absent. An approximation is described, because a control in the right corner that opens the wrong thing reads as more unfinished than a missing feature.

A deliberate deviation that was never raised with the user is a finding too.

### Affordances

A surface is judged on what a user can reasonably want to do there, and on whether they can. The paths into an action count as much as the action. An operation that is missing from the place where a user naturally reaches for it is a hole, even when another screen offers it.

### Consistency between surfaces

Surfaces are compared with each other. The findings are one concept with two names, one control drawn two ways, a search field on one surface and not on its sibling, or spacing and radii that disagree. Each is invisible alone, and together they read as amateur.

### The first screen

The application is opened from nothing, and its first screen is seen as a stranger sees it. Every user sees that screen, and it is easily the least finished one.

## What an audit leaves behind

- **A findings document,** kept in the `_docs/` folder of the plan that owns the surface. It is grouped by surface, so the whole state of a surface stands in one place. A finding names the surface, what was seen, what it should be and its severity.
    - **Broken.** A user cannot do the thing.
    - **Unfinished.** A state or an element was never designed.
    - **Inconsistent.** It disagrees with its siblings.
- **Framed plans for the design work,** placed with [INTAKE.md](../docs/recursive-planning/INTAKE.md). Each is `[ ]` with a stated problem and a `TBD` Approach. A finding never goes into the Approach of the plan that covers the surface, because an Approach says what is.

## The bar for the report

- **A finding is said plainly,** in the order a user would notice it. "Mostly good, a few improvements possible" is what the reader already has.
- **A finished surface is recorded as finished.** An invented finding hides the real ones.

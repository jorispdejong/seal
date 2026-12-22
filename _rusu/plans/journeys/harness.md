# The demonstration harness

## What & why

A journey is satisfied only by driving the real application. A journey that nothing drives is a document nobody checks.

This plan states what a run must do and what must fail it. [The harness plan](../desktop/journey-harness/README.md) holds how the harness is built. [The convention for journeys](../../conventions/journeys.md) says what a demonstration proves, and why unit tests cannot stand in for it.

## Approach

### Driving the application

The harness launches the built application. It is the program a user installs, with the addition of the bridge that lets it be driven. The harness drives it the way a person does. It finds controls by what they are called on screen, clicks them, types into them and asserts what appears.

**A control that does nothing fails the run.** A harness that cannot catch an inert control is not worth building.

### The platform

- **macOS comes first.** The product is developed and used there, so a harness that cannot run on macOS is one nobody runs.
- **Beyond that, stability, maintainability and robustness decide the technology.** A stranger must be able to keep the harness alive.
- **The journeys gate in continuous integration** on every platform the chosen technology supports. A broken journey fails the build.
- **What a platform's run cannot cover is noted in the journey** it belongs to.

### A run

Every journey is driven by at least one scenario, and one scenario may carry steps of several journeys. A scenario drives its steps in order. Its assertions come from the **What good looks like** section of the journey. So the journey stays the specification, and the run stays its check.

A run fails loudly on each of these:

- a control that is present but inert
- a screen with no path forward
- an expected element that never appears
- an unhandled error that reaches the user
- a step that hangs with no indication of progress

Adding a scenario for a new journey is simple enough that nobody is tempted to skip it.

### The first run

The `first-run` scenario starts from genuinely nothing, which means no registry, no password and no repositories. A developer's machine always holds state, so this condition is the one most easily skipped. The harness guarantees the empty start.

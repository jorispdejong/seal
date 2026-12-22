# Journeys

A plan is written from the inside out and verified against its own contract. A person's path through the product crosses many plans, so it belongs to none of them, and nobody is assigned to notice that a first-time user has nowhere to start.

A journey is the product seen from outside, by someone who does not know how it is built. The journeys are the plans in [plans/journeys/](../plans/journeys/README.md).

- A **plan that describes code** answers whether a concern satisfies its contract.
- A **journey** answers whether a person can actually do this, and whether it feels like a finished product.

## What a journey is

A journey is an end-to-end path a real person takes, from their intent to their outcome. "I have just installed this and want to protect my first file" is one. It is named from the goal of the user, never from a screen or a module.

A journey is a plan that is the work itself, so it has no coverage. It never states how something is built. When it finds that a screen is missing, it states what the user needs, and the plan that takes the finding decides how that is built.

## The shape of a journey

Each journey is one plan `.md` file with these sections in place of the usual frame.

- **Who and why.** Who is at this point, what they want and what they already know. A first-time user knows nothing about the internals of the product, which is the thing most often forgotten.
- **The path.** The steps as the user experiences them, in order. Each says what they do, what they meet and what they understand afterwards, in plain language about the screen.
- **What good looks like.** The bar for this path, concrete and checkable. It says what never happens, what is obvious without explanation, and what a person is never asked to know.
- **Demonstration.** What was seen when this journey was driven end to end in the real application. "The tests pass" is not a demonstration.
- **Findings.** What driving it revealed. Each finding links the plan that took it, or is open. A journey with an open finding is not satisfied.

## Demonstration is the proof

Unit tests cannot see that a button is dead, that a screen is unreachable or that the webview behaves differently from the test environment. A browser API that silently does nothing in the webview passes every test, because the test environment implements it. So a journey is satisfied only by driving the real application.

- **Automated is the default.** The journey harness launches the built application and drives it as a user would, in continuous integration. An automated demonstration proves the present, and a manual one only the past.
- **By hand is the exception,** for what the harness cannot do. The Demonstration names the build, the steps and what was seen.

The harness is code, so its plan is [journey-harness/](../plans/desktop/journey-harness/README.md), which holds its coverage. What a run must do and what must fail it is in [harness.md](../plans/journeys/harness.md).

## Working a journey

- **It is read whole first.** Reading one step at a time brings back the blind spot the journeys exist to close.
- **It is driven before anything is changed.** Write down what was confusing and not only what was broken. The bar is a finished product, not the absence of a crash.
- **A failure is diagnosed to a mechanism before it is written down as a finding.** The harness is part of what ran, so a failed run can be the fault of the harness. "X is written only at Y, so Z" is a finding. "The screen looked wrong" is not one yet.
- **Every finding goes to a plan,** placed with [INTAKE.md](../docs/recursive-planning/INTAKE.md). The journey never fixes code itself.
- **A finding that reveals a missing concern is the most valuable result.** Nobody ever designed that concern, so it usually carries decisions that are the user's. Expect to ask instead of building straight through.
- **It is driven again after the fixes land,** and the Demonstration is updated. A journey is satisfied only against a build that holds the fixes.

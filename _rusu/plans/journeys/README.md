# Intent

## What & why

The other plans fold the product as code. A person's path through the product crosses many of those plans and belongs to none of them. A first-time user can be unable to get past the first screen while every plan is correct and tested.

This folder holds the product seen from outside, by someone who does not know how it is built. It is done when every journey is satisfied against a build anyone could install.

## Approach

Each journey is one path a real person takes, named from their goal and satisfied only by driving the real application. Before working one, read [the convention for journeys](../../conventions/journeys.md).

The journeys own no code. [harness.md](harness.md) states what a driven run must do, and [the harness plan](../desktop/journey-harness.md) builds it.

Some driven scenarios are not journeys. They check the window as a window, the filter of the manage surface, a file of hundreds of variables and the measured geometry of a surface. Each exists because a journey asks whether a task completes, and these defects leave every task working.

Two limits of the harness stand.

- [protect-a-repo](protect-a-repo.md) does not cover the folder picker being used a **second** time, because the harness's seam returns a folder fixed at launch.
- The title bar's **drag** has no automated coverage at all, because the harness's synthesized press carries no click count — a person confirms it, and the check in place fails whether the drag is broken or merely undrivable.

# Plans

- [x] [harness.md](harness.md) -> what the harness that drives the real application must do
- [x] [first-run.md](first-run.md) -> someone has just installed Seal and opens it for the first time
- [x] [protect-a-repo.md](protect-a-repo.md) -> bringing the secret files of a repository under protection
- [x] [use-a-secret.md](use-a-secret.md) -> reading and editing a protected secret, and using one from a script
- [x] [exposure.md](exposure.md) -> discovering that a secret sits in the clear, and fixing it
- [x] [change-the-password.md](change-the-password.md) -> rotating the master password across everything
- [x] [living-with-it.md](living-with-it.md) -> the second week: returning, locking, and trusting it over time

# Cursor

Every journey is satisfied. A change to what a person sees or does means driving the journeys it touches again.

# Open threads

No open threads yet.

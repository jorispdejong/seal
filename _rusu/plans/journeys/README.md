# Intent

## What & why

The other plans describe the product as code. A person's path through the product crosses many of those plans and belongs to none of them. A first-time user can be stuck on the first screen while every plan is correct and tested.

This folder holds the product seen from outside, by someone who does not know how it is built.

## Approach

Each journey is one path a real person takes, from their goal to their outcome. [The convention for journeys](../../conventions/journeys.md) holds the shape of a journey and what satisfies it. Read it before working one.

The journeys own no code. [harness.md](harness.md) states what a driven run must do, and [the harness plan](../desktop/journey-harness/README.md) builds it. That plan also holds the driven scenarios that belong to no journey.

# Plans

- [x] [harness.md](harness.md) -> what the harness that drives the real application must do
- [x] [first-run.md](first-run.md) -> opening Seal for the first time, right after installing it
- [x] [protect-a-repo.md](protect-a-repo.md) -> bringing the secret files of a repository under protection
- [x] [use-a-secret.md](use-a-secret.md) -> reading and editing a protected secret
- [x] [use-a-secret-in-a-script.md](use-a-secret-in-a-script.md) -> reading a protected secret from a deploy script at the moment of use
- [x] [exposure.md](exposure.md) -> discovering that a secret sits in the clear, and fixing it
- [x] [change-the-password.md](change-the-password.md) -> moving every protected file to a new master password
- [x] [living-with-it.md](living-with-it.md) -> returning to Seal, locking it and trusting it in the second week

# Cursor

Nothing is next here. A change to what a person sees or does means driving the journeys it touches again.

# Open threads

No open threads yet.

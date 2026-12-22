# Bulk entry

## What & why

A user who sets up a new environment has a block of `KEY=value` lines and enters it one variable at a time. That is the case where creating rows one by one is slowest, and it sends the user back to an editor. The end state of [this folder](README.md) is that nobody writes these files by hand.

The verbs of a single row belong to [surface.md](surface.md). This plan ends at turning a pasted block into rows.

## Approach

TBD.

These constraints bind any solution.

- Pasted text is parsed and previewed before it is applied, and it is applied in Rust.
- Values already in the file never make a round trip through the interface.

## Steps

- [ ] Research solution directions.

## Open threads

- What happens to a pasted key that the file already defines.

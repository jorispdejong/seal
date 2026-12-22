# Seal every file

## What & why

A repository that was just added holds nothing sealed. Sealing it file by file costs a press per file before the one thing the user came to do is done.

A control that names everything is also where a user in a hurry acts without reading. It has to be clear about what it covers and honest when it did not cover it.

This plan is sealing every unsealed file of a repository in one action. Sealing one file belongs to [files.md](files.md), and the batch command beneath to [file-operations.md](../../file-operations.md).

## Approach

### One control, and it means what it says

`Seal every file` sits in the repository's overflow menu, on the row of [the repositories list](repositories.md) and on [the repository's own surface](files.md).

It seals every managed file that is not already sealed and is still on disk, including one whose seal broke and one whose state Seal could not read. It is there whenever such a file exists and not only when nothing is sealed yet, because one readable file among sealed ones is the easiest to overlook.

It is absent when there is nothing to seal. A disabled entry is a menu that has to be opened to learn nothing.

### What it does not do

It selects nothing. The press is the act. Choosing files is the manage surface's job.

It asks nothing. Sealing is reversible from the row ([ceremony.md](ceremony.md)). The one gate it passes is the irreversibility acknowledgement, which is asked once per registry.

It has no opposite. Unsealing is always per file, as [files.md](files.md) says.

### Partial failure is reported per file

A control named for completeness never implies a completeness it did not achieve. The batch is not atomic, so some files can be sealed while others fail. [files.md](files.md) holds how the repository surface reports that.

## Steps

- [x] The control in both menus, absent where nothing is left to seal.
- [ ] The outcome on the repositories list. A run started from a row there reports nothing about a file that failed. Only the row's ticks show which files are still open.
- [x] Tests that it appears and disappears at both altitudes, and driven checks of it over a readable file beside a sealed one and over a vault of several files.

# The screens and what they guarantee

## What & why

The screens differ, and some of their rules have to hold on all of them. A rule kept separately by each screen is dropped by one of them sooner or later, and the user is the one who finds out. The name of a file's state and the statement of an exposure are rules of that kind.

This plan is those shared rules and the components that hold them. The dialogs belong to [dialogs.md](dialogs.md), and the unlock shield to [unlock.md](unlock.md). How each surface is laid out belongs to [navigation/](navigation/README.md) and [repo-layer/](repo-layer/README.md), what the editor's rows do and how a value is revealed to [navigation/editing/](navigation/editing/README.md), and the password change to [password-change.md](password-change.md).

## Approach

[The research](_docs/ux-research.md) holds where these rules come from.

### The state of a file

The conditions of a managed file are named in one place, `ui/state.ts`, and every surface that lists files asks it. They are a broken seal, sealed, not sealed, gone from disk, and unknown. [freshness.md](navigation/freshness.md) holds when a file is unknown. The header of an opened file shows only whether the file is sealed ([file.md](navigation/file.md)). A rule that each surface derives for itself has as many chances to drift as there are surfaces.

### The exposure alert

A broken seal is a file that Seal recorded as sealed and found readable. The overview says so with a flag of its own, and every surface goes by that flag and never by the file being readable. A file the user chose not to seal, and a file gone from disk, are not exposures.

One component explains it wherever it appears, so two surfaces cannot say different things. It says what happened, that sealing again closes it, and that the secret wants rotating, because sealing cannot undo an exposure.

The row that carries it cannot be dismissed, and offers the seal beside it. An insistent alert without a remedy is what users experience as obnoxious. Insistence also has to stay in proportion, or it becomes wallpaper. So the alert scales to the count, including to zero.

### Fields that take a secret

They opt out of autocomplete and spellcheck. A field that shows what is typed opts out of capitalisation too.

## Steps

- [x] The conditions of a file and the exposure alert, each in one place.
- [x] Tests for the conditions and the alert.
- [ ] The field of a line that cannot be parsed opted out of capitalisation. It shows its text, and it is the one such field without the opt-out.

## Open threads

No open threads yet.

# The dialogs

## What & why

Some acts destroy something or cannot be undone, and one press is all they take. A dialog that appears often is clicked through by habit, and one that asks "are you sure" says nothing about what is at stake. The user then learns the consequence after it has happened.

This plan is the confirmation dialog, the dialogs that stop management, and the acknowledgement before the first seal. Which acts are confirmed belongs to [ceremony.md](navigation/ceremony.md), and what the editor's own dialogs say to [navigation/editing/](navigation/editing/README.md).

## Approach

[The research](_docs/ux-research.md) holds where these rules come from.

### The confirmation

A confirmation is a modal dialog whose title names the act and its object. Its buttons are labelled with outcomes and never with yes and no. The decline is a neutral outline and the act is a red outline.

It can ask for a typed phrase, and the act stays disabled until the phrase matches exactly. That stops the reflex that opened the dialog. The friction works only while it is rare, so a phrase is asked in two places only. They are the acknowledgement below and [the password change](password-change.md).

### Stopping management

The dialog for a file says that Seal will forget it, that its readable contents stay at the same path, and that the file is not deleted. The dialog for a repository says the same once for all its files, with their number, and that the repository itself is untouched.

Both always leave the files readable. Neither asks for a typed phrase.

### The acknowledgement

The acknowledgement states the two irreversible facts of [lifecycle.md](../lifecycle.md), tells the user to rotate a credential that was exposed, and asks for a typed phrase.

It appears in front of the first seal or the first save, and what the user asked for goes on when they accept. [lifecycle.md](../lifecycle.md) holds how often it is asked, and the refusal in Rust that stands behind it. Its affirmative is the one filled button among the dialogs, because accepting the terms destroys nothing.

## Steps

- [x] The confirmation, with its typed phrase.
- [x] The dialogs that stop management of a file and of a repository.
- [x] The acknowledgement in front of the first seal and the first save.
- [x] Tests for the confirmation and the acknowledgement.
- [ ] A repository that Seal could not stop managing in full says which files stayed. The command reports per file, and the interface drops the report, so the user only sees the repository still in the list.

## Open threads

- A confirmation does not take the focus when it opens, and Escape does not decline it. Whether it should follow the usual behaviour of a modal dialog is not settled.

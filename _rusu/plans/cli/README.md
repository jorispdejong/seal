# Intent

## What & why

A sealed file is unreadable to the workflows that need it, such as a deploy script on the local machine. Such a script needs the contents at the moment of use, without a readable copy on disk. The person who runs it is in a terminal, away from the desktop application.

## Approach

`seal` is one standalone binary over [the engine](../engine/README.md). It depends on nothing running, holds no session and keeps no state beyond the invocation. How the binary reaches a machine is in [packaging.md](../publishing/packaging.md).

- **Standard output carries only what the command was asked for,** so a script can capture it as it is.
- **An outcome a script would act on differently has an exit code of its own.** [resolve.md](resolve.md) holds the codes of every command.
- **The tool only resolves.** Managing files, which includes sealing them, belongs to [the desktop application](../desktop/README.md). Starting that application is all the tool knows about it.

# Plans

- [~] [resolve.md](resolve.md) -> writing the contents of a sealed file to stdout, reporting its state, and the exit codes
- [~] [open.md](open.md) -> finding and launching the desktop application from the terminal

# Cursor

The open steps of [resolve.md](resolve.md) come first, because a script can meet them. The open steps of [open.md](open.md) follow.

# Open threads

No open threads yet.

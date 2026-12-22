# Intent

## What & why

A sealed file is unreadable to the workflows that need it, such as a deploy script on the local machine. A script needs the contents at the moment of use, without a copy on disk. The person who runs it is in a terminal, away from the desktop application.

## Approach

`seal` is one standalone binary over [the engine](../engine/README.md). It depends on nothing running, holds no session and keeps no state beyond the invocation. How the binary reaches a machine is in [packaging.md](../publishing/packaging.md).

- **Standard output carries only what the command was asked for.** Diagnostics go to standard error, and the password prompt goes to the terminal.
- **An outcome a script would act on differently has an exit code of its own.** [resolve.md](resolve.md) holds the codes of every command.
- **The tool resolves and never manages.** Sealing a file as a management action belongs to [the desktop application](../desktop/README.md). The tool launches that application and knows nothing else about it.

# Plans

- [~] [resolve.md](resolve.md) -> writing the contents of a sealed file to stdout, reporting its state, and the exit codes
- [x] [open.md](open.md) -> finding and launching the desktop application from the terminal

# Cursor

[resolve.md](resolve.md) holds the one open step, which is a consumer that closes the pipe early.

# Open threads

No open threads yet.

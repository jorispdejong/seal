# Intent

## What & why

Seal's promise rests on decisions that only a person can make, such as which files are secret, which of them may be readable, and what a variable should say. Making them takes a view over every repository on the machine and a way to act on what it shows.

Acting on a sealed file takes the password and often the plaintext. A process a person works in holds both for much longer than a single operation. In that time a secret can leave through a webview that keeps what it draws, through a machine that sleeps with a file open, or through a quit that runs no cleanup.

## Approach

The desktop application is a Tauri process with a React interface, and all management happens in it. It consumes [the engine](../engine/README.md) and [the registry](../registry/README.md) through a thin layer of commands. It is done when a user can do everything the [root intent](../README.md) promises through the interface.

It is the one place where secret material lives in memory for longer than a single operation. So the design follows from where secrets are, how long they stay, and what crosses into the webview.

### Secrets live in Rust, and for a bounded time

The master password and the plaintext of open files are held in the Rust process only. The session lasts from unlock until the user locks or quits. An open file expires after a while of not being read, and never ends the session. [session.md](session.md) holds both lifetimes and the clocks they are measured by.

Everything held is wiped when the session ends and when the application exits. [shell.md](shell.md) holds when the wipe runs, and what no wipe can reach.

### What reaches the interface has left Seal's control

Text in a webview cannot be reliably erased. So the design keeps small what crosses.

- **The interface gets the structure of an env file.** Its values stay in Rust. One value crosses at a time, when the user asks for it. A save sends edits back and never the file. [file-operations.md](file-operations.md) holds what each operation returns.
- **The commands are specific.** None reads an arbitrary path or decrypts arbitrary bytes, and no error can carry a secret. [commands.md](commands.md) holds the surface.
- **The webview keeps nothing.** [shell.md](shell.md) holds the configuration of the window.

### A file belongs to the user's repository

An env file is often commented, ordered on purpose and formatted by hand. A save changes only what the user changed, and [dotenv.md](dotenv.md) holds how. Any other file is sealed as it is and never edited.

Seal manages only what the user confirmed, and sealing is always a separate act. [lifecycle.md](lifecycle.md) holds how a file enters and leaves management, and what the user acknowledges before the first seal.

### What the interface must insist on

These states stay in front of the user until they are resolved, and neither can be dismissed.

- **A file recorded as sealed and found readable** is raised as an alert, because a secret sits in the clear in a repository. [ui/](ui/README.md) holds how it is shown.
- **A password change that stopped halfway** leaves files under two passwords. Left alone, it surfaces months later, when only one password is still remembered. [password-change.md](ui/password-change.md) holds the supervised change.

# Plans

- [~] [shell.md](shell.md) -> the Tauri process: the state on disk, when the session is wiped and swept, and the configuration of the window
- [x] [session.md](session.md) -> how long the master password and an open file are held in memory, and how they are wiped
- [x] [commands.md](commands.md) -> the command surface: which operations exist, what an error may carry, and how blocking work is dispatched
- [x] [file-operations.md](file-operations.md) -> opening, revealing, saving, sealing and unsealing a managed file, and what each returns and records
- [~] [dotenv.md](dotenv.md) -> lossless parsing and rendering of env files, so a save preserves comments, order and formatting
- [x] [lifecycle.md](lifecycle.md) -> bringing files under management, removing them from it, and the irreversibility acknowledgements
- [~] [ui/](ui/README.md) -> the interface: navigation, the cross-repository view, the manage flow, the variable editor, and the password change
- [x] [first-open.md](first-open.md) -> establishing the master password on the first open and verifying it on every open after
- [~] [journey-harness/](journey-harness/README.md) -> the harness that drives the built application for the journeys

# Cursor

[ui/](ui/README.md) is next and names its own order. [shell.md](shell.md) and [dotenv.md](dotenv.md) each hold a defect to fix. [journey-harness/](journey-harness/README.md) follows.

# Open threads

No open threads yet.

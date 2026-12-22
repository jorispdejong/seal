# Opening the application

## What & why

A user of Seal is often already in the terminal, editing a repository or running a deploy script. Reaching the desktop application from there means leaving the terminal to find an icon.

This plan holds `seal open`. [resolve.md](resolve.md) holds the other commands and the table of exit codes.

## Approach

The entry point is a subcommand of `seal`, because that binary is already on the user's path. A separate launcher would be one more thing to install and to explain.

`seal open` starts the application and exits without waiting for it. It keeps no handle on the application and passes it nothing. The platform decides what happens when the application is already running. On macOS the opener raises the running instance of an application bundle. A bare desktop binary, as a source tree has it, starts once more.

The application is found by a search that runs fresh on each invocation and stores nothing. The search takes the first match in this order.

1. **The application the running `seal` belongs to.** `seal` first resolves its own path to its real location, so a symbolic link leads to the build it points at. On macOS a `seal` inside an application bundle opens that bundle. Otherwise it opens the desktop binary, `seal-desktop`, in its own directory. The command-line tool ships inside the application, as [packaging.md](../publishing/packaging.md) says, so an installed copy always opens its own application.
2. **The platform's own lookup.** This is the opener by application name on macOS, and the desktop binary on `PATH` elsewhere. It finds an application wherever the user installed it, which a hard-coded path cannot.
3. **The conventional install locations of the platform.** These are `/usr/local/bin`, `/usr/bin` and `/opt/seal/bin`, in that order. On macOS the search ends before this, because the opener takes the application by name and its refusal is final.

When `SEAL_IGNORE_INSTALLED_APP` is set, the search ends after the first place.

A launch that starts nothing is a reported failure. The user is looking at an unchanged screen at that moment, and an exit code of zero would mislead them.

- Finding no application exits `9`. The message names the application, gives the command that builds it from a checkout, and points at the install instructions.
- An application that was located and does not start exits `1`, with the reason.
- On macOS a refusal of the lookup by name counts as not found, because the opener reports both the same way.

Building the application stays with the user. The command-line tool knows nothing of a toolchain or a source tree. A user who asks to open the application does not expect a long compile.

Stdout stays empty. Whatever the opener or the started application prints is discarded, so the user reads only the message of `seal`.

## Steps

- [x] Implement `seal open`, with the ordered search, the launch that does not wait, and the reported failure when nothing is found.
- [ ] Give a build command that works in the message for a missing application. The message names `cargo build --release`, which omits the `custom-protocol` feature, so the application it builds shows a blank window. [RUNNING.md](../../../docs/RUNNING.md) holds the working procedure.
- [ ] Delete the macOS install locations from the launcher. The search ends at the opener there, so that code is never reached.
- [x] Test the launcher against a stub application that is beside the binary, beside the target of a symbolic link, or absent.

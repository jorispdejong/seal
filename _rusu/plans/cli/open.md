# Opening the application

## What & why

The terminal is where a user of this product already is — editing a repo, running a deploy script — so the application needs an entry point that does not require leaving it to find an icon.

This plan holds `seal open`. [resolve.md](resolve.md) holds the other commands and the table of exit codes.

## Approach

`seal` is that entry point because it is the binary already on the user's path: a subcommand costs nothing to discover next to the two commands they know, whereas a second launcher binary would be one more thing to install and to explain.

**Launching is one-way and stateless.** `seal open` starts the application and exits without waiting for it, holding no handle on it and passing it nothing. The CLI's independence is a property of the design — it holds no session and depends on nothing running — and launching must not weaken it: `open` knows how to *start* the application and nothing else about it. Consequently a second `seal open` while the application is already running is the platform's business, not the CLI's. On macOS the platform's opener raises the running instance of an application bundle. A bare desktop binary, as a source tree has it, starts once more.

**The application is found, never configured.** No path to it is stored or set, and nothing is written to disk — the search runs fresh on each invocation, in this order:

1. **A sibling of the running `seal` binary**, found after resolving that binary's own path to its real location. The command-line tool ships inside the application bundle ([packaging.md](../publishing/packaging.md)), so a `seal` invoked from within an installation has the application it belongs to right beside it. Checking this first means the copy a user is running always opens its own application rather than a different installed one. Resolving the path is what makes that hold for a `seal` reached through a symbolic link — the ordinary way a developer puts a build on their path — where searching beside the link instead of beside its target finds a different, and typically staler, application.
2. **The platform's own application lookup**, which is what makes the command work for an ordinary installed application wherever it was put: the launch-services opener by application name on macOS, and the desktop binary on `PATH` elsewhere.
3. **The conventional install locations** for the platform, as the last resort. On macOS the search never gets here, because the opener takes the application by name and its refusal ends the search.

The search deliberately reaches for the platform's opener before any hard-coded path, because a hard-coded path is wrong the moment a user installs somewhere else, while the opener is the same mechanism the desktop uses.

**The search past the sibling can be switched off.** Setting `SEAL_IGNORE_INSTALLED_APP` stops the search after the sibling check, so nothing installed on the machine is consulted. This exists because the platform's own lookup finds an application registered anywhere, which no environment a test controls can hide: without the switch, the test asserting the not-found path passes only on a machine where Seal happens not to be installed, and starts failing the moment a developer installs it. The switch makes that test hermetic rather than accidentally passing.

**Not finding it is a reported failure, never a silent one.** When no application is found the command exits `9` with a message naming what it looked for and pointing at the install instructions. This follows the contract the rest of the CLI already holds — an outcome a script would act on differently gets its own exit code — and matters more here than elsewhere: a launcher that exits zero having launched nothing is indistinguishable from success at the moment the user is staring at an unchanged screen. An application that was located and does not start exits `1`. On macOS a refusal of the lookup by name counts as not found, because the opener reports both the same way. `seal open` does not build the application from source, and does not offer to: the CLI knows nothing of a toolchain or a source tree, and a launcher that starts a multi-minute compile is not what the user asked for.

**Launch diagnostics go to standard error, and stdout stays empty.** The stdout-is-only-plaintext contract is a property of the whole binary rather than of `resolve` alone, so `open` writes nothing to stdout at all.

## Steps

- [x] Implement `seal open`: the ordered search for the installed application, a one-way launch that does not wait, and the reported failure when nothing is found.
- [x] Test the launcher against a stub application: beside the binary, beside the target of a symbolic link, and absent.

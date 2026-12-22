# Build tooling

## What & why

Two facts make an unaided rebuild of Seal unreliable, and a developer sees neither at the moment it matters.

- **The interface is embedded into the desktop binary at compile time.** A change to the interface reaches a real application only when the interface is built first and the binary after it. In the other order, or with one of them forgotten, the application runs with a stale interface.
- **`seal open` looks beside the running `seal` binary before it looks at anything installed.** A developer whose `seal` has no `seal-desktop` beside it rebuilds, opens the application, and sees an older installed copy. Nothing on screen says so.

Both present as "my change did nothing".

This plan holds the script that encodes the procedures and not the procedures themselves. When to use it is in [RUNNING.md](../../../docs/RUNNING.md). The search of the launcher is in [open.md](../cli/open.md).

## Approach

`bun run update-local` builds the interface, then the desktop binary, then the command-line binary. The desktop build passes the `custom-protocol` feature, for the reason in [the desktop memory](../desktop/MEMORY.md). A failing build stops the script.

After building, it resolves the `seal` on the developer's path and **warns when no `seal-desktop` sits beside it**. The warning names the launcher and what it resolves to. It does not fail, because the arrangement is legitimate, and a developer may have no `seal` on their path at all.

It ends by reporting the version it built.

Every stage is built on every run, because the failure the script prevents is a stale artefact.

The script is a recipe and not a contract. Every rule it follows is specified elsewhere, so a change to one of those rules changes the script, and never the reverse.

## Steps

- [x] The builds in embedding order, with the desktop build carrying `custom-protocol`
- [x] The launcher warning
- [x] The version report
- [+] Skip a stage whose inputs did not change, with a staleness check that is certain

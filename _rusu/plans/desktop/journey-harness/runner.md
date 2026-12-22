# The runner

## What & why

The application is a native window with no address a browser driver can open. A run that starts from leftover state, or that types a password wrongly without noticing, reports a defect the product does not have.

This plan is the harness build, how a run launches and connects to it, the rules every scenario follows, and the workflow that drives the scenarios. What the scenarios themselves drive belongs to [journey-scenarios.md](journey-scenarios.md) and [surface-scenarios.md](surface-scenarios.md).

## Approach

### The binary and its profile

- **The bridge exists only in harness builds.** Its plugins ride an `e2e` cargo feature. Their capability grant lives in a second capabilities directory, which the build script includes only with that feature. A normal build does not know the permission and rejects the grant.
- **The harness binary is a real release build.** `bun run e2e:build` builds the interface and then the binary, with the `e2e` and `custom-protocol` features. [The desktop memory](../MEMORY.md) holds why a build without `custom-protocol` shows a blank window.
- **The profile is fresh by construction.** A wrapper script launches the binary with `HOME` set to a scratch directory, and refuses to launch without one. The directory is minted once per run, so the first scenario starts with no registry, no sentinel and no repositories. A later scenario in the same run inherits that home, which is how a returning user finds what the first run created.
- **A configuration names a scenario and a prefix for its scratch directories.** One shared module, `e2e/scenario.ts`, mints the directories and holds every runner setting. A configuration asks that module for anything more, such as a second repository or a plaintext lifetime of three seconds. The seam that reads the lifetime is in [commands.md](../commands.md).
- **The launcher and the worker share one set of values.** The runner loads a configuration in both. The module keeps every value the environment already holds, so the application and the spec that asserts on it see the same one.
- **A seam bridges the native folder dialog.** WebDriver cannot drive the dialog, and the IPC internals of the webview are readonly, so the page cannot stub the call either. In harness builds the folder-pick command of [commands.md](../commands.md) returns the folder an environment variable names. The scenario writes its fixture repository into that folder before it clicks the add control.
- **The harness installs the client's Tauri global.** The client reaches Tauri through `window.__wdio_original_core__`. The runner's `before` hook binds that global to the webview's own IPC invoke, once per session. [MEMORY.md](MEMORY.md) holds why the client needs it.
- **A failed check prints what the screen showed.** The runner logs the heading, the alerts, the dialog and the status of the page at that moment. When the page cannot be reached, it logs that instead.

### Rules for a scenario

- **A scenario restarts the application by killing its process.** An interruption is a real `SIGKILL` against the running binary. The scenario then launches the same wrapper script, reconnects with `reloadSession`, and installs the client's global again, because a new process starts without it. The new process reads the same scratch home. So it comes up as the returning user, with whatever state the kill left on disk.
- **A scenario kills the application only to demonstrate an interruption.** It then relaunches the application itself. When a scenario ends, the application is left running, for the reason in [MEMORY.md](MEMORY.md).
- **Every master password goes through one helper that asserts what landed.** The helper clicks the field, sets the whole string at once and asserts the value. A dropped character then fails at the field where it happens. [MEMORY.md](MEMORY.md) holds why the other ways of typing fail.
- **A step recognises where it is by the surface and not by a word.** The trail carries `Repositories` at every altitude, so that word does not tell one screen from another. The unlock screen, the repositories list and the repository each name themselves in `data-surface`, and a step asserts on that. An operation such as the password change returns the user to the altitude they were at, so the next step asserts where it is and does not assume the repositories list.
- **A wait ends on the loaded state and not on a loading one.** The skeleton of a file also renders `.env-editor__row`, so a scenario that waits for a row also requires `aria-busy` to be gone.
- **A check fails when the thing it guards is broken.** Each scenario is proved by breaking the code it guards and watching the right checks fail and the others pass. A check that asserts an absence is vacuous on its own, so the same run must also find a presence of the same kind.
- **A scenario reaches its own starting state.** It checks what an earlier scenario in the same run left behind, and builds what is missing.

### The workflow

The journeys gate every pull request and every push to `main`, on a macOS runner. The workflow drives every scenario except those that [surface-scenarios.md](surface-scenarios.md) marks as run by hand. It drives them one at a time, and stops the application before each, because two drives cannot share a machine. The first scenario that fails ends the job.

The workflow then builds the distributable binary without the `e2e` feature, and fails when that binary carries a trace of the bridge.

## Steps

- [x] The harness against a fresh profile
- [x] The workflow in continuous integration
- [ ] A green run of the workflow on the hosted runner
- [ ] Report the missing global upstream, so the harness's `before` hook can be dropped

## Open threads

- Whether the embedded provider also runs on the Linux runner, which would widen the gate beyond macOS.

# The runner

## What & why

The application is a native window with no address a browser driver can open, and macOS offers no driver for its webview. A run that starts from leftover state, or that types a password wrongly without noticing, reports a defect the product does not have.

This plan is the harness build, how a run launches and connects to it, the rules every scenario follows, and the workflow that drives them all. What the scenarios themselves drive belongs to [journey-scenarios.md](journey-scenarios.md) and [surface-scenarios.md](surface-scenarios.md).

## Approach

### The binary and its profile

**The bridge exists only in harness builds.** The plugins ride an `e2e` cargo feature, and their capability grant lives in a second capabilities directory that the build script includes only when the feature is enabled. A normal build rejects the unknown permission, which is exactly the property wanted. Continuous integration proves the distributable binary carries no trace of the bridge by building without the feature and scanning the binary.

**The harness binary is a real release build.** The application must be built with the `custom-protocol` feature (plus `e2e`), because the framework treats any build without it as a development build that loads the dev-server URL. Against no running dev server that is a permanently blank window, not an error. `bun run e2e:build` produces the frontend and the correctly-featured binary in one step.

**Fresh profile by construction.** Scenarios launch the binary through a wrapper script that sets `HOME` to a scratch directory minted once per run, so a first-run scenario starts from genuinely nothing: no registry, no sentinel, no repositories. Later scenarios in the same run inherit that same home, which is what lets a returning-user scenario find the state the first-run scenario created.

**A configuration names a scenario and a scratch directory, and nothing else.** One shared module, `e2e/scenario.ts`, mints the directories and holds every runner setting. The configurations that need more, such as a second repository or a shorter plaintext lifetime, ask that module for it.

**The native folder dialog is bridged by a seam, not stubbed.** The webview's IPC internals object is readonly, so page-side stubbing of plugin calls is impossible. Instead the folder pick is a purpose-built command on the app's own surface, and in harness builds only, that command honours an environment variable naming the folder to return instead of showing the native dialog. The scenario writes its fixture repository into that folder before clicking the add control.

**The client's Tauri bridge global is installed by the harness.** The service runs a focus check before every `findElement`, `findElements`, `$`, `$$` and `elementClick`, and that check reaches Tauri through `window.__wdio_original_core__`, a page global the service reads but never assigns. Absent it, every one of those commands waits five seconds and then throws, so a scenario's waits expire against a page that was ready the whole time and the run appears to hang at a wandering point. The harness therefore binds that global to the webview's own IPC invoke once per session, in the runner's `before` hook, which is the client's defect and so belongs on the client side rather than in the application.

### Rules for a scenario

**A scenario may restart the application, and does so by killing the process rather than by resetting the session.** Reloading the WebDriver session reconnects the driver to the *same* process, so it cannot demonstrate anything about surviving a crash. An interruption is a real `SIGKILL` against the running binary, followed by relaunching the same wrapper script and reconnecting. The relaunched process reads the scratch home the run has been using throughout, so it comes up as the returning user with whatever state the kill left on disk. The bridge global is reinstalled after the reconnect, since a new process starts without it.

**A scenario never kills the application in a teardown hook.** The WebDriver server is embedded *in* the application process, so killing it destroys the runner's own connection: the session teardown then fails and the whole spec is reported as failed with no test-level error at all, which reads as a crash somewhere in the product. The runner owns the application's lifetime. A scenario kills the process only when the interruption is the thing being demonstrated, and then relaunches it itself.

**All typing goes through one helper, and every field asserts what landed.** The helper clicks the field, sets the whole string at once, and asserts the value, so a dropped character fails at the field where it happens rather than much later as a refused password. [MEMORY.md](MEMORY.md) holds why the other ways of typing fail.

**Assert what the surface actually shows at that altitude.** The `Repositories` heading belongs to the top-level screen alone; the breadcrumb carries the same word as a button at every other altitude. A step that returns the user to a repository, as the password change does, must not assert the heading, or it fails against a screen that is behaving correctly.

**A wait must not be satisfiable by a loading state.** The skeleton of a file also renders `.env-editor__row`, so a scenario that waits for a row also requires `aria-busy` to be gone.

**A check must fail when the thing it guards is broken.** Each scenario is proved by breaking the code it guards and watching the right checks fail and the others pass. A check that asserts an absence is vacuous on its own, so the same run must also find a presence of the same kind.

**A run starts from its own state.** `return-and-use` runs as a second worker against the same live application, so it locks first if it arrives already unlocked.

## Steps

- [x] The harness against a fresh profile
- [x] The workflow in continuous integration, driving each scenario in turn with a kill between them because two drives cannot share a machine
- [ ] A green run of the workflow on the hosted runner
- [ ] Report the missing global upstream, so the harness's `before` hook can be dropped

## Open threads

- Whether the embedded provider also runs on the Linux runner, which would widen the gate beyond macOS.

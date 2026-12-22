# The shell

## What & why

The session, the registry and the commands are libraries until a process holds them. A webview keeps storage, caches and history by default, and a process that quits runs no cleanup of its own. So the application around the interface can leak what the rest of Seal protects.

This plan is the Tauri process. It covers the state on disk it opens, the moments it wipes and sweeps the session, and the configuration of the window. How long a secret is held belongs to [session.md](session.md), the operations the interface may invoke to [commands.md](commands.md), and everything the webview draws to [ui/](ui/README.md).

## Approach

### The state on disk

Seal's own state lives in `$HOME/.config/seal`. Without a `HOME` the application exits before it opens a window.

The registry is loaded once at the start, before the window opens. One that cannot be read starts the application with an empty list. The file itself stays as it is, because every later write reads it again first and fails.

### When the session is wiped and swept

The session is Tauri managed state. The shell wipes it on both the application-level exit request and the exit event. The normal quit path terminates the process without running destructors, so the wipe is an explicit step. [MEMORY.md](MEMORY.md) holds why it does not hang off a window closing.

A force-quit or a power loss runs nothing at all. What was held stays in memory until the operating system reclaims it. No engineering removes that bound, and it is the strongest argument for a short expiry.

A background task sweeps the session every 30 seconds.

### The window

The window opens at 1100 by 720 and cannot be made smaller than 800 by 560.

The webview persists nothing, because its data store is memory-only. On macOS this resolves to the platform's non-persistent website data store. It takes priority over every other store the webview layer can choose.

A strict content-security policy bounds the interface to its own origin and the IPC endpoint. It denies framing, form submission and object embedding outright. It allows inline styles and `data:` images.

Drag-and-drop into the webview is disabled. A dropped file is a path, and the interface never needs one.

A release build compiles in neither the developer tools nor the framework's tracing. The tools would open the page to inspection. The tracing records whole response bodies, which here are the secrets themselves.

The title bar of the window is an overlay with its title hidden. The platform's own close, minimise and zoom controls stay, and the interface draws beneath them across the full width of the window. So the interface mounts its own controls in the title bar strip and spends no second horizontal band on them, as [title-bar.md](ui/navigation/title-bar.md) says. It reserves the leading inset that the platform controls occupy. The platform does not report that inset, so it is a layout constant.

The builder registers the native dialog plugin, which the folder-pick command of [commands.md](commands.md) drives from Rust. Harness builds also register the two plugins of the WebDriver bridge, behind the `e2e` cargo feature. [runner.md](journey-harness/runner.md) holds that bridge.

## Steps

- [x] Hold the session as Tauri managed state and call the wipe from the application-level exit request.
- [x] Run the sweep on a background interval.
- [x] Configure the window with a memory-only webview data store, a strict content-security policy, and release builds without developer tooling.
- [ ] Report a registry that cannot be read to the user. An empty list reads as a machine on which nothing is managed.

## Open threads

- Whether system sleep and screen lock should end the session immediately. The platform publishes the notifications and the framework does not wrap them, so it takes custom glue. It would strengthen the model and never replace the deadline check, because a force-quit bypasses it.
- Whether the state directory should be the platform's conventional configuration location, where it is now derived from the home directory. Packaging decides it.

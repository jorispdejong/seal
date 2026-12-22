# Intent

## What & why

A unit test runs in an environment that implements browser APIs the application's webview does not. A control wired to such an API passes every unit test and silently does nothing in the real application. A person's path also crosses many plans, so the tests of no single plan follow it from start to end.

[harness.md](../../journeys/harness.md) is the specification. It says what a run must do, what must fail it, and which constraints decide the technology. This plan is how the harness is built and what each scenario drives.

## Approach

The harness is **WebdriverIO with `@wdio/tauri-service`**. It drives the application through a WebDriver server compiled into it, `tauri-plugin-wdio-webdriver`.

- **It runs on macOS.** The stock `tauri-driver` needs a driver for the platform's webview, and macOS offers none for WKWebView. The embedded server takes its place.
- **It is the route the framework itself recommends,** so nobody maintains a bridge of their own.
- **It speaks the standard WebDriver protocol,** so a scenario finds a control by what it is called on screen.

One runner launches the application and holds the rules every scenario follows. Each scenario is a spec of its own, and the scenarios are of two kinds. One kind drives a user's life with Seal, which the journeys describe. The other measures a surface, because some defects are invisible to every scenario that drives a task.

# Plans

- [~] [runner.md](runner.md) -> the harness build of the application, how a run launches and drives it, the rules for a scenario, and the workflow
- [x] [journey-scenarios.md](journey-scenarios.md) -> the scenarios that drive a user's life with Seal
- [x] [surface-scenarios.md](surface-scenarios.md) -> the scenarios that measure a surface

# Cursor

[runner.md](runner.md) is next, with the run of the workflow on the hosted runner. The upstream report follows it.

# Open threads

No open threads yet.

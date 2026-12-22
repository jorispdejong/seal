# Intent

## What & why

Every journey is satisfied only by driving the real application. The defect class the harness exists to catch is real: a control wired to a browser API that silently no-ops inside the application's webview passes every unit test, because the test environment implements the API and the real webview does not.

The user fixed the constraints. **It must work on macOS first**, the primary development platform, and beyond that it must be long-term stable, maintainable, and robust.

[harness.md](../../journeys/harness.md) is the specification, which says what a run must do and what must fail it. This plan is how the harness is built and what each scenario drives.

## Approach

The harness is **WebdriverIO with `@wdio/tauri-service`**, driving the application through an **embedded WebDriver server** (`tauri-plugin-wdio-webdriver`) compiled into the app. That is what satisfies the constraints together. It runs on macOS, where no WKWebView driver exists and the stock `tauri-driver` cannot go. It is the framework's own recommended path rather than a bespoke bridge, and it speaks the standard WebDriver protocol, so scenarios find controls by what they are called on screen.

One runner launches the application and holds the rules every scenario follows. Each scenario is a spec of its own, and the scenarios are of two kinds. One kind drives a user's life with Seal, which the journeys describe. The other measures a surface, because some defects are invisible to every scenario that drives a task.

# Plans

- [~] [runner.md](runner.md) -> the harness build of the application, how a run launches and drives it, the rules for a scenario, and the workflow
- [x] [journey-scenarios.md](journey-scenarios.md) -> the scenarios that drive a user's life with Seal
- [x] [surface-scenarios.md](surface-scenarios.md) -> the scenarios that measure a surface

# Cursor

[runner.md](runner.md) holds a run of the workflow on the hosted runner and an upstream report about a missing page global.

# Open threads

No open threads yet.

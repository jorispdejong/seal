# The page and its build

## What & why

The interface runs inside a webview that Rust hosts, under a strict content-security policy. The webview refuses whatever the policy does not allow, so a page built without regard for it loses its scripts or its fonts. The calls into Rust cross a boundary that no compiler checks. A call typed by hand in every component drifts from the command it names, and nothing notices until it runs.

This plan is the page, the build that produces it, and the typed command module. The screens belong to the other plans of [the interface](README.md), and the commands themselves to [commands.md](../commands.md).

## Approach

### The build

The interface is React and TypeScript, built by Vite from `ui/` into the build folder that the Tauri configuration names. The type check runs first and fails the build.

- **Nothing is inlined.** The page loads its script, its styles and its fonts as files, because the policy allows scripts and fonts from the application's own origin only ([shell.md](../shell.md)).
- **The build comes before the Rust crate.** The crate embeds the build folder at compile time and does not compile without it. The Tauri build and dev commands take care of it, and a plain `cargo` command does not.
- **The output targets Safari 15.** Syntax newer than that is compiled down.
- **The dev server has a fixed port.** The Tauri configuration names that port, so the server refuses to start on another one.

The interface tests run in a simulated document that has no drawing context. So a component that draws on a canvas has to work without one.

### The typed command module

`ui/ipc.ts` holds one function per command and the type of everything that crosses. No component invokes a command by its name.

Every failure arrives as a kind and an optional path. The module holds the closed set of kinds, and [errors.md](errors.md) turns them into words.

A revealed value arrives as raw bytes and leaves the module as bytes. It becomes text only at the point that displays it, so no decoded secret lingers in the module.

## Steps

- [x] The build, and the desktop configuration that uses its output.
- [x] The typed command module, with the reveal returning bytes.
- [x] The strict policy holding against the built page.

## Open threads

No open threads yet.

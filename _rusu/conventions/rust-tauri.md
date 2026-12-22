# Rust and Tauri

Seal is a Cargo workspace with a Tauri 2 shell. This convention holds the rules its Rust and its Tauri code follow. The documentation at [tauri.app](https://tauri.app/develop/) holds the depth of each mechanism.

## Structure

- **Domain logic lives in the crates under `crates/`, which never depend on `tauri`.** The command-line tool and the desktop application are both consumers of the same crates, so logic in the shell is logic the command line cannot reach.
- **`src-tauri/` is the shell.** `main.rs` only calls `seal_desktop::run()`. `lib.rs` builds the application, registers the commands and manages the state. The commands map to plain functions in the other modules.
- **The interface lives in `ui/`,** and the packages it needs are in `package.json` at the top folder. The desktop crate embeds the built interface from `dist/`.
- **`tauri.conf.json` is the one source of the application's configuration,** such as its identity, its window and its content security policy. Code does not repeat those values. The version stands there and in the workspace `Cargo.toml`, and the two are equal.
- **Modules mirror domains,** such as `lifecycle` and `rekey`. A module named `utils` or `helpers` has no domain, so its contents belong elsewhere. A module with submodules is `src/name.rs` beside `src/name/`, never `src/name/mod.rs`.

## Commands and state

- **A command handler is thin.** It takes the input, calls a plain Rust function and returns the result. The function is testable without a Tauri runtime.
- **A command is an `async fn`,** so it runs off the main thread and never freezes the window. It takes owned arguments, such as `String`, because an async command cannot borrow them.
- **Blocking work inside an async command goes through `tauri::async_runtime::spawn_blocking`,** as the native folder dialog does.
- **Shared state is registered with `app.manage` and injected as `tauri::State`.** Mutable state sits in a `std::sync::Mutex`, and its guard is never held across an `.await`. The compiler refuses such a guard only in a command that is registered in `generate_handler!`, so an unregistered command is not checked. A state type that nothing manages panics when it is requested.
- **The interface learns about a change by asking for it.** When a command has to stream ordered progress, it takes a `tauri::ipc::Channel`, which keeps the order. An event is for a broadcast that expects no answer.

## The boundary to the webview

A field name that differs on the two sides arrives as `undefined`, and the unit tests of both sides pass.

- **The interface calls commands only through `ui/ipc.ts`.** That module holds one typed function per command, with types that mirror the Rust structs. A component never calls `invoke` itself.
- **A type that crosses the boundary serializes in camel case.** On an enum, `rename_all` renames the variants and not their fields. So each variant with fields carries its own `rename_all`.
- **An error is a `CommandError` with a `kind` and a `path`.** The interface chooses its words by the kind. Text of an underlying error never crosses, because it can carry what the user must not see. A new kind of failure is a new variant of `Kind`.

## Security

- **Privileged logic stays in Rust.** The webview gets narrow commands, such as "seal this managed file", and never general access to the filesystem or a shell. Rust validates every path and argument, because the input of a command is untrusted.
- **A window has only the permissions it needs.** They stand in `src-tauri/capabilities/`, and one is added when a feature needs it. The permissions of the harness bridge stand in `src-tauri/capabilities-e2e/`, which only a build with the `e2e` feature reads.
- **The content security policy stays strict,** and the window never loads remote content. A remote page in the window runs with the powers of the application.
- **The master password is stored nowhere on the machine.** That includes the system keychain, a file and any plugin store, because whatever runs as the user can read those.
- **Secret material wipes itself when it is dropped.** A passphrase becomes a `SecretString` as soon as a command receives it, and decrypted bytes sit in a type that zeroizes on drop. A secret is never copied into an error message, a log or any output except the one the user asked for.
- **Plaintext reaches the webview only for display or editing,** and only the value the user asked for. The interface keeps it in component state, never in `localStorage`, `IndexedDB` or any other store.

## Errors

- **Each crate defines its error enums with `thiserror`.** `anyhow` is not used, because a caller could not tell its failures apart.
- **Production code does not panic.** The workspace lints deny `unwrap`, `expect`, `panic!`, `todo!` and `unimplemented!`. A poisoned mutex, a missing file and bad input are all a `Result`. A test file allows these lints at its top.

## Rust style

- **A lint is fixed, not allowed.** The rare `#[allow]` outside a test has its reason in the plan that covers the file.
- **A domain concept that is easily mixed up gets its own type,** such as `RowId`, so a mix-up does not compile.
- **A function borrows its parameters** as `&str`, `&Path` or `&[u8]`, and takes an owned value only when it stores it. A clone is a decision and never a way past the borrow checker.
- **Dependencies are few, widely used and well maintained.** A pull request that adds one says why. `Cargo.lock` is committed, and continuous integration audits the tree with `cargo audit`.

## Tests

- **Tests of the public behavior of a crate live in its `tests/` folder.** A `#[cfg(test)]` module next to the code is for what only the inside of the module can reach.
- **A test calls the function under the command,** so it needs no Tauri runtime.
- **A test does not depend on a race that the load of the machine can lose.** One that polls a file from a thread to catch a moment in between passes alone and fails under parallel load. A test that needs time takes a clock it controls. A test that fails now and then can also show a real defect, so it is diagnosed before it is changed or deleted.
- **A component test mocks `ui/ipc.ts`.** Such a test cannot see the boundary itself, so a change that crosses it is also driven in the real application.
- **The real application is driven by the journey harness,** as [RUNNING.md](../../docs/RUNNING.md) says. The stock `tauri-driver` has no macOS driver, so it does not replace the harness.

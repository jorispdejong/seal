# The command surface

## What & why

The interface runs in a webview, and whatever reaches it has left Seal's control. Each operation the interface may invoke is a way for a secret to cross. Many also run work that takes hundreds of milliseconds, which freezes a window that waits for it.

This plan is which operations exist, what an error may carry, how the blocking work is dispatched, and how a change reaches the registry on disk. What an operation does to a managed file and returns about it belongs to [file-operations.md](file-operations.md), the held state to [session.md](session.md), and the interface that calls the commands to [ui/](ui/README.md).

## Approach

### The surface is specific, never general

The interface is granted a small set of purpose-built operations.

- **The session** can be unlocked and locked, and asked whether it is unlocked. A master password can be established, and the interface can ask whether one is. [first-open.md](first-open.md) owns what a password has to pass before the session accepts it.
- **What is managed** is read through the cross-repository overview and the periodic re-observation.
- **One file** can be opened, sealed, unsealed and closed. One value of it can be revealed, and edits to it saved. Listing what is open belongs here too, and so does asking whether a file changed moments ago. [file-operations.md](file-operations.md) owns what each does to the file.
- **Several files** can be sealed or unsealed as a chosen set.
- **Management** is picking a folder, scanning it, managing the chosen files, releasing one file, releasing a whole repository, and reading or recording the acknowledgement. [lifecycle.md](lifecycle.md) owns these.
- **The password change** can be begun, run and abandoned, and its status read. [password-change.md](ui/password-change.md) owns the flow.
- **The theme** has a mode that is read and set. [theme.md](ui/navigation/theme.md) owns it.

No command reads an arbitrary path or decrypts given bytes. **Every command that reads or changes the contents of a file first checks the path against the registry** and refuses anything that is not managed. Reveal checks the session instead, which holds only plaintext that passed this check when its file was opened.

The commands that bring a folder under management are the exception by nature. Scanning and managing accept any folder that exists. Asking whether a file changed moments ago accepts any path and answers only with its age.

Picking a folder shows the native dialog from the Rust side and returns the chosen path or nothing. So the interface receives that one answer and no filesystem powers. In harness builds only, the command honours an environment override in place of the dialog, and [runner.md](journey-harness/runner.md) owns why.

The capability file grants the window only the core defaults and the permission to start dragging the window. Seal's own commands need no grant, so every registered command is reachable from the window.

A password the user types and a value the user edits cross as ordinary arguments.

### The held-plaintext lifetime, and its harness seam

The session the commands hold is built with the default lifetime of [session.md](session.md). In builds with the `e2e` feature only, an environment variable may shorten it and never lengthen it. A scenario completes in seconds, so without the seam no journey could witness a held secret expiring.

The value is read once, when the held state is constructed, and parsed as whole seconds. It is accepted only when it parses, is above zero, and is strictly shorter than the default. Anything else leaves the default standing. Zero is refused because it expires a secret before the user can read it, which is another behaviour than a short lifetime.

The feature gate keeps the branch out of a distributable binary. The clamp means that even a harness build cannot hold plaintext longer than the product promises. Neither is redundant.

### Errors

**An error carries no secret material, and the compiler checks this.** The error that crosses the boundary is a kind and an optional path, and nothing else.

A private assertion destructures the error type and requires the type of every field to implement a marker trait. Only types proven free of secrets implement that trait. A free-form text field therefore fails to compile. So an error can never carry a passphrase, a value, or the text of an underlying error. The destructuring names every field, so a new field also fails to compile until the assertion checks it.

### Keeping the window responsive

Every command is `async`, so it runs on the runtime and leaves the interface thread free. On the interface thread, the key derivation would hang the window for several hundred milliseconds on every unlock.

Shared state is a plain mutex, and its guard is never held across an await. The compiler enforces this for every registered command. [MEMORY.md](MEMORY.md) holds how, and why an unregistered command escapes the check.

A command that needs both the session and the registry takes the lock of the session first, so two commands can never wait on each other.

### Persisting registry changes

The application holds an in-memory mirror of the registry, and a command changes the mirror. Persisting goes through the registry's compare-and-retry update, which re-reads the state on disk and starts over on a revision mismatch. After five attempts it gives up with an error.

The change it applies there replaces the list of repositories with the one in the mirror, and keeps an acknowledgement that either side holds. The mirror is as old as the last re-observation, so an entry another writer added since then is lost.

## Steps

- [x] Define the command set and implement each over the domain layer.
- [x] Implement each command asynchronously with shared state behind a mutex whose guard cannot cross an await.
- [x] Make it impossible for an error to carry secret material, checked at compile time.
- [x] Configure capabilities so the interface is granted only what it needs.
- [x] Implement the password-change commands with progress and per-file retry.

## Open threads

- Which commands without a screen stay waits for the answer to q-8c9c. They unseal several files, list the open files, report a recent change, and release a file while it stays sealed.
- Whether persisting should merge the mirror into the list on disk, so an entry another writer added survives.

# Memory

## `seal open` launches the binary beside itself before any installed one

The launcher's search checks for the application beside the running `seal` binary first, and only then asks the platform for an installed one. **Why:** the command-line tool ships inside the application bundle, so a `seal` run from within an installation must open the application it belongs to rather than a different copy the platform happens to have registered. In a source tree this same rule means `target/release/seal` opens `target/release/seal-desktop` — the build you just made — while a `seal` from elsewhere opens whatever is installed in `/Applications`, which may be far older. **Mistake it prevents:** "simplifying" the search to ask the platform first, which silently makes every `seal open` in a development tree launch the stale installed application instead of the current build, with no visible sign that it did.

## `seal open` resolves its own path before looking beside it

The launcher canonicalizes `current_exe` before deriving the directory it searches. **Why:** the idiomatic way to put `seal` on a path is a symbolic link into `~/.local/bin`, and an uncanonicalized `current_exe` leaves the search rooted at the link's directory rather than the build it points at. Measured: through such a link the search ends in `target/release/bundle/macos/Seal.app`, a bundle that only refreshes on `tauri build`. After a plain `cargo build`, `seal open` then launches a stale application while the binary beside the real target is current. **Mistake it prevents:** dropping the canonicalization as redundant, which makes the application open in an old version for exactly the developers most likely to hit it.

## A failed launch of a located application is not "not found"

`seal open` distinguishes an application it located but could not start (exit 1) from finding none at all (exit 9), and it silences the platform opener's own stderr rather than letting it through. **Why:** the macOS opener writes raw launch-services diagnostics to standard error and returns a non-zero status for both cases, so passing its failure through unmapped both leaks internal error text and tells a user whose application sits right beside `seal` that it is missing. **Mistake it prevents:** collapsing the two outcomes into one, or dropping the stdio redirection because the opener "does not print anything" — it does, exactly when something has gone wrong.

# Memory

## `seal open` tries the application beside itself before the platform's lookup

**Why:** the platform's lookup returns whichever copy it has registered, and that can be far older than the build the running `seal` belongs to. **Mistake it prevents:** asking the platform first to simplify the search. Every `seal open` in a source tree then launches the installed application instead of the current build, with no visible sign that it did.

## `seal open` resolves its own path before it looks beside it

**Why:** the usual way to put a build of `seal` on the path is a symbolic link into `~/.local/bin`. The operating system can report the path of the link, and no application sits beside a link. The search then falls through to the platform's lookup, which can find `target/release/bundle/macos/Seal.app`. Only `tauri build` refreshes that bundle, so it is stale after a plain `cargo build`. **Mistake it prevents:** dropping the canonicalization of `current_exe` as redundant, which opens an old version for the developers who use such a link.

## The output of the macOS opener is discarded

**Why:** the opener writes raw launch-services diagnostics to standard error, and only when something has gone wrong. It also returns a failing status both for an application that is missing and for one that does not start. **Mistake it prevents:** dropping the redirection because the opener seems to print nothing, which leaks internal error text to the user. It also prevents mapping every refusal of the opener to one code, which tells a user that an application right beside `seal` is missing.

## `SEAL_IGNORE_INSTALLED_APP` keeps the not-found test hermetic

**Why:** the platform's lookup finds an application registered anywhere on the machine, and no `PATH` or `HOME` that a test sets can hide it. **Mistake it prevents:** removing the variable because only the tests set it. The not-found test then passes on a machine without Seal and fails on one with it.

## The password prompt bypasses standard error

**Why:** deploy scripts routinely apply `2>/dev/null`. A prompt on standard error disappears under it, and the command blocks on input with nothing on screen to explain why. **Mistake it prevents:** moving the prompt to standard error, which keeps stdout clean and so looks equivalent.

## A password is never read from an environment variable

**Why:** the environment leaks more than any other mechanism available. Some systems expose it in the process table, and continuous-integration logs routinely capture it. **Mistake it prevents:** adding such a variable for automation because it is more convenient than `--passphrase-fd`.

## `source <(seal resolve ...)` gives empty variables on the stock macOS shell

**Why:** that shell mishandles process substitution under `source`, and it does so silently. The defect is in the shell. **Mistake it prevents:** documenting or scripting the shorter form in place of capture-then-evaluate, or looking for the fault in the resolver.

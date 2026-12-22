# Formatting commits

## What & why

Coverage is keyed on committed content. A file that is formatted after its commit changes again, so pure formatting reads as drift on every plan that covers it. Continuous integration also refuses Rust that `rustfmt` would change, as [ci.md](ci.md) holds.

This plan ends at the format of a commit. Drift detection after a commit belongs to the git hook of Rusu.

## Approach

A pre-commit hook runs `rustfmt` over the staged Rust files and stages the result, so committed Rust is always formatted.

- **Only the files of the commit are touched.** Other agents work in the same tree.
- **A partially staged file is left as it is.** Formatting writes the working copy, and staging it would pull work into the commit that was held back on purpose. The hook names each file it leaves, and the commit goes on.
- **A failing formatter aborts the commit,** so Rust that does not parse never lands.
- **A machine without `rustfmt` can still commit.** The hook says that it formatted nothing.

Only Rust has a formatter. Files of the interface pass through untouched.

Git does not carry hooks into a clone, so an install script copies the hook into the hooks folder of the clone. The hook holds a marker. The script overwrites a hook that holds it, and refuses to replace any other hook. An installed hook is a copy, so a change to the hook reaches a clone only when the script runs again.

## Steps

- [x] The hook
- [x] The install script

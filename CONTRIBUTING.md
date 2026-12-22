# Contributing

Thank you for looking. This project has a few conventions that are unusual enough to be worth reading before you write code — they are what keep it trustworthy rather than merely working.

## The short version

```bash
bun install                  # exactly what the lockfile pins
bun run build                # the interface, which the desktop crate embeds
./scripts/build-sidecar.sh   # the command-line tool, which the desktop crate bundles

cargo test --all-features    # the Rust suite
bun run test                 # the interface suite
cargo clippy --all-targets --all-features -- -D warnings
cargo fmt --all --check
bun run typecheck
```

The checks run in continuous integration and must pass. The desktop crate does not compile until the two builds have run once.

## The plans are the documentation

The founding intent, every design decision, and the current state of all work live in the plan tree at [_rusu/plans/](_rusu/plans/README.md). A finished plan is meant to be a complete enough specification that someone could rebuild the concern from it without reading the code.

Start at [AGENTS.md](AGENTS.md), which points into the operating manual. If you are changing behaviour, the plan that owns it changes with it.

## Code carries no comments

None — not even docstrings. Everything a reader might want explained lives in the plans, where it can be read as a whole and kept honest. A decision so counterintuitive that a reader would "correct" it on sight belongs in the relevant `MEMORY.md`. The one docstring that stays is one a framework requires to function.

If a comment would explain *what* code does, the fix is clearer code.

## Prove your guards are real

The convention that matters most here. **Every load-bearing guard is confirmed non-vacuous**: break it deliberately, watch the matching test fail, restore it, and say so in the commit message.

This is not ceremony. A test can pass with the code it guards entirely removed, and only trying to break it shows that. A test that passes whether or not the behaviour holds is worse than no test, because it is trusted.

## Record the traps

A decision a later reader would reasonably try to simplify away belongs in the relevant `MEMORY.md`, stated as the mistake it prevents rather than as history. A plausible "improvement" can silently bring in a security regression or a data-loss bug, and the entry is what stops it.

## Security

Please do not open a public issue for a vulnerability. See [SECURITY.md](SECURITY.md).

## Licence

Contributions are dual-licensed under MIT and Apache-2.0, matching the project.

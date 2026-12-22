# Set up this project

This is the runbook for a machine or a clone where the project is not set up yet. It starts at a fresh clone and ends when the project can be worked on. Every step is true for every user of the project. What is true for one user only, such as a test account, is in `USER.md`.

## 1. Install the `rusu` command

It is one binary per machine. When `rusu --version` finds no command, install it as [Install the command](https://docs.rusu.app/for-agents/install.md) says.

## 2. Set up the user

Run `rusu init` in the top folder of the project, and follow what it prints. It also installs the git hook of Rusu. When it says that the project already holds Rusu, this user is set up.

## 3. Install the toolchains

- **Rust.** `rust-toolchain.toml` pins the version, and `rustup show` in the top folder installs it. When `rustup` is missing, install it as [the site of Rust](https://rustup.rs) says.
- **Bun.** When `bun --version` finds no command, install it as [the site of Bun](https://bun.sh) says.
- **On Linux,** the desktop application also needs the system packages that [README.md](../../README.md) names under Build and test.

## 4. Install the packages and the format hook

Run these in the top folder of the project.

- `bun install` installs the packages of the interface and the harness. The documentation site has its own, installed by `bun install` in `site/`.
- `./scripts/install-hooks.sh` installs the pre-commit hook that formats Rust. It stands beside the git hook of Rusu, and both run. Run it again when `scripts/hooks/pre-commit` changes, because an installed hook is a copy.

## 5. Build what the desktop crate embeds

Run `./scripts/build-sidecar.sh`, then `bun run build`. Without them no check of the desktop crate runs, because the crate does not compile.

## 6. Optional tools for the tests

The interoperability tests need the reference `age` binary, and the password-prompt test needs `expect`, which macOS includes. A test skips itself when its tool is missing. Continuous integration runs all of them, so a clone can do without.

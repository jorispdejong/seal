# Continuous integration

## What & why

A repository makes claims that quietly stop being true. Its code compiles on both platforms, its tests pass, its files open in other tools, its dependencies carry no known vulnerability. A check that a person has to remember is skipped, and a test that skips itself reports green while proving nothing.

This plan ends at the checks on the code and on the install route. The release artefacts and the route itself are in [packaging.md](packaging.md). The checks on the README and the site are in [published-claims.md](published-claims.md). Driving the journeys is in [the harness plan](../desktop/journey-harness/README.md).

## Approach

The checks run on every pull request and on every push to `main`. Each job guards something specific.

**The Rust job** formats, lints and tests on macOS and Linux, because the filesystem behaviour the engine depends on differs between them. On Linux it installs the system libraries the desktop crate needs, and `expect`, which macOS already carries. Before it lints, it builds two inputs of the desktop crate that no cargo command produces.

- The command-line tool goes into `src-tauri/binaries/`. The desktop crate declares it as a bundled sidecar, and `tauri-build` fails when a declared resource is absent.
- The interface goes into `dist/`. The desktop crate embeds that directory at compile time, and `generate_context!` panics without it.

The format check runs ahead of both builds, so a formatting failure reports in seconds.

**The interface job** installs exactly what the lockfile pins, then typechecks, tests and builds. It runs on Linux only, because the build of the interface does not depend on the platform. It ends with an assertion on the built page: **the build emits no inline script, no inline style and no data URI.** The application ships a strict content-security policy that blocks all three, so a change to the bundler configuration would otherwise fail at runtime and not at build time.

**The interoperability job** installs a version-pinned reference `age` binary, with `expect` to drive its password prompt. It is the evidence that the format of Seal is standard and not merely self-consistent.

**The installation job** proves the install route of [packaging.md](packaging.md) on every change, because a release is the wrong moment to discover that the installer is broken.

- On macOS and Linux it serves a release locally, runs the installer against it, and asserts that the installed binary runs and carries the `open` subcommand.
- It then alters the tarball and asserts that **a tampered download is refused** and nothing is installed.
- On macOS it also asserts that a tarball delivered by `curl` extracts to an ad-hoc-signed binary without quarantine, which is the property the routes depend on.
- On macOS it renders the formula and runs `brew audit` over it.

**The audit job** installs `cargo-audit` with its own lockfile, so it builds on the pinned toolchain, and checks the dependencies against the advisory database.

**Bun is the package manager and the script runner.** Vite builds and Vitest tests. The lockfile is text, so a dependency change can be reviewed in a diff.

These rules cut across the jobs.

- **A skip that guards a real claim can be turned into a failure.** A fresh clone is green without installing anything extra. An environment variable converts the skip, and continuous integration sets it.
- **The variable covers every reason a test can decline to run.** The test of the password prompt skips when `expect` is missing and when no pseudo-terminal can be allocated, and the variable makes each of those a failure.
- **The Rust toolchain is pinned,** so an upstream change arrives as a deliberate update. Bun is installed at its latest version.

## Steps

- [x] Rust formatting, lints and tests on both platforms
- [x] The terminal-driven test, required and not skippable
- [x] The interoperability proof against a pinned reference binary, required and not skippable
- [x] The interface, with a lockfile-exact install, types, tests, the build and the content-security-policy assertion
- [x] The proof of the install route
- [x] The dependency audit

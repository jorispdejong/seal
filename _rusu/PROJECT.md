# Seal

Seal is a standalone Tauri application that encrypts and manages the secret files of every repository on the machine, in place, so that only the user's password makes them readable. See [plans/README.md](plans/README.md).

When the project is not set up on this machine or in this clone yet, follow [SET_UP_THIS_PROJECT.md](docs/SET_UP_THIS_PROJECT.md).

## When the product is done

A person's path through the product crosses many plans and belongs to none of them. So every plan can be `[x]` while a new user cannot get past the first screen.

The product is done when every journey in [plans/journeys/](plans/journeys/README.md) is satisfied, whatever the markers of the other plans say. A journey is satisfied only by driving the real application, never by unit tests. Work that asks whether a person can get through the product starts at the journeys and not at the cursor of the root plan.

## Working a plan

### Designing the solution

A plan folder is designed on the premise that the solution is unknown and is revealed through iterative design, implementation and verification. A spine gives the plan something to hold on to. The spine is the set of overarching steps that hold true whatever the solution turns out to be. A spine exists when common sense dictates clear steps in the problem. Otherwise there is none, and the approach and steps build up as information emerges.

The scope of the design depends on the altitude.

- A high-level or large concern designs the scope split and a robust shape, not the code.
- A low-level or small concern designs the actual implementation.

A plan with a `TBD` Approach starts with context gathering, research, brainstorming or design. A solution is proposed for a new plan only when the user asks for one.

### Building and verifying

- **Design to production-ready, not minimum-viable.**
- **Design is expensive, effort is cheap.** Agents execute well-defined tasks at little cost. So a decision rests on scope and complexity, never on effort or the quickest win. Ask whether the thing is worth building, and if so, how to build it to be stable, robust and maintainable.
- **Each proposition is sanity-tested before it is built.** Gather context, research, and write throwaway scripts, to catch anything that would steer the design.
- **Each implementation is tested and verified.** When to test is the agent's call. Every implementation tests the happy flow, tests the edge cases and errors, and gets a creative attempt to break it. The checks of the project are under [Checks](#checks).
- **A guard is proven by breaking it.** A test can pass with the code it guards removed, and everyone then trusts it. So each load-bearing guard is broken on purpose, its test is seen to fail, and the guard is restored. A break that does not compile proves nothing, because the test then runs against the old build. The commit message says that the guard was broken.
- **A bug fix follows one arc:** reproduce, diagnose, fix, confirm the reproduction is gone.
- **Existing code is a reference, not a template.** Assume it has flaws, and assume it was written that way for a reason. Find out which of the two explains strange code before you copy it or rewrite it.

### A request with many parts

A request that names five things invites an agent to have all five present, each at the shallowest depth that can be called done. The plans persist and the next agent goes on from them, so reaching the end of a request in one session earns nothing.

- **Each part is carried to full depth or not started.** Time or context pressure drops whole parts and never thins them.
- **A part that was not started is reported as not started.** "Good enough to get to the next thing" is the thought to distrust.
- **Full depth of a surface is every state it can occupy,** which are empty, one, populated, excessive, loading, error, degraded and unavailable. Each is designed and built, or recorded as not reachable with the reason.

## Git

Work happens on a branch off `main`, named for the work it carries. The agent commits the code, the plans and the coverage stamp on that branch, and stops there.

The user owns the remote side. The user pushes the branch, opens the pull request into `main`, reviews it and merges it. So an agent never pushes and never opens a pull request, unless the user asks for it in the session.

A pull request merges only as a merge commit. When a branch landed any other way, tell the user, because every stamp on it is then lost.

The pre-commit hook formats the Rust files of a commit, as [formatting.md](plans/publishing/formatting.md) says. After `git commit -- <path>`, a file the hook changed can still show as staged. That is harmless, and `git add <path>` clears it.

## Running the application

Read [docs/RUNNING.md](../docs/RUNNING.md) before you launch, build or drive the application, which includes the dev loop, a release binary and the journey harness. A binary built by hand needs cargo features that a plain `cargo build` does not pass, and the harness needs a binary built by `bun run e2e:build`. A guess gives a blank window or "bridge failed to start", which look like defects of the application and are not.

Read [docs/RELEASING.md](../docs/RELEASING.md) before you prepare a release.

## Checks

The checks of an area pass before a session that touched the area ends. All of them run from the top folder of the project, except where the table says otherwise.

| Area | Command |
| --- | --- |
| Rust | `cargo fmt --all --check`, `cargo clippy --all-targets --all-features -- -D warnings` and `cargo test --all-features` |
| The interface | `bun run typecheck`, `bun run test` and `bun run build` |
| The site and any Markdown | `bun run build` in `site/`, then `bun run scripts/check-site-claims.ts` and `bun run scripts/check-links.ts` at the top |
| What a person sees or does | `bun run e2e:build`, then the `e2e` script of `package.json` that drives the changed path |

The desktop crate embeds `dist/` and bundles the command-line tool. So the Rust checks need `./scripts/build-sidecar.sh` and `bun run build` to have run once in the clone.

The harness opens a real window that operates itself. Touching or closing it fails the run. Only one scenario runs at a time, because two share the machine and the bridge port.

When a check is added or changed, also update [SET_UP_THIS_PROJECT.md](docs/SET_UP_THIS_PROJECT.md) if necessary.

## Conventions

Each line names the moment to read one convention.

- When writing Rust or Tauri code, read [rust-tauri.md](conventions/rust-tauri.md).
- When designing a surface that respected products already solve well, or building against a screenshot or a named product, read [ux-research.md](conventions/ux-research.md).
- When making small changes to interface code that plans already cover, such as a rename, a copy tweak or a round of polish, read [ui-improvements.md](conventions/ui-improvements.md).
- When judging how finished a built surface is, read [surface-audit.md](conventions/surface-audit.md).
- When writing, driving or changing a journey, or when told that the product feels unfinished, read [journeys.md](conventions/journeys.md).

The conventions follow the stack of the project. Each change below is asked of the user as one yes-or-no question, and is made only on a yes.

- **A language, framework or tool that no line here names.** Before writing code in it, run `rusu library list`. When a template fits, ask whether to take it, with the templates it needs. `rusu library show <name>` prints a template. When no template fits, ask whether a convention is researched and written, and on a yes read [CREATE_NEW_CONVENTIONS.md](docs/CREATE_NEW_CONVENTIONS.md).
- **A language that has a formatter, and no commit runs it.** Ask whether commits are formatted automatically. On a yes, set it up in the pre-commit hook with a tool that fits the stack and that installs the hook in each clone. The hook formats and stages only the files of that commit, because other agents work in the same tree.
- **A convention whose part of the stack is gone.** Ask whether to remove it. Its file and its line here go together.

With each of these changes, also update [SET_UP_THIS_PROJECT.md](docs/SET_UP_THIS_PROJECT.md) if necessary.

A convention is one file in `conventions/` with one line here. Read [HOW_TO_WRITE_INSTRUCTIONS.md](docs/HOW_TO_WRITE_INSTRUCTIONS.md) before you write one.

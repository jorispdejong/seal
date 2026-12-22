# Intent

## What & why

Everything around the code that turns a working application into one a stranger can trust, install, and change. The root intent is explicit that this is planned work rather than an afterthought: the documentation someone needs to understand and trust the project, the README with installation and getting started, packaging and signing so the application installs without the platform refusing it, the release process, the licence and contribution guidance, and the maintainability that keeps all of it true a year from now.

It is done when someone who has never seen this repository can install Seal, understand what it does and does not protect them from, use it, and — if they want to — build it, test it, and send a change with the project's standards visible rather than folklore.

## Approach

Each concern has its own plan: the checks that keep the repository's claims true (`ci.md`), the documents a stranger needs (`docs.md`), getting builds into someone's hands (`packaging.md`), the build scripts a developer working on Seal runs (`tooling.md`), the formatting of each commit (`formatting.md`), and a hosted documentation site (`site.md`).

`docs.md` and `site.md` divide one word between them. `docs.md` owns **what the repository says** — the files a reader meets on the git host. `site.md` owns **a published site**, a different artefact reached by a different route. Where each fact lives once, given both exist, is the boundary `site.md` must settle before it builds anything.

One decision shapes the whole tree: **the project has no code-signing identity**, which was settled deliberately rather than deferred. That is not merely a missing nicety on macOS — an unsigned artefact is killed behind a malware dialog with no override — so it determines what is distributed and how. The command-line tool is the released artefact, shipped as a tarball that a Homebrew formula and a shell installer both consume directly. The desktop application is build-from-source, stated plainly rather than shipped as a download that fails on first run.

Everything the documentation claims is verified rather than believed: the README's commands were run against a clean clone, and the release's own packaging assumption is asserted in continuous integration.

# Plans

- [x] [ci.md](ci.md) -> the automated checks that keep every claim in the repository true
- [x] [docs.md](docs.md) -> the README and the documents a stranger needs to trust the project and contribute
- [x] [packaging.md](packaging.md) -> bundling, distribution, and the release process
- [x] [tooling.md](tooling.md) -> the build scripts that encode the procedures a rebuild must follow
- [x] [formatting.md](formatting.md) -> the pre-commit hook that formats the files of a commit
- [!] [site.md](site.md) -> the hosted documentation site

# Cursor

The screenshots in [site.md](site.md) wait for the answer to q-dc51. They serve the README and the site.

# Open threads

- Windows is unaddressed: no target is built and no install route exists. Linux is covered by both routes.

# Intent

## What & why

A working application is not yet one that a stranger can trust, install and change. A stranger has to learn what Seal protects them from and what it does not. An install has to survive a platform that refuses unsigned software. A contributor has to find the standards of the project written down. And every public claim goes stale the moment the code moves on.

This concern is done when someone who has never seen the repository can install Seal, understand its limits and use it. If they want to, they can also build it, test it and send a change.

## Approach

**What a stranger reads is split over two surfaces.** `docs.md` holds what the repository says, which is the set of files a reader meets on the git host. `site.md` holds the published site, and also states [where each fact lives once](site.md#where-each-fact-lives-once).

**The project has no paid code-signing identity.** macOS kills an unsigned download behind a malware dialog, so this decides what is distributed and how. The command-line tool is the released artefact, and it installs through Homebrew or an installer script. The desktop application is built from source, and the documents say so plainly.

**A public claim is held by a check.** Continuous integration drives the install route, and scripts hold the README and the site to their source.

# Plans

- [x] [ci.md](ci.md) -> the automated checks on the code, from formatting and tests to interoperability, the install route and the dependency audit
- [x] [docs.md](docs.md) -> the README and the documents a stranger needs to trust the project and contribute
- [x] [packaging.md](packaging.md) -> bundling, distribution, and the release process
- [x] [tooling.md](tooling.md) -> the script that rebuilds the application in the order that embedding requires
- [x] [formatting.md](formatting.md) -> the pre-commit hook that formats the files of a commit
- [~] [site.md](site.md) -> the hosted documentation site
- [x] [published-claims.md](published-claims.md) -> the checks that hold the README and the site to their source
- [x] [brand-mark.md](brand-mark.md) -> the mark of Seal on the desktop icon, the favicon and the site

# Cursor

[site.md](site.md) is next, with the dates of its pages and the source build on its install page. Its screenshots wait for the answer to q-dc51, and they also serve the README.

# Open threads

No open threads yet.

# Supporting docs

- Before changing the generator, the page list or the content of the site, read [site-research.md](_docs/site-research.md).
- Before changing the shell of the site or its page actions, read [bun-docs-anatomy.md](_docs/bun-docs-anatomy.md).

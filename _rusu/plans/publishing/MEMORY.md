# Memory

## An unsigned command-line binary is not exempt from Gatekeeper

An ad-hoc-signed `seal` that carries `com.apple.quarantine` is killed with exit 137, behind a dialog that calls it possible malware and offers no override. **Why:** Gatekeeper judges any quarantined executable, and a plain binary fares worse than an application bundle, which the user can still override. **Mistake it prevents:** offering the binary as a browser download because "a command-line tool has no signing problem".

## Unsigned distribution works because nothing marks the download

Browsers set `com.apple.quarantine`. `curl` does not, and Homebrew never adds it to a formula. **Why:** macOS has two gates that are easily confused. Apple Silicon demands a signature, and a free ad-hoc one is enough. Gatekeeper demands a paid identity, and looks only at quarantined files. **Mistake it prevents:** concluding that unsigned software cannot be distributed on macOS, and buying a Developer ID to repair a route that works.

## Quarantine propagates through `tar`

From macOS 26.6, a quarantined `.tar.gz` extracts to a quarantined binary. An earlier macOS with the identical `bsdtar` extracts a clean one. **Why:** the install routes depend on the delivered archive being unmarked, and not on what extraction does to a mark. That is why the checks run on an archive nothing has marked. **Mistake it prevents:** asserting that a quarantined tarball extracts clean, or reading the failure of such an assertion as broken distribution.

## The desktop application must not be distributed as a Homebrew cask

Homebrew supports only casks that pass Gatekeeper. A cask has no stanza that removes quarantine, and the user has no flag for it. homebrew-core also refuses a formula whose main output is an application bundle, and refuses prebuilt binaries. **Why:** a cask looks like the obvious way to ship a graphical application with one command. **Mistake it prevents:** building the installation of the application on a cask, which cannot work before the application is notarised.

## The release publishes the command-line tool only, never the bundles

The unsigned application bundles are built on the same tag and stay workflow artefacts. **Why:** macOS refuses to open a bundle that a browser downloaded, so the release would advertise a broken install. **Mistake it prevents:** "completing" the release by attaching the `.dmg` and `.AppImage` beside the tarballs.

## The tap push degrades to a no-op instead of failing

Without `SEAL_TAP_TOKEN` the tap step prints the formula and exits successfully. **Why:** the token writes to a second repository, which a fork never has, and only the owner could release if a missing token failed the run. **Mistake it prevents:** turning the skip into a hard failure because it looks like a bug.

## The Intel macOS artefact is cross-compiled, because GitHub has no Intel macOS runner

`x86_64-apple-darwin` is built on an Apple Silicon runner. **Why:** a job that asks for a retired Intel image is not rejected. It stays queued, so the release neither fails nor completes, and publishing waits on it. **Mistake it prevents:** switching to a native Intel job because cross-compilation looks like a workaround, which makes every release hang.

## The check job's build steps look unrelated to checking, and are not

Before it lints, the Rust job builds the command-line tool into `src-tauri/binaries/` and builds the interface. On Linux it also installs `expect` among the desktop libraries. **Why:** the desktop crate does not compile without the first two, and the error names a bundle path or a macro instead of the missing step. `expect` drives the test of the password prompt, which fails without it. **Mistake it prevents:** deleting these steps as packaging work that wandered into the lint job.

## The audit job installs `cargo-audit` itself

The job runs `cargo install cargo-audit --locked` and then `cargo audit`. **Why:** the ready-made audit action runs a bare `cargo install`, which resolves dependencies that need a newer compiler than this workspace pins. The install then fails before any audit runs. **Mistake it prevents:** replacing the two steps with the action, or dropping `--locked`, because either looks shorter.

## Bun runs the scripts, and Vite and Vitest do the work

`bun run test` invokes Vitest, not `bun test`, and `bun run build` invokes Vite. **Why:** the suite relies on the jsdom environment, the global test APIs, the setup file and the React transform in `vite.config.ts`, and Bun's own test runner reads none of that. **Mistake it prevents:** replacing `vitest run` with `bun test` because the project already uses Bun, which breaks the entire interface suite.

## Bun is the only package manager

The top folder and `site/` each have their own `bun.lock`, and each is installed by a workflow on every change. **Why:** a lockfile that continuous integration does not read goes stale silently, and a contributor who uses it installs another tree than the one the checks proved. **Mistake it prevents:** adding a `package-lock.json` for contributors who prefer npm.

## The page actions share one Markdown route

*Copy page*, *View as Markdown* and *Open in Claude* all point at `/<slug>.md`. **Why:** with separate sources the copied text stops matching the viewed text, and the address handed to an assistant stops resolving. **Mistake it prevents:** adding an action, or "fixing" one, by generating its content separately.

## The page-actions control ships as a plain anchor and upgrades into a button

The HTML holds a *View as Markdown* link. The other controls carry `hidden` until the custom element upgrades, and the rule for `[hidden]` in that component is `!important`, because their `display` would otherwise defeat the attribute. **Why:** copy and Claude cannot work without JavaScript, and a reader who blocks it must meet a working link. **Mistake it prevents:** making the split button the default markup, or dropping the `!important` as untidy. Either one ships a dead control to the locked-down reader a security tool must convince.

## A headless browser always refuses the clipboard

*Copy page* reads *Opened instead* in a headless browser, whatever permissions are granted. **Why:** the browser refuses `clipboard.writeText` there, and the button shows its designed failure state. An automated check of the copy path stubs the clipboard call. **Mistake it prevents:** "fixing" the copy button because a headless run never reaches *Copied*.

## The prose measure skips the landing page, and the hero has one column

The width limit on prose is scoped to pages without a hero, and `.hero` overrides Starlight's grid with a single column. **Why:** a `max-width` clamps and does not centre, so the limit would strand the landing page at the left edge of its wider container. Starlight's hero also reserves a column for an image this page does not have. Each cause alone leaves the page off-centre. **Mistake it prevents:** "simplifying" the measure to an unconditional rule, or deleting the column override as redundant.

## The tab icon and the desktop icon are two files on purpose

`site/public/favicon.svg` has no tile, and `src-tauri/icons/icon.svg` draws the same mark on an opaque one. **Why:** a dock icon needs its own ground, and in a browser tab that ground shows as a dark square. **Mistake it prevents:** merging them into one asset so the mark cannot drift.

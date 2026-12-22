# The scenarios of a user's life with Seal

## What & why

A journey that nothing drives is a document nobody checks. Each scenario here drives the steps of one or more [journeys](../../journeys/README.md) against the real application and the real disk.

How a run launches the application, and the rules a scenario follows, belong to [runner.md](runner.md). The scenarios that belong to no journey are in [surface-scenarios.md](surface-scenarios.md).

## Approach

**`first-run`** drives the install experience end to end: choosing the password with the typo caught and unrecoverability stated, the sealed sentinel proven on disk, adding through the picker with conservative preselection, the acknowledgement gate on the first seal, the sealed file proven armored in place, and lock followed by a plainly-refused wrong password.

**`return-and-use`** opens against the same home: the returning shield, unlock, masked structure with no value in the page, reveal and conceal, an edit saved with the file still sealed on disk, a staged exposure surfaced by the insistent alert, sealing it back from beside the problem with no confirmation in the way, and a supervised password change after which the old password no longer opens Seal.

**`interrupted-rekey`** runs against its own scratch home, because it establishes a vault of six managed files in order to have a rotation long enough to interrupt. It seals them, starts a password change, force-kills the application the moment a file's ciphertext on disk is observed to change, relaunches, and drives the resume: the unprompted banner, the screen naming which files still need the old password, the retry that finishes the job, and the old password refused afterwards.

**`living-with-it`** runs against its own scratch home and drives the second-week texture rather than a feature: an exposure staged on disk, surfaced by name and cleared from beside the problem; a managed file deleted outside Seal, which must read as not found with its open control dead rather than as still sealed; the whole repository directory removed while the application is open, which must leave a way forward and no fault text in the interface; and a mid-session force-kill the application returns from. It locks and unlocks to make the interface look at disk at a known moment, and leaves noticing without any action to `freshness`.

**`plaintext-expiry`** has its own runner configuration (`bun run e2e:expiry`), because it needs the application launched *differently* rather than driven differently. The lifetime seam [commands.md](../commands.md) owns is read once when the application constructs its held state, so the value has to be in the environment before the process starts. A configuration is the only place that is true: the runner reads `process.env` in both the launcher and the worker, so the same module sets the variable for the spawned application and exposes it to the spec that asserts on it.

The scenario seals one file and measures that a revealed value is served while the user is working, that the plaintext is gone once the lifetime elapses, that Seal then locks and says why, that the file is sealed on disk throughout, and that opening it again works. **It asserts the refusal's mechanism rather than the screen**: it invokes `reveal` across the boundary and requires the error kind to be `notOpen`, because a reveal can fail for several reasons and only that one means the deadline did it. A scenario that merely checked "the value is no longer displayed" would pass against a locked session, a closed file, or a broken bridge.

The spec reads the lifetime from the environment and throws if it is absent or not a positive integer, naming the configuration to use. Without that guard it would become vacuous when run through the ordinary configuration, because a fifteen-minute lifetime never expires inside a wait of a few seconds.

**`resume-after-expiry`** (`bun run e2e:resume`) uses the same seam to drive the return. The application locks itself when the plaintext has gone, unlocking comes back to the same file and the same row, revealed rather than being edited, and the row can then be edited with the file still sealed.

**`settling-in`** (`bun run e2e:settling`) drives a managed non-env file's treatment, and returning to a known repository to add a file that was missed. It seals both an env file and a `.tfvars`, then measures that opening the non-env one yields no editable row, no value input and no save control, and that the surface says both why it cannot be edited and that the bytes are stored as they were written. It then writes a new file into the repository, rescans from the repository's own overflow control, and requires every already-managed row to be inert **and annotated** while the new file stays selectable. An inert row that says nothing about why reads as broken rather than as safe. Confirming the rescan is checked against disk rather than against the screen: the already-sealed files must be byte-identical afterwards.

It ends by taking a **second repository** alongside the first, which is why it is also where [the trail's jump menu](../ui/navigation/file-jump.md) is driven. Standing inside the first repository, the run opens the menu, arrows to the *other* one, opens its files with `ArrowRight` and presses `Enter`. The file altitude that arrives is proved to be the second repository's by the variable inside it rather than by the trail alone. The keyboard is the path driven because the harness cannot produce hover at all.

**The second repository is added across the boundary, because the folder-pick seam yields one folder per process.** The seam returns whatever `SEAL_E2E_PICK_FOLDER` names, and the application reads it from the environment it was launched with. The scenario therefore invokes `scan_folder` and `manage` directly for the second repository. An add performed outside the interface appears only at the next re-read, which [freshness.md](../ui/navigation/freshness.md) owns. The scenario locks and unlocks to force one, so what it demonstrates is that the product holds two repositories side by side.

**`deploy-script`** (`bun run e2e:deploy`) drives both binaries, because [use-a-secret-in-a-script](../../journeys/use-a-secret-in-a-script.md) is about a deploy script rather than a screen. The desktop application seals a file through its own interface, and then a real shell script, checked in at `e2e/cli/deploy-script.sh` and using the capture-then-evaluate idiom [resolve.md](../../cli/resolve.md) documents, runs the built `seal` binary against that same file. **The seam is the whole point:** every test in the CLI's own suite seals through the engine library, so only this scenario shows that the command line reads what the application writes. It measures the script's success, byte-exact standard output, the file still sealed afterwards, the exit codes a retry loop depends on being distinct, a diagnosis on standard error that names the password without leaking a fault, `status` answering without a password, and an unsealed file refused with its own code. Byte-exactness is a check of its own, because command substitution strips a trailing newline and the script alone would pass against a binary that adds one.

The CLI half runs as ordinary child processes rather than through WebDriver. The password reaches the binary on a numbered file descriptor, the automation path the CLI specifies, because no pseudo-terminal is available to a scenario.

**`bad-day`** (`bun run e2e:badday`) drives ceremony in both directions. The first seal's typed acknowledgement gate is present and its confirm control genuinely inert until the phrase is typed, and releasing a file is confirmed and says the contents become readable. The other direction asserts that **nothing** appears: opening a file, revealing a value, hiding it, navigating with nothing unsaved, sealing a file modified a moment ago, and locking must all complete with no dialog, and releasing a file must *not* demand a typed phrase. It also overwrites a sealed file as an editor would, and requires the report to appear with no user action.

**`freshness`** (`bun run e2e:freshness`) drives the world changing underneath an open window. It stages an exposure by overwriting a sealed file in the clear while the window sits open, and waits for the row and the alert to follow **with no user action at all**. It also stages a deletion, checks that no positive assurance is drawn anywhere, and seals from the alert to watch it clear. The harness window frequently reports `document.hidden` as true because it is not the front window, which is exactly what a real user's window does while they work in their editor. [MEMORY.md](../MEMORY.md) owns the rule that follows for the product's timer.

## Steps

- [x] The `first-run` scenario against a fresh profile
- [x] The scenarios of the life after it

## Open threads

- **A scenario that reaches past the screen and invokes a command directly is coupled to that command's argument shape, and nothing type-checks it.** The probe runs inside `browser.execute`, so the page's own typed `ipc.ts` wrapper is not in scope. A changed argument makes it fail on an argument error rather than prove anything. Whether these direct probes should route through a shared, typed helper is worth deciding before there are more of them.

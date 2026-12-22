# The scenarios of a user's life with Seal

## What & why

A [journey](../../journeys/README.md) promises things that show only in the running application and on the real disk. A file sealed in place is one, and a password change that survives a crash is another. A check that stops at the screen can pass while the file on disk says otherwise.

This plan is the scenarios that drive the steps of the journeys. How a run launches the application, and the rules a scenario follows, belong to [runner.md](runner.md). The scenarios that belong to no journey are in [surface-scenarios.md](surface-scenarios.md).

## Approach

### `first-run`

`bun run e2e` drives the install experience from start to end.

- The user chooses the password. The screen says that it cannot be recovered, and a mistyped confirmation is caught and sets nothing.
- The password check file on disk is sealed and does not contain the password.
- The add action is offered from the empty screen and from the trail.
- The user adds a repository through the picker. A real secret is preselected and a template is not.
- The first seal waits for the typed acknowledgement, and the file is then armored in place on disk.
- After a lock, a wrong password is refused in plain words, and the right one opens Seal again.

### `return-and-use`

`bun run e2e:extended` opens against the home that `first-run` leaves behind. The scenario runs as a second worker against the same live application, so it locks first when it arrives unlocked. When it finds no vault, it builds one before its first check.

- The locked shield greets the user, and the password unlocks it.
- The file opens as masked structure, with no value in the page. A value is revealed and concealed again.
- An edit is saved, and the file stays sealed on disk.
- An exposure is staged on disk, and the row of the file raises it after the next unlock. Its explanation says that the file was readable on disk and that an exposed credential needs rotating. The user seals the file from beside the problem, and no confirmation stands in the way.
- The user changes the master password under supervision. The old password then no longer opens Seal.

### `interrupted-rekey`

`bun run e2e:interrupted` runs against its own scratch home. It needs a vault of six managed files, so that a rotation lasts long enough to interrupt.

The scenario seals the files with one press and starts a password change. It force-kills the application the moment the ciphertext of a file changes on disk. The manifest it finds must be partial.

It then relaunches the application and drives the resume.

- A banner reports the interrupted change unprompted.
- The screen names each file that still needs the old password, and no file that already moved.
- The resumed run finishes the job, and the old password is refused afterwards.

### `living-with-it`

`bun run e2e:living` runs against its own scratch home and drives what goes wrong in the weeks after the first.

- An exposure staged on disk is surfaced by name and cleared from beside the problem.
- A managed file deleted outside Seal reads as not found, and its open control is disabled.
- The whole repository directory is removed while the application is open. The interface keeps a way forward and shows no fault text.
- The application is force-killed in the middle of a session, and the user gets back in.

The scenario locks and unlocks to make the interface look at the disk at a known moment. Noticing a change without any action belongs to `freshness`.

### `plaintext-expiry`

`bun run e2e:expiry` has its own runner configuration, which asks for the shortened plaintext lifetime of [runner.md](runner.md). The scenario seals one file and measures these things.

- A revealed value is served while the user is working.
- The plaintext is gone once the lifetime elapses. Seal then locks and says why.
- The file is still sealed on disk after the expiry, and opening it again works.

The scenario asserts the mechanism of the refusal. It invokes `reveal` after the deadline and requires the error kind to be `notOpen`. A reveal can fail for several reasons, and only that kind means the deadline caused it. A check that the value is no longer displayed would also pass against a locked session, a closed file or a broken bridge.

The spec reads the lifetime from the environment. When the value is absent or not a positive integer, the spec throws and names the configuration to use. The default lifetime outlasts a wait of a few seconds, so under the ordinary configuration the scenario would prove nothing.

### `resume-after-expiry`

`bun run e2e:resume` runs with the same shortened lifetime and the same guard, and drives the return. The application locks itself when the plaintext has gone. Unlocking comes back to the same file and the same row, with the value revealed and not in edit. The row can then be edited, and the file stays sealed.

### `editing`

`bun run e2e:editing` drives the whole edit vocabulary through one save and compares the file on disk with what the interface promised. The save carries a correction, a rename, an uncommented variable, an addition and a deletion. Its confirmation names what it deletes.

The scenario also covers prose that contains an equals sign, a malformed line that `Correct` refuses, and a readable file that stays readable.

### `settling-in`

`bun run e2e:settling` seals an env file and a `.tfvars` file, and drives a repository the user already knows.

- **A file that is not an env file.** Opening it shows no editable row, no value input and no save control. The surface says why the file cannot be edited, and that its bytes are stored as they were written.
- **A rescan.** The scenario writes a new file into the repository and rescans from the repository's own overflow control. The surface says that it is a scan for more files. Every managed row is inert and says that it is already managed, because an inert row without a reason reads as broken. The new file stays selectable. After the rescan is confirmed, the sealed files are byte-identical on disk.
- **A second repository.** The scenario adds one and requires both to appear in the one list.
- **[The trail's jump menu](../ui/navigation/file-jump.md).** From inside the first repository, the run opens the menu and arrows to the other one. It opens the files of that repository with `ArrowRight` and presses `Enter`. The trail names the second repository, and a variable inside the opened file proves that the file is the right one. The run takes the keyboard path because the harness cannot produce hover ([MEMORY.md](MEMORY.md)).

The scenario adds the second repository by invoking `scan_folder` and `manage` directly, because the folder pick returns one folder for each process ([MEMORY.md](MEMORY.md)). An add made outside the interface appears at the next re-read, which [freshness.md](../ui/navigation/freshness.md) owns. The scenario locks and unlocks to force one. So it demonstrates that the product holds two repositories side by side, and not that the interface can add a second one.

### `deploy-script`

`bun run e2e:deploy` drives both binaries, because [use-a-secret-in-a-script](../../journeys/use-a-secret-in-a-script.md) is about a deploy script and not about a screen. The desktop application seals a file through its own interface. A real shell script, `e2e/cli/deploy-script.sh`, then runs the built `seal` binary against that file. The script captures the output and then evaluates it, as [resolve.md](../../cli/resolve.md) documents.

The CLI's own suite seals through the engine library. So only this scenario shows that the command line reads what the application writes. It measures these things.

- The script succeeds, and the file is still sealed afterwards.
- Standard output is byte-exact. This is a check of its own, because command substitution strips a trailing newline. The script alone would pass against a binary that adds one.
- A wrong password and a missing file exit with different codes, which a retry loop depends on.
- The diagnosis on standard error names the password and leaks no fault.
- `status` answers without a password.
- A file that is not sealed is refused with a code of its own.

The CLI half runs as ordinary child processes, outside WebDriver. The password reaches the binary on a numbered file descriptor, which is the path the CLI specifies for automation. A scenario has no pseudo-terminal to type it into.

### `bad-day`

`bun run e2e:badday` checks that ceremony appears where it belongs and nowhere else.

- The first seal asks for a typed acknowledgement, and its confirm control is inert until the phrase is typed. A second seal does not ask again.
- Releasing a file asks for a confirmation without a typed phrase. The confirmation says that the contents become readable.
- Opening a file, revealing a value, hiding it, navigating with nothing unsaved, sealing a file modified a moment ago and locking all complete with no dialog.
- A sealed file is overwritten as an editor would do it, and the report appears with no user action.

### `freshness`

`bun run e2e:freshness` drives the world changing underneath an open window.

- A sealed file is overwritten in the clear while the window sits open. The row of the file raises the exposure and offers its explanation, with no user action at all.
- A managed file is deleted. Its row follows in the same way, and its open control is disabled.
- The interface nowhere says that everything is protected.
- The exposed file is sealed from its own row, and the row stops raising it.

The harness window reports `document.hidden` as true ([MEMORY.md](MEMORY.md)). The window of a real user does the same while they work in their editor. So the run also proves the rule for the product's timer in [the desktop memory](../MEMORY.md).

## Steps

- [x] The `first-run` scenario against a fresh profile
- [x] The scenarios of the life after it

## Open threads

- Whether the scenarios that invoke a command directly should go through a shared, typed helper. Such a probe runs inside `browser.execute`, where the typed `ipc.ts` wrapper of the page is out of scope. Nothing type-checks the arguments it passes. When a command changes its arguments, the probe fails on an argument error and proves nothing.

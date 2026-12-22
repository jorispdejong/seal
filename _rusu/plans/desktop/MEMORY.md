# Memory

## Secret expiry never relies on a timer, and uses two clocks

An open file expires when either its wall-clock or its monotonic deadline has passed, compared at the moment of access. **Why:** the monotonic clock stops while the machine sleeps, so a timer holds plaintext through a closed lid and wakes believing a minute has passed. The wall clock covers that gap, and it can itself be moved backwards, which the monotonic deadline covers. **Mistake it prevents:** replacing the check with one sleeping timer or one clock. Either looks simpler, tests fine on a machine that never sleeps, and fails open.

## On macOS it is `Instant` that stops during sleep, not `CLOCK_MONOTONIC`

Rust's `Instant` reads `CLOCK_UPTIME_RAW` on macOS, which stops while the machine sleeps. `CLOCK_MONOTONIC` and `mach_continuous_time` keep running. On a machine that had slept, one reading gave 8.26 hours for the first and 15.52 hours for the others. **Why:** the names suggest the opposite. **Mistake it prevents:** trusting `Instant` across sleep because it is "the monotonic clock", or checking the behaviour with a `CLOCK_MONOTONIC` probe, which measures the one clock without the problem and seems to disprove it.

## The session carries no deadline, and only open files expire

The session that holds the master password lasts until it is ended, while an open file expires after a time without being read. **Why:** what needs bounding is how long plaintext survives. A deadline on the session adds nothing to that, and it locks a working user out in the middle of an edit, which pushes them towards a longer expiry or a weaker password. **Mistake it prevents:** "hardening" the design with a fifteen-minute deadline on the session.

## Wiping secrets happens on the exit request, never on a window closing

The wipe hangs off the application-level exit request and the exit event. **Why:** the platform's quit shortcut can bypass the window-close events entirely, and the normal quit path runs no destructors. **Mistake it prevents:** moving the cleanup to a window event because that is where a window-shaped application seems to want it, or trusting the wipe on drop. Both do nothing for the most common way a user quits, and nothing shows it.

## The mutex-across-await check only arms once a command is registered

The compiler rejects a `std::sync::Mutex` guard held across an await only in a command that is listed in `generate_handler!`. **Why:** the `Send` bound sits on Tauri's response path, which is reached through the generated handler and not through the command function. **Mistake it prevents:** taking a green build as proof for commands that are not registered yet, or switching to `tokio::sync::Mutex` when registering one makes it fail.

## Registry writes go through the store's update, and its change still replaces the whole list

Commands persist through the registry store's compare-and-retry `update`, and the change `Held::persist` applies there replaces the list of repositories with the application's mirror. **Why:** the revision check orders the writes and does not merge them, so an entry another writer added since the last re-observation is discarded. **Mistake it prevents:** trusting `update` to protect another writer's entries. It also prevents "simplifying" a save to `store.store(&mirror)`, which passes every single-process test and gives up the revision check and the acknowledgement another writer recorded.

## `rename_all` on an enum renames its variants, not their fields

A tagged union that crosses the boundary carries `rename_all` on every variant, as in `#[serde(rename = "file", rename_all = "camelCase")]`. **Why:** at the top of an enum the attribute renames the variants only, so a field crosses as `relative_path` while the interface reads `relativePath`. The tests on both sides keep passing, because each asserts on its own types, and only the real webview sees the field arrive as `undefined`. In the manage tree that silently selects every file. **Mistake it prevents:** writing the attribute once at the top of an enum, as is right for a struct.

## A repo password override is resolved by path containment, never by exact match

The overrides of the session are keyed by the root of a repository, and a file takes the one of the nearest root that contains it. **Why:** the key is a directory and the lookup is a file, so `HashMap::get(path)` never matches. Every file then falls back to the master password and is sealed with the wrong one, without an error. **Mistake it prevents:** "simplifying" the lookup to an exact match, which passes any test that sets an override on a file path. Comparing the paths as strings is the same kind of mistake, because it also covers a sibling whose name starts the same.

## Only env files are editable, and the check is by name at the boundary

A managed file opens as rows only when its name says it is an env file. `.envrc` is excluded, being a shell script. **Why:** the env parser accepts more than env files. A Terraform `.tfvars` parses into plausible rows, and saving an edit rewrites `secret_key = "x"` as `secret_key="x"`. The parser cannot tell, because the line is valid in both formats. **Mistake it prevents:** removing the name check as redundant because the parser handles anything. The corruption appears only on save.

## The no-secret-crosses-the-boundary assertion excludes the path, because a path can contain anything

`no_secret_value_appears_anywhere_in_the_opened_view` removes the `path` field from the serialized view before it searches for the fixture's secrets. **Why:** one of those secrets is the two characters `pw`, and the path is a temporary directory with a random name. With the path included, about one run in ten fails and reads exactly like the product leaking a secret. **Mistake it prevents:** putting the path back for completeness, or answering an intermittent failure by dropping the short needles.

## The overview serves reconciled state, and the registry's own tests cannot catch it serving stale state

`app::overview` reports what its reconciliation observed on disk, and the recorded state only for a file without a finding. **Why:** the registry's suite proves that reconciling works and cannot see a consumer that ignores the result. Reading `file.last_known` leaves a deleted file reading as sealed, with a control to open it. **Mistake it prevents:** "simplifying" the state of a file to `file.last_known` because the reconciliation seems to be there only for the alert.

## Unsealing records `Plaintext`, and that keeps the exposure alert meaningful

`app::unseal_file` records the file as plaintext after it releases it. **Why:** the alert fires on a file recorded as sealed and found readable, which means that something changed it behind the user's back. A deliberate unseal that is not recorded raises that alarm permanently, and trains the user to ignore the real one. **Mistake it prevents:** dropping the record because the next reconciliation sees the truth on disk anyway. It does, and compares it with the stale record.

## Unsealing keeps the file managed, and releasing forgets it

`unseal_file` and `lifecycle::release` share the engine call that leaves plaintext at the path, and are otherwise unrelated. **Why:** they promise the user opposite things. *Unseal* keeps the file in Seal's view, and *Stop managing* takes it out. **Mistake it prevents:** merging the two into one function with a flag for keeping the record, which puts the two most consequential operations on a file one boolean apart.

## Nothing warns before sealing, and the report is the only thing standing there

No interface path calls `seal_warning`. **Why:** a warning fires on a possibility, and the report fires on the event. Relying on the report is the product owner's decision. Reconciliation notices that an editor overwrote a sealed file, and re-observation shows it within five seconds. Only that report makes the choice safe. **Mistake it prevents:** adding the warning to a sealing route because the command for it exists. The worse mistake is making re-observation lazier, with a longer interval or a watch that can fail silently. That looks like an efficiency and removes the only protection that remains. See [ceremony.md](ui/navigation/ceremony.md).

## The re-observation timer must not skip on `document.hidden`

The interface looks at the disk again for as long as the session is unlocked, whatever `document.hidden` or `visibilityState` says. **Why:** a Tauri window that is merely behind another window reports `document.hidden` as true, as a probe in the running application shows. That is the situation the timer exists for, with the user in their editor and Seal behind it. [freshness.md](ui/navigation/freshness.md) holds what a look costs, which is too little to save. **Mistake it prevents:** adding `if (document.hidden) return` to the poller as an obvious efficiency, which disables it silently in its primary case.

## Seal never checks whether a file is open by scanning descriptors

There is deliberately no `lsof`-style check before sealing. **Why:** an editor closes the file as soon as it has read it, so the check reports "safe" while the editor still holds the text that will overwrite the seal. [lifecycle.md](lifecycle.md) holds the sequence. **Mistake it prevents:** building "notice when a file is open in an editor" as a descriptor scan. Such a scan passes a test that holds a file open artificially, and gives false assurance in the case it exists for.

## The irreversibility acknowledgement is enforced in Rust, not by the interface

Sealing and saving refuse until the registry records the acknowledgement, and an absent record counts as no. **Why:** no later action can undo what it warns about, and a dialog alone is skipped by a bug, a redesign or a second frontend. **Mistake it prevents:** moving the check into the interface because the dialog lives there, or defaulting the flag to true so that users are not bothered, which records an agreement nobody gave.

## Establishing over existing sealed files first proves their password

When no sentinel exists and a file recorded as sealed is sealed on disk, the entered password has to open that file before the sentinel is created. **Why:** those files are already under a password. A typo here would create a second one for the same vault, and nothing would show it. **Mistake it prevents:** deleting the check because establishing seems to happen only on a fresh install. A vault that lost its sentinel is the state it guards.

## The password sentinel leads the rekey manifest, and appears in it on purpose

A password change lists the sentinel first, as an ordinary visible entry. **Why:** the password that unlocks the application then moves as soon as a run begins, so an interrupted run unlocks with the new password. **Mistake it prevents:** filtering the sentinel out of the manifest as noise, or moving it to the end as a commit step. Either leaves an interrupted change whose converted files the unlocking password does not open.

## The folder pick is a command with a harness seam, because the webview's IPC cannot be stubbed

The command that shows the folder dialog returns the folder named by an environment variable in `e2e` builds. **Why:** the IPC internals of the webview are readonly, so a test cannot intercept a plugin call from the page, and WebDriver cannot drive the native dialog. **Mistake it prevents:** removing the branch as test pollution, or moving the pick to the dialog plugin's JavaScript API. Either stops every driven journey at the step that adds a repository.

## A hand-built binary needs the `custom-protocol` feature or it is a dev build

Every direct `cargo build` of the desktop application passes the `custom-protocol` feature, in debug and in release. **Why:** the framework decides between development and production by that feature and not by the build profile. Without it the binary loads the dev server's address, which is a blank window with nothing on stderr when no server runs. The Tauri CLI passes it implicitly. **Mistake it prevents:** dropping the feature from a build script, or debugging the webview, the assets or the content-security policy when a hand-built binary shows nothing.

# The master-password change

## What & why

Changing the master password rewrites every sealed file of every repository, and many files cannot change in one step. A run that stops halfway leaves some files on the old password and some on the new. A user who does not know which is which, and who later remembers only one password, has lost data.

This plan is the supervised change, which is the record of a run, its order, its resumption, and the screen that drives it. The re-sealing itself belongs to [reseal.md](../../engine/reseal.md), and why the password check moves first to [first-open.md](../first-open.md).

## Approach

These constraints govern the design.

- **The record of a run is on disk before the first file is touched.** Progress that lives only in the interface is gone after a crash, with no record of which file is on which password.
- **No control skips a file.** Failures come from the system and are retried.
- **The screen says which files still need the old password.** It never gives a bare count of failures.

### The manifest

Starting a change writes a manifest beside the registry. It lists the password check first and then every managed file, all as pending. Each entry is pending, converted or failed. The manifest also holds the work factor, so a run that is finished later uses the one it started with.

An entry is rewritten the moment its file settles, through the observer of [reseal.md](../../engine/reseal.md). [MEMORY.md](MEMORY.md) holds why one write at the end is not enough.

The manifest is a view for the user, and recovery does not rest on it alone. The engine finds out for itself which password opens a file, so a file that moved without being recorded is recognised on the next run. A write that fails between two files therefore does not stop the run. The write after the last file has to succeed, or the run reports a failure.

A failed entry stores the kind of the failure and never a message, so no secret can reach the manifest.

### A run

1. A change that starts while a manifest exists is refused. A second change on top of an unfinished one is how files end up across three passwords.
2. The engine runs the guards of [reseal.md](../../engine/reseal.md) before any file is touched. A listed file that is not sealed stops the run there, and its entry is marked failed.
3. Each file is converted in turn, with three attempts at a transient failure.
4. When every entry is converted, the manifest is deleted and the session takes the new password. Until then the session keeps the password it was unlocked with, because most files can still be on it.

Running again reads the manifest and takes only the entries that have not converted.

### The screen

It is reached from the overflow menu of the title strip. It asks for the current password, the new one twice, and a typed phrase. It says to keep both passwords until the change finishes, because whatever is still on the old one cannot be opened without it. [dialogs.md](dialogs.md) holds why a phrase is typed here.

While a run works the fields are disabled, and the screen says not to quit until it finishes. A failure that ends the run keeps the user on this screen and is explained under the fields. That holds for a session that locked too, which everywhere else returns the application to the unlock shield ([errors.md](errors.md)).

Progress is one tick per entry of the manifest, in its three standings. The ticks carry a sentence as their accessible name. What the user watches and what a crash would leave behind are therefore the same record.

### An unfinished change

A manifest that is still there after unlocking raises an alert above every altitude. It says that a password change stopped halfway and that some files are on the old password. It cannot be dismissed, and it leads to the screen.

The screen then says how many files moved, lists by name every file that still needs the old password, and offers to finish the remaining ones. `Forget this run` deletes the manifest and leaves every file on the password it has.

A completed change returns the user to the altitude they were at.

## Steps

- [x] The manifest, written before the first file and after every file.
- [x] The commands to read, start, run and forget a change.
- [x] The screen, with its typed phrase, its ticks and its list of unfinished files.
- [x] Tests for an interrupted run, a refused second change and a recorded failure that holds no message.
- [x] The change driven in the real application, both completed and interrupted by a force-quit, as [change-the-password.md](../../journeys/change-the-password.md) describes.
- [ ] A change while a managed file is not sealed or is gone from disk. The manifest lists every managed file, so one such file stops the whole run before anything moves, and running again stops at the same place.
- [ ] A wrong current password explained at the fields. The run reports it as a failure of every file, so the screen shows an unfinished change and clears the fields.
- [ ] The new password checked against the files that already moved when a change is finished later. Nothing compares the two, so another new password leaves the remaining files on a third password.
- [ ] The reason of a failed file in plain language. The screen shows the internal name of the failure kind, such as `NotSealed`.
- [ ] A manifest that cannot be read said to the user, with a way past it. A crash during a write can leave one, because the write replaces the file in place. The interface takes it for no unfinished change, so no alert shows, a new change is refused, and `Forget this run` is not offered.
- [ ] The new password checked when every entry is already converted. A crash between the last write and the deletion leaves such a manifest. Running it then touches no file, and the session takes whatever new password was typed. The next file is sealed under that one.
- [ ] A way to leave the screen of an unfinished change. `Forget this run` takes the place of `Cancel` there, and only finishing the change closes the screen.
- [ ] A failed `Forget this run` that says so on the screen. The message goes to the problem banner, which is not drawn while the screen is open.

## Open threads

- The ticks stand still during a run, because the screen reads the manifest only when the run returns. A live view matters once a user has enough files for a run to be slow.
- Whether a change first asks if the user has a backup waits for the answer to q-16c3.
- Whether `Forget this run` stays as it is waits for the answer to q-13dd. It asks nothing, and it deletes the only record of which file is on which password.

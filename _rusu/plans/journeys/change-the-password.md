# Who and why

Someone is changing their master password, because they think it was seen or because it is old. Every protected file across every repository has to move to the new password.

This is the most dangerous operation in the product. Its failure state is **a set of files split across two passwords with no record of which is which**. A user in that state who remembers only one password months later has permanently lost data.

They are anxious. The product earns their trust by being safe, and not by soothing language.

# The path

1. **They start it.** They understand before beginning that this rewrites every protected file and cannot be undone. They also understand that they must remember both passwords until it finishes.

2. **They commit deliberately.** The friction here is real, and this is one of very few places in the product where that is correct. It requires reading and not only clicking.

3. **They watch it work.** The progress is honest. They know that it is working and roughly how far along it is, and they are told clearly not to quit.

4. **It finishes, and they know where they stand.** The question in their head is "what password do I have now?" When everything moved, only the new password matters. When some files did not move, they are told exactly which files are on which password and what to do about it. They never get a bare count of failures.

5. **Something goes wrong partway.** A file is locked, the machine sleeps or the application is force-quit. The product does not lose track. When they return, it knows exactly what moved and what did not, and it says so unprompted.

6. **They finish the job.** Retrying continues from where it stopped and never processes a moved file again. The product never offers a way to skip a file and walk away half-done.

7. **They forget about it for a week.** The product does not. An unfinished change is surfaced every time they return, because it is the most dangerous state the product has.

# What good looks like

**Never happens:**

- An unfinished change forgotten by the product.
- The user abandoning it halfway without understanding what that means.
- Progress that exists only on screen and is lost when the window closes.
- A summary that reports failures without saying which password each file is on.
- Anything begun before the new password is proven to work.
- A second change starting on top of an unfinished one.

**Obvious without explanation:**

- That both passwords matter until it completes.
- Whether it finished.
- Which files, if any, still need the old password.
- That an unfinished change still needs finishing.

**Never assumed:**

- That the user keeps the window open.
- That the user remembers starting it.
- That "3 of 47 failed" tells them anything useful.

# Demonstration

## The clean run

The last step of the harness's `return-and-use` scenario (`bun run e2e:extended`) drives it.

- The route in is the settings control, then **Change master password**.
- The screen says to keep both passwords until the change finishes, before anything is typed.
- The run starts from the current password, the replacement, its confirmation and a typed phrase.
- The run completes and returns the user to the application.
- After locking, the old password is refused in plain language. The new one opens Seal, and the managed file is still sealed.

## The interrupted run

The `interrupted-rekey` scenario (`bun run e2e:interrupted`) drives steps 5, 6 and 7. It seals enough files to catch a password change in flight, and then starts one. It kills the process outright the moment a file on disk is seen to change, so the application gets no chance to clean up. Then it relaunches it.

- The record on disk says which files moved and which did not.
- Unlocking lands on the ordinary surface. A banner there says that a password change stopped halfway and that some files are on the old password. Nobody has to look for it.
- The resume screen lists by name every file still on the old password. It never lists a file that has already moved.
- Finishing continues with the remaining files, and the banner goes away.
- Afterwards the old password is refused, the new one opens Seal, and every file is still sealed on disk.

# Findings

None open.

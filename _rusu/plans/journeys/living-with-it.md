# Who and why

Someone is in their second week. The novelty is gone, and Seal is now something between them and their work. This journey decides whether they keep it or route around it.

It holds no feature of its own. It is about how the product feels when it is used repeatedly, which is what separates a finished product from a side project.

# The path

1. **They open it again.** It remembers what it manages and comes back to a sensible place. The only thing they establish again is their password.

2. **They unlock.** This happens often enough to matter. It is quick and forgives a typo. It is clear about what is happening during the pause while the key is derived.

3. **They glance at it.** They want to know one thing, which is whether everything that should be protected actually is. The answer takes a second and no reading.

4. **They do the one thing they came for.** They reveal a value, fix a variable or protect a new file. It takes two or three interactions and not a tour of the interface.

5. **They step away and come back later.** Whatever they left open has expired sensibly, and returning is unsurprising. The product never quietly holds a decrypted secret in memory all afternoon.

6. **They lock it deliberately.** They are leaving the machine, and they reach the lock without hunting.

7. **Something goes wrong.** A file was moved, a repository was deleted or a disk was full. The product explains it in their language and suggests what to do, instead of surfacing a fault.

8. **They use it on a bad day.** They are distracted and in a hurry. The product does not let them do something irreversible by accident. It does not obstruct them with ceremony where nothing is at stake.

# What good looks like

**Never happens:**

- A state where the product has nothing to say and no way forward.
- An interaction that leaves the user unsure whether it worked.
- An error expressed in the vocabulary of the product and not of the user.
- Confirmation friction on routine, reversible actions. It trains people to click through the ones that matter.
- A window that looks different in kind from the applications beside it.
- Text that cannot be read, a control that the keyboard cannot reach, or state conveyed by colour alone.

**Obvious without explanation:**

- Whether it is locked or unlocked.
- Whether everything is protected.
- How to leave any screen the user is on.

**Never assumed:**

- That the user reads carefully. In the second week, nobody does.
- That the user remembers what they did last time.
- That an empty or error state is rare enough not to design.

# Demonstration

**Steps 1, 2 and 6** are driven by the harness's `living-with-it` scenario (`bun run e2e:living`) and the scenarios around it.

- The application comes back to the locked screen and not to choosing a password. It also does so after its process is killed in the middle of a session.
- A wrong password is refused in plain language, and the right one returns the user to the repositories.
- Lock is one control in the title bar.

**Step 3** is answered by marks and not by a sentence. Each repository row marks the state of the files it manages, as [repositories.md](../desktop/ui/navigation/repositories.md) states. The `freshness` scenario (`bun run e2e:freshness`) shows that the interface notices a file exposed or deleted while the window sits open. It also shows that no statement of overall safety is drawn.

**Step 4** is driven by `return-and-use` (`bun run e2e:extended`), which reveals, edits and saves a value in two or three interactions.

**Step 5** is driven by `plaintext-expiry` and `resume-after-expiry`. [use-a-secret.md](use-a-secret.md) holds what they show.

**Step 7** is driven by `living-with-it`.

- A managed file deleted outside Seal reads as gone from disk, and it cannot be opened.
- A whole repository folder is removed while the window is open. The repository stays in the list, there is a way back, and no fault text appears anywhere.

**Step 8** is driven by the `bad-day` scenario (`bun run e2e:badday`), in both directions.

Ceremony stands where it belongs:

- The first seal puts the two facts that step 3 of [first-run.md](first-run.md) states behind a typed phrase, and the control stays inert until the phrase is typed.
- Stopping the management of a sealed file asks first, and says that its contents become readable. It asks for no typed phrase.

Ceremony stays away from everything routine:

- A second seal goes straight through, and so does sealing a file that changed a moment ago.
- Opening a file, revealing a value, hiding it, moving between screens with nothing unsaved, and locking all complete with no dialog.
- When an editor writes over a sealed file afterwards, its row reports that by itself, with an explanation and **Seal** beside it.

# Findings

None open.

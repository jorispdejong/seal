# Who and why

Someone has Seal set up and wants to bring a repository under protection. It can be their first or their fifth. The project holds secrets. They want the risky files unreadable and the harmless ones exactly as they are.

They know their own repository well. They do not know how Seal decides what looks like a secret, and they never need to learn it.

# The path

1. **They point Seal at a folder.** They use the mechanism their operating system normally offers for choosing a folder.

2. **Seal looks, and shows them what it found.** They can tell at a glance which files Seal thinks are real secrets and which it is unsure about. They can also tell which files it believes are templates meant to stay readable. They understand why each file landed where it did, and they see that Seal preselects conservatively.

3. **They disagree where they want to.** It is their repository, so it is their call. They can reject anything Seal proposed and add anything it skipped.

4. **They confirm.** Nothing is encrypted. They now have a list of files Seal is watching, and they can see the difference between "watched" and "protected".

5. **They protect the ones that need it.** This is a separate and deliberate act. They understand what will happen to each file before it happens. The first time, they also meet the two facts that step 3 of [first-run.md](first-run.md) states.

6. **They see the result.** They see which files are now unreadable, and which are still in the clear by their own choice. They are confident that their repository still works.

7. **Later, they add a file they forgot, or a second repository.** The path is as clear as the first time. Scanning a known repository again does not threaten what is already there.

# What good looks like

**Never happens:**

- A file encrypted that the user did not choose. Encrypting too much breaks someone's build with no obvious cause.
- Existing work put at risk by scanning a managed repository again.
- A file protected before the user understands that it is about to become unreadable.
- A scan that silently misses the obvious secret in a repository, or that drowns the user in noise from dependency folders.

**Obvious without explanation:**

- The difference between Seal watching a file and Seal protecting it.
- Why each candidate is proposed, and why some are preselected.
- That confirming encrypts nothing, and that the files do not move.
- What state every listed file is currently in.

**Never assumed:**

- That the user notices a preselected checkbox they did not want. The defaults are safe when accepted blindly.
- That the user knows which of their own files are secret. The scan is genuinely useful and not a formality.

# Demonstration

**Steps 1 through 6** are driven by the harness's `first-run` scenario (`bun run e2e`).

- The folder comes from the command that shows the native dialog. A harness build answers it with one fixed folder, so the run never shows the dialog itself.
- The repository is drawn as its own tree, with Seal's judgement marked on each row.
- Only the genuine secret is preselected, and the template is left unchecked.
- Confirming the selection encrypts nothing. The first seal is refused until the user acknowledges the two facts by typing a phrase.
- The sealed file is armored age text on disk with no trace of the secret, and its row shows it as sealed.

**Step 7** is driven by the `settling-in` scenario (`bun run e2e:settling`).

- A file written into a managed repository is found by **Scan for more files**, in the repository's own menu, and it can be selected.
- The surface says that this is a scan for more files and that files are already managed.
- Every managed file in that scan is inert and says "already managed" beside it, so the row reads as safe and not as broken.
- Confirming adds only the new file. The sealed files are byte-identical on disk and still read as sealed.
- The new file reads as not sealed and offers **Seal**, which is the difference between watched and protected that step 4 asks for.
- A second repository is listed beside the first.

The second use of the folder picker is not covered, because the harness can pick only one folder for each launch. [journey-scenarios.md](../desktop/journey-harness/journey-scenarios.md) holds how the scenario adds the second repository instead.

# Findings

None open.

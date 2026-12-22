# Who and why

Someone has protected files and now needs to work with them. They want to read a value and correct one. This journey decides whether Seal is worth keeping, because people abandon protection they cannot work with.

# The path

1. **They open a protected file.** They understand that the file on disk stays protected. They are looking at it and not unlocking it permanently.

2. **They find the value they want.** Values are hidden by default. They can see one when they need it, and hide it again. They understand that they are revealing one value and not everything.

3. **They correct a value.** It can be a rotated key or a changed URL. They edit one value without touching anything else, see clearly what is unsaved, and save with confidence.

4. **Their file survives the edit.** The comments they wrote, the order they chose, the spacing and the blank lines are all exactly as they were. Only the value they changed is different. This matters enormously and is invisible when it works.

5. **They close it, and it is protected again.** They have no doubt about whether their secret still sits readable somewhere.

6. **They open a file that is not an env file.** They understand that it is protected and stored as it is. They are not offered an editor that would corrupt it.

7. **They step away and come back.** A file they left open does not sit decrypted in memory an hour later. Returning to it is unsurprising.

# What good looks like

**Never happens:**

- A saved file that differs anywhere the user did not edit.
- More of a file's contents becoming visible than the user asked for.
- A file marked as changed because the user looked at a value.
- A file that is not an env file offered an editor that would mangle it.
- An edit lost without a warning.

**Obvious without explanation:**

- Whether a file is currently protected.
- What is unsaved, and what saving will do.
- That revealing shows one value, one time.
- Why a file that is not an env file cannot be edited here.

**Never assumed:**

- That the user remembers which files they left open.
- That the user checks whether their file survived the round trip. It is simply true.

# Demonstration

**Steps 1, 2, 3 and 5** are driven by the harness's `return-and-use` scenario, which runs after `first-run` (`bun run e2e:extended`).

- The sealed file opens as masked structure, and the secret is absent from the page.
- The file on disk stays armored while it is open.
- One value reveals on request and hides again.
- An edit shows as one unsaved change. Saving clears the count and leaves the file sealed on disk.
- Going back returns to the repository.

**Step 4** is driven by the `editing` scenario (`bun run e2e:editing`). It works on a managed file that is still readable. One save carries a corrected malformed line, a rename, an uncommented variable, an addition and a deletion. The comments and variables it did not touch are still in the file afterwards. Exact order, spacing and blank lines are held by the round-trip tests of [dotenv.md](../desktop/dotenv.md).

**Step 6** is driven by the `settling-in` scenario (`bun run e2e:settling`), with a sealed `terraform.tfvars`.

- The file opens with no editable row, no value input and no save control.
- The surface says why there is nothing to edit, and that the file is stored exactly as it was written.
- The file is still armored on disk afterwards.

**Step 7** is driven by the `plaintext-expiry` scenario (`bun run e2e:expiry`) and the `resume-after-expiry` scenario (`bun run e2e:resume`). Both launch the application with a plaintext lifetime of three seconds.

- A value reveals normally while the user is working.
- Once the lifetime has passed, Rust refuses to serve the value because the file is no longer held.
- A value left revealed hides itself, as [freshness.md](../desktop/ui/navigation/freshness.md) states.
- Asking for the value then locks Seal, which says that it locked itself while the user was away.
- Unlocking returns to the same file and the same value, and the user can go on editing.
- The file stays sealed on disk throughout.

# Findings

None open.

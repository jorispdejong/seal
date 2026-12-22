# Who and why

Someone has just installed Seal and opens it for the first time. One of their repositories holds a `.env.production` that sits readable on disk. They came here to fix that.

They know roughly what encryption is, and that this tool encrypts the secret files in their repositories. That is all they know.

These things are new to them, and the product never assumes that they know them:

- A master password exists.
- The password is being created here, not entered.
- The password is unrecoverable.
- Sealing a file is separate from bringing it under management.
- An exposure that already happened cannot be undone.
- Seal has internal words such as registry, session and repo record.

At this moment they are deciding whether the tool is trustworthy. Everything below is judged against that.

# The path

1. **They open the application.** It tells them what this is and what happens next. They have no repositories, no password and no files yet. The product shows that it knows this, instead of an interface built for someone who has all three.

2. **They establish their master password.** This is the first thing the product asks of them, and the moment with the highest stakes. The password cannot be recovered, and everything they protect from here depends on it. They understand that they are choosing a password and not recalling one. The way they enter it catches a typo, because a mistyped password here silently locks them out of everything they protect later. They are told what a forgotten password means, in words they will actually read.

3. **They understand what Seal will and will not do for them.** They learn two facts before anything is encrypted. A forgotten password means the data is gone. Sealing a secret that has been sitting readable does not undo the exposure, so that credential needs rotating. These facts are the terms of the deal, and someone who learns them later feels misled.

4. **They get to their first repository.** The path from an empty state to "Seal is now protecting something of mine" is obvious and short. They never have to guess what to do or know a file path by heart.

5. **They choose a folder.** It works the way choosing a folder works everywhere else on their machine. They have a repository in mind, and they find it the way they find any folder.

6. **They see what Seal found, and decide.** Seal proposes the files it believes hold secrets. They understand why each file is proposed, and which ones are preselected and why. They see that nothing is encrypted yet. They can disagree with any of it.

7. **They confirm, and land somewhere that makes sense.** They see what Seal now manages. They understand that it is not encrypted yet, and they know what to do next.

# What good looks like

**Never happens:**

- A control that does nothing when clicked. Every interactive element either acts or explains why it cannot.
- A screen with no way forward for the state the user is actually in.
- Being asked to type a path, a name or an identifier the product could have offered.
- A raw error, an internal term or a technical failure without a plain explanation and a suggested next step.
- Silence during anything slow. Deriving a key takes noticeable time, and the product shows that it is working.
- Anything encrypted that the user did not deliberately ask for.
- The two facts of step 3 appearing only after something has been encrypted.

**Obvious without explanation:**

- That the product is empty because it is new, and not because something failed.
- That a password is being created and not entered.
- What to do next at every step, including the empty state.
- That managing a file and encrypting it are different actions.

**Never assumed:**

- That the user knows any internal vocabulary. Every word on screen is one they would use themselves.
- That the user reads a wall of text. The warning about the unrecoverable password takes a form people actually absorb.

# Demonstration

The harness's `first-run` scenario (`bun run e2e`) drives a release build on macOS. It starts from a scratch home with no registry, no password and no repositories.

The run shows this, in order:

- The application opens to choosing a master password. It says that this is a choice and that the password can never be recovered.
- A mistyped confirmation sets nothing and says that the two entries did not match.
- Two matching entries establish the password and land on the empty state, which offers **Add repository**.
- On disk the password exists only as a sealed age file, and that file does not contain it.

The same run goes on to add the first repository and to seal its secret. The two facts of step 3 stand before that seal. [protect-a-repo.md](protect-a-repo.md) holds what the run shows there.

# Findings

None open.

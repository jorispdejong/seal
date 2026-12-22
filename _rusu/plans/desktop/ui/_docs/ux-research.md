# UX research: Seal's interface

The survey behind [the interface plan](../README.md), made by following [the research procedure](../../../../conventions/ux-research.md). The plan states what the product takes from it.

# Concern

The concern is Seal's entire interface, in a Tauri 2 desktop window with a React and TypeScript frontend. Seal is a single-user application that works only on the local machine. It has no accounts, teams, roles, server or audit log, and it never uses a network. Everything it shows lives on this machine.

The survey covers the view across repositories, the manage flow and the environment-variables editor, which each have strong prior art. It also covers two flows around the session, which are unlock and lock, and the supervised master-password change. [The interface plan](../README.md) describes the surfaces.

## Constraints the interface cannot design around

The layers beneath the interface fix these constraints. Every finding below is measured against them.

- **The frontend never holds a file's plaintext.** It receives variable names with values masked, and one value crosses when its row is revealed ([file-operations.md](../../file-operations.md)).
- **A reveal per row is required.** Hosted platforms make a sensitive value permanently unreadable once it is written. That is right for a service that holds a secret for its user. Seal edits a file the user owns, and there an unreadable value can only be overwritten blind.
- **Only env files are editable.** Every other managed file opens opaque ([file-operations.md](../../file-operations.md)).
- **Saving preserves the file byte for byte, except where a value changed** ([dotenv.md](../../dotenv.md)).
- **Two irreversible facts are acknowledged before anything is sealed** ([lifecycle.md](../../lifecycle.md)).
- **The window persists nothing.** It carries no state across a restart, and it fetches nothing from a network ([shell.md](../../shell.md)).
- **The interface sets its own visual family.** So its surfaces have to be consistent with each other.

# Sources surveyed

## Environment-variable editors

- **Vercel** is the reference that [the product owner named](../navigation/README.md). It contributes the write-only tier, and the rule that the key of a sensitive variable cannot change.
- **Netlify** contributes the only explicit merge step on a bulk import. The user pastes a `.env` and chooses to skip conflicts or to update them. It also treats export as a first-class feature.
- **Railway** contributes two equal modes, a form per row and a raw editor for the whole file. Every change is staged for review and never saved automatically. A multi-line value takes a deliberate keystroke.
- **Doppler** contributes three states of visibility, which are unmasked, masked and restricted. Masked means "not displayed until there is an intent performed by the user to reveal, typically a mouse click". It also states the only validation rules for key names found in any source.

## Secret fields

- **1Password** clears the clipboard after 90 seconds by default.
- **Bitwarden** defaults to never clearing it, and draws sustained criticism for that. It also contributes defects to avoid. Its eye glyph has meant opposite things in two types of field, and some of its toggles have conveyed their state by the icon alone.

## Repository lists and folder scans

- **VS Code Workspace Trust** models a security decision about a folder as lasting state, with a badge in the status bar beside a banner. It is also a warning. It asks about folders where the decision means nothing, and is compared to a cookie banner for it.
- **1Password Watchtower** is the closest analogue to Seal's exposure alert. An item with an issue shows a banner throughout the application. An alert is resolved by acting on it and never dismissed, and each one carries a verb that fixes it. A category appears only when it contains items.
- **GitHub Desktop** has the best handling of a degraded state. A missing repository stays in the list and offers Locate, Clone and Remove. Removing it from the application is separate from deleting it from disk, which is an opt-in checkbox. When the disk operation fails, the item stays in the list.
- **Tower and Sourcetree** confirm the model in which a scan lists what it found and the user checks what to add.
- **Arq and Backblaze** hold opposed philosophies of selection, which are opting in and selecting everything. Arq also contributes a regression to avoid. It is criticised for replacing a list of checkboxes with a text box of paths and globs.

## Vault locks and irreversible operations

- **Cryptomator** is the closest analogue to Seal's session. A checkbox acknowledgement gates its password-change button. The label of its primary button names the way out of the current state, which tells the user whether the vault is locked. It rejects a recovery key that is valid but wrong, because accepting it would strand the user.
- **1Password** locks on events of the system, such as idling, sleep, the screensaver or a switch of user, and not on a timer of its own.
- **Bitwarden** is the only source that names the half-done state as the hazard. It warns that changes made with a stale encryption key "will cause data corruption that will make your data unrecoverable".
- **FileVault** presents an irreversible consequence as a choice between mutually exclusive options, and not as a setting that is easy to overlook.
- **Atlas** separates planning from applying. It keeps a durable record per item, so a run that was partly applied can be resumed.
- **GitHub Actions** contributes the scoped retry. "Re-run failed jobs" is an action of its own, beside running everything again.
- **Cyberduck** contributes a transfer queue that survives a restart of the application.

## Standards and guidance

- **PatternFly** states the rule that Seal's alert needs. Error and critical alerts "should disappear only when the underlying issue that caused the alert is resolved".
- **USWDS** reserves `role="alert"` for messages that demand immediate attention, and warns against too many notifications.
- **Nielsen Norman Group** supplies the findings on confirmation dialogs. A vague confirmation fails outright. Buttons are labelled with outcomes and not with yes and no. Typing to confirm works because it "prevents automated behavior", and stays "reserved for the most serious cases". Undo beats confirmation wherever undo exists.
- **Accessibility guidance on reveal controls** converges on a `<button>` with `aria-pressed`. Its accessible name is constant, and says which field it belongs to.

# Findings

## Tier 1, table stakes

- **Masking per row, with an explicit reveal.** It is universal across secret managers. Here it is also required, because values arrive masked and one crosses only on request.
- **A reveal that is a `<button aria-pressed>` with a distinct accessible name.** Every row has one. When all of them are named "Show value", a screen-reader user cannot tell which field a control belongs to. So the name carries the variable, and `aria-pressed` carries the state, because a label or a glyph alone is not enough. The guidance also asks for a constant name. Seal's control does two things in turn, so its name says what a press does ([value-as-button.md](../navigation/editing/value-as-button.md)).
- **Adding, editing and deleting a variable, with a delete confirmed by naming the variable.** It is universal.
- **An empty state that is the primary action.** With no repository managed there is nothing else to do. So the empty state is the add action itself, and not an illustration beside one.
- **A scan that presents the real paths it found as a list of checkboxes.** Tower and Sourcetree do exactly this, and Arq's move away from it is a regression.
- **A status badge per item, with counts on the container.** This is the model of Watchtower.
- **An unlock screen whose primary button names the way out, with a visible working state.** Deriving the key takes several hundred milliseconds, and silence for that long reads as a hang. Seal's shield has no button, so its hint names Enter as the way out ([unlock.md](../unlock.md)).
- **Buttons labelled with outcomes on every confirmation,** and never with yes and no.

## Tier 2, high value

- **A reveal that stays open per row.** A user who edits several rows then does not fight the control. It is the alternative to unmasking everything, which would force all the plaintext across at once.
- **A copy control per row, available once the value is revealed, with a timer on the clipboard.** 1Password's 90 seconds are the reference, and Bitwarden's default is the one to avoid. Seal has no copy control, and [the editing memory](../navigation/editing/MEMORY.md) holds why.
- **An exposure alert that carries its own remedy.** Watchtower's alerts are verbs. Seal's is a `Seal` button on the row that carries the alert, because users experience an insistent alert without a fix beside it as obnoxious.
- **An alert visible from wherever the user is.** It is a count in the frame that opens a repository holding an exposed file. That mirrors the badge and banner of VS Code.
- **Only secrets preselected, with ambiguous files and templates visible and unchecked.** This is the conservative default. Including too much encrypts a file that must stay readable, and breaks a build. The surveyed tools group the results of a scan by classification. Seal marks them on the repository's own tree ([the repo-layer plan](../repo-layer/README.md)).
- **No control that selects everything.** It would silently bring templates under management.
- **Stopping management kept separate from what happens on disk.** This follows GitHub Desktop. The consequence on disk is stated and never left as a default.
- **Validation of a key name when it is added.** Doppler's rule is the only one stated in any surveyed product. It allows uppercase letters, digits and underscores, and the first character is not a digit. [The line model](../navigation/editing/model.md) holds the rule Seal applies.
- **Duplicate keys brought to the user's attention.** Only Netlify handles them at all, through its merge step. Seal's parser reports them, and the file legitimately contains both.
- **A password change that plans first and then applies, with a durable record per item.** A retry covers only what failed.
- **Typing to confirm, used exactly twice.** The places are the acknowledgement before the first seal and the master-password change.

## Tier 3, out of scope

- **Values that can only be written, as in Vercel and in Railway's sealed variables.** They suit a service that holds the authoritative copy, where a credential can be issued again. Seal edits a file the user owns and holds the only copy. A value that cannot be read after writing would turn every edit into a blind overwrite.
- **Keys of sensitive variables that cannot change, as in Vercel.** The constraint comes from a server that encrypts again under a new key. In a text file a rename edits a range of bytes, so forbidding it would be friction without a reason.
- **A raw editor for the whole file, as in Railway, and pasting a whole `.env`, as in Netlify.** Both need every value in the frontend at once, which ends the guarantee that one row crosses at a time. Neither can keep comments and formatting byte for byte through a textarea. Railway excludes its own sealed variables from its raw editor. Seal masks every value, so it would have to exclude them all.
- **Copying everything as a `.env` to the clipboard, as in Netlify.** One press would place every secret in plaintext on the system clipboard, which is the inverse of the threat model.
- **A control that reveals everything, as in Infisical.** It is reasonable where the frontend already holds the values. Here it forces them all across at once and defeats the masking.
- **Searching by value, as in Doppler.** The searcher has to hold the plaintext. The only possible form is a match in Rust that returns row indices, and that costs more than it is worth.
- **A reveal recorded as an audit event, as in Doppler.** Doppler's press to reveal exists to log who saw what. Seal has one user and no audit log, so the interaction transfers and its justification does not.
- **Recovery keys and escrow, as in Cryptomator, FileVault and 1Password.** Every surveyed vault offers an escape hatch. One in Seal would contradict the threat model, and the age format rules it out as well. Seal's wording also has to be colder than theirs. 1Password can be warm about a lost password because a family organiser can still recover the account, and Seal has no such backstop.
- **The password remembered in the OS keychain, and biometric unlock.** Both keep key material in a store protected by the operating system, which the design refuses. So biometrics is a different threat model and not a lighter unlock.
- **A session that never times out.** Bitwarden offers one with a warning attached, and the warning admits that the option should not exist.
- **A modal dialog that asks whether a folder is trusted, as in VS Code.** It is justified there because trust gates the execution of code. Managing a file encrypts nothing. A modal here would train users to click through the dialogs that do matter.
- **A rescan of everything at once, as in Fork.** Classifying every file again in one go is dangerous, and users of Fork complain about it. Seal's rescan covers one repository and is reviewed.
- **A toast for an exposed secret.** PatternFly says that a toast must never be the only means of acting on an alert. A toast that dismisses itself is the wrong container for an exposure.
- **A confirmation when files are added.** Adding encrypts nothing and is fully reversible. A dialog on a routine action builds the habit that makes the important dialogs ignorable.

# Best-practice rules

1. **A reveal is not an edit.** Revealing a row never marks the file as changed. Doppler has had this defect, where its press to reveal corrupted the counter of unsaved changes. Seal combines the same two features.
2. **An alert is resolved, never dismissed.** The exposure alert has no close control, and it disappears when the file is sealed.
3. **The alert scales to the count, including to zero.** Without an exposed file there is no banner at all. An alert that persists out of proportion becomes wallpaper, and has then failed.
4. **The treatment of an exposed file is reserved for a file recorded as sealed and found in plaintext.** A missing file never gets it, and neither does a file the user chose not to seal.
5. **Every confirmation names its objects and labels its buttons with outcomes.** "Delete `API_KEY`" and "Keep it" are such labels, and "Are you sure?" with yes and no is not.
6. **Typing to confirm is scarce and is spent twice.** Wider use turns it into the automatic behaviour it exists to interrupt.
7. **No option produces the half-done state.** Failures during a password change come from the system, and the user never gets a control that skips a file.
8. **A partly finished password change is remembered on disk and can be resumed from the main surface.** A dialog that can be dismissed is not enough. Progress that lives only in the interface is lost in a crash, which leaves files on two passwords with no record of which is which.
9. **After a partial run, the screen answers the user's real question.** That is which files are on which password and what they need now. A bare "N of M failed" does not answer it.
10. **Removing a file from management never touches the disk as a side effect.** The dialog states the consequence on disk and never leaves it as a default.
11. **A field for a secret opts out of spellcheck, autocapitalisation and autocomplete.** A revealed field is masked again before any form is submitted.
12. **Every control is reachable by keyboard with a visible focus ring,** and has a contrast of at least 3:1.
13. **A revealed value is disclosed to a screen reader as well as to the eye.** A change of the reveal state is announced.
14. **The interface stores nothing.** It holds no secret beyond what the user is looking at or typing, and the memory-only webview enforces that nothing persists.

# Most likely to be proposed again

Pasting a whole `.env` through the interface and revealing everything at once are refused for the same reason. Both force every value across the boundary at once. The shape that Infisical's own users ask for avoids that. It parses the incoming pairs, previews them and applies them in Rust. [bulk-entry.md](../navigation/editing/bulk-entry.md) owns the question for Seal.

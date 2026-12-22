# Memory

## The poll that looks at the disk again swallows a locked session

`reobserve` in `App.tsx` catches every error and returns `null`, so a `locked` from the five-second poll never locks the window. **Why:** the poll runs while the user is in the middle of something. The selection, expansion and filter of the manage surface live in component state, and a lock clears them. A transient failure would then throw away work with no act of the user to explain it. A lock that matters still arrives through the next command the user invokes. **Mistake it prevents:** routing the error through `fail` or `relock`, which looks like correct error handling and matches every other call. Two tests in `App.test.tsx` hold both halves.

## `.visually-hidden` pins itself to the origin

The utility carries `top: 0; left: 0` beside its clip. **Why:** `position: absolute` without offsets resolves against the nearest positioned ancestor, and none of the scrolling regions is positioned. Each hidden span then lands at its own flow offset outside its region. On a file of 400 variables that makes the document 26,695px high in a 720px window, and it scrolls, while every visible element measures correctly. **Mistake it prevents:** dropping the offsets as redundant on an element that is clipped to nothing, or looking for this symptom in the frame of the surface.

## The toggletip claims `role="status"` only while it is open

The wrapper of the bubble has no role when it is closed. **Why:** a live region that always exists gives a surface as many status regions as it has explanations, and assistive technology then has competing sources. **Mistake it prevents:** putting the role on permanently because a live region should exist before its content arrives. That holds for a region that announces updates in place, and not for content that exists only once the user asks for it.

## The unlock input submits on its own Enter keydown, not on implicit form submission

The hidden password input handles Enter itself, prevents the default and submits. The form's submit handler is a backstop. **Why:** the journey harness sends synthesized key events, which are untrusted, and an untrusted Enter never triggers a form's implicit submission in the real webview. Preventing the default stops a person's trusted Enter from submitting twice. **Mistake it prevents:** deleting the keydown handler as redundant with the form, which passes every unit test and hangs every driven journey at the first Enter.

## The unlock shield types into a real, visually hidden password input

The screen captures typing through an `<input type="password">`, and not through key listeners. **Why:** the real input keeps the accessible name, the password masking, the opt-outs, and the composition of dead keys and input methods. It is `readOnly` and not `disabled` while the key is derived, because a disabled input drops the focus and the screen has nowhere else to put it. **Mistake it prevents:** replacing the field with a keydown handler, which breaks screen readers and passwords outside ASCII, or making it visible because a hidden one looks like a leftover.

## `--sand-ground` holds a literal in both themes, and not `var(--bg)`

The token is `#e7e0d2` in light and `#141318` in dark, which are the bed colours of the sand simulation in `sandShield.ts`. **Why:** the canvas paints its bed from the palette in that file, so the CSS behind it has to match that palette and not the application's. The sand parts by erasing the canvas, so this ground is what shows through every opening. In another colour, each opening is a patch that does not belong to the sand. **Mistake it prevents:** replacing the literals with `var(--bg)` because no rule should carry a hex value. That rule is about the application's palette, and these belong to the sand.

## The password-change manifest is written per file, and a write at the end is not equivalent

`rekey::run` writes the manifest as each file settles. **Why:** a manifest written only from the final report reads all pending for the whole run. After a force-quit the screen then asks for the old password on files that already have the new one. Recovery still works, because the engine tries the new password first, so the tests that write the manifest by hand keep passing. **Mistake it prevents:** collapsing the writes into one after the run because the report already holds everything.

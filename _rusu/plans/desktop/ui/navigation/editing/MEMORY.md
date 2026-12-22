# Memory

## The commented-out-variable rule is strict on purpose, and fails towards prose

A line is a disabled variable only when it parses as a valid assignment once its leading run of `#` and the whitespace after it are stripped. A comment that merely contains an equals sign, such as `# Set DEBUG=true to enable verbose logging`, stays an ordinary comment. **Why:** the two misreadings are not equally bad. Prose read as a disabled variable becomes a row that can be uncommented, which writes a live variable into the user's file that was never meant to exist. A disabled variable read as prose is merely not shown, and its line survives untouched. **Mistake it prevents:** loosening the rule to catch more "obviously intended" disabled variables, by matching any `=` after a `#` or a key-like prefix. That trades a harmless invisibility for a change to what the file does.

## A row's id is its identity, and it lives as long as one parse

Edits reference the id the parser allocated, and order is the sequence of ids sent back. Neither the key nor the line number identifies a row. **Why:** a file can define one key twice, and deleting a row shifts every line beneath it. A key can therefore name two rows, and a line number names another row after an edit elsewhere. Ids are allocated again on every parse, so after a save the same id can name a different row. **Mistake it prevents:** keying a row by its line number because it reads as simpler, or keeping anything keyed by id across a save. Both apply an edit to a variable the user did not choose, inside a sealed file, which is this product's unrecoverable case.

## Ceremony sits at the save, not at the delete

Deleting a row raises no dialog and changes local state only. The save raises one plain confirm-and-cancel, with no typed phrase, when its batch removes anything. **Why:** until the save, a delete has not happened and can be undone. A dialog there guards nothing and taxes every click of a cleanup pass. The typed phrase is reserved for the irreversible acts a user meets once, because on a routine act it trains the reflex it exists to defeat. **Mistake it prevents:** adding a per-delete confirmation for safety, or escalating the save confirmation to a typed phrase to match the acknowledgement gate. Both make the surface heavier without making it safer.

## A comment heading stays behind when its variables move

A reorder permutes the rows among the positions they already hold, and every ordinary comment and blank line keeps its own. **Why:** which comment belongs to which variable can only be guessed. A wrong guess rearranges a file the user cannot easily inspect, and nothing shows it. **Mistake it prevents:** making comments travel with the variable beneath them, because a heading left above other variables looks like a defect.

## A row moves by menu commands, and a drag is ruled out

The menu's move commands are the only way to reorder. **Why:** a drag needs a keyboard equivalent, and that equivalent is always a set of move commands. A drag is then a second path to the same result, and its auto-scroll and drop targets would have to work inside one scrolling region at hundreds of rows. **Mistake it prevents:** adding a drag handle because lists that reorder usually have one.

## The row has no copy control on purpose

A revealed value is selectable text, and the operating system's own copy reaches it. **Why:** a copy control makes Seal itself write the secret to the clipboard, where it stays readable until something clears it. **Mistake it prevents:** adding a copy button because products with secret fields usually offer one, and [the interface research](../../_docs/ux-research.md) recommends it.

## The value button stays enabled while a reveal is in flight

The button reports `aria-busy` and ignores a second press. **Why:** disabling a focused button blurs it. Escape is heard on that button, so a revealed secret could then not be hidden from the keyboard. **Mistake it prevents:** disabling the button during the reveal, which looks like the ordinary way to stop a double press.

## Revealing a value is not an edit, and the two use separate state

The editor keeps revealed values apart from its draft, and only the draft feeds the change count and the save. **Why:** a comparable product put both in one state when it added click-to-reveal, and looking at a secret then marked its file as changed. **Mistake it prevents:** merging the two because a revealed value and an edited value are both the value of the row.

## The reveal control's state lives in `aria-pressed`, never in its label or icon alone

The control is a `<button>` with `aria-pressed`, its name names its variable, and a live region announces the change. **Why:** a state carried by an icon does not exist for a screen-reader user. A real product shipped that on two clients, and drew the eye glyph inverted between two field types. **Mistake it prevents:** dropping `aria-pressed` because the label already changes with what a press does, or shortening the name until every row has the same one.

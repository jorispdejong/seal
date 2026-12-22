# Env files

## What & why

A managed env file belongs to the user's repository. It is often commented, ordered on purpose and formatted by hand. The available parsing libraries read a file to its values and discard the rest. A save through one of them strips every comment, which is data loss in a tool whose job is to guard that file.

This plan is how the text of a single line is read and written, and what a file keeps through a round trip, in pure Rust with no dependency on Tauri, the engine or the registry. The rows, their identity and the operations on them belong to [model.md](ui/navigation/editing/model.md). Which values cross to the interface belongs to [file-operations.md](file-operations.md), and how they are edited to [navigation/editing/](ui/navigation/editing/README.md).

## Approach

A file is a sequence of lines, and each line retains its original text. The file also keeps its newline style and whether it ends with a newline. Rendering emits an untouched line verbatim and re-renders only the entries an operation touched. So an untouched round trip is byte-identical by construction for a file with one newline style. A file that mixes them is the exception, which [model.md](ui/navigation/editing/model.md) holds.

### Reading

Parsing covers these forms, which real files contain.

- Single quotes, taken literally.
- Double quotes, with their escapes.
- The export prefix.
- Full-line and trailing comments.
- Whitespace around the separator.
- Empty values.
- Values that contain a comment character inside quotes.

A hash begins a comment only outside quotes and after a space that follows the value. That distinction keeps a URL fragment or a hashed value intact.

A line that cannot be parsed is kept verbatim as a malformed line. Silently deleting what it does not understand is the worst thing an editor of somebody else's file can do.

Inside double quotes a backslash escapes a line feed, a carriage return, a tab, a backslash, either quote and a dollar sign. A backslash before any other character stays in the value.

Duplicate keys are kept as separate entries and reported. Implementations disagree on whether the first or the last wins, so the honest response is to show both.

### Writing

Editing preserves the quoting style of an entry unless the new value forces a change. A single-quoted value that gains an apostrophe or a line break becomes double-quoted, because single quotes would break the line. An unquoted value gains double quotes when it is empty, starts or ends with whitespace, or holds a comment character or a line break.

A double-quoted value is written with its double quotes, backslashes, line feeds and carriage returns escaped. Everything else is written as it is.

## Steps

- [x] Define the line model, which retains the original text of each line, the newline style of the file and its trailing newline.
- [x] Implement parsing across the quoting forms, the export prefix, comments, empty values and duplicate keys.
- [x] Implement rendering, with untouched lines verbatim and the quoting of an edited entry preserved unless the value forces a change.
- [x] Test that the round trip is byte-exact across real-world shapes, and that an edit changes exactly one line.
- [ ] Quote an unquoted value that starts with a quote character and holds the same one again. Setting `'abc'` writes `KEY='abc'`, which reads back as `abc`.

## Open threads

- Whether a hash also begins a comment after a tab, or when only whitespace stands between it and the separator. Both read as part of the value.
- Whether to escape a dollar sign when an entry is written again. Renaming the key of `KEY="\$HOME"` drops the backslash, and a loader that expands variables then reads another value.
- Whether to hold values as bytes. They are held as text, and [boundary.md](ui/navigation/editing/boundary.md) holds what that does to a file with invalid encoding. The change touches the whole model.
- How to treat a quoted value that spans several physical lines, such as a private key, waits for the answer to q-f2e8. Its opening line reads as a variable whose value is the text up to the line break. A line inside it that is no assignment becomes a malformed line, so that part of the secret crosses to the interface unmasked. A line that looks like an assignment becomes a variable of its own. A save still leaves every line it did not touch as it was.

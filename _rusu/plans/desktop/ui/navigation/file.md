# The file surface

## What & why

A person opens a file to read or change what is in it. Arriving takes time, a file can hold hundreds of variables, and the plaintext a session holds expires on its own while the user is away. The surface has to stay usable in each of those cases.

This plan is the frame around the contents of a file, its header and footer, every state it can occupy, and the resume after the application locked itself. The rows of the editor, masking, reveal and save belong to [editing/](editing/README.md).

## Approach

An env file opens into the variable editor. Anything else opens as a statement of what it is, because Seal contains no general-purpose editor.

### The header

It carries the state bar, the path within the repository, and the operation that changes the state, which is `Seal` on a readable file and `Unseal` on a sealed one. In the editor the path is the file's directory, because the trail names the file. The rows show the variable count and the bar shows the state, so the header spells out neither.

Leaving a file is navigating, so the trail does it and the header has no Close control. [breadcrumbs.md](breadcrumbs.md) owns that leaving closes the file.

### The footer

The footer is about the edit in progress, while the header is about the file.

- **A tally** says how many changes are unsaved. [editing/surface.md](editing/surface.md) holds what counts as one.
- **Discard** is there only while something is pending. It asks first, naming how many changes would be lost and stating that the file itself is not changed. Then it leaves the file.
- **Save** is enabled only when something changed and every name is valid. It says what it will do, which is `Save and seal` on a sealed file and `Save` on a readable one. [file-operations.md](../../file-operations.md) holds why a save keeps the file's state.

### The notices

The notices sit under the header. One names duplicate keys ([editing/surface.md](editing/surface.md)). Another says why a revealed value was hidden again ([freshness.md](freshness.md)).

### Meeting an expired file mid-task

The plaintext a session holds expires on its own. A user who comes back can press a row whose secret Seal no longer holds.

A refusal that reports the plaintext is gone locks the application, exactly as a `locked` refusal does. The lock screen says that Seal locked itself and that unlocking picks up where the user left off.

Unlocking restores where they were. It opens the same file again. When the refusal came from a row, that row comes back as the user had it. It is revealed if they were revealing it, and in edit with its value if they were editing it.

- A lock the user asked for returns to the repositories.
- A resume that names a variable the file no longer holds is dropped silently.

### A file that is not an env file

It opens with the same header and its full path, and says that Seal encrypts the file as it is, that there is nothing to edit, and how many bytes it holds.

### Every state the surface can occupy

- **Loading.** The route names the file before its contents exist. The surface draws the header with the file's path and placeholder rows, marked `aria-busy`. The pulse is dropped under `prefers-reduced-motion`.
- **Error.** An open that fails says so on the surface. It says that Seal could not open this file and gives the reason in the same words the banner uses. It offers a retry and a way back to the repository. A dismissible banner alone would leave a blank window under a trail that names a file.
- **Excessive.** The surface is a frame at the window's height, with a fixed header, the notices, the rows as the only scrolling band, and a fixed footer. The save control and the tally stay on screen whatever the file holds, and the document does not scroll. That also rests on where the visually-hidden text of each masked value is positioned, which [the interface memory](../MEMORY.md) explains.
- **Empty.** A file with no variables is an ordinary file. The frame holds the one thing possible, which is `Add variable`.
- **Degraded** is not reachable. An open yields the whole file or fails.

## Steps

- [x] The frame, with its header, notices, rows and footer.
- [x] The surface for a file that is not an env file.
- [x] The states beyond populated: loading, error, excessive and empty.
- [x] The lock on an expired file, and the resume to the same file and row.
- [!] Pending changes kept or asked about when the user leaves by another way than Discard. The trail, its menu and Lock leave without asking, and a save refused because the plaintext expired locks the application and drops every pending change. Awaiting answer to q-a1f3.
- [x] Tests for each rule above that is marked done, and driven checks at 400 variables and with a three-second plaintext lifetime.

## Open threads

- Nothing virtualizes. At 400 variables every row is in the document. The frame contains that and does not reduce it.

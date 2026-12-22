# The repository surface

## What & why

The managed files of a repository sit at different depths of its directories. One readable file among sealed ones is easy to overlook, and a person has to find it, act on it, and reach any other file from the same place.

This plan is what each line of the repository altitude carries, and the operations of the repository above the lines. The shape of the tree and why it is one belong to [managed-view.md](../repo-layer/managed-view.md), the contents of a file to [file.md](file.md), and the scan flow reached from here to [adopting.md](../repo-layer/adopting.md).

## Approach

### The tree

The managed files are drawn under the directories that hold them, as [managed-view.md](../repo-layer/managed-view.md) requires. Folders sort before files at every level, each alphabetically, so a refresh never reorders under the pointer.

A folder row is set in the prose face and a file row in the mono one.

The state bar keeps a lane of its own at the far left, and nesting never moves it. Indentation pushes the name. So scanning the left edge answers whether anything is readable, without reading a word.

### The filter

The filter matches a case-insensitive substring of the path. A folder that matches keeps everything under it, and a file that matches keeps its folders. While a filter is active every folder it shows is open, also one the user had collapsed. Clearing it restores what the user had collapsed. A filter that matches nothing replaces the tree with the text and `Clear`.

### What a line carries

A line is `46px`. After the bar come the indent, the twisty slot, the name, a fixed actions lane, and the overflow menu. The control that opens the file fills the height of the line, and every control on a file's line measures at least 20px on both axes.

The bar and the wash say the condition, and the line never writes it in words.

| Condition | How the line says it |
| --- | --- |
| Sealed | a copper bar on a copper wash |
| Not sealed | a faint bar |
| Broken seal | a red bar at full row height on a red wash, with a toggletip that explains it |
| Unknown | a bar in a quieter grey, and no `Seal` on the line |
| Gone from disk | no bar, and the filename struck through |

The name opens the file, except when the file is gone from disk. A file that is readable on disk opens and edits exactly as a sealed one does, because the product is meant to be the one place these files are managed.

`Seal` sits in the actions lane of a file that is not sealed or whose seal broke. It is drawn at rest and not on hover. It is the most-used action of the product. A control revealed on hover serves only a pointer, and [the harness cannot produce hover](../../journey-harness/MEMORY.md).

`Unseal` is in the overflow menu of a sealed file. `Stop managing this file` is in the overflow menu of every file.

A file gone from disk has its open control disabled and says why on the line. `aria-describedby` ties the reason to the control.

Choosing files is the manage surface's task, so no row here has a checkbox. Acting on several files at once is [seal-all.md](seal-all.md).

### The repository's own operations

Above the tree sit the repository's path, a toggletip that explains watching against protecting, the filter, `Add files`, and the repository's overflow menu. That menu holds the same operations as the row one altitude up ([repositories.md](repositories.md)), so a user need not remember which screen one lives on.

The exposed line is the alert. It carries the wash, the explanation and the fix. The explanation is the statement [screens.md](../screens.md) holds. The line keeps its treatment until the file is sealed.

A batch reports its outcome above the tree until it is dismissed. It states how many files changed, and names each file that failed with its reason.

### Unsealing

`Unseal` makes the file readable on disk, and Seal keeps managing it. It stays on this surface and can be sealed again from the same line. It asks nothing, as [ceremony.md](ceremony.md) decides.

Reading is a different operation. Opening a file holds its plaintext in memory and never touches the disk ([the root intent](../../../README.md)), so nobody has to unseal a file to look inside it. That removes the accident unsealing would invite, which is to decrypt for a look, get interrupted, and leave a production secret readable.

A deliberately unsealed file raises no exposure alert. The alert means recorded sealed and found readable, which is the file changing behind the user's back. [file-operations.md](../../file-operations.md) holds what unsealing records.

**Unsealing is always per file.** One press that makes every secret in a repository readable is the one dangerous shape of this operation.

### A repository holds at least one file

A repository is a non-empty set of managed files, so this surface has no empty state. A repository is dropped when its last managed file is released, the manage flow refuses an empty selection, and a rescan only adds. A user who releases every file has stopped managing the repository and returns to the repositories.

Loading is not reachable. Every way in starts from an overview that has loaded, and a lock or a vanished repository navigates back up.

### When the last read failed

Every operation here reads the overview again when it completes. When that read fails the interface keeps the rows it had, and a notice above the tree says so. It states that what is below is what Seal last saw and that the files are untouched, and offers a retry. Rows a user knows are stale are more useful than a blank screen.

## Steps

- [x] The line, with its state bar, its name and its operations.
- [x] The tree over the repository's own directories, with folders that collapse.
- [x] The repository's operations above the tree.
- [x] The explanation on a file gone from disk, and the stale notice.
- [ ] Folders that still collapse while a filter is active. A press on a twisty then changes nothing until the filter is cleared.
- [x] Tests for each rule above that is marked done, and a driven round trip that unseals a file to readable bytes, raises no alert, and seals it again.

## Open threads

- If a change lets a user land here directly, such as a restored route or a deep link, the loading state becomes reachable and wants the skeleton rows of the repositories list.
- Nothing virtualizes, and the scrollbar is the only sign of how much is below the fold. It wants judging against a repository with a hundred managed files.

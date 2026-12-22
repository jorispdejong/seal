Part of [the repo-layer plan](README.md).

# Scope

What the scan hands the interface. That is the walk that produces the repository's structure, the shape that crosses the boundary, and the classification carried on the rows that have one. [adopting.md](adopting.md) owns how it is drawn. [scan.md](../../../registry/scan.md) owns the classification rules.

# What & why

A list of the paths the scan judged interesting is not a view of the repository. A view also needs the directories, the files the scan did not flag, the nesting that relates them, and which directories were deliberately not walked. Without these the interface can only draw Seal's inventory.

# Approach

## The result is the repository's structure, annotated

The scan returns the repository as a tree of nodes. Each node is a directory or a file, and carries its own name and its path relative to the repository root. A directory carries its children. Directories sort before files, and each kind sorts by name.

A detected file's node carries the classifier's verdict, which is the confidence and an optional reason. Every file node also carries whether the scan preselects it, which is true for a genuine secret only, and whether Seal already manages it. These two are independent, so a consumer that preselects must leave the managed ones out itself.

A verdict always states how confident the scan is, and may leave out why. A file with a confidence and no reason is still a detected file. [manage-surface.md](../navigation/manage-surface.md) decides which classifications earn a reason, since it owns the channel the reason is drawn in.

An undetected file is an ordinary node without a verdict. The interface lets the user select it, so the boundary distinguishes it in no other way.

A symbolic link is not a node. The walk does not follow links, so it cannot leave the repository or loop.

A directory that cannot be read appears with no children. One unreadable directory never fails the scan. A root that is not a directory does fail it, as absent.

## Pruned directories are reported

A build or dependency directory the walk skips still appears in the result, marked as not walked and carrying no children.

The marker is a property of the node. An empty directory and an unwalked one are different facts, and a consumer never has to infer which it holds from an empty child list.

## The walk does not respect gitignore

[The registry memory](../../../registry/MEMORY.md) records why. The tree walk reads directories directly, so this path has no ignore machinery that could be enabled by accident. A file's ignored status may be displayed and never bounds the walk.

Pruning matches a directory's own name during the walk and uses no include-globs. The same file records the reason.

## The scan is one-shot and the rendering is lazy

A real monorepo measures 42,123 rows after pruning, of which 38,367 are files and 3,756 are directories. It is thirteen levels deep, and a single directory holds 7,877 entries. The walk takes 0.09 seconds. A small repository measures 309 rows, so real repositories differ by two orders of magnitude.

The walk is far too cheap to justify pagination, so the scan hands back the whole structure at once. A round trip per directory would add latency and complexity and buy nothing.

The rendering cannot absorb that many rows, so [adopting.md](adopting.md) draws a directory's children only once it is expanded. A directory's children must be reachable from its node, without a rescan and without searching the whole structure.

## What crosses the boundary

Paths, structure, classification and state cross. No file contents cross, no size read from opening a file, and nothing derived from what a file holds.

The result names its root and says whether the repository is already registered, so a rescan can present itself as one.

A node crosses as a tagged union of `directory` and `file`, so the interface discriminates on a field and not on the shape of what it received. Every field crosses in camel case. The wire casing has a test of its own, because of the trap the desktop [MEMORY.md](../../MEMORY.md) records.

The flat list of candidates crosses beside the tree. The interface uses it to tell whether the scan recognised anything at all. It comes from a walk of its own, which prunes the same directories and has every ignore filter switched off.

# Steps

- [x] The tree shape in the registry's scan, with the pruned-directory marker as a node property.
- [x] The verdict carried on file nodes.
- [x] The shape crossing the boundary, and the interface's typed mirror of it.
- [x] Tests that every real secret in a realistic repository is annotated although gitignore hides it.
- [x] Tests that a pruned directory is present, marked and childless, and that an empty directory is distinguishable from an unwalked one.
- [x] Tests that an undetected file is present, and that the wire casing is what the interface reads.

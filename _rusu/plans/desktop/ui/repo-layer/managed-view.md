Part of [the repo-layer plan](README.md).

# Scope

The shape of the steady-state repository surface, which draws the files Seal manages in the repository's own directories. [navigation/files.md](../navigation/files.md) owns what a row carries, the filter and the operations. [adopting.md](adopting.md) owns the whole-repository tree.

# What & why

A user meets [the adopting surface](adopting.md) when adding or rescanning a repository, and this one every day after. If the two disagree about what a repository looks like, the framing holds at adoption and is lost immediately afterwards.

# Approach

The managed set is drawn as a tree over the real directory structure. A file managed at `services/api/.env` appears under `services` and `api`, so it is seen where it lives and never as a path string on a row. Seal typically manages a handful of files, so the structure costs a few rows.

The tree is built from the managed paths alone. The surface makes no scan call, because the overview already returns every path it needs. Only directories that hold a managed file appear.

The surface answers what Seal covers in this repository and in what state each file is. What else could be covered is the adopting surface's question, reached from here by **Add files**.

A directory is pure structure. It carries no state, no menu and no action on the files beneath it.

Every folder starts open, because the managed set is small. The user can collapse a folder and open it again.

A collapsed folder never hides an exposure entirely. The exposed file's own row carries the alert, and a collapsed ancestor hides that row. The title bar's exposure indicator still shows it, as [the navigation plan](../navigation/README.md) requires at every altitude.

The two trees are separate components. The adopting tree selects among the nodes of a scan. This one acts on managed files. What they share is the rule that a repository is drawn as itself.

# Steps

- [x] The managed set drawn in its directories, with directories as pure structure and every folder open on arrival.
- [x] Tests that a nested file appears beneath every level of its real path, and that a folder carries no state and no menu.

# Open threads

- Whether this surface offers a way to see the rest of the repository in place, and not only through a rescan. `git-crypt status` shows covered and uncovered files in one view.

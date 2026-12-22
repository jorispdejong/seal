Part of [the repo-layer plan](README.md).

# Scope

The words the product uses for bringing files under Seal, and the assurance that names what doing so does not do. [adopting.md](adopting.md) and [managed-view.md](managed-view.md) own how a repository is drawn.

# What & why

A word can tell the user that their files went somewhere. *Import* names pulling something in from outside, while these files are already in place.

A preposition does the same. "Add files into Seal" describes a container that now holds them. "Seal files in your repository" describes a layer over files that never moved.

# Approach

**The verb is *manage*, at every layer.** A repository is *added* to Seal's view of the machine, and its files are *managed*. The rest of the vocabulary is *seal*, *unseal* and *stop managing*. Each describes something done to a file where it lies. chezmoi draws the same line. It reserves "import" for external sources, and uses "add" and "manage" for files already on disk.

**The preposition is *in*, and it belongs to the repository.** Files are added or sealed *in* a repository, never *into* Seal.

- The surface is headed **Add files in `<repository>`**, and **More files in `<repository>`** when the repository is already managed.
- The confirm button reads **Manage N files**.
- The boundary command is `manage`. The interface's typed command module and the lifecycle function behind the command use the same verb, because a new surface tends to mirror the command it calls.

The assurances sit together, because each answers a different fear. Either one alone leaves the other fear open.

- *It does not encrypt anything* answers whether confirming changes the files right now.
- *Your files stay where they are: nothing is moved, renamed, or copied* answers whether the files are about to become Seal's.

Both are in the toggletip on the surface's title, as [the interface plan's prose rule](../README.md) requires of explanatory sentences.

# Steps

- [x] The interface copy, which is the heading, the confirm button and the accessible names.
- [x] The boundary, which is the typed command module, the command registration and the lifecycle function.
- [x] The assurances, side by side.
- [x] Tests that find the flow's controls by these names and assert that both assurances are present.

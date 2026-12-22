# Intent

## What & why

A codebase on a local machine holds files whose contents are sensitive. Env files are the common case, and other config files hold secrets too. These files fall into two classes.

The first class can stay in the open. The env file of a development environment holds working values that AI agents are meant to use freely. It needs no protection.

The second class has to sit in the codebase and must not be readable there. A deploy script that runs on the local machine needs `.env.production` at the path where it always is. In plaintext, that file is open to everything that runs as the user. An AI agent, a malicious dependency, a backup or a stolen laptop reads it as easily as the script does. A key kept on the same machine changes little, because whatever can read the file can also reach the key.

The problem spans every repository on the machine. The files sit in any folder of any repository, and they belong to that repository. Tools that encrypt such a file exist, such as SOPS, but they work from the command line on the files they are pointed at. Nobody sees which secret files exist across the machine, and which of them are readable right now.

So a developer has to choose between two things. One is agents with full access to the working environments. The other is production secrets that local workflows can use.

## Approach

Seal is a standalone Tauri application that keeps a view over the secret files of every repository on the machine. Each file it manages is either sealed or readable, and that distinction is explicit and managed. A command-line tool beside it hands the contents of a sealed file to a script.

- **A file stays where it is.** Sealing encrypts it in place, so its path and name stay visible and its contents do not. The repository keeps owning the file. Whether a sealed file is committed or ignored is the choice of the repository, and Seal manages no git state.
- **The password is the only key, and it exists only in the user's head.** One master password covers everything the application manages. The engine and the session also accept a password for a single repository, as [session.md](desktop/session.md) says. The machine holds one artifact derived from the password, a sealed file that an entered password is checked against. [first-open.md](desktop/first-open.md) holds why it exposes nothing that a sealed file does not.
- **A sealed file is a standard age file.** Ordinary age tooling and the password recover it without Seal. [engine/](engine/README.md) holds the format.
- **Any file can be managed, and only env files can be edited.** Every naming variation of an env file opens in an editor made for variables. Any other file is sealed as it is and never edited. A further file type becomes editable only through an interface made for that type, and never through a general editor.
- **The user decides what is managed.** They point Seal at a folder, Seal proposes the likely secret files, and only the confirmed ones are managed.
- **A script gets the contents at the moment of use.** The command-line tool needs the password on every invocation and writes the plaintext to stdout. It never shares the unlocked state of the application. [cli/](cli/README.md) holds the contract.
- **A password change seals every file again.** Each sealed file carries its own password, so the old one stops opening every file the change rewrites. A file that did not convert is unfinished work that Seal keeps in view. [password-change.md](desktop/ui/password-change.md) holds the supervised change.

### Reading is not unsealing

Looking at a file and changing its state are different operations, and the safety of the product rests on that.

Opening a file to read or edit it is a memory operation. The file stays sealed at its path while the application holds its plaintext. That plaintext is dropped when the file is closed, when it has gone unused for a while, or when the session ends. [session.md](desktop/session.md) holds these lifetimes.

Sealing and unsealing are the disk operations. Unsealing leaves the file readable and still managed, so it can be sealed again from the same place.

A user who only wants to check a value never has to put it on disk in the clear. So a file is plaintext on disk only because someone asked for that, and never as a side effect. Taking a file out of management also leaves it in plaintext, and says so.

### Threat model

Seal defends against an adversary that can read everything at rest on the machine as the user. A sealed file is unreadable to that adversary, because its key is nowhere on the machine.

Seal does not defend against an adversary that watches the machine while a secret is being used. At that moment the plaintext exists in the memory of a process and in whatever the caller does with it. A process that reads the memory of another, logs keystrokes or captures the unlocked session defeats Seal by definition. The guarantee covers data at rest and never data in use. So every layer keeps the time in which plaintext exists short.

These limits are absolute. Seal states both before the first seal, and nothing it says or publishes softens them.

- **A forgotten password loses the sealed data for good.** There is no recovery path, escrow or backdoor, because each would be a copy of the key on the machine.
- **Sealing cannot reach backwards.** It unlinks the old contents and does not overwrite them. On copy-on-write filesystems and solid-state storage they can survive in snapshots and unallocated blocks, and no program can promise otherwise. A credential that sat readable has to be rotated. Seal says so and never claims to wipe anything.

These exposures remain, and Seal states them.

- **A program that already has the file open keeps reading the old plaintext.** Sealing governs later opens, as [replace.md](engine/replace.md) says.
- **An editor can overwrite a sealed file with the readable text it still holds.** No check before sealing can see this coming, for the reason in [lifecycle.md](desktop/lifecycle.md). The defence is to detect the overwrite while Seal is unlocked and to report it. [freshness.md](desktop/ui/navigation/freshness.md) holds when Seal looks.
- **The size of a sealed file reveals the approximate size of its plaintext.** Someone who sees the file can infer about how many variables it holds.
- **Plaintext in memory can be written to swap.** That is outside the control of Seal, so full-disk encryption is a prerequisite of the guarantee.

### What gets built

**The feature set stays small, and each thing in it is whole.** A fork is settled by whether a capability is built at all, and not by how much of it. A capability that is taken on has every state designed, every failure stated and every guard driven. Any other capability is refused outright. In a product that claims to protect a secret, a feature that is undefined outside the ordinary case is worse than no feature.

Seal is published as open source, so a stranger has to be able to trust it, install it and change it. Everything Seal claims to do is verifiable by a test. The documents, the packaging and the releases are part of the product, and [publishing/](publishing/README.md) holds them.

The engine is the seam that everything else consumes. The registry holds the state across repositories. The desktop application consumes both. The command-line tool consumes only the engine, so a script never depends on that state.

The product is done when every journey in [journeys/](journeys/README.md) is satisfied in the real application. A plan can satisfy its own contract while a person still cannot get through the product.

# Plans

- [~] [engine/](engine/README.md) -> the sealing engine, which seals, unseals and re-seals a file in place as a standard age file
- [~] [registry/](registry/README.md) -> the registry of repositories and their managed files, including the candidate scan
- [~] [cli/](cli/README.md) -> the standalone command-line tool, which resolves a sealed file and opens the application
- [~] [desktop/](desktop/README.md) -> the Tauri desktop application: the shell, the command surface and the interface
- [~] [publishing/](publishing/README.md) -> everything around the code: documents, checks, packaging, releases and the site
- [x] [journeys/](journeys/README.md) -> the paths a person takes through the product, which decide when it is done

# Cursor

The largest open piece is bulk entry in the variable editor, reached through [desktop/](desktop/README.md). [cli/](cli/README.md) and [registry/](registry/README.md) each lead to one defect to fix. [engine/](engine/README.md) leads to the open steps of the single-file operations. [publishing/](publishing/README.md) leads to the site, whose screenshots wait for the answer to q-dc51.

# Open threads

- A password for a single repository works in the engine and the session, while the application only ever uses the master password. Whether the interface gets a way to set one, or the capability goes, waits for the answer to q-108f.

# Supporting docs

- Before changing the sealed format, the password model or how a script receives a secret, read the survey of existing tools in [_docs/secrets-landscape.md](_docs/secrets-landscape.md).

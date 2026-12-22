# Packaging and distribution

## What & why

A build on the developer's machine is of no use to a stranger, and the platform stands between the two. macOS applies two independent gates to software that arrives from elsewhere.

- **The execution gate** on Apple Silicon refuses arm64 code that carries no signature at all. A free ad-hoc signature satisfies it.
- **The Gatekeeper gate** fires on files that carry `com.apple.quarantine`. Only a paid Developer ID with notarisation passes it. A quarantined binary without one is killed, behind a dialog reading "Apple could not verify this app is free of malware" that offers no override.

A user also cannot tell a tampered download from a real one, or a silent install to an unreachable place from a broken one.

This plan covers the bundle, the release and the install routes. The checks that run on every change, with the proof of the install route among them, are in [ci.md](ci.md), and the documents that explain the project are in [docs.md](docs.md).

## Approach

### What is distributed

The project takes on no paid signing identity, and signing later stays possible. Quarantine is set by how a file arrives and not by what the file is. Browsers set it, `curl` does not, and Homebrew never adds it to a formula. So an unsigned command-line tool installs and runs through a tap or an installer script. From macOS 26.6 a quarantined archive passes its mark on when `tar` extracts it, so the routes depend on the archive never being marked.

- **The command-line tool** installs in one command, through a Homebrew formula in a tap of the project or through an installer script. Both read a published GitHub release that carries a `.tar.gz` per platform and their checksums. A tarball keeps the executable bit and the signature, and both routes unpack it directly.
- **The desktop application** is built from source, and documented as such. Its bundles are produced on a tag so a contributor can check a build. They stay workflow artefacts, because macOS would refuse to open them as downloads.

### The targets

The tool is built for macOS on Apple Silicon and Intel, and for Linux on x86-64 and arm64. The set covers the machines a user plausibly has, and not the machine the release runs on. The Intel macOS binary is cross-compiled on an Apple Silicon runner. Every macOS binary is ad-hoc signed.

### The release

A tag builds the tarballs and the bundles. The release publishes only when the tag matches the version the workspace declares and the tarball of every target is present. It carries one `SHA256SUMS` over the tarballs. The bundles carry a `SHA256SUMS` of their own as workflow artefacts.

Each tarball is unpacked and its binary run before it is uploaded, except an Intel macOS binary on a runner without Rosetta. On macOS the unpacked binary must also carry a valid signature and no quarantine. The workflow can be started by hand, and then it builds every artefact and publishes nothing.

### The formula

A script takes a version and a directory of tarballs and emits the formula with the real checksum of each platform. So the hashes cannot drift from what was published. A missing tarball stops the script.

The release pushes the formula to the tap after it publishes. Without the token of the tap, which is the case in a fork, the formula is still rendered and printed. The step then reports that nothing was pushed, and succeeds. A token that is present and not valid fails the push, and the published release stands. The tap repository and the `SEAL_TAP_TOKEN` secret live outside this repository, and [RELEASING.md](../../../docs/RELEASING.md) holds how they are set up.

### The installer script

- **It verifies before it installs.** It picks the tarball of the platform, downloads the published checksum file, and refuses a tarball that does not match its entry. When the checksum file is unavailable, lists no entry for the platform, or the machine has no checksum tool, it warns and installs without verifying.
- **It refuses a platform it has no build for.** On an unsupported operating system it also points at the source build.
- **It takes the latest release** unless the user names a version.
- **It installs to the directory the user names,** or to the first of `~/.local/bin` and `/usr/local/bin` that it can write to. It creates `~/.local/bin` when neither qualifies, and refuses a directory it cannot write to.
- **It tells the user when that directory is not on their path.**

### The command-line tool inside the application

Reading a secret from a script is a first-class use of Seal, so an application without `seal` delivers half the product. The tool is bundled as a sidecar. A script builds it under the name of the host target triple, which is the convention the bundler requires.

## Steps

- [x] The command-line tool inside the bundle
- [x] The tarballs per platform, ad-hoc signed on macOS, with their checksums
- [x] The bundles as workflow artefacts
- [x] The GitHub release on a tag that matches the declared version
- [x] The Homebrew formula, rendered from the artefacts and pushed to the tap
- [x] The installer script
- [+] Sign and notarise the macOS bundle, so a stranger can install the desktop application. It needs a signing identity
- [+] Windows artefacts and an install route for them
- [+] One universal macOS binary, so the formula and the installer need no choice between architectures. It roughly doubles the download

## Open threads

- What the installer does when it cannot check a download waits for the answer to q-dfce. On a machine without a checksum tool it warns, installs, and then says that the checksum was verified.

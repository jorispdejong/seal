# The sealed-file format

## What & why

A sealed file has to outlive the application that wrote it. A format that only Seal reads makes Seal the single way back to a secret. The file also lives in a repository, where the tools expect text.

A passphrase is weak key material, and the cost of guessing it lies in the file itself. A file sealed cheaply is guessed cheaply. A file that demands extreme work can hang whatever opens it.

This plan holds the format, the binding to the age library, and the recognition of a sealed file. It ends at readers and writers. [replace.md](replace.md) puts bytes on disk, and [operations.md](operations.md) composes the two.

## Approach

### The file

A sealed file is a standard age v1 file with exactly one scrypt passphrase stanza, written ASCII-armored. Armor keeps it a line-oriented text file, and a person who opens it sees that it is sealed. The extra size is negligible for files of this kind.

The age format allows no other stanza beside a passphrase stanza, and conforming readers reject a file that breaks this. So a file cannot be wrapped to both a passphrase and a recovery key.

Everything in the file is defined by age, and Seal adds no header, marker or metadata of its own. Compatibility with standard `age` and `rage` is a guarantee of the format.

### The work factor

The caller passes the work factor on every write. A value outside the accepted range is refused before it reaches the age library and before anything is written.

- **New files use 18.** A derivation then takes about 331 ms in a release build on current hardware. The cost doubles per step, from about 20 ms at 14.
- **The floor is 15,** about 41 ms. It lies below the writing constant, so files from stock tooling on slower hardware still open. A weaker file is refused before any derivation.
- **The ceiling is 22.** It bounds the work a hostile or corrupt file can demand.

A compile-time assertion holds that Seal never writes a file its own floor rejects. The factor is recorded only in the stanza of the file, so a file stays readable when the writing constant changes.

### Sealing and unsealing

Sealing takes a reader, a writer, a passphrase and a work factor. It streams the content.

Unsealing takes an ordered list of candidate passphrases. It reports the index of the one that opened the file, and the work factor the file carried. Every input goes through the armor decoder, which passes a binary file through unchanged, so armored and binary files are read alike.

Unsealing requires a seekable input. Building a decryptor consumes its reader, so the input is rewound between candidates. Each candidate reads only the header, and the one that matches streams the payload. So a passphrase that does not open the file leaves the sink empty. The plaintext is copied one chunk at a time, through a buffer that is wiped on release.

A file damaged after its first chunk fails with part of its plaintext already in the sink. Every chunk that reached the sink was authenticated.

### Classification

Classification answers whether content is sealed or plaintext, without a passphrase. It reads the opening 64 bytes and matches the age markers at the very start. That makes it cheap enough to run over every managed file. A file that mentions a marker further on is plaintext, and so is an empty file.

For a sealed file it reports the encoding, armored or binary. Seal always writes armored files. It recognizes binary because stock tooling writes it. A sealed file stays sealed whichever passphrase opens it.

A separate function reads the work factor from the stanza, through the armor decoder. It stops at the end of the header or after 65 lines, whichever comes first.

### Errors

Each condition a user experiences differently is an error of its own.

- No candidate opened the file.
- The file is not sealed.
- The file is damaged or truncated.
- The file is sealed with a work factor below the floor.
- The file demands a work factor above the ceiling.
- The work factor to write with is outside the accepted range.
- Input or output failed.

An age file with no readable scrypt stanza counts as damaged, such as one sealed to a key pair. So does any failure to read the payload. A file that opens with an age marker and has a header the age library rejects as invalid counts as not sealed. The search ends at once when the header cannot be read or the file demands too much work. After any other failure of a candidate, the next one is tried. When none opens the file and one failed for a reason other than a wrong passphrase, the file counts as damaged.

### What the tests hold

- **A committed corpus** holds files sealed under a known passphrase at known work factors. They are armored and binary, empty, large and multibyte, and one lies below the floor. The corpus needs no external binary, so it runs anywhere.
- **An independent implementation** is the stock Go `age` binary. It opens a file Seal writes, and Seal opens a file it writes. It also opens the armored environment file of the corpus. The corpus comes from the library the engine uses, so alone it proves only self-consistency.
- **Streaming is observable.** A payload of two megabytes reaches its sink in chunks.

The stock binary reads a passphrase only from a terminal, so the tests drive it through a pseudo-terminal with `expect`. They skip with a message when the binary, `expect` or a pseudo-terminal is unavailable, so a fresh clone is green without installing anything. `SEAL_REQUIRE_INTEROP` turns every skip into a failure. The interoperability job of [ci.md](../publishing/ci.md) sets it and pins the version of the binary. With a floating version, an upstream change would fail the job while Seal itself is unchanged.

## Steps

- [x] Measure a derivation in a release build, and pin the writing constant and the floor from it.
- [x] Implement sealing and streaming unsealing, with the work factor bounded on both sides.
- [x] Implement classification and the reading of a sealed file's work factor.
- [x] Test round trips across sizes, every input shape and each error.
- [x] Commit the corpus and test against it.
- [x] Test interoperability in both directions against the stock `age` binary.

## Open threads

No open threads yet.

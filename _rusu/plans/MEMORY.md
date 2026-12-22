# Memory

## The sealed format stays standard age with scrypt

A sealed file is an ordinary age v1 file with an scrypt passphrase stanza, although Argon2id is the first choice of OWASP. **Why:** a user who has only the password and stock `age` or `rage` must be able to recover any sealed file. That promise rests on a format that is published and widely implemented, and not on the best parameter of each part. **Mistake it prevents:** changing the key derivation to Argon2id, or adding a header field. Either one silently forks the format, and stock tooling no longer opens the files.

## A test that needs a pseudo-terminal skips when none can be allocated

The password prompt test and the interoperability tests drive a binary through `expect`. They skip when `expect` is missing, and also when it runs and reports `no more ptys`. `SEAL_REQUIRE_TERMINAL` turns the skip into a failure for the prompt, and `SEAL_REQUIRE_INTEROP` does so for interoperability. Continuous integration sets both. **Why:** a sandbox or container can have `expect` installed and still refuse a pseudo-terminal, so the suite would fail there for a reason outside the code. **Mistake it prevents:** reducing the guard to a check that `expect` is installed, which turns a sandboxed run red. It also prevents dropping a variable from continuous integration, which then reports green while these tests verify nothing.

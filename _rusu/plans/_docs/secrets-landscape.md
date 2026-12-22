# Secrets-tooling landscape

A survey of existing tools that encrypt secret files, and of current cryptographic practice. The links are the sources.

## SOPS ([getsops/sops](https://github.com/getsops/sops), CNCF)

- **It encrypts YAML, JSON, dotenv, INI and binary files and preserves their structure.** Keys stay plaintext and only leaf values are encrypted, as `ENC[AES256_GCM,data:...,iv:...,tag:...]`. The choice serves readability and readable diffs.
- **Each file has one random data key.** It encrypts every value with AES-256-GCM. The path of the key is additional authenticated data, which binds each value to its position. A MAC over all values detects an entry that was added or removed.
- **Master keys wrap the data key.** They are AWS, GCP or Azure KMS keys, age keys or PGP keys. Shamir key groups allow a k-of-n rule. `sops rotate` re-encrypts with a fresh data key. `sops updatekeys` wraps the existing data key again and leaves the values untouched.
- **Editing goes through `$EDITOR` and a temporary file,** with `sops edit`. `sops set` and `sops unset` serve scripts.
- **Two commands deliver secrets at runtime.** `sops exec-env file 'cmd'` puts them only in the environment of the child process. `sops exec-file file 'cmd {}'` uses a FIFO by default and a temporary file with `--no-fifo`.
- **Flags select what is encrypted.** They are `--encrypted-suffix`, `--unencrypted-suffix`, `--encrypted-regex` and `--unencrypted-regex`.
- **The files are designed to be committed.** Every save uses fresh IVs, which makes a raw ciphertext diff noisy. A textconv hook in `.gitattributes` gives cleartext diffs.

## age and rage ([spec](https://github.com/C2SP/C2SP/blob/main/age.md), [str4d/rage](https://github.com/str4d/rage))

- **A file is a textual header and a binary payload.** The header holds the version, the recipient stanzas and a MAC. The payload uses the STREAM construction, which is 64 KiB chunks under ChaCha20-Poly1305 with counter nonces. It is streaming and seekable. Modification in place is forbidden, so encrypting again takes a new file key.
- **A recipient is an X25519 keypair or an scrypt passphrase.** The scrypt recipient uses r=8 and p=1, and the command-line tool chooses the work factor. An scrypt stanza must be the only stanza, so one file cannot mix passphrase and key recipients. Plugins such as yubikey and Secure Enclave add recipients through external binaries.
- **Output is binary by default.** `-a` gives strict-PEM ASCII armor.
- **The format is not key-committing across recipients, and it does not authenticate the sender.** [age and Authenticated Encryption](https://words.filippo.io/age-authentication/) explains the second.
- **A maintained Rust library exists.** The [`age` crate](https://crates.io/crates/age) exposes an encryptor and a decryptor, streaming, armor and scrypt passphrase recipients. `rage` is the command-line tool on top of it. The crate labels itself pre-1.0 and is widely used in production. It interoperates with the Go reference implementation.
- **The ciphertext is nondeterministic by design.** The project documents this as unsuitable for git clean and smudge filters ([discussion](https://github.com/FiloSottile/age/discussions/507)).

## git-crypt and transcrypt

- **Both encrypt on stage and decrypt on checkout,** through clean and smudge filters in `.gitattributes`. The working tree is plaintext and the git objects are ciphertext. This requires deterministic encryption, because git otherwise sees phantom diffs.
- **[git-crypt](https://www.agwa.name/projects/git-crypt/) uses AES-256-CTR.** Its synthetic IV is the HMAC-SHA-1 of the contents. GPG can wrap the repository key for each collaborator.
- **[transcrypt](https://github.com/elasticdog/transcrypt) uses AES-256-CBC from OpenSSL.** Its salt is deterministic and derived with HMAC. The shared password sits in plaintext in `.git/config`.
- **Determinism leaks information.** It shows which files are equal, how large they are and how they change.
- **git-crypt has no key rotation** ([issue #61](https://github.com/AGWA/git-crypt/issues/61)). A revoked collaborator can decrypt all history forever.
- **Filters are configured per clone.** A wrong configuration can commit plaintext. Merges, diffs and continuous integration operate on ciphertext.

## dotenvx ([docs](https://dotenvx.com/docs/quickstart/encryption))

- **`dotenvx encrypt` keeps `.env` a valid dotenv file.** It adds a plaintext `DOTENV_PUBLIC_KEY` line and replaces each value with `encrypted:BASE64...`.
- **Each value is encrypted on its own with secp256k1 ECIES,** which is ephemeral ECDH with AES-256. Anyone who has the public key can add or encrypt a value. An unchanged value keeps identical ciphertext, so a diff shows which keys changed.
- **The private key sits in plaintext in `.env.keys`,** which git ignores. Each environment file has its own `DOTENV_PRIVATE_KEY_<ENV>`. This moves the protection problem to that file and does not remove it. No passphrase mode exists.
- **`dotenvx run -- cmd` puts the decrypted values in the environment of the child process.**

## Password-based encryption practice

- **Argon2id is [the first choice of OWASP](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html) for key derivation.** Examples are m=46 MiB, t=1, p=1 and m=19 MiB, t=2, p=1. RFC 9106 recommends more, from 64 MiB to 2 GiB.
- **scrypt is the fallback,** with a minimum of N=2^17, r=8 and p=1.
- **An infrequent interactive unlock can afford more than the server minimums.** Parameters well above them are common against offline brute force. The usual tuning target is about 250 to 400 ms on the target hardware. An async application runs the derivation through `spawn_blocking`.
- **XChaCha20-Poly1305 is the common recommendation for encrypting files across platforms,** in the libsodium construction. Its 192-bit nonce is safe to generate at random, and it runs in constant time in software.
- **AES-256-GCM is faster with AES-NI and is recognized by FIPS.** Its 96-bit nonce risks a birthday collision under random generation. age avoids the nonce problem through its structure, with counter nonces inside STREAM.
- **Envelope encryption wraps a random file key with a key derived from the password.** A password change then wraps small keys again and leaves the bulk data alone. Several unlock methods can wrap the same file key. One unlock costs one key derivation. The data key and the wrapping key rotate separately. SOPS, age and dotenvx all implement variants.
- **None of the common AEADs is key-committing.** This weakness is known as invisible salamanders ([overview by Soatok](https://soatok.blog/2024/09/10/invisible-salamanders-are-not-what-you-think/)). Partitioning-oracle attacks target password-derived keys in particular. So new password-based formats add a key-check value or an explicit commitment.

## Runtime delivery patterns

- **Running a command with an injected environment.** `sops exec-env`, `dotenvx run` and `op run` of 1Password do this, and `op run` also masks secret values in the output of the child. The plaintext exists only in the environment and memory of the child. Processes of the same UID can read environment variables through `/proc/<pid>/environ`. The variables also leak into crash dumps, and every further child inherits them.
- **Decrypting to stdout.** `sops decrypt`, `age -d` and `op read` do this. It composes well. It also leaks easily into shell history, and the caller is responsible for the plaintext.
- **A FIFO or a temporary file.** `sops exec-file` uses a FIFO by default. 1Password Environments mounts a `.env` backed by a named pipe, so a dotenv loader reads plaintext that never touches disk. A FIFO has a single reader and breaks tools that reopen or seek. A temporary file puts plaintext on disk for a while.
- **An agent over local IPC,** as `ssh-agent` does. A long-lived process holds the keys, and clients request operations over a socket.
    - [The 1Password command-line tool with its desktop app](https://developer.1password.com/docs/cli/about-biometric-unlock/) is the best-known case of a graphical application that authorizes a command-line tool. Bitwarden ships the same pattern.
    - macOS uses an XPC service that verifies the code signature of the tool. Windows uses a named pipe with Authenticode verification. Linux uses a unix socket with a group check.
    - Biometric or system authentication authorizes each request per account and names the requesting process. Locking the application revokes every authorization of the tool.

## Encrypted files in git

- **Committing ciphertext as ordinary files** is the way of SOPS and dotenvx. The files are versioned and reviewable. Old ciphertext lives in history forever, so revoking access means rotating the secrets themselves.
- **Committing through filters** is the way of git-crypt and transcrypt. It requires deterministic encryption and a setup in every clone.
- **Never committing** is the way of a `.env` listed in `.gitignore`. Nothing is exposed through history and nothing is versioned. The risk of an accidental commit stays.
- **Nondeterministic ciphertext gives a spurious diff of the whole file on every re-encryption.** This holds for age and for a full-file save in SOPS. SOPS mitigates it with textconv diffs. dotenvx avoids it with separate ciphertext per value.

## Prior art near the concept of Seal

No surveyed tool encrypts files in place, across repositories, with only a password and through a graphical interface. These come nearest.

- **[EnvKeep](https://github.com/jackofshadowz/envkeep)** is a graphical macOS application with a command-line tool. It keeps a central age vault and does not encrypt in place.
- **[sei](https://github.com/xi72yow/sei)** is a terminal interface that stores environment variables in GNOME Keyring.
- **EnvKey** is a configuration manager with end-to-end encrypted sync through a server. Whether it is still maintained is unverified.
- **1Password Environments** manages sets of variables in a graphical interface, over a `.env` mounted as a FIFO. A cloud vault backs it.

# Resolving a file

## What & why

A bash script, or any other external workflow, needs the plaintext of a sealed file at the moment of use. It captures what a command prints and branches on how the command ended. Anything extra in the output corrupts the secret, and an exit code that covers two outcomes makes a correct script impossible to write.

This plan holds `seal resolve`, `seal status` and the exit codes of the whole binary. [open.md](open.md) holds `seal open`.

## Approach

### The contract a script depends on

**Plaintext goes to stdout and nothing else ever does.** No progress, no warnings, no framing — a script capturing the output receives exactly the file's bytes. Diagnostics and the password prompt go elsewhere, so `value=$(seal resolve .env.production)` is safe by construction.

**The output is byte-exact.** No trailing newline is added and none is stripped: what was sealed is what emerges. This follows the file-oriented tools rather than the secret-lookup ones, which append a newline for readability and then need a flag to undo it. Seal resolves whole files, where a fabricated byte is a corruption rather than a nicety, and command substitution strips trailing newlines anyway.

**The prompt is written to the terminal directly, not to standard error.** Both keep stdout clean, but a prompt on standard error disappears under the `2>/dev/null` that deploy scripts routinely apply, leaving the command blocked on input with nothing on screen to explain why. Writing to the controlling terminal is immune to every redirection of the three standard streams. Measured: this works inside command substitution, inside pipelines, when stdin is redirected from elsewhere, and inside process substitution — the terminal is reached independently of the standard streams.

**Exit codes distinguish what a script would act on differently.** A wrong password is retryable and must be distinguishable from a missing file, a file that is not sealed, and a cancelled prompt. One of the reference tools returns the same code for a wrong passphrase, a missing file and malformed input, which makes a retry loop impossible to write correctly. Scripts depend on the numbers, so a code never changes its meaning.

- `0` is success.
- `1` is any failure without a code of its own.
- `2` is a command line that could not be parsed.
- `3` is a wrong password.
- `4` is a path where nothing exists.
- `5` is a file that is not sealed.
- `6` is a file another operation holds.
- `7` is a file that is damaged, or sealed with a work factor outside the accepted range.
- `8` is no terminal to ask for the password.
- `9` is no application found to open.
- `130` is a cancelled prompt, or one that ended without a password.

**A broken pipe is a clean exit, not a crash.** A consumer that stops reading early — the common `--env-file -` shape, or any `head`-like truncation — must not produce a stack trace or a failure the script has to special-case.

**Every diagnostic is one plain message on standard error,** and it never carries the password or the contents of the file.

### Commands

`seal resolve <path>` writes the plaintext of a sealed file to stdout. It asks for the password before it looks at the file, and the file stays sealed at its path.

`seal status <path>` prints `sealed`, `plaintext` or `absent` without needing a password, so a script can branch without prompting. It exits `0`, `5` or `4` to match.

Both operate on any sealed file the password opens, whether or not it is registered: the CLI is a resolver, not a manager, and requiring registration would make a deploy script depend on the desktop application's state for no security benefit.

### Automation without a terminal

Where there is no controlling terminal — continuous integration, a detached process — the prompt cannot work, and Seal fails closed with a clear message rather than hanging. For deliberate automation the password may be supplied on a numbered file descriptor with `--passphrase-fd`, which keeps it out of the process table, out of the environment, and off disk. Everything on the descriptor is the password, without the line endings at its end. This works on Unix platforms, and elsewhere the flag is refused as a failure. An environment variable is not offered: it is the leakiest of the available mechanisms, readable from the process table on some systems and routinely captured by continuous-integration logs.

### What the documentation must say

The idiom for loading a whole env file is capture-then-evaluate, because the more obvious `source <(seal resolve ...)` **silently produces empty variables on the stock macOS shell** — a defect in that shell's handling of process substitution with `source`, unrelated to Seal, and one that would otherwise be reported as a Seal bug.

## Steps

- [x] Implement the resolver over the engine: terminal prompt, byte-exact stdout and distinguished exit codes.
- [ ] Exit cleanly when the consumer closes the pipe early. The engine meets the closed pipe while it streams, so the resolver reports a failure and exits `1`. The test of this reads the exit code of the wrong process in its pipeline and passes regardless.
- [x] Implement the status command, which needs no password.
- [x] Implement the file-descriptor password path for automation, and the fail-closed message when no terminal is available.
- [x] Test the stdout contract byte for byte, with empty, unterminated, trailing-blank and multibyte content.
- [x] Test that a wrong password, a missing file and a file that is not sealed each have a code of their own.
- [x] Test the shell idioms on the stock shell, which are command substitution and capture-then-evaluate.
- [x] Test under a real pseudo-terminal that the prompt reaches the terminal while redirected stdout carries only the secret. The root [MEMORY.md](../MEMORY.md) holds when this test may skip.
- [x] Document the shell idioms in the published documentation, including the capture-then-evaluate substitute and why it exists.
- [x] Drive the resolver from a real shell script against a file the desktop application sealed. [The journey](../journeys/use-a-secret-in-a-script.md) holds what that run shows.

## Open threads

- Whether to refuse or merely warn when stdout is a terminal, which would put a secret in the user's scrollback. No surveyed tool refuses, so this would be a deliberate improvement rather than an inherited convention.

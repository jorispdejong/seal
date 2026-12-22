# Resolving a file

## What & why

A bash script, or any other external workflow, needs the plaintext of a sealed file at the moment of use. It captures what a command prints and branches on how the command ended. Anything extra in the output corrupts the secret, and an exit code that covers two outcomes makes a correct script impossible to write.

This plan holds `seal resolve`, `seal status` and the exit codes of the whole binary. [open.md](open.md) holds `seal open`.

## Approach

### Commands

`seal resolve <path>` writes the plaintext of a sealed file to stdout. It asks for the password before it looks at the file, and the file stays sealed at its path. The prompt names the file. Resolving holds [the lock of the engine](../engine/lock.md), so it needs permission to create the lock file beside the sealed file, and it leaves that file there.

`seal status <path>` prints `sealed`, `plaintext` or `absent`, and exits `0`, `5` or `4` to match. It needs no password, so a script can branch without prompting. It takes no lock.

Both work on any path, whether or not the file is registered in the desktop application. Requiring registration would make a deploy script depend on the state of that application, for no security benefit.

### The contract a script depends on

**The stdout of `seal resolve` carries the plaintext and nothing else.** So `value=$(seal resolve .env.production)` is safe by construction.

**The output is byte-exact.** What was sealed is what emerges, with no trailing newline added or stripped. Seal resolves whole files, so an added byte is a corruption. Tools that look up a single secret append a newline for readability, and then need a flag to undo it. A script loses nothing by its absence, because command substitution strips trailing newlines.

**Output counts only when the exit code is `0`.** A file damaged after its beginning fails with part of its plaintext already on stdout, as [format.md](../engine/format.md) says. A wrong password writes nothing.

The prompt is written to the controlling terminal, so it appears wherever the three standard streams are redirected. That holds inside command substitution, pipelines and process substitution, and when stdin comes from elsewhere.

**An exit code never changes its meaning,** because scripts depend on the numbers. A wrong password can be retried and a missing file cannot, so each has its own.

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

A broken pipe is a clean exit. A consumer may stop reading early, as `head` does. A program that takes its `--env-file` from a pipe may do the same. The script then sees success and no diagnostic.

Every diagnostic of the binary is one plain message on standard error. **It never carries the password or the contents of the file.**

### Loading a whole env file

The supported idiom is capture-then-evaluate. The script captures the output of `seal resolve` in a variable. It then evaluates that variable with `set -a` in effect. It works on the stock shell of macOS. The published guide on scripts teaches it, as [site.md](../publishing/site.md) says. The shorter `source <(seal resolve ...)` fails there, for the reason in [MEMORY.md](MEMORY.md).

### Automation without a terminal

Continuous integration and detached processes have no controlling terminal. There `seal resolve` ends at once with exit code `8` and a message that names `--passphrase-fd`.

`--passphrase-fd` reads the password from a numbered file descriptor. That keeps the password out of the process table, out of the environment and off disk. Everything on the descriptor is the password, without the line endings at its end. This works on Unix platforms, and elsewhere the flag is refused with exit code `1`.

## Steps

- [x] Implement the resolver over the engine, with the terminal prompt, byte-exact stdout and an exit code per outcome.
- [ ] Exit cleanly when the consumer closes the pipe early. The engine meets the closed pipe while it streams, so the resolver reports a failure and exits `1`. The test of this step passes regardless, because it reads the exit code of the wrong process in its pipeline.
- [ ] Exit `4` from `seal resolve` when the folder of the path does not exist. The engine cannot create its lock file there, so the resolver exits `1` while `seal status` exits `4`.
- [x] Implement the status command, which needs no password.
- [x] Implement the file-descriptor password path for automation, and the failure with its message when no terminal is available.
- [x] Test the stdout contract byte for byte, with empty, unterminated, trailing-blank and multibyte content.
- [x] Test that a wrong password, a missing file and a file that is not sealed each have a code of their own.
- [x] Test the shell idioms on the stock shell, which are command substitution and capture-then-evaluate.
- [x] Test under a real pseudo-terminal that the prompt reaches the terminal while redirected stdout carries only the secret. The root [MEMORY.md](../MEMORY.md) holds when this test may skip.
- [x] Drive the resolver from a real shell script against a file the desktop application sealed. [The journey](../journeys/use-a-secret-in-a-script.md) holds what that run shows.

## Open threads

- `seal resolve` with stdout on a terminal puts the secret in the user's scrollback. Whether to refuse or to warn waits for the answer to q-21d6. None of the surveyed tools refuses.

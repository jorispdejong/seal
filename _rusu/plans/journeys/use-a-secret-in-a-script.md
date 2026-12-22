# Who and why

Someone's deploy script needs a secret that lives in a protected file. They protected the file in the application. The script reads the secret at the moment of use, and the secret never goes back to disk in the clear.

They know shell scripting. They do not know how Seal seals a file, and they never need to. A file the application protected is simply one the command line can read.

# The path

1. **They call Seal from the script.** The call happens on the command line at the moment of use, and the password is typed then and there.

2. **The script receives the secret.** It gets exactly the contents of the file, and nothing around them.

3. **Something fails, and the script can tell what.** Each failure is distinguishable, so a wrong password is not the same as a missing file.

4. **The file is still protected afterwards.** Reading it changed nothing on disk.

# What good looks like

**Never happens:**

- A script failure that gives no usable indication of what went wrong.
- Anything but the file's own bytes on standard output.
- The file left readable on disk because a script used it.

**Obvious without explanation:**

- Whether to ask for the password again or to stop, from the way the command failed.
- Whether a file is sealed, without typing a password to find out.

**Never assumed:**

- That the application is running.

# Demonstration

The harness's `deploy-script` scenario (`bun run e2e:deploy`) drives both binaries. The desktop application first seals the file through its own interface. A real shell script, `e2e/cli/deploy-script.sh`, then runs the built `seal` binary against that exact file and deploys with the value. The script uses the capture-then-evaluate idiom of [the CLI plan](../cli/resolve.md). So the run shows that the command line can read what the application writes.

The run shows this:

- The script receives the secret the application sealed and nothing else.
- Standard output carries the file's bytes exactly, with no framing and no fabricated newline. This is checked apart from the script. Command substitution strips a trailing newline, so the script would pass with one added.
- The file is still armored on disk afterwards.
- A wrong password exits `3` and a missing file exits `4`, so a retry loop can be written.
- The failure names the password on standard error, with no fault text.
- `status` answers whether a file is sealed without any password.
- A file that is not sealed is refused with its own code and not with a generic failure.

The scenario supplies the password on a numbered file descriptor, because it has no terminal to type into. The typed prompt is covered by the tests of [the CLI plan](../cli/resolve.md).

# Findings

None open.

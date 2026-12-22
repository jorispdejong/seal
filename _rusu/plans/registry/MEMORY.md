# Memory

## The candidate scan ignores gitignore rules

The scan walks a repository with every ignore filter switched off, and prunes noise directories by an explicit list. **Why:** secret files are gitignored precisely because they are secret. On a realistic repository, a walk with the default filters returns only `.env.example`, which is meant to be committed. It hides every real secret. **Mistake it prevents:** switching the ignore filters on because respecting `.gitignore` is the idiomatic default for a repository walker. The scan then proposes templates and conceals every real secret, without an error.

## Directory pruning uses an entry filter, never include-globs

The scan excludes noise directories by filtering entries during the walk. **Why:** override globs follow inverted gitignore semantics, so one positive pattern excludes everything that does not match it. A positive env-file pattern combined with a negated `node_modules` pattern lets a secret file under a build-output directory back in. **Mistake it prevents:** expressing the scan as "include these patterns, exclude those directories". It reads correctly and quietly widens the walk.

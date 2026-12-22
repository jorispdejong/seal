# Memory

## The candidate scan must not respect gitignore rules

Scanning a repo for candidate secret files walks the tree with the ignore machinery **disabled**, pruning noise directories explicitly instead. **Why:** secret files are gitignored precisely because they are secret. Measured against a realistic repo, a scan using default gitignore-respecting settings returned only `.env.example` — the one file that is deliberately *not* a secret and is meant to be committed — while hiding all four genuine secret files behind the repo's own ignore rules. **Mistake it prevents:** enabling the ignore filters because respecting `.gitignore` is the obvious, idiomatic default for a repository walker, which silently inverts the flow into proposing templates and concealing every real secret.

## Directory pruning uses an explicit filter, never whitelist globs

Noise directories are excluded by filtering entries during the walk, not by adding positive include-globs alongside negative excludes. **Why:** override globs follow inverted-gitignore semantics, so introducing a single positive pattern makes everything not matching it excluded. Measured: combining a positive env-file pattern with a negated `node_modules` exclusion silently re-admitted a secret file under a build-output directory. **Mistake it prevents:** expressing the scan as "include these patterns, exclude those directories," which reads correctly, and fails in the dangerous direction — quietly widening the walk rather than narrowing it.

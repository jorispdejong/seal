# The candidate scan

## What & why

A user who registers a folder does not know every secret file in it. A missed file stays readable. A file proposed wrongly teaches the user that the scan cannot be trusted.

This plan holds which directories are skipped and how a name is classified. [scan-shape.md](../desktop/ui/repo-layer/scan-shape.md) holds both walks and the shape of their results.

## Approach

Registering a folder walks it for candidate secret files and presents them for the user to confirm or reject. [MEMORY.md](MEMORY.md) records two constraints on that walk, which are correctness requirements rather than preferences: the walk **does not respect gitignore rules**, and noise directories are pruned by filtering entries during the walk rather than by adding include-globs. The pruned directories are those of version control, dependencies, virtual environments and build output, matched by their own name at any depth.

A name is classified without regard to case and without opening the file. Every candidate carries a confidence level, because the distinction is what keeps the flow safe.

- **Secret** is preselected. It covers the env-file forms, which are `.env`, `.env.<anything>` and `<anything>.env`. It covers well-known credential files such as `credentials.json`, `.npmrc` and `terraform.tfvars`, service-account JSON files, private SSH keys, and the key, certificate and Terraform-state extensions.
- **Template** is an env-file form with a conventionally-committed marker, such as `.example`, `.sample`, `.template` or `.dist`. Templates are shown as recognized-and-excluded rather than hidden, so the user can see the scan understood them. They are never preselected.
- **Ambiguous** is a form that some ecosystems commit and others do not, which is `.env.development`, `.env.test` and `.envrc`. It is surfaced unselected and labelled with why it is uncertain.

A public SSH key is never proposed, because a false positive teaches users the scan cannot be trusted. A verdict carries a reason only where the reason says more than the name does. The user's confirmation is what makes a candidate managed; the scan only ever proposes.

The same name rules decide which files the application may edit. That is every env-file form except `.envrc`, for the reason in [the desktop memory](../desktop/MEMORY.md).

## Steps

- [x] Implement the candidate scan with the three-way classification.
- [x] Test the scan on a realistic repository whose gitignore hides every real secret.

## Open threads

- The candidate pattern set covers env files, the common credential and key names, and the conventionally-committed template variants. A published filename ruleset exists and would broaden it; fold that in rather than inventing patterns, and weigh each addition against the cost of a false positive, which teaches users the scan cannot be trusted.

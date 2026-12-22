# The candidate scan

## What & why

A user who registers a folder does not know every secret file in it. A secret file that is missed stays readable. A file that is proposed wrongly teaches the user to distrust the scan.

This plan holds which directories are skipped and how a name is classified. [scan-shape.md](../desktop/ui/repo-layer/scan-shape.md) holds both walks and the shape of their results.

## Approach

### Which directories are skipped

The scan skips the directories of version control, dependencies, virtual environments and build output. These are `.git`, `node_modules`, `vendor`, `.venv`, `venv`, `__pycache__`, `target`, `dist`, `build`, `.next`, `.nuxt` and `.svelte-kit`. A directory is matched by its own exact name at any depth. Everything else is walked, whatever the ignore rules of the repository say. [MEMORY.md](MEMORY.md) holds why, and why the pruning is a filter on the walk.

### How a name is classified

A name is classified without regard to case and without opening the file. The scan only proposes, so every candidate carries a confidence level.

- **Secret** is the only level that is preselected.
    - The env-file forms are `.env`, `.env.<anything>`, `<anything>.env` and `.envrc`. Each is a secret unless it is a template or ambiguous.
    - The credential files are `credentials.json`, `master.key`, `.npmrc`, `.netrc`, `.pypirc`, `.htpasswd`, `kubeconfig` and `terraform.tfvars`.
    - A service-account key is a `.json` file whose name starts with `service-account`.
    - A private SSH key is a name that starts with `id_rsa` or `id_ed25519` and does not end in `.pub`.
    - The key, certificate and Terraform-state extensions are `.pem`, `.key`, `.p12`, `.pfx` and `.tfstate`.
- **Template** is an env-file form that is conventionally committed. Its name ends in `.example`, `.sample`, `.template`, `.dist`, `.defaults` or `.tpl`, or holds `.example.` or `.sample.` inside it. It is returned rather than hidden, so the user can see that the scan understood it.
- **Ambiguous** is a form that some projects commit and others do not, which is `.env.development`, `.env.test` and `.envrc`.

A public SSH key is never proposed, because it holds no secret. A verdict carries a reason only where the reason says more than the name does. So an env file classified as secret carries none, and every other verdict carries one.

### Which names are editable

The same name rules decide which files the application may edit. That is every env-file form except `.envrc`, for the reason in [the desktop memory](../desktop/MEMORY.md).

## Steps

- [x] Implement the candidate scan with a confidence level per candidate.
- [x] Decide which names are editable from the same name rules.
- [x] Test the scan on a realistic repository whose gitignore hides every real secret.

## Open threads

- The candidate names cover env files, common credential and key names, and committed templates. A published filename ruleset exists and could broaden them. It is preferred over invented patterns, and each added name is weighed against the false positives it brings.

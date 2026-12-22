#!/usr/bin/env bash
set -euo pipefail

root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
marker="seal-pre-commit-hook"
source="$root/scripts/hooks/pre-commit"
hooks="$(cd "$root" && git rev-parse --path-format=absolute --git-path hooks)"
target="$hooks/pre-commit"

if [ -e "$target" ] && ! grep -qF "$marker" "$target"; then
  echo "seal: a different pre-commit hook already exists at $target. Merge the two by hand, then run this again." >&2
  exit 1
fi

mkdir -p "$hooks"
cp "$source" "$target"
chmod +x "$target"
echo "seal: installed the pre-commit hook at $target" >&2

#!/usr/bin/env bash
set -euo pipefail

# Back up every config file into a dated folder.
target="backups/$(date +%Y-%m-%d)"
mkdir -p "$target"

for file in ./config/*.yaml; do
  if [[ -f "$file" ]]; then
    cp "$file" "$target/"
    echo "copied ${file##*/}"
  fi
done

#!/usr/bin/env bash
# Memeriksa tautan relatif di berkas Markdown (template dilewati karena berisi contoh placeholder).
set -euo pipefail
cd "$(git rev-parse --show-toplevel)"
fail=0
while IFS= read -r -d '' file; do
  dir=$(dirname "$file")
  while IFS= read -r link; do
    target=${link%%#*}
    [[ -z "$target" ]] && continue
    if [[ ! -e "$dir/$target" ]]; then
      echo "RUSAK: $file -> $link"
      fail=1
    fi
  done < <(grep -oE '\]\(([^)#:][^)]*)\)' "$file" | sed -E 's/^\]\((.*)\)$/\1/' | grep -vE '^(https?|mailto):' || true)
done < <(git ls-files -z '*.md' ':!docs/templates/*')
exit $fail

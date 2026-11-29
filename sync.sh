#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd -P)"

TARGETS=(
  "$HOME/.agents/skills"
  "$HOME/.claude/skills"
  "$HOME/.codex/skills"
  "$HOME/.config/opencode/skills"
  "$HOME/.cursor/skills"
  "$HOME/.gemini/config/skills"
  "$HOME/.gemini/skills"
)

DRY_RUN=0
case "${1:-}" in
  "") ;;
  -n|--dry-run) DRY_RUN=1 ;;
  -h|--help)
    printf 'Usage: %s [--dry-run]\n' "$(basename "$0")"
    printf 'Symlinks every skill in %s (dirs containing SKILL.md) to all agent skill directories\n' "$SCRIPT_DIR"
    printf 'and removes stale symlinks pointing into %s.\n' "$SCRIPT_DIR"
    exit 0
    ;;
  *)
    printf 'Unknown option: %s\n' "$1" >&2
    exit 2
    ;;
esac

skills=()
for entry in "$SCRIPT_DIR"/*; do
  [ -d "$entry" ] || continue
  [ -f "$entry/SKILL.md" ] || continue
  skills+=("$(basename "$entry")")
done

linked=0
updated=0
pruned=0
skipped=0

for target in "${TARGETS[@]}"; do
  if [ "$DRY_RUN" -eq 0 ]; then
    mkdir -p "$target"
  fi

  for name in ${skills[@]+"${skills[@]}"}; do
    src="$SCRIPT_DIR/$name"
    dest="$target/$name"

    if [ -L "$dest" ]; then
      current="$(readlink "$dest")"
      if [ "$current" = "$src" ]; then
        continue
      fi
      printf 'update  %s -> %s (was %s)\n' "$dest" "$src" "$current"
      if [ "$DRY_RUN" -eq 0 ]; then
        ln -sfn "$src" "$dest"
      fi
      updated=$((updated + 1))
    elif [ -e "$dest" ]; then
      printf 'skip    %s (exists and is not a symlink)\n' "$dest" >&2
      skipped=$((skipped + 1))
    else
      printf 'link    %s -> %s\n' "$dest" "$src"
      if [ "$DRY_RUN" -eq 0 ]; then
        ln -s "$src" "$dest"
      fi
      linked=$((linked + 1))
    fi
  done

  [ -d "$target" ] || continue
  for dest in "$target"/*; do
    [ -L "$dest" ] || continue
    current="$(readlink "$dest")"
    case "$current" in
      "$SCRIPT_DIR"/*)
        if [ ! -f "$current/SKILL.md" ]; then
          printf 'prune   %s -> %s\n' "$dest" "$current"
          if [ "$DRY_RUN" -eq 0 ]; then
            rm "$dest"
          fi
          pruned=$((pruned + 1))
        fi
        ;;
    esac
  done
done

prefix=""
if [ "$DRY_RUN" -eq 1 ]; then
  prefix="[dry-run] "
fi
printf '%s%d skills across %d targets: %d linked, %d updated, %d pruned, %d skipped\n' \
  "$prefix" "${#skills[@]}" "${#TARGETS[@]}" "$linked" "$updated" "$pruned" "$skipped"

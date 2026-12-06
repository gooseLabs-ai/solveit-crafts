#!/bin/bash
set -euo pipefail
replace=false
target=$HOME
src_dir=
release_url=${CRAFT_RELEASE_URL:-https://github.com/gooseLabs-ai/solveit-crafts/releases/latest/download/craft-dist.tar.gz}
while (($#)); do
  case "$1" in
    --replace) replace=true; shift ;;
    --dest) [[ $# -ge 2 && -n "$2" ]] || { echo "--dest requires a directory" >&2; exit 2; }; target=$2; shift 2 ;;
    --from) [[ $# -ge 2 && -n "$2" ]] || { echo "--from requires a directory" >&2; exit 2; }; src_dir=$2; shift 2 ;;
    --url)  [[ $# -ge 2 && -n "$2" ]] || { echo "--url requires a URL" >&2; exit 2; }; release_url=$2; shift 2 ;;
    --help|-h)
      echo "Usage: bash setup.sh [--replace] [--dest DIR] [--from DIR] [--url URL]"
      echo "Default: download the latest GitHub Release bundle; preserve local files under numbered names."
      echo "--replace: back up different installed files, then activate the new versions."
      echo "--dest DIR: install into DIR instead of HOME (normally /app/data)."
      echo "--from DIR: install from a local staged dist directory instead of downloading."
      echo "--url URL: override the release tarball URL."
      exit 0 ;;
    *) echo "Unknown option: $1 (use --help)" >&2; exit 2 ;;
  esac
done
target=$(realpath -m "$target" 2>/dev/null || { mkdir -p "$target" && cd "$target" && pwd -P; })
tmp_dir=
trap '[[ -n "$tmp_dir" ]] && rm -rf "$tmp_dir"' EXIT
if [[ -n "$src_dir" ]]; then
  src_dir=$(realpath "$src_dir")
else
  tmp_dir=$(mktemp -d)
  echo "Downloading CRAFT assets from $release_url..."
  curl -fsSL "$release_url" | tar -xz -C "$tmp_dir"
  src_dir=$tmp_dir
fi
[[ "$target" != "$src_dir" ]] || { echo "Destination must not be the source directory." >&2; exit 2; }
cd "$src_dir"
for req in CRAFT.css CRAFT.js; do
  [[ ! -L "$req" && -f "$req" ]] || { echo "$src_dir/$req is missing or not a regular file. Stopping." >&2; exit 1; }
done
files=()
while IFS= read -r rel; do files+=("${rel#./}"); done < <(find . -type f | sort)
backup_dir=
for rel in "${files[@]}"; do
  [[ ! -L "$rel" && -f "$rel" ]] || { echo "$src_dir/$rel is not a regular file. Stopping." >&2; exit 1; }
  dest=$target/$rel
  [[ ! -d "$dest" ]] || { echo "$dest is a directory. Stopping." >&2; exit 1; }
  mkdir -p "$(dirname "$dest")"
  if [[ -e "$dest" ]] && cmp -s "$rel" "$dest"; then echo "$dest already matches the release version"; continue; fi
  if [[ ! -e "$dest" && ! -L "$dest" ]]; then cp "$rel" "$dest"; echo "Copied $rel to $dest"; continue; fi
  if $replace; then
    if [[ -z "$backup_dir" ]]; then
      mkdir -p "$target/.craft-backups"
      backup_dir=$(mktemp -d "$target/.craft-backups/install-XXXXXXXX")
    fi
    mkdir -p "$(dirname "$backup_dir/$rel")"
    cp -Pp "$dest" "$backup_dir/$rel"
    rm -f "$dest" && cp "$rel" "$dest"
    echo "Updated $dest (previous copy: $backup_dir/$rel)"
    continue
  fi
  name=${rel##*/}
  if [[ "$name" == *.* ]]; then base=${rel%.*}; ext=.${rel##*.}; else base=$rel; ext=; fi
  n=0; out=$dest
  while [[ -e "$out" || -L "$out" ]]; do
    if [[ -f "$out" ]] && cmp -s "$rel" "$out"; then break; fi
    n=$((n+1)); out=$target/$base-$n$ext
  done
  if [[ -e "$out" ]]; then echo "$out already matches the release version"; continue; fi
  cp "$rel" "$out"
  echo "Preserved $dest; copied the release version to $out. Merge manually or use --replace."
done
[[ -n "$backup_dir" ]] && echo "Backups kept in $backup_dir"
legacy=()
for old in quercus-treeview.css quercus-treeview.js hotkey_manager.js hotkey_builtins.js vscode-icons; do
  [[ -e "$target/$old" || -L "$target/$old" ]] && legacy+=("$old")
done
((${#legacy[@]})) && echo "Note: old root-level copies remain in $target (now served from $target/.craft-assets/): ${legacy[*]}"
echo "Reload the page to apply CSS/JS. Existing pages keep their currently loaded code."

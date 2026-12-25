#!/usr/bin/env bash
# Run in a clean build directory. No privilege or API key required.
set -euo pipefail
cd "$(dirname "$0")/.."
set -- .
for dir in "$@"; do
  test -s "$dir/package-lock.json"
  (cd "$dir" && npm audit --package-lock-only --include=dev --ignore-scripts --audit-level=high)
done
umask 077
tmp=$(mktemp -d)
trap 'rm -rf -- "$tmp"' EXIT
case "$(uname -s)-$(uname -m)" in
  Darwin-arm64) platform=darwin_arm64; hash=b40ab0ae55c505963e365f271a8d3846efbc170aa17f2607f13df610a9aeb6a5 ;;
  Darwin-x86_64) platform=darwin_x64; hash=dfe101a4db2255fc85120ac7f3d25e4342c3c20cf749f2c20a18081af1952709 ;;
  Linux-x86_64) platform=linux_x64; hash=551f6fc83ea457d62a0d98237cbad105af8d557003051f41f3e7ca7b3f2470eb ;;
  Linux-aarch64) platform=linux_arm64; hash=e4a487ee7ccd7d3a7f7ec08657610aa3606637dab924210b3aee62570fb4b080 ;;
  *) echo 'Unsupported scanner platform' >&2; exit 1 ;;
esac
curl --proto '=https' --proto-redir '=https' -fsSL --max-time 90 --retry 2 \
  "https://github.com/gitleaks/gitleaks/releases/download/v8.30.1/gitleaks_8.30.1_${platform}.tar.gz" -o "$tmp/archive"
if command -v sha256sum >/dev/null; then
  actual=$(sha256sum < "$tmp/archive")
else
  actual=$(shasum -a 256 < "$tmp/archive")
fi
[[ ${actual%% *} == "$hash" ]] || { echo 'Invalid scanner checksum' >&2; exit 1; }
tar -xzf "$tmp/archive" -C "$tmp" gitleaks
# Include dotfiles. Keep installed packages and local build caches out of the source scan.
mkdir "$tmp/source"
tar --exclude=.git --exclude=node_modules --exclude=.next --exclude=.expo --exclude=.vercel \
  --exclude=dist --exclude=coverage -cf - . | tar -xf - -C "$tmp/source"
(cd "$tmp/source" && "$tmp/gitleaks" dir --redact=100 --ignore-gitleaks-allow --no-banner .)

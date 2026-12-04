#!/usr/bin/env bash
# Download General Sans from Fontshare into public/fonts/general-sans.
set -euo pipefail
DEST="$(cd "$(dirname "$0")/.." && pwd)/public/fonts/general-sans"
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT
curl -fsSL -o "$TMP/font.zip" https://api.fontshare.com/v2/fonts/download/general-sans
for style in Regular Italic Medium Semibold; do
  unzip -joq "$TMP/font.zip" "*/WEB/fonts/GeneralSans-$style.woff2" -d "$DEST"
done
echo "General Sans installed in $DEST"

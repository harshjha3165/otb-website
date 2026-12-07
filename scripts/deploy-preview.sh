#!/usr/bin/env bash
# Build a static copy of the site and publish it to the gh-pages branch.
# With PAGES_DOMAIN set (npm run deploy publishes to otbhouse.in), the site is
# served from that domain and search engines may list it. Without it, the
# site is served at <user>.github.io/<repo> and asks not to be listed.
# Builds in a temporary folder, so a running dev server is not disturbed.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
DOMAIN="${PAGES_DOMAIN:-}"
REMOTE="$(git -C "$ROOT" remote get-url origin)"

# A custom domain serves from "/"; the github.io address serves from "/<repo>".
BASE=""
if [ -z "$DOMAIN" ]; then BASE="/$(basename "$REMOTE" .git)"; fi

WORK="$(mktemp -d)"
trap 'rm -rf "$WORK"' EXIT
rsync -a --exclude node_modules --exclude .next --exclude .git \
  --exclude _originals --exclude '*.pdf' --exclude .DS_Store \
  --exclude public/images/photos/README.md "$ROOT/" "$WORK/src/"
ln -s "$ROOT/node_modules" "$WORK/src/node_modules"
# Only the real domain is listed by search engines; the github.io copy asks
# not to be, so Google never shows two versions of the site.
PREVIEW="true"
if [ -n "$DOMAIN" ]; then PREVIEW="false"; fi
(cd "$WORK/src" && GITHUB_PAGES=true PAGES_BASE_PATH="$BASE" SITE_PREVIEW="$PREVIEW" npm run build)

OUT="$WORK/src/out"
touch "$OUT/.nojekyll"
if [ -n "$DOMAIN" ]; then echo "$DOMAIN" > "$OUT/CNAME"; fi

git -C "$OUT" init -q -b gh-pages
git -C "$OUT" add -A
git -C "$OUT" -c user.name="$(git -C "$ROOT" config user.name)" \
  -c user.email="$(git -C "$ROOT" config user.email)" commit -qm "Publish preview"
# Reuse the project's credential helper for the push.
HELPER="$(git -C "$ROOT" config --local --get-all credential.helper | tail -1 || true)"
git -C "$OUT" -c credential.helper= -c credential.helper="$HELPER" push -qf "$REMOTE" gh-pages
echo "Published. GitHub usually updates the page within a few minutes."

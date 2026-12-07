#!/usr/bin/env bash
# Publish dist/ to the gh-pages branch. Usage: ./deploy.sh "message"
set -e
cd "$(dirname "$0")"
MSG="${1:-Deploy}"
TMP="$(mktemp -d)"
cp -r dist/. "$TMP/"
cd "$TMP"
git init -q -b gh-pages
git config user.name "Brandon Cross"
git config user.email "16179623+Vetah@users.noreply.github.com"
git add -A
git commit -q -m "$MSG"
git push -q -f https://github.com/Vetah/teamnotes-demo.git gh-pages
echo "pushed gh-pages: $MSG"

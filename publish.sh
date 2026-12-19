#!/bin/sh
# Génère le site et le publie sur la branche gh-pages
set -e
cd "$(dirname "$0")"
node build.mjs
touch site/.nojekyll
export GIT_INDEX_FILE="$PWD/.git/pages-index"
rm -f "$GIT_INDEX_FILE"
git --work-tree=site add -A -f .
tree=$(git write-tree)
rm -f "$GIT_INDEX_FILE"; unset GIT_INDEX_FILE
git update-ref refs/heads/gh-pages "$(git commit-tree "$tree" -p gh-pages -m "Publish site")"
git push -q origin gh-pages

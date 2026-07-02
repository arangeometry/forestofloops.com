#!/bin/sh
# One-command dev-cycle sync: stage, commit, push to main.
# Vercel's GitHub integration (once linked) auto-deploys every push to main.
set -e
cd "$(dirname "$0")"

if [ -z "$(git status --porcelain)" ]; then
  echo "Nothing to sync — working tree is clean."
  exit 0
fi

MSG="${1:-chore: sync $(date '+%Y-%m-%d %H:%M:%S')}"

git add -A
git commit -m "$MSG"
git push origin main

echo "Pushed to main: $MSG"

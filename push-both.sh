#!/usr/bin/env bash
# One-time setup so `git push` sends to both repos at once.
# Usage: ./push-both.sh <personal-repo-url> <org-repo-url>
set -e
P="$1"; O="$2"
[ -z "$P" ] || [ -z "$O" ] && { echo "Usage: ./push-both.sh <personal-url> <org-url>"; exit 1; }
git rev-parse --git-dir >/dev/null 2>&1 || git init -b main
git remote remove origin 2>/dev/null || true
git remote add origin "$P"
git remote set-url --add --push origin "$P"
git remote set-url --add --push origin "$O"
git remote -v
echo "Done. Now: git checkout -b v1 && git add . && git commit -m 'Portfolio v1' && git push -u origin v1"

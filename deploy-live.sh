#!/usr/bin/env bash
# Put the tested website live: Hostinger deploys the "live" branch automatically on every push.
# Only run this after the owner says "deploy".
#
#   ./deploy-live.sh
#
# What it does:
#   1. Refuses to run unless you're on main, everything is committed and main matches GitHub.
#   2. Rebuilds deploy/ and checks the build matches what's committed.
#   3. Runs every test; stops on any failure.
#   4. Makes the "live" branch from the deploy/ folder and pushes it. Hostinger then builds and restarts the site.
set -euo pipefail
cd "$(dirname "$0")"

[ "$(git rev-parse --abbrev-ref HEAD)" = "main" ] || { echo "Switch to main first."; exit 1; }
[ -z "$(git status --porcelain)" ] || { echo "Commit or discard your changes first."; git status --short; exit 1; }
git fetch -q origin main
[ "$(git rev-parse HEAD)" = "$(git rev-parse origin/main)" ] || { echo "main isn't the same as GitHub. Pull and push first."; exit 1; }

python3 build.py >/dev/null
[ -z "$(git status --porcelain)" ] || { echo "The build changed files. Commit the rebuilt deploy/ folder, push, and run this again."; git status --short; exit 1; }

failed=0
for t in tests/*.test.mjs; do
  if ! out=$(node "$t" 2>&1) || grep -q '^FAIL' <<<"$out"; then echo "FAILED: $t"; grep '^FAIL' <<<"$out" || echo "$out" | tail -5; failed=1; fi
done
[ "$failed" = 0 ] || { echo "Tests failed. Nothing was deployed."; exit 1; }
echo "All tests passed."

git subtree split --prefix=deploy -b live-new >/dev/null 2>&1
git branch -f live live-new >/dev/null && git branch -D live-new >/dev/null
[ "$(git rev-parse 'live^{tree}')" = "$(git rev-parse 'HEAD:deploy')" ] || { echo "The live branch doesn't match deploy/. Nothing was deployed."; exit 1; }
for i in 1 2 3 4; do git push -q origin live && break; sleep $((2**i)); done
echo "Pushed live at $(git rev-parse --short live) (from main $(git rev-parse --short HEAD)). Hostinger is building it now."

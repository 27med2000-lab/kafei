#!/usr/bin/env bash
# Builds the FilmCraft CLI (github.com/storytold/filmcraft, MIT/Apache-2.0) in this folder.
# Free, about 20-30 min on 4 cores. The source and build are not committed (too big).
set -euo pipefail
cd "$(dirname "$0")"
if [ ! -d filmcraft ]; then
  git clone --depth 1 https://github.com/storytold/filmcraft filmcraft
fi
cd filmcraft
cargo build --release --locked -p filmcraft-cli
./target/release/filmcraft-cli --version

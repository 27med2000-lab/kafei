# Helper tooling for installed video skills

Copied 2026-12-12 so the skills in `.claude/skills/` that call helper scripts can find them.
- `herk-edit-kit/` (MIT, github.com/nateherkai/herk-edit-kit): `scripts/` used by cut-silences, cut-mistakes, short-form-edit, edit-video and others. Those skills say `scripts/...`; read it as `tools/herk-edit-kit/scripts/...`. Some need `npm install` and an ElevenLabs key for transcription.
- `openmontage/` (AGPL-3.0, github.com/openmontageinc/openmontage): `tools/*.py` used by its skills (ltx2, music_gen, flux2, tts...). Read `tools/...` as `tools/openmontage/tools/...`. Many need API keys or a GPU.
Not on the website: build.py copies only named files.

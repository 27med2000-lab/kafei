---
name: filmcraft
description: Edit video with FilmCraft, an open-source non-linear editor (storytold/filmcraft, MIT/Apache) driven from its CLI - timelines, cuts, trims, transitions, colour grading (Lumetri-style presets, curves, wheels, LUTs, colour match), audio mixing and keyframes, captions, titles, multicam, and exports (H.264/HEVC/ProRes/etc.). Use when the owner asks for FilmCraft, wants an editable project file (.fcproj) instead of a one-off render, or needs a proper colour grade or NLE-style edit beyond ffmpeg/HyperFrames.
---

# FilmCraft (CLI)

## Install (once per session, free)
The binary is not committed and the container is temporary. Check, then build if missing (~11 min on 4 cores):
```bash
FC=/home/user/kafei/tools/video-skills/filmcraft/target/release/filmcraft-cli
[ -x "$FC" ] || bash /home/user/kafei/tools/video-skills/install-filmcraft.sh   # run in the background
$FC --version
```

## How it works
- Everything is a command with an id and JSON params (794 of them). Find them with `$FC commands <filter>` and `$FC describe <id>`.
- Headless sessions do not remember anything between calls: put the steps in a `.jsonl` script (one `{"id":..,"params":..}` per line, `#` comments ok) and run it with `--project p.fcproj --save` (or `--save-as` for a new file). Separate `exec` calls do not share selection.
- Clip ids are NOT stable between projects (one imported file gave clips [6,7] in one project and [7,8] in another): always read them from the `newSequenceFromClip` / `timeline.place` result. `lumetri.applyPreset` needs the video clip id (the first of the pair).
- Read the ids each step returns (items, clips, sequence, transition) and use them in the next script. `$FC --project p.fcproj inspect sequence` shows the timeline as JSON.
- Time: most params take `seconds`, `frame` or `timecode`; raw ticks are 254016000000 per second.

## Recipe that works (tested 2026-12-17)
```jsonl
{"id":"file.newProject","params":{"name":"my-edit","force":true}}
{"id":"file.import","params":{"paths":["/abs/a.mp4","/abs/b.mp4"]}}          # -> items [1,2]
{"id":"file.newSequenceFromClip","params":{"items":[1]}}                        # -> clips [7,8] (video, audio), sequence 5
{"id":"timeline.place","params":{"item":2,"track":"V1","seconds":12.8,"sourceIn":{"seconds":0.5},"duration":{"seconds":6}}}  # -> clips [10,11]
```
Then, on the saved project:
```jsonl
{"id":"sequence.applyVideoTransition","params":{"clip":10,"effect":"cross_dissolve","frames":20,"edge":"in","align":"center"}}
{"id":"sequence.applyAudioTransition","params":{"clip":11,"effect":"constant_power","frames":20,"edge":"in"}}
{"id":"lumetri.applyPreset","params":{"name":"Golden Dusk","clips":[7,10]}}
```
```bash
$FC --save-as /path/edit.fcproj run step1.jsonl
$FC --project /path/edit.fcproj --save run step2.jsonl
$FC --project /path/edit.fcproj export out.mp4 --format h264 [--preset "High Quality 1080p HD"] [--start 0 --end 30] [--no-audio]
$FC --project /path/edit.fcproj render --seconds 5 --out frame.png      # check a frame before exporting
```
- Colour presets: `$FC exec lumetri.presets` (folders Cinematic, Film Emulation, Monochrome, Technical). Other grade tools: `lumetri.setLook` (LUT), `lumetri.applyMatch`, `effects.setParam` with effect `lumetri` (e.g. `curve_luma`).
- Export presets: `$FC export --list-presets [query]`. Export speed here: about 15 fps at 720p on CPU.
- Keyframes: `effects.setParam ... "keyframe":true,"time":...` and `effects.addKeyframe`.

## Kafei rules still apply
Keep the owner's taste (linear story, smooth moves, no shake/flashes), render AI footage at its own frame rate, check frames before showing anything, log steps in the project's `prompts.md`, and never post. Keep big exports (>100 MB) out of git and send them in chat.

## MCP (optional)
`$FC mcp --headless` is an MCP server on stdio. It is not registered in `.mcp.json` because the binary is rebuilt each session; the CLI above does the same work.
Docs: `tools/video-skills/filmcraft/docs/agents.md`, `docs/control-protocol.md`.

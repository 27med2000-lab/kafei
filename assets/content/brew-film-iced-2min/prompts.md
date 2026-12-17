# 2-minute iced brew film (2026-12-16): owner's 8 vertical clips, no text, free

No new instructions came with these clips, so they got the same treatment as `brew-film-2min/`: no text, smooth dissolves, exactly 2:00, 4K, one version with the original audio and one without.
All 8 clips are vertical (rotation -90), so the output is vertical 4K (2160x3840). IMG_9134 and 9136 are true 4K; the other six are 720x1280 and upscaled.

Story (shooting order): 9127 Peachy Pop beans on the scale | 9130 hand grinder | 9133 kettle set | 9134 ice spheres into the server | 9136 grounds into the dripper | 9137 pour + bloom | 9139 drawdown, side view | 9140 pour over the ice in the glass.
Trims (`make.py`): 9127 0.2-19.5, 9130 4.5-29, 9133 1-10, 9134 0.5-9.7, 9136 3-12, 9137 0-30, 9139 0-12, 9140 0-12.6; 0.8 s dissolves; fade in 0.6 s, out 1.2 s; 24 fps, H.264 CRF 18.
Audio version: same chain as brew-film-2min (crossfades, highpass 70 Hz, dynaudnorm max +15.6 dB, loudnorm -16 LUFS).
Outputs (over GitHub's 100 MB limit, so NOT in git; sent to the owner in chat): `final/iced-brew-film-2min-original-audio-4k-vertical.mp4`, `final/iced-brew-film-2min-no-audio-4k-vertical.mp4`. Cost $0.

## 30-second Reel (2026-12-17): free
Owner asked for the Reel cut. Same style as the film: no text, dissolves (0.5 s), vertical 4K 2160x3840, 24 fps, original-audio and no-audio versions. No fade-in so frame 0 already shows the hook; 1 s fade-out.
7 shots (`make-reel.py`): 9127 7.6-11.6 (bag tips, beans fall on the scale) | 9130 6-10 (beans into the grinder) | 9134 2.3-7.3 (ice spheres into the server) | 9136 4.5-8.5 (grounds into the dripper) | 9137 2-7 (pour + bloom) | 9139 1.5-5.5 (pour, side) | 9140 0.5-7.5 (pour over ice, ends on the glass). Kettle clip left out to keep it tight.
Outputs (about 80 MB each, kept out of git, sent in chat): `final/iced-brew-reel-30s-original-audio-4k.mp4` (-17.3 LUFS), `final/iced-brew-reel-30s-no-audio-4k.mp4`.

## Reel colour grade in FilmCraft (2026-12-17): free
Owner: "Grade the Reel". Imported the finished `final/iced-brew-reel-30s-original-audio-4k.mp4` into FilmCraft as one clip and tried presets on 3 frames (2 s, 14 s, 28 s): comparison in `grade-looks-compare.jpg`.
Chosen: **Warm Negative** (warm print stock, gentle roll-off): coffee and wood warmer, white filter and bag stay clean, shadows soft. Golden Dusk tinted the whites yellow; Hard Sun crushed the shadows; Faded Print looked washed out.
Project: `iced-reel-grade-warm-negative.fcproj` (points at the absolute path of the ungraded Reel). Export: H.264 4K, quality 90 -> `final/iced-brew-reel-30s-graded-original-audio-4k.mp4`, silent copy `final/iced-brew-reel-30s-graded-no-audio-4k.mp4` (kept out of git, sent in chat). Done: 30 s, 2160x3840, 24 fps, ~20 Mbps, -16.9 LUFS; FilmCraft export took about 8 min. Before/after: `grade-before-after.jpg`.

## 2-minute film colour grade in FilmCraft (2026-12-17): free
Owner: "Grade the film too". Same look as the Reel (Warm Negative) on `final/iced-brew-film-2min-original-audio-4k-vertical.mp4`. Project `iced-film-grade-warm-negative.fcproj`. Export H.264 4K quality 90 -> `final/iced-brew-film-2min-graded-original-audio-4k-vertical.mp4` + silent copy `...-graded-no-audio-4k-vertical.mp4` (kept out of git, sent in chat).
Done: 120.0 s, 2160x3840, about 300 MB each, -16.6 LUFS. Before/after: `film-grade-before-after.jpg`.

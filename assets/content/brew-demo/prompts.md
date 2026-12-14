# Brew demo Reel (2026-12-14): demo of what Kafei Editor can do, free

Source: owner's DJI clip `DJI_20261123_163238_013` (compressed upload, 512x910, 30 fps, 69 s, top-down pour-over on a scale; room-noise audio only). Not committed; ask the owner for the original for a sharp 1080p version.

Edit (HyperFrames, project `edit/`, footage cuts in `edit/assets/media/` are not committed; rebuild with the ffmpeg line below):
- 6 linear segments, hard cuts, 18.5 s, 1080x1920, 30 fps:
  s1 src 0.5-3.0 (empty filter, scale 0) | s2 10.2-12.7 (20 g on scale) | s3 18.5-23.5 at 2x (push in on grounds) | s4 44.5-47.0 (spout in, first water at 46.5 = 9.5 s in the edit) | s5 48-55 at 2x (bloom, steam) | s6 60.5-65.5 at 2x (steam over the bed) | end card 15-18.5 (dissolves over s6).
- ffmpeg per segment: `-ss A -t B -an -vf "setpts=PTS/SPEED,scale=1080:1920:flags=lanczos,unsharp=5:5:0.6,eq=contrast=1.06:saturation=1.05:gamma=0.97,colorbalance=rs=0.03:bs=-0.04:rm=0.03:bm=-0.03,fps=30" -crf 14` (upscale + slight warm grade), plus the shared grain/vignette from edit-v3.
- Text (EN/AR): "Watch it bloom." / "شوف القهوة كيف تتفتّح"; "20 g of coffee" / "٢٠ غرام قهوة"; "Slow, steady pour" / "صبّة هادئة وثابتة"; "Let it breathe." / "خلّها تتنفّس". End card: Kafei logo, "Coming soon" / "قريباً", @kafei_kw (same as Porodo v7).
- Sound (CC0, no credit needed): "Pouring Water" by edsward on the first water (9.5 s), "drip coffee" by keweldog under the steam + end card. No music.
- Output: `final/brew-demo-9x16.mp4`. Check passed (reels safe zone). Cost $0.

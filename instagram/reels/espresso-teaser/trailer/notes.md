# Espresso teaser: trailer version (in the style of the owner's CapCut "Coming soon" reference)

File: kafei-espresso-trailer.mp4 (15.97 s, 1080x1920). Made here, no credits used. Sounds: earshot (free for commercial use, no credit).

| Time | Picture | Sound |
|---|---|---|
| 0-2.2 s | cinema bars open from a slit, revealing the pour | riser starts building |
| 0-3.8 s | slow push-in on the pour | riser keeps building |
| 3.95 s | zoom punch + warm light-leak flash into the needle-tool shot | deep boom hit |
| 6.65 s | punch + flash into the button shot | whoosh |
| 8.48-8.87 s | the four LEDs light up | four soft ticks, one per LED |
| 9.3 s | punch + flash into the espresso shot | whoosh |
| 11.9 s | punch + flash into the end card | whoosh + short riser |
| 12.55 s | Kafei logo reads | title slam + long low boom tail to the end |
Whole film: slow push-in on every shot, light film grain, soft vignette.
Level: peaks -1.5 dBFS, about -19.5 LUFS integrated (sparse trailer sound: loud hits, quiet in between).
Rebuild: python3 grade.py ../kafei-espresso-teaser-silent.mp4 video.mp4, then python3 mix_trailer.py sfx out.wav and mux.

## Version with foley: kafei-espresso-trailer-foley.mp4
Same picture and trailer sounds, plus the real actions (earshot sounds, reused from the first espresso edit):
| Time | Foley |
|---|---|
| 0.3-3.8 s | hot water pouring into the tank: a real gentle pour (Pixabay), kept low under the riser |
| 4.1-6.5 s | needle tool: no sound, on purpose (owner's choice) |
| 6.95 s | the power-button click |
| 8.0-9.9 s | the machine starting: a real espresso machine turn-on (Pixabay), its start landing on the first LED (8.48 s) |
| 9.4-11.35 s | espresso pouring: a real espresso-machine extraction (Pixabay) |
| 11.35, 11.62 s | the last two drops |
Rebuild the sound: python3 mix_full.py sfx ../sfx sfx-pixabay out.wav [pour gain dB, default 8] (sources in sfx-pixabay/CREDITS.md)

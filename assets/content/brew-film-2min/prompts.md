# 2-minute brew film (2026-12-16): owner's 7 clips, no text, free

Owner asked: no text, smooth transitions, exactly 2 minutes, one version with the original audio and one without, all in 4K.

Source (owner uploads, not committed): IMG_9141 (beans on scale), 9142 (hand grinder), 9143 (grounds into V60 + stir), 9144 (pour), 9145 (drawdown, 4K), 9147 (pour into cup), 9148 (cup close-up, 4K). 9141-9147 except 9145 are 1280x720, so they are upscaled to 4K (softer than the two true 4K clips).

Edit (`make.py`, ffmpeg): clips in shooting order, trims 9141 0.95-12.85 / 9142 0.5-35.5 / 9143 0-16 / 9144 0-30.85 / 9145 0-9.85 / 9147 0-18.85 / 9148 0-2.55; 0.8 s dissolves between every clip; fade in 0.6 s, fade out 1.2 s; 3840x2160, 24 fps, H.264 CRF 18.
Audio version: original sound, 0.8 s crossfades at each cut, highpass 70 Hz, dynaudnorm (max +15.6 dB so quiet clips are not all hiss), loudnorm -16 LUFS.
Outputs (about 230 MB each, over GitHub's 100 MB limit, so NOT in git; sent to the owner in chat; rebuild with `python3 make.py <out> video` then mux `audio`): `final/brew-film-2min-original-audio-4k.mp4`, `final/brew-film-2min-no-audio-4k.mp4`. Cost $0.

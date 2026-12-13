# Porodo ice sphere maker: promo video (Kling)

Status 2026-12-12: prompts written, nothing generated yet. Tool: Kling (owner's choice). Reference photo: `refs/1-kitchen.png` (shots 1-3).
Settings: Professional mode, 10 s per shot. For Reels/TikTok crop the reference to 9:16 first (Kling follows the image shape). Edit the 4 clips in CapCut with quick cuts, soft ice-clink sound, Kafei logo end card.

## Shot 1: the reveal (image-to-video, attach refs/1-kitchen.png)
```
Cinematic product commercial, slow dolly-in on the black PORODO ice sphere maker standing on a warm walnut kitchen counter at night. Warm amber practical lights in the soft-focus background, deep shadows, crisp edge light tracing the machine's matte black body. The door is closed. A soft white glow slowly lights the touch panel icons one by one. Shallow depth of field, 50mm lens, smooth motorised camera, premium tech-ad feel, rich contrast, film grain. The machine's shape, logo and icons stay exactly as in the reference image.
```

## Shot 2: making the ice (image-to-video, attach refs/1-kitchen.png)
```
Macro close-up through the clear front window of the PORODO ice sphere maker. Cold white mist swirls inside, frost spreads across the glass, and perfectly clear ice spheres form and gently roll down into the basket, clinking softly. Tiny air bubbles catch the light. Slow motion, cool blue inner glow against the warm amber kitchen outside, slow push-in, 100mm macro lens, ultra-sharp detail, cinematic lighting. The machine design stays exactly as in the reference image.
```

## Shot 3: the door opens (image-to-video, attach refs/1-kitchen.png)
```
Slow-motion medium close-up: a hand pulls the handle and the front door of the PORODO ice sphere maker swings down, revealing a basket full of crystal-clear ice spheres glowing in cold white light. A cold vapour spills out over the walnut counter. The camera slowly cranes down to the spheres, warm amber background bokeh, cinematic contrast, premium commercial look. The machine design stays exactly as in the reference image.
```

## Shot 4: the coffee ending (text-to-video)
```
Extreme slow motion, 1000fps look: a single perfectly clear ice sphere drops from above into a heavy crystal rocks glass of dark iced coffee on a warm walnut counter. A crown splash of coffee rises around it, droplets suspended in the air, the sphere sinking and spinning as cream-coloured ripples spread. Warm amber backlight shining through the coffee, condensation on the glass, dark moody background, 100mm macro lens, locked-off camera, ultra-detailed, luxurious coffee commercial.
```

## Negative prompt (all shots)
```
distorted logo, misspelled text, extra buttons, warped machine, melting plastic, extra hands, extra fingers, cartoon, low quality, blurry, flicker, jitter, watermark
```

## Test 1 (2026-12-12): shot 1 generated on Open Gen AI (MuAPI)
- Model: Kling 3.0 Pro image-to-video, 5 s, no audio, 9:16 (1080x1920). Cost $0.55. File: `drafts/shot1-test-kling3pro-9x16.mp4`.
- Start image: `refs/1-kitchen-9x16.jpg` (kitchen photo widened to 9:16 with soft blurred top and bottom, whole machine kept).
- Fix: the kitchen photo shows the door OPEN, so the prompt below replaces "The door is closed" (use this version for shot 1).
- Review: logo, touch icons, door and vents stayed correct; smooth dolly-in; no warping.
```
Cinematic product commercial, slow smooth dolly-in toward the black PORODO ice sphere maker standing on a warm walnut kitchen counter at night. Its front door is open, showing a basket full of crystal-clear ice spheres glowing in cold white light; a faint cold mist drifts out over the counter. Warm amber practical lights in the soft-focus background, deep shadows, a crisp edge light slowly glides along the machine's matte black body. Shallow depth of field, 50mm lens, premium tech-ad feel, rich contrast, subtle film grain. The machine does not move or change: keep the PORODO logo, the touch panel icons, the door and the shape exactly as in the reference image.
```
Prices on MuAPI (checked 2026-12-12): Kling 3.0 Pro $0.55 per 5 s / $1.10 per 10 s; Kling 2.5 Turbo Pro $0.45 / $0.90.

## Shot 4 (2026-12-12): generated
- Kling 3.0 Pro text-to-video, 5 s, 9:16, no audio, $0.55. File: `drafts/shot4-kling3pro-9x16.mp4`. Prompt as above plus "No text, no logos, no hands."
- Review: good splash and backlight; the glass already holds ice before the sphere lands (minor).

## Owner feedback on shot 1 (2026-12-12)
- "Add the ice tray, it looks like the ice is floating." The real Porodo has a clear plastic basket with a front handle (see `refs/3-studio.webp`). The kitchen start image has no basket, so shots 2-3 are on hold until a new 9:16 kitchen start frame (real Porodo, door closed, basket visible) is made. Proposed: Nano Banana Pro edit, $0.12, awaiting approval.

## New start frame + shots 1-3 attempts (2026-12-12)
- Start frame `refs/start-kitchen-basket-9x16.png`: Nano Banana Pro edit ($0.12) from `refs/3-studio.webp` + `refs/1-kitchen.png`. Real Porodo, door closed, clear basket with front handle visible, 9:16. Logo, ON/OFF, icons, handle, vents checked OK.
- Shots 1 (redo), 2, 3 on Kling 3.0 Pro i2v: failed 3 times with MuAPI "internal error" (PNG, then 1080x1934 JPG, then a short prompt). All refunded, $0 charged. Image URL loads fine, so it looks like a MuAPI/Kling-side problem. Prompts saved in this session; retry later or switch model with owner approval.

## CapCut edit recipe (9:16 Reel, ~15 s)
```
PORODO ICE SPHERE MAKER – 15 s REEL EDIT (CapCut, 9:16, 1080x1920, 30 fps)

CLIPS (import in this order)
1 shot1-v2 (reveal)   2 shot2 (ice in basket, macro)   3 shot3 (door opens)   4 shot4 (sphere into coffee)

TIMELINE
0.0–3.0  Clip 1: use 0.5–3.5 s of the clip. Speed 1x. Text 1 appears at 0.3 s.
3.0–6.0  Clip 2: use 1.0–4.0 s. Speed 1x. Hard cut on a beat.
6.0–9.5  Clip 3: use 0.5–4.0 s. Speed curve "Montage": fast in, slow as the door opens.
9.5–13.5 Clip 4: use 0.3–4.3 s. Speed 1x; at the splash add a 0.15 s white flash (Effects > Basic > Flash, 30%).
13.5–15.5 End card: ink #1D1209 background, Kafei logo centre, Text 3 below. Fade in 0.3 s.
Cuts: hard cuts only, every cut on a music beat. No zoom/spin transitions.

TEXT (keep inside the middle 70% of the screen: nothing in the top 250 px or bottom 400 px)
Text 1 (0.3–2.8 s): EN "Perfect ice spheres. At home."  AR "كرات ثلج مثالية… في البيت"
Text 2 (9.8–13.2 s): EN "Made for your iced coffee."  AR "لقهوتك المثلجة"
Text 3 (end card): EN "Available now at kafeikw.com"  AR "متوفر الآن في كافي"  + [PRICE] if wanted
Font: Bricolage Grotesque (EN), IBM Plex Sans Arabic (AR); import from deploy/fonts. Colour cream #F1E7D9, AR line under EN, 80% EN size.
Animation: "Fade in" 0.3 s in, "Fade out" 0.3 s out. No bounce/typewriter effects.

COLOUR (Adjust, apply to all clips)
Temp +8, Tint +2, Contrast +10, Highlights −10, Shadows −5, Saturation −5. Clip 2 only: Temp −10 so the ice reads cold blue against the warm shots.
Add Filter "Movie > Warm" at 20% on clips 1, 3, 4 for one consistent look.

SOUND
Music: CapCut library, search "luxury minimal" or "chill lounge"; ONLY tracks marked commercial use. Volume 60%, fade out last 1.5 s.
SFX (Audio > Sound effects): "ice clink" on clip 2 at 3.5 s; "door open" / "whoosh soft" at 6.3 s; "ice cubes drop" + "liquid splash" at the clip 4 splash; "cold air" low under clip 3. SFX 80–100%.
Duck music to 35% during the splash (keyframes).

EXPORT
1080p, 30 fps, high bitrate. Check on phone: logo sharp, text readable, no text under the Reels buttons.
```

## Shots 1-3 on Kling 2.5 Turbo Pro (2026-12-12): generated, $1.35
- Start frame `refs/start-kitchen-basket-9x16.png` (sent as 1080x1934 JPG); same prompts as `prompts-json/s1-s3.json` (no generate_audio). Output 1076x1924, 5 s.
- shot1-v2: logo/basket correct, but almost no camera move (reads as a still). Use 2-3 s or add a slow zoom in CapCut.
- shot2: best of the three. Strong push-in, cold mist in the basket, logo and icons sharp.
- shot3: door tilts down and the basket is revealed with cold vapour. Small blurry fake text on the door edge and tray around 2-4 s; door ends fully flat. Usable at speed in the edit.

## Kafei-style background, try 1 (2026-12-12): rejected, $0.12
- `refs/start-kafei-style-9x16.png`: Nano Banana Pro edit from studio photo + basket start frame. Background is on-brand (ink #1D1209 wall, caramel arc glow, walnut, beans, cream cup, pour-over) but the machine changed: fake icon labels, an invented front handle bar, a different drip tray. Do NOT use for video.
- Next: edit only the background of `refs/start-kitchen-basket-9x16.png` (single input image), $0.12, awaiting owner approval.

## Kafei-style background, try 2 + shots (2026-12-12): $0.12 + $1.35
- `refs/start-kafei-style-v2-9x16.png`: Nano Banana Pro edit of ONLY the background of `refs/start-kitchen-basket-9x16.png` (single input). Machine verified identical. Ink wall, caramel arc glow, walnut, cream cup, beans. This is the current look.
- Kling 2.5 Turbo Pro, 5 s each: `drafts/shot1-v3-kafei-9x16.mp4` (slow arc/push-in), `drafts/shot2-v2-kafei-9x16.mp4` (macro push-in, frost; best), `drafts/shot3-v2-kafei-9x16.mp4` (door opens, vapour; the basket tips forward with the door at the end and there are small fake marks on the door edge, so use about the first 3.5 s).
- Shot 4 (`drafts/shot4-kling3pro-9x16.mp4`) already matches: dark background, walnut, warm light.
- Final set for the CapCut edit: shot1-v3, shot2-v2, shot3-v2, shot4.

## Shot 2 fix (2026-12-12): $0.26
- Owner: in shot2-v2 the machine stretched taller during the push-in (from ~1.5 s).
- Fix: start + end frame. End frame `refs/end-shot2-closeup-9x16.jpg` is a free local crop/zoom of `refs/start-kafei-style-v2-9x16.png`, so the proportions are exact.
- Kling 2.1 Pro on MuAPI failed (provider error, refunded). Used Seedance 1.5 Pro i2v with last_image, 1080p, 5 s, $0.26 -> `drafts/shot2-v3-kafei-9x16.mp4` (1088x1888). Window stays wide, no stretching.
- Owner (next): in shot 3 the basket must stay inside while only the door opens.

## Shot 3 fix (2026-12-12): $0.12 + $0.26
- Owner: the basket must stay inside; only the door opens.
- End frame `refs/end-shot3-door-open-9x16.png`: Nano Banana Pro edit of the Kafei start frame + `refs/2-door-open-drink.jpg` (only for how the real door opens). Door tipped ~45 degrees, basket level inside.
- Seedance 1.5 Pro i2v, start + end frame, 1080p, 5 s -> `drafts/shot3-v3-kafei-9x16.mp4`. Basket stays put; vapour rolls out.

## FINAL SET for the edit
shot1-v3-kafei, shot2-v3-kafei, shot3-v3-kafei, shot4-kling3pro (all in `drafts/`).

## Final edit (2026-12-12): HyperFrames, free
- Project `edit/` (index.html + compositions/titles.html + compositions/endcard.html). Clips are copied into `edit/assets/media/` from `drafts/` (shot1-v3, shot2-v3, shot3-v3, shot4); that folder is not committed, so copy them back before re-rendering.
- 17 s, 1080x1920, 30 fps. Cuts: 0-3 shot1, 3-6.4 shot2, 6.4-9.8 shot3, 9.8-13.6 shot4, 13.6-17 end card (Kafei mark + wordmark, "Available now at kafeikw.com" / "متوفر الآن في كفي", @kafei_kw).
- Text: "Perfect ice spheres. At home." / "كرات ثلج مثالية… في البيت"; "PORODO Ice Sphere Maker" / "صانعة كرات الثلج"; "Made for your iced coffee." / "لقهوتك المثلجة".
- SFX (Pixabay licence): sparkle, whoosh-cinematic, impact-bass, whoosh-short. No music: add a trending sound in Instagram when posting.
- Output: `final/porodo-reel-9x16.mp4`. Check passed (reels safe zone).

## Reel v2 (2026-12-12): HyperFrames, free, "not AI-looking"
- Project `edit-v2/` -> `final/porodo-reel-v2-9x16.mp4` (14 s, 1080x1920, 30 fps). Clips copied into `edit-v2/assets/media/` from `drafts/` (not committed).
- What changed vs v1: 10 cuts of 0.8-1.9 s using only clean seconds of each AI shot; cold open on the splash; cut on action (door, sphere drop); punch-ins on wrappers; speed ramp on the impact (0.55x); dip cuts into the product card and end card; one shared grain + light vignette on all footage (media-treatment); the REAL studio photo of the Porodo on a cream card; plain copy, left-aligned editorial type with a crema rule; real foley sounds on every action.
- Copy: "Round ice for iced coffee." / "ثلج دائري لقهوتك المثلجة"; "PORODO Ice Sphere Maker" / "صانعة كرات الثلج"; "Ready when you are." / "جاهزة متى ما تبي"; "Pour. Drop. Sip." / "اسكب. ضيف. استمتع."; end card as v1.
- Sounds: Openverse (CC0 + CC BY) - credits in `edit-v2/assets/sfx/CREDITS.md`; put them in the post caption or a comment. No music (none clearly licensed): add Instagram music when posting.

## Owner verdict (2026-12-12)
- v1 is better. v2 felt random (jumped back and forth between scenes) and glitchy (too many cuts, punch-ins, dip flashes, artificial slow-motion, 24 fps footage rendered at 30 fps). Lesson: for AI product footage keep a linear story with few, longer shots; don't over-cut.

## Reel v3 (2026-12-12): v1 improved, free
- Project `edit-v3/` (copy of v1) -> `final/porodo-reel-v3-9x16.mp4`; side-by-side `final/compare-v1-vs-v3.mp4`.
- Same story, order, text and end card as v1. Changes: rendered at 24 fps (matches the AI footage, so no judder) at delivery quality; cuts on whole 24-fps frames (0 / 3 / 6.5 / 9.75 / 13.5 s); real foley (ice clink, door, cold air, splash + soft thud) instead of generic sparkle/whoosh; light film grain + slight vignette on all footage (media-treatment); crema rule above the first and last lines.
- No extra cuts, zooms, flashes or slow-motion (those made v2 feel random and glitchy).

## v3 + EffectCraft (2026-12-12): free
- EffectCraft 0.26.0 built from source (github.com/storytold/effectcraft, MIT/Apache) in this session; the binary is not kept (rebuild ~22 min: `cargo build --release -p effectcraft-cli`).
- Project `effectcraft/porodo-v3-fx.ecproj` (imports `final/porodo-reel-v3-9x16.mp4` as `effectcraft/v3.mp4`, not committed). Steps in `effectcraft/steps.json` + `steps2.json`.
- Effects: Glow adjustment layer 3-6.5 s (threshold 88, radius 28, intensity 0.05->0.22->0.15); splash shake on the footage at 10.8 s (position/scale expressions, 0.45 s, 12 px decaying); Light Sweep adjustment layer 14.3-15.6 s (warm, width 260, intensity 22, no edge) across the end card.
- Output `final/porodo-reel-v3-effectcraft-9x16.mp4` (17 s, 1080x1920, 24 fps, H.264 12 Mbps, audio kept). Render 40 s on CPU.

## v4 (2026-12-12): owner fixes, free
- Removed the pour sound on the cold-air close-up (it was "Pour3 - PERFECT COCKTAIL") and the end whoosh.
- Smooth push-in: shot 1 ends at src 3.2 s; shot 2 starts at src 0.875 s inside a wrapper with a fixed transform translate(-20px, 20px) scale(1.115), measured so the frames line up exactly -> invisible match cut, the zoom continues. (A dissolve made a double image; don't use one between unaligned AI shots.)
- Smoother end card: ink background dissolves over the last shot (0.8 s), arc rises slowly, logo/text fade in with a soft blur, no bounce or rotation.
- `final/porodo-reel-v4-9x16.mp4` (HyperFrames, 24 fps) -> EffectCraft `effectcraft/porodo-v4-fx.ecproj` (glow + logo sweep at 14.6-15.85 s, NO shake) -> `final/porodo-reel-v4-effectcraft-9x16.mp4`.
- Music options mixed under it (music -22 LUFS, fade out over the end card): `final/sound-option-{lounge,jazz,piano,bossa}.mp4`. Credits in `music/CREDITS.md`.

## v5 (2026-12-13): close-up -> door opens zoomed in -> pull back, free
- Door shot (shot3) wrapped in #w-shot3: starts at scale 2.03, x 176, y -268 (measured so its first frame matches the close-up's last frame: invisible cut), holds 0.85 s while the door opens, then pulls back to full frame over 2.1 s (power2.inOut). Shot3 slot 6.5-10.5 s (+0.75 s); everything after moved +0.75 s; total 17.75 s.
- "PORODO Ice Sphere Maker" text moved to 8.75-10.5 s (after the pull-back) so it doesn't cover the control panel.
- `final/porodo-reel-v5-9x16.mp4` -> EffectCraft `effectcraft/porodo-v5-fx.ecproj` (glow 3-6.5 s, logo sweep 15.35-16.6 s, no shake) -> `final/porodo-reel-v5-effectcraft-9x16.mp4`; music options remixed at 17.75 s (`final/sound-option-*.mp4`).

## v6 FINAL (2026-12-13)
- Light streak on the end card removed (EffectCraft: glow only). New shot 4 `drafts/shot4-v2-one-sphere-9x16.mp4`: start frame `refs/start-shot4-no-ice-9x16.png` (Nano Banana Pro edit removing the 2 ice balls, $0.12) + Seedance 1.5 Pro i2v ($0.26): one sphere drops, splashes, floats; nothing melts.
- Ice drop sound: "Water + ice cube 1" by giddster (CC0) at the impact + "Ice in glass 2" by SDLx (CC BY 3.0) clink; old splash at 30% under it; bass thud removed.
- Music scrapped by the owner (music options deleted). Add Instagram music when posting if wanted.
- FINAL: `final/porodo-reel-v6-effectcraft-9x16.mp4` (17.75 s, 1080x1920, 24 fps). Total AI spend on the project: $5.18.
- Sound credits for the caption (only these two are CC BY in v6; the rest are CC0): "Whoosh Simpler" by original_sound (CC BY 3.0) and "Ice in glass 2" by SDLx (CC BY 3.0), both on freesound.org.

## v7 FINAL, teaser (2026-12-13)
- End card changed to "Coming soon" / "قريباً" (bigger type), Kafei logo + @kafei_kw kept; website line removed (owner: shop not open yet; a launch video comes later).
- `final/porodo-reel-v7-coming-soon-9x16.mp4` (17.75 s, glow only, no music). This is the one to post.
- For the launch video later: reuse `edit-v3/` and change the end card to price + "Order now, link in bio" / "اطلب الحين، الرابط في البايو".

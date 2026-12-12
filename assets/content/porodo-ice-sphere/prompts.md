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

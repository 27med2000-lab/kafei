# Trailer treatment for the espresso teaser: cinema-bar open, slow push-ins,
# light-leak + zoom-punch transitions at the cuts, grain and vignette.
# usage: python3 grade.py IN.mp4 OUT_video_only.mp4
import sys, subprocess, numpy as np
from PIL import Image
IN, OUT = sys.argv[1], sys.argv[2]
W, H, FPS = 1080, 1920, 30
SCENES = [(0.0, 3.8), (4.1, 6.5), (6.8, 9.2), (9.4, 11.8), (12.0, 15.97)]
CUTS = [3.95, 6.65, 9.3, 11.9]
ease = lambda u: 0.5 - 0.5 * np.cos(np.pi * min(1, max(0, u)))
yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
r = np.sqrt(((xx - W / 2) / (W / 2)) ** 2 + ((yy - H / 2) / (H / 2)) ** 2)
vign = (1 - 0.22 * np.clip(r - 0.45, 0, 1) ** 1.6)[..., None]
leak = np.zeros((H, W, 3), np.float32)
g = np.clip(1 - xx / (W * 0.9), 0, 1) ** 1.5 * np.clip(1 - np.abs(yy - H * 0.35) / (H * 0.8), 0, 1)
leak[..., 0], leak[..., 1], leak[..., 2] = 255 * g, 170 * g, 90 * g
rng = np.random.default_rng(7)
dec = subprocess.Popen(['ffmpeg', '-loglevel', 'error', '-i', IN, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], stdout=subprocess.PIPE)
enc = subprocess.Popen(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                        '-c:v', 'libx264', '-preset', 'slow', '-crf', '17', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', OUT], stdin=subprocess.PIPE)
i = 0
while True:
    buf = dec.stdout.read(W * H * 3)
    if len(buf) < W * H * 3: break
    t = i / FPS; i += 1
    img = Image.frombuffer('RGB', (W, H), buf)
    s = 1.0
    for a, b in SCENES:
        if a <= t <= b: s = 1 + (0.03 if a >= 12 else 0.06) * ease((t - a) / (b - a))
    bump = max(np.exp(-((t - c) / 0.09) ** 2) for c in CUTS)
    s *= 1 + 0.10 * bump
    if s > 1.001:
        cw, ch = W / s, H / s
        img = img.resize((W, H), Image.BICUBIC, box=((W - cw) / 2, (H - ch) / 2, (W + cw) / 2, (H + ch) / 2))
    f = np.asarray(img, np.float32)
    if bump > 0.01:  # warm light leak, screen blend
        lk = leak * (0.65 * bump)
        f = 255 - (255 - f) * (255 - lk) / 255
    f = f * vign + rng.normal(0, 4.5, (H, W, 1)).astype(np.float32)
    if t < 2.4:  # cinema bars opening from a slit
        p = ease((t - 0.2) / 2.0); bh = int((1 - p) * H * 0.47)
        if bh > 0: f[:bh] = 0; f[H - bh:] = 0
    enc.stdin.write(np.clip(f, 0, 255).astype(np.uint8).tobytes())
enc.stdin.close(); enc.wait(); dec.wait()
print('frames', i)

# Free "premium" motion from a real product still: slow push-in + soft light sweep over the bag.
# Usage: python3 still_motion.py STILL.jpg OUT.mp4 x0 y0 x1 y1   (bag box in still pixels)
import sys, math, subprocess, numpy as np
from PIL import Image, ImageFilter
src, out = sys.argv[1], sys.argv[2]; bx0, by0, bx1, by1 = map(int, sys.argv[3:7])
W, H, FPS, DUR = 1080, 1920, 30, 4.0
im = Image.open(src).convert('RGB'); iw, ih = im.size
cw = ih * 9 / 16 if iw / ih > 9 / 16 else iw; ch = cw * 16 / 9
cx, cy = (bx0 + bx1) / 2, (by0 + by1) / 2 + ch * 0.05
base = np.asarray(im).astype(np.float32)
# Bag-only mask: near-white paper + black outline, with enclosed areas (the label art) filled in.
# Fruit and props touching the bag are not enclosed by paper, so they stay out of the glare.
from scipy import ndimage as ndi
arr = np.asarray(im).astype(np.float32); lum = arr.mean(2); sat = arr.max(2) - arr.min(2)
box = np.zeros(lum.shape, bool); box[by0:by1, bx0:bx1] = True
paper = ((lum > 205) & (sat < 28)) | ((lum < 60) & (sat < 25))
paper &= box
paper = ndi.binary_closing(paper, iterations=3)
lab, n = ndi.label(paper); sizes = ndi.sum(paper, lab, range(1, n + 1))
paper = lab == (1 + int(np.argmax(sizes)))          # the bag is the biggest paper blob
bag = ndi.binary_fill_holes(paper)
for y in np.nonzero(paper.any(1))[0]:              # fill each row between the bag's paper edges (label art)
    xs = np.nonzero(paper[y])[0]; bag[y, xs[0]:xs[-1] + 1] = True
bag = ndi.binary_erosion(bag, iterations=2)
mask = Image.fromarray((bag * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(2))
M = np.asarray(mask).astype(np.float32) / 255
yy, xx = np.mgrid[0:ih, 0:iw].astype(np.float32)
diag = (xx - bx0) + 0.35 * (yy - by0)          # band slants slightly
span = (bx1 - bx0) + 0.35 * (by1 - by0)
ease = lambda u: u * u * (3 - 2 * u)
p = subprocess.Popen(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                      '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '16', '-preset', 'slow', out], stdin=subprocess.PIPE)
for f in range(int(DUR * FPS)):
    t = f / FPS; u = t / DUR
    fr = base
    su = (t - 1.9) / 1.6                          # sweep from 1.9 s to 3.5 s
    if 0 < su < 1:
        c = -0.2 * span + ease(su) * 1.4 * span
        band = np.exp(-((diag - c) / (0.12 * span)) ** 2) * M * 0.5
        fr = fr + (255 - fr) * band[..., None]
    z = 1 + 0.07 * ease(u)                        # slow push-in
    w2, h2 = cw / z, ch / z
    x0 = min(max(cx - w2 / 2, 0), iw - w2); y0 = min(max(cy - h2 / 2, 0), ih - h2)
    frame = Image.fromarray(np.clip(fr, 0, 255).astype(np.uint8)).resize((W, H), Image.LANCZOS, box=(x0, y0, x0 + w2, y0 + h2))
    p.stdin.write(frame.tobytes())
p.stdin.close(); p.wait()

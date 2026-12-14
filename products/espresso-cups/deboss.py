# Presses the real Kafei cup mark into the blank cup photo as a debossed (pressed-in) logo.
# usage: python3 deboss.py blank.png mask-all.png mask-crema.png out.png [cx cy size]
import sys, numpy as np
from PIL import Image, ImageFilter

src, m_all, m_crema, out = sys.argv[1:5]
cx, cy, size = (float(v) for v in (sys.argv[5:8] if len(sys.argv) > 7 else (988, 1080, 250)))
R = 470.0  # visible radius of the cup body in px, for the cylinder bend

img = np.asarray(Image.open(src).convert("RGB")).astype(np.float32)
H, W, _ = img.shape

def load(p):
    m = Image.open(p).convert("L")
    bb = Image.open(m_all).convert("L").getbbox()  # crop both to the whole mark's box
    return m.crop(bb)
a, c = load(m_all), load(m_crema)
s = size / max(a.size)
a = a.resize((int(a.width * s), int(a.height * s)), Image.LANCZOS)
c = c.resize(a.size, Image.LANCZOS)

# height map on the flat logo: mark recessed 1.0, crema area a further 0.6 deeper
A = np.asarray(a, np.float32) / 255; C = np.asarray(c, np.float32) / 255
h = -(A * 1.0 + C * 0.6)
hm = Image.fromarray(((h + 1.6) / 1.6 * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(2.2))
h = np.asarray(hm, np.float32) / 255 * 1.6 - 1.6

# place on the cylinder: flat x offset u -> image x = R*sin(u/R); foreshortening handled by sampling
lh, lw = h.shape
Hmap = np.zeros((H, W), np.float32)
ys, xs = np.mgrid[0:H, 0:W]
dx = (xs - cx) / R
inside = np.abs(dx) < 0.999
u = np.where(inside, np.arcsin(np.clip(dx, -0.999, 0.999)) * R, 1e9)
lx = (u + lw / 2).astype(int); ly = (ys - cy + lh / 2).astype(int)
ok = inside & (lx >= 0) & (lx < lw) & (ly >= 0) & (ly < lh)
Hmap[ok] = h[ly[ok], lx[ok]]

# shading from the height map: light from the upper left (as in the photo)
gy, gx = np.gradient(Hmap)
light = (gx * 0.75 + gy * 0.55)          # walls facing the light get brighter
shade = 1 + np.clip(light * 3.2, -0.6, 0.6)
ao = 1 + Hmap * 0.12                     # recessed floor slightly darker
k = (shade * ao)[..., None]
res = np.clip(img * k, 0, 255).astype(np.uint8)
Image.fromarray(res).save(out)
print("saved", out, "logo px", a.size)

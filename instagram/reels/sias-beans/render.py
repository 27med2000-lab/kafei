# SIAS 7-bean flavour tour reel (1080x1920, 30 fps): photo pop + bag shine + sparkles + flavour chips + whip transitions + finale.
# usage: python3 render.py WORKDIR OUT_video_only.mp4   (WORKDIR holds img/, txt/, beans.json, bbox.json)
import sys, json, math, subprocess, numpy as np
from PIL import Image, ImageDraw, ImageFilter
D, OUT = sys.argv[1], sys.argv[2]
R = '/home/user/kafei'
W, H, FPS = 1080, 1920, 30
SEG, NB = 2.1, 7
FINAL_T = SEG * NB; TOTAL = FINAL_T + 3.9
beans = json.load(open(f'{D}/beans.json')); bbox = json.load(open(f'{D}/bbox.json'))
PY0 = 150   # photo top on the canvas
CW = 680    # crop width (source px) around the bag, full source height
S = 1080 / CW; PH = int(round(1024 * S))
def crop_x0(n):
    x0, y0, x1, y1 = bbox[n]; return int(min(max((x0 + x1) / 2 - CW / 2, 0), 1024 - CW))
def ease(u): u = min(1, max(0, u)); return u * u * (3 - 2 * u)
def ease_out(u): u = min(1, max(0, u)); return 1 - (1 - u) ** 3

def base_canvas(n):
    cx0 = crop_x0(n)
    ph = Image.open(f'{D}/img/{n}.jpg').convert('RGB').crop((cx0, 0, cx0 + CW, 1024)).resize((W, PH), Image.LANCZOS)
    a = np.asarray(ph).astype(np.float32)
    top = np.asarray(Image.fromarray(a[:24].astype(np.uint8)).filter(ImageFilter.GaussianBlur(8)).resize((W, PY0), Image.BICUBIC)).astype(np.float32)
    bot = np.asarray(Image.fromarray(a[-40:].astype(np.uint8)).filter(ImageFilter.GaussianBlur(14)).resize((W, H - PY0 - PH), Image.BICUBIC)).astype(np.float32)
    c = np.concatenate([top, a, bot], 0)
    for y0 in (PY0, PY0 + PH):
        for d in range(-10, 11):
            yy = y0 + d
            if 0 < yy < H - 1: c[yy] = 0.5 * c[yy] + 0.25 * c[yy - 1] + 0.25 * c[yy + 1]
    return c
CANVAS = {b['id']: base_canvas(b['id']) for b in beans}
TXT = lambda name: Image.open(f'{D}/txt/{name}.png').convert('RGBA')
HEADER = TXT('header')
CHIPS = {b['id']: [TXT(f"chip_{b['id']}_{i}") for i in range(len(b['notes']))] for b in beans}
NAMES = {b['id']: TXT(f"name_{b['id']}") for b in beans}
def bag_box(n):  # bag bbox on the canvas
    x0, y0, x1, y1 = bbox[n]; c = crop_x0(n)
    return (x0 - c) * S, PY0 + y0 * S, (x1 - c) * S, PY0 + y1 * S
rng = np.random.default_rng(11)
PARTS = {}
for b in beans:
    x0, y0, x1, y1 = bag_box(b['id']); cx, cy = (x0 + x1) / 2, (y0 + y1) / 2
    ps = []
    for _ in range(22):
        ang = rng.uniform(0, 2 * math.pi); rx, ry = (x1 - x0) / 2 + 30, (y1 - y0) / 2 + 30
        ps.append(dict(x=cx + math.cos(ang) * rx * rng.uniform(.75, 1.1), y=cy + math.sin(ang) * ry * rng.uniform(.75, 1.1),
                       vx=math.cos(ang) * rng.uniform(25, 70), vy=math.sin(ang) * rng.uniform(25, 70) - 20,
                       r=rng.uniform(9, 22), t0=rng.uniform(0.1, 0.5), life=rng.uniform(0.8, 1.4), ph=rng.uniform(0, 6)))
    PARTS[b['id']] = ps
def chip_layout(n):
    chips = CHIPS[n]; rows, cur, wsum = [], [], 0
    for i, c in enumerate(chips):
        if cur and wsum + c.width + 18 > 1000: rows.append(cur); cur, wsum = [], 0
        cur.append(i); wsum += c.width + 18
    rows.append(cur); pos = {}
    for r, row in enumerate(rows):
        tw = sum(chips[i].width for i in row) + 18 * (len(row) - 1); x = (W - tw) / 2
        for i in row: pos[i] = (x, 330 + r * 104); x += chips[i].width + 18
    return pos
CHIPPOS = {b['id']: chip_layout(b['id']) for b in beans}

def star(dr, x, y, r, a):
    col = (255, 248, 225, int(255 * a)); k = r * 0.22
    dr.polygon([(x - r, y), (x - k, y - k), (x, y - r), (x + k, y - k), (x + r, y), (x + k, y + k), (x, y + r), (x - k, y + k)], fill=col)
    dr.ellipse([x - r * .45, y - r * .45, x + r * .45, y + r * .45], fill=(255, 255, 255, int(110 * a)))

def paste_scaled(img, layer, cx, cy, s, a):
    if s <= 0.01 or a <= 0.01: return
    l = layer.resize((max(1, int(layer.width * s)), max(1, int(layer.height * s))), Image.BICUBIC)
    if a < 1: al = l.split()[3].point(lambda v: int(v * a)); l.putalpha(al)
    img.alpha_composite(l, (int(cx - l.width / 2), int(cy - l.height / 2)))

def bean_frame(k, u):
    b = beans[k]; n = b['id']; base = CANVAS[n]
    x0, y0, x1, y1 = bag_box(n); cx, cy = (x0 + x1) / 2, (y0 + y1) / 2
    s = 1.04 * (1 + 0.06 * math.exp(-8 * u) * math.cos(15 * u)) + 0.045 * min(1, u / SEG)
    img = Image.fromarray(base.astype(np.uint8))
    cw, ch = W / s, H / s; lx = min(max(cx - cw / 2, 0), W - cw); ty = min(max(cy - ch / 2, 0), H - ch)
    img = img.resize((W, H), Image.BICUBIC, box=(lx, ty, lx + cw, ty + ch))
    f = np.asarray(img).astype(np.float32)
    mp = lambda X, Y: ((X - lx) * s, (Y - ty) * s)
    (bx0, by0), (bx1, by1) = mp(x0, y0), mp(x1, y1)
    # shine sweep across the bag
    su = (u - 0.35) / 0.6
    if 0 < su < 1:
        yy, xx = np.mgrid[int(by0):int(by1), int(bx0):int(bx1)]
        band = (xx - bx0) / (bx1 - bx0) + 0.35 * (yy - by0) / (by1 - by0) - (su * 1.7 - 0.2)
        a = np.clip(1 - np.abs(band) / 0.09, 0, 1) ** 2 * 0.42
        reg = f[int(by0):int(by1), int(bx0):int(bx1)]
        reg[:] = 255 - (255 - reg) * (1 - a[..., None])
    # soft glow pulse on entry
    gu = math.exp(-((u - 0.18) / 0.22) ** 2)
    if gu > 0.02:
        bcx, bcy = (bx0 + bx1) / 2, (by0 + by1) / 2
        yy, xx = np.ogrid[0:H, 0:W]
        g = np.exp(-(((xx - bcx) / 420) ** 2 + ((yy - bcy) / 520) ** 2)) * 0.22 * gu
        f = 255 - (255 - f) * (1 - g[..., None])
    img = Image.fromarray(np.clip(f, 0, 255).astype(np.uint8)).convert('RGBA')
    ov = Image.new('RGBA', (W, H), (0, 0, 0, 0)); dr = ImageDraw.Draw(ov)
    for p in PARTS[n]:
        pu = u - p['t0']
        if 0 < pu < p['life']:
            x, y = mp(p['x'] + p['vx'] * pu, p['y'] + p['vy'] * pu)
            a = math.sin(math.pi * pu / p['life']) * (0.6 + 0.4 * math.sin(p['ph'] + pu * 14))
            star(dr, x, y, p['r'] * (0.7 + 0.5 * math.sin(math.pi * pu / p['life'])), max(0, a))
    img.alpha_composite(ov)
    for i, c in enumerate(CHIPS[n]):
        cu = u - (0.38 + 0.17 * i)
        if cu > 0:
            sc = 1 + 0.18 * math.exp(-9 * cu) * math.sin(13 * cu + 1.2) - 0.35 * math.exp(-16 * cu)
            x, y = CHIPPOS[n][i]; paste_scaled(img, c, x + c.width / 2, y + c.height / 2, sc, min(1, cu / 0.08))
    nu = u - 0.22
    if nu > 0:
        nt = NAMES[n]; paste_scaled(img, nt, W / 2, 545 + 30 * (1 - ease_out(nu / 0.3)), 1.0, min(1, nu / 0.2))
    return img

FIN_BAGS = ['toffee-cake', 'milky-cat', 'barry-boo', 'cattopia', 'kyoho-field', 'peachy-pop', 'bubble-gum']
FB = [Image.open(f'{R}/deploy/img/sias-{n}.webp').convert('RGBA').resize((440, 440), Image.LANCZOS) for n in FIN_BAGS]
FIN_PARTS = [dict(x=rng.uniform(80, 1000), y=rng.uniform(560, 1300), r=rng.uniform(8, 20), t0=rng.uniform(0.2, 2.6), life=rng.uniform(0.7, 1.3), ph=rng.uniform(0, 6)) for _ in range(40)]
yy, xx = np.mgrid[0:H, 0:W]
FIN_BG = (np.array([245, 241, 232], np.float32) * (1 - 0.10 * np.clip(np.sqrt(((xx - W / 2) / W) ** 2 + ((yy - 900) / H) ** 2) * 1.6, 0, 1))[..., None]).astype(np.uint8)
def final_frame(u):
    img = Image.fromarray(FIN_BG).convert('RGBA')
    xs = [540 + 150 * (i - 3) - 220 for i in range(7)]; ys = [700 + 38 * abs(i - 3) for i in range(7)]; rots = [-14, -9, -4, 0, 4, 9, 14]
    order = [0, 6, 1, 5, 2, 4, 3]
    for j, i in enumerate(order):
        bu = u - 0.08 - 0.07 * j
        if bu <= 0: continue
        sc = 1 + 0.12 * math.exp(-8 * bu) * math.sin(14 * bu + 1.3) - 0.3 * math.exp(-14 * bu)
        bag = FB[i].rotate(-rots[i], resample=Image.BICUBIC, expand=True)
        paste_scaled(img, bag, xs[i] + 220, ys[i] + 220 - 60 * (1 - ease_out(bu / 0.35)), sc, min(1, bu / 0.1))
    ov = Image.new('RGBA', (W, H), (0, 0, 0, 0)); dr = ImageDraw.Draw(ov)
    for p in FIN_PARTS:
        pu = u - p['t0']
        if 0 < pu < p['life']:
            a = math.sin(math.pi * pu / p['life']); star(dr, p['x'], p['y'] - 30 * pu, p['r'], a * 0.9)
    img.alpha_composite(ov)
    for name, t0, y in (('final_q', 0.45, 270), ('final_ar', 0.75, 420), ('final_cta', 1.35, 1440), ('final_sub', 1.7, 1560)):
        tu = u - t0
        if tu > 0:
            sc = 1 + 0.12 * math.exp(-9 * tu) * math.sin(13 * tu + 1.2) - 0.25 * math.exp(-16 * tu)
            paste_scaled(img, TXT_CACHE[name], W / 2, y, sc, min(1, tu / 0.1))
    return img
TXT_CACHE = {k: TXT(k) for k in ('final_q', 'final_ar', 'final_cta', 'final_sub')}

def whip(a, b, p):  # a slides out left, b slides in from right, with motion blur
    e = ease(p); off = int(W * e); blur = 30 * math.sin(math.pi * p)
    out = Image.new('RGBA', (W, H)); out.alpha_composite(a, (-off, 0)); out.alpha_composite(b, (W - off, 0))
    if blur > 1:
        k = int(blur) | 1; arr = np.asarray(out).astype(np.float32)
        ker = np.ones(k) / k; arr = np.apply_along_axis(lambda r: np.convolve(r, ker, 'same'), 1, arr) if False else arr
        out = out.filter(ImageFilter.BoxBlur(0)).transform(out.size, Image.AFFINE, (1, 0, 0, 0, 1, 0))
        out = Image.fromarray(np.asarray(out)).filter(ImageFilter.GaussianBlur(radius=0))
        # horizontal blur via resize trick
        sm = out.resize((max(1, W // int(blur / 6 + 1)), H), Image.BILINEAR).resize((W, H), Image.BILINEAR)
        out = Image.blend(out, sm, min(0.85, blur / 30))
    return out

def frame_at(t):
    TR = 0.12
    for k in range(1, NB + 1):
        B = k * SEG
        if B - TR <= t < B + TR:
            p = (t - (B - TR)) / (2 * TR)
            a = bean_frame(k - 1, B - TR - (k - 1) * SEG)
            bimg = bean_frame(k, 0.0) if k < NB else final_frame(0.0)
            img = whip(a, bimg, p); break
    else:
        if t >= FINAL_T: img = final_frame(t - FINAL_T)
        else:
            k = int(t // SEG); img = bean_frame(k, t - k * SEG)
    if t < FINAL_T + 0.05:  # header stays on through the bean tour
        ha = min(1, t / 0.3) * (1 - ease((t - (FINAL_T - 0.15)) / 0.2))
        hs = 1 + 0.15 * math.exp(-9 * t) * math.sin(12 * t + 1.2)
        paste_scaled(img, HEADER, W / 2, 205, hs, ha)
    return img.convert('RGB')

enc = subprocess.Popen(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                        '-c:v', 'libx264', '-preset', 'slow', '-b:v', '12M', '-maxrate', '14M', '-bufsize', '24M', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', OUT], stdin=subprocess.PIPE)
N = int(round(TOTAL * FPS))
for i in range(N):
    enc.stdin.write(frame_at(i / FPS).tobytes())
enc.stdin.close(); enc.wait(); print('frames', N, 'seconds', TOTAL)

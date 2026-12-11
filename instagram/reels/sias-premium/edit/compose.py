# SIAS premium reel editor. Usage: python3 compose.py CLIPDIR TXTDIR OUT.mp4 CUES.json
import sys, json, math, os, subprocess, numpy as np
from PIL import Image
CL, TX, OUT, CUES = sys.argv[1:5]
HERE = os.path.dirname(os.path.abspath(__file__)); R = '/home/user/kafei'
W, H, FPS = 1080, 1920, 30
beans = json.load(open(f'{HERE}/beans.json'))
FIRST, SEG, XF, END = 3.8, 2.5, 0.3, 3.6
starts = [0.0] + [FIRST + SEG * i for i in range(len(beans) - 1)]
src0 = [0.0] + [1.3] * (len(beans) - 1)
END_T = FIRST + SEG * (len(beans) - 1); TOTAL = END_T + END
ease = lambda u: u * u * (3 - 2 * u)
def eout(u): u = min(max(u, 0), 1); return 1 - (1 - u) ** 3
def png(n): return Image.open(f'{TX}/{n}.png').convert('RGBA')
T = {n[:-4]: png(n[:-4]) for n in os.listdir(TX) if n.endswith('.png')}
def put(img, t, cx, cy, a, dy=0, sc=1.0):
    if a <= 0: return
    if sc != 1: t = t.resize((max(1, int(t.width * sc)), max(1, int(t.height * sc))), Image.LANCZOS)
    if a < 1: t = t.copy(); t.putalpha(t.getchannel('A').point(lambda v: int(v * a)))
    img.alpha_composite(t, (int(cx - t.width / 2), int(cy - t.height / 2 + dy)))
class Clip:
    def __init__(s, path, ss):
        s.p = subprocess.Popen(['ffmpeg', '-loglevel', 'error', '-ss', str(ss), '-i', path, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], stdout=subprocess.PIPE); s.last = None
    def next(s):
        b = s.p.stdout.read(W * H * 3)
        if len(b) == W * H * 3: s.last = Image.frombuffer('RGB', (W, H), b).convert('RGBA')
        return s.last
clips = {}
def seg_frame(k, t):
    if k not in clips: clips[k] = Clip(f'{CL}/{beans[k]["id"]}.mp4', src0[k])
    img = clips[k].next().copy(); lt = t - starts[k]; x = beans[k]
    if k == 0:
        ha = min(1, (lt - 0.15) / 0.45) * (1 - min(1, max(0, (lt - 1.75) / 0.3)))
        put(img, T['hook'], W / 2, 430, ha, dy=30 * (1 - eout((lt - 0.15) / 0.6)))
        lt -= 1.95
    if lt > 0:
        put(img, T[f'name_{x["id"]}'], W / 2, 330 + x.get('ty', 0), min(1, lt / 0.35), dy=36 * (1 - eout(lt / 0.5)))
        nt = lt - 0.3
        put(img, T[f'notes_{x["id"]}'], W / 2, 520 + x.get('ty', 0), min(1, max(0, nt / 0.35)), dy=24 * (1 - eout(nt / 0.5)))
    return img
# end card: espresso radial + 7 real cutout bags + CTA
yy, xx = np.mgrid[0:H, 0:W]
r = np.clip(np.sqrt(((xx - W / 2) / W) ** 2 + ((yy - 1000) / H) ** 2) * 1.7, 0, 1)
BG = (np.array([62, 50, 43], np.float32) * (1 - r[..., None]) + np.array([41, 34, 30], np.float32) * r[..., None]).astype(np.uint8)
BG = Image.fromarray(BG).convert('RGBA')
order = [b['id'] for b in beans]
FB = [Image.open(f'{R}/deploy/img/sias-{n}.webp').convert('RGBA').resize((420, 420), Image.LANCZOS) for n in order]
rots = [-14, -9, -4, 0, 4, 9, 14]; seq = [3, 2, 4, 1, 5, 0, 6]
def end_frame(u):
    img = BG.copy()
    for j, i in enumerate(seq):
        bu = u - 0.15 - 0.08 * j
        if bu <= 0: continue
        bag = FB[i].rotate(-rots[i], resample=Image.BICUBIC, expand=True)
        sc = 1 + 0.08 * math.exp(-7 * bu) * math.sin(12 * bu + 1.3) - 0.25 * math.exp(-12 * bu)
        put(img, bag, W / 2 + 120 * (i - 3), 1000 + 36 * abs(i - 3), min(1, bu / 0.15), dy=70 * (1 - eout(bu / 0.45)), sc=sc)
    for n, t0, y in (('end_q', 0.55, 470), ('end_cta', 1.35, 1440), ('end_sub', 1.75, 1580)):
        tu = u - t0; put(img, T[n], W / 2, y, min(1, max(0, tu / 0.35)), dy=26 * (1 - eout(tu / 0.5)))
    return img
cues = [{'s': 'swish', 't': st} for st in starts[1:]] + [{'s': 'name', 't': st + (1.95 if k == 0 else 0)} for k, st in enumerate(starts)]
cues += [{'s': 'hook', 't': 0.15}, {'s': 'swish', 't': END_T}] + [{'s': 'bag', 't': END_T + 0.15 + 0.08 * j} for j in range(7)] + [{'s': 'finale', 't': END_T + 1.35}]
json.dump({'total': TOTAL, 'cues': cues}, open(CUES, 'w'), indent=1)
p = subprocess.Popen(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                      '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-b:v', '12M', '-maxrate', '14M', '-bufsize', '24M', '-preset', 'slow', OUT], stdin=subprocess.PIPE)
N = int(round(TOTAL * FPS)); bounds = starts[1:] + [END_T]
for f in range(N):
    t = f / FPS
    k = max(i for i, s in enumerate(starts) if s <= t) if t < END_T else len(beans)
    fr = lambda i: seg_frame(i, t) if i < len(beans) else end_frame(t - END_T)
    near = [b for b in bounds if abs(t - b) < XF / 2]
    if near:                                 # full crossfade across each cut
        b = near[0]; kn = bounds.index(b) + 1; a = ease((t - (b - XF / 2)) / XF)
        cur = Image.blend(fr(kn - 1), fr(kn), a)
    else:
        cur = fr(k)
    if f < 8: cur = Image.blend(Image.new('RGBA', (W, H), (0, 0, 0, 255)), cur, f / 8)
    if f > N - 10: cur = Image.blend(cur, Image.new('RGBA', (W, H), (41, 34, 30, 255)), (f - (N - 10)) / 10)
    p.stdin.write(cur.convert('RGB').tobytes())
p.stdin.close(); p.wait(); print('frames', N, 'seconds', round(TOTAL, 2))

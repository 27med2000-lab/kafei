# Sound-effects mix for the SIAS reel, timed to render.py. Usage: python3 mix.py KITDIR OUT.wav
import sys, json, numpy as np, soundfile as sf
K, OUT = sys.argv[1], sys.argv[2]
SR, TOTAL, SEG, NB, FINAL_T = 48000, 18.6, 2.1, 7, 14.7
NCHIPS = [len(b['notes']) for b in json.load(open(sys.argv[3]))] if len(sys.argv) > 3 else [3] * 7
mix = np.zeros((int(SR * TOTAL) + SR, 2))
def load(n):
    a, sr = sf.read(f'{K}/{n}.wav', always_2d=True)
    if a.shape[1] == 1: a = np.repeat(a, 2, 1)
    if sr != SR: a = np.stack([np.interp(np.arange(0, len(a), sr / SR), np.arange(len(a)), a[:, c]) for c in range(2)], 1)
    return a / (np.abs(a).max() + 1e-9)
def put(n, t, db, peak_at=0.0):
    a = load(n) * 10 ** (db / 20); i = max(0, int((t - peak_at) * SR)); mix[i:i + len(a)] += a[:len(mix) - i]
def peak(n): a = load(n); return np.abs(a).mean(1).argmax() / SR
for k in range(NB):
    t = k * SEG
    put(f'enter_{k % 4 + 1}', t + 0.02, -9)
    put(f'sparkle_{k % 3 + 1}', t + 0.5, -21)
    for i in range(NCHIPS[k]): put(f'chip_{(k + i) % 5 + 1}', t + 0.38 + 0.17 * i, -15)
for k in range(1, NB + 1):
    n = f'swish_{k % 3 + 1}'; put(n, k * SEG, -13, peak(n))
for j in range(7): put(f'chip_{j % 5 + 1}', FINAL_T + 0.08 + 0.07 * j, -17)
put('finale', FINAL_T + 1.35, -8)
put('sparkle_2', FINAL_T + 1.7, -20)
mix = mix[:int(SR * TOTAL)]
fade = int(0.4 * SR); mix[-fade:] *= np.linspace(1, 0, fade)[:, None]
mix *= 0.89 / np.abs(mix).max()
sf.write(OUT, mix, SR, subtype='PCM_24')

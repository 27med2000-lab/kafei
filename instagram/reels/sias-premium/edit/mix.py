# Sound for the SIAS premium reel from cues.json. Usage: python3 mix.py KITDIR CUES.json OUT.wav
import sys, json, numpy as np, soundfile as sf
K, C, OUT = sys.argv[1:4]; SR = 48000; cue = json.load(open(C))
mix = np.zeros((int(SR * cue['total']) + SR, 2))
def load(n):
    a, sr = sf.read(f'{K}/{n}.wav', always_2d=True)
    if a.shape[1] == 1: a = np.repeat(a, 2, 1)
    if sr != SR: a = np.stack([np.interp(np.arange(0, len(a), sr / SR), np.arange(len(a)), a[:, c]) for c in range(2)], 1)
    return a / (np.abs(a).max() + 1e-9)
def put(n, t, db, align_peak=False):
    a = load(n) * 10 ** (db / 20); off = np.abs(a).mean(1).argmax() / SR if align_peak else 0
    i = max(0, int((t - off) * SR)); mix[i:i + len(a)] += a[:len(mix) - i]
cnt = {}
for c in cue['cues']:
    s, t = c['s'], c['t']; n = cnt[s] = cnt.get(s, 0) + 1
    if s == 'swish': put(f'swish_{n % 3 + 1}', t, -17, True)
    elif s == 'name': put(f'sparkle_{n % 3 + 1}', t, -24)
    elif s == 'hook': put('sparkle_2', t, -19); put('enter_1', t, -20)
    elif s == 'bag': put(f'chip_{n % 5 + 1}', t, -19)
    elif s == 'finale': put('finale', t, -9)
mix = mix[:int(SR * cue['total'])]
f = int(0.5 * SR); mix[-f:] *= np.linspace(1, 0, f)[:, None]
mix *= 0.89 / np.abs(mix).max(); sf.write(OUT, mix, SR, subtype='PCM_24')

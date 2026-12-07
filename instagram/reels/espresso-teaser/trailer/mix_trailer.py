# Trailer sound for the espresso teaser (earshot sounds), placed on the graded picture's frames.
import sys, numpy as np, soundfile as sf
KIT, OUTWAV = sys.argv[1], sys.argv[2]
SR, DUR = 48000, 15.9667
mix = np.zeros((int(SR * DUR), 2))
def load(n):
    x, sr = sf.read(f'{KIT}/{n}.wav', always_2d=True)
    if sr != SR:
        import soxr; x = soxr.resample(x, sr, SR)
    return x if x.shape[1] == 2 else np.repeat(x, 2, axis=1)
def place(n, at, peak_s, g=0.0, fade_in=0.0, fade_out=0.0, cut=None):
    x = load(n).copy() * 10 ** (g / 20)
    if cut: x = x[:int(cut * SR)]
    if fade_in: k = int(fade_in * SR); x[:k] *= np.linspace(0, 1, k)[:, None]
    if fade_out: k = int(fade_out * SR); x[-k:] *= np.linspace(1, 0, k)[:, None]
    i = int((at - peak_s) * SR); a = max(0, i); x = x[a - i:]
    j = min(len(mix), a + len(x)); mix[a:j] += x[:j - a]
place('riser1', 3.95, 3.43, -3, fade_in=0.6)            # riser through the pour, peaking on the first cut
place('hit1', 3.95, 0.15, +6)                           # deep hit on the cut
for k, (t, g) in enumerate([(6.65, -2), (9.30, -2), (11.90, -1)]): place(f'whoosh_{k+1}', t, 0.04, g)   # whoosh at each cut
for k, t in enumerate([8.48, 8.61, 8.74, 8.87]): place(f'tick_{k+1}', t, 0.0, -16 + 2 * k)              # one tick per LED
place('riser2', 12.45, 0.74, -2)                        # short build into the logo
place('slam', 12.55, 0.20, +4)                          # title slam as the logo reads
place('boom', 12.55, 0.15, -1, fade_out=1.0, cut=3.35)  # long low tail under the end card
pk = np.abs(mix).max(); mix *= 10 ** (-1.5 / 20) / pk
sf.write(OUTWAV, mix.astype(np.float32), SR, subtype='PCM_24')

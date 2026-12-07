# Trailer sounds + real-action foley for the espresso trailer. No sound on the stirring shot (owner's choice).
import sys, numpy as np, soundfile as sf
TRAILER_KIT, FOLEY_KIT, PIXABAY_KIT, OUTWAV = sys.argv[1], sys.argv[2], sys.argv[3], sys.argv[4]
SR, DUR = 48000, 15.9667
mix = np.zeros((int(SR * DUR), 2))
def load(kit, n):
    x, sr = sf.read(f'{kit}/{n}.wav', always_2d=True)
    if sr != SR:
        import soxr; x = soxr.resample(x, sr, SR)
    return x if x.shape[1] == 2 else np.repeat(x, 2, axis=1)
def place(kit, n, at, peak_s=0.0, g=0.0, seg=None, fade_in=0.0, fade_out=0.0, cut=None):
    x = load(kit, n).copy()
    if seg: x = x[int(seg[0] * SR):int(seg[1] * SR)]
    if cut: x = x[:int(cut * SR)]
    x *= 10 ** (g / 20)
    if fade_in: k = int(fade_in * SR); x[:k] *= np.linspace(0, 1, k)[:, None]
    if fade_out: k = int(fade_out * SR); x[-k:] *= np.linspace(1, 0, k)[:, None]
    i = int((at - peak_s) * SR); a = max(0, i); x = x[a - i:]
    j = min(len(mix), a + len(x)); mix[a:j] += x[:j - a]
T, F, P = TRAILER_KIT, FOLEY_KIT, PIXABAY_KIT
GAIN_POUR = float(sys.argv[5]) if len(sys.argv) > 5 else 8.0
# --- trailer layer (unchanged timing) ---
place(T, 'riser1', 3.95, 3.43, -5, fade_in=0.6)
place(T, 'hit1', 3.95, 0.15, +6)
for k, (t, g) in enumerate([(6.65, -2), (9.30, -2), (11.90, -1)]): place(T, f'whoosh_{k+1}', t, 0.04, g)
for k, t in enumerate([8.48, 8.61, 8.74, 8.87]): place(T, f'tick_{k+1}', t, 0.0, -16 + 2 * k)
place(T, 'riser2', 12.45, 0.74, -2)
place(T, 'slam', 12.55, 0.20, +4)
place(T, 'boom', 12.55, 0.15, -1, fade_out=1.0, cut=3.35)
# --- foley layer ---
place(P, 'water-pour', 0.30, 0.0, GAIN_POUR, seg=(0.0, 3.5), fade_in=0.6, fade_out=0.4)  # real hot-water pour (Pixabay), gentle and low
# 4.1-6.5 s needle tool: silent on purpose
place(F, 'click', 6.95, 0.0, -6)                                                 # finger presses the power button
place(P, 'machine-turn-on', 8.48, 0.49, +2, fade_in=0.3, fade_out=0.45)   # real espresso machine starting (Pixabay), onset on the first LED
place(P, 'espresso-pull', 9.40, 0.0, +1, seg=(0.0, 1.95), fade_in=0.2, fade_out=0.45)  # real espresso extraction pouring (Pixabay)
place(F, 'drop_1', 11.35, 0.0, -6); place(F, 'drop_2', 11.62, 0.0, -10)         # last drops
pk = np.abs(mix).max(); mix *= 10 ** (-1.5 / 20) / pk
sf.write(OUTWAV, mix.astype(np.float32), SR, subtype='PCM_24')

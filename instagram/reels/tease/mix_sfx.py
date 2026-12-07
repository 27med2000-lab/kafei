# Places the earshot kit on the tease reel's frames (times from build_reel.py) and writes a 48 kHz stereo WAV.
import sys, numpy as np, soundfile as sf
KIT, OUTWAV = sys.argv[1], sys.argv[2]
SR, DUR = 48000, 19.7
mix = np.zeros((int(SR*DUR), 2))
def load(name):
    x, sr = sf.read(f'{KIT}/{name}.wav', always_2d=True)
    if sr != SR:
        import soxr; x = soxr.resample(x, sr, SR)
    return x if x.shape[1] == 2 else np.repeat(x, 2, axis=1)
def place(name, peak_t, peak_s, gain_db=0.0, seg=None, fade_in=0.0, fade_out=0.0):
    x = load(name)
    if seg: x = x[int(seg[0]*SR):int(seg[1]*SR)]
    x = x * 10**(gain_db/20)
    n = len(x)
    if fade_in: k = int(fade_in*SR); x[:k] *= np.linspace(0, 1, k)[:, None]
    if fade_out: k = int(fade_out*SR); x[-k:] *= np.linspace(1, 0, k)[:, None]
    i = int((peak_t - peak_s)*SR); j = min(len(mix), i+n)
    mix[i:j] += x[:j-i]
# 1. the finjan shake: three clinks on the wiggle's turns, each softer
for k, (t, g) in enumerate([(2.871, -4), (3.014, -8), (3.157, -12)]): place(f'shake_{k+1}', t, 0.0, g)
# 2. كفي appears
place('appear', 6.57, 0.02, +3)
# 3. scene change to the beans
place('whoosh', 8.20, 0.24, -4)
# 4. seven bags: six slides, peak on each move's fastest frame
peaks = [0.11, 0.15, 0.14, 0.14, 0.13, 0.14]
for k in range(6): place(f'slide_{k+1}', 9.17 + 0.75*k, peaks[k], [-3, -2, -4, -2, -4, -2][k])
# 5. the pour photo: a real pour under the scene
place('pour', 14.30, 0.0, -4, seg=(1.3, 3.9), fade_in=0.3, fade_out=0.5)
# 6. Coming soon: a soft low hit as the words land
place('logo', 17.05, 0.30, 0)
pk = np.abs(mix).max(); mix *= 10**(-2/20) / pk          # peak at -2 dBFS
sf.write(OUTWAV, mix.astype(np.float32), SR, subtype='PCM_24')
print('written', OUTWAV, 'peak -2 dBFS')

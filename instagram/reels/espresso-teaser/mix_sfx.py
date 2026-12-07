# Replaces the espresso teaser's AI sound with earshot sounds placed on its frames. Times measured from the video.
import sys, numpy as np, soundfile as sf
KIT, OUTWAV = sys.argv[1], sys.argv[2]
SR, DUR = 48000, 15.9667
mix = np.zeros((int(SR*DUR), 2))
def load(name):
    x, sr = sf.read(f'{KIT}/{name}.wav', always_2d=True)
    if sr != SR:
        import soxr; x = soxr.resample(x, sr, SR)
    return x if x.shape[1] == 2 else np.repeat(x, 2, axis=1)
def place(name, at, gain_db=0.0, seg=None, fade_in=0.0, fade_out=0.0, peak_s=0.0):
    x = load(name).copy()
    if seg: x = x[int(seg[0]*SR):int(seg[1]*SR)]
    x *= 10**(gain_db/20)
    if fade_in: k = int(fade_in*SR); x[:k] *= np.linspace(0, 1, k)[:, None]
    if fade_out: k = int(fade_out*SR); x[-k:] *= np.linspace(1, 0, k)[:, None]
    i = max(0, int((at - peak_s)*SR)); j = min(len(mix), i+len(x)); mix[i:j] += x[:j-i]
# room tone under everything, very low, so the film never drops to digital silence
place('bed', 0.0, -24, seg=(0, DUR), fade_in=1.0, fade_out=1.2)
# 0-3.8 s: hot water poured into the tank (picture fades in from black over 1 s; dip to black at 3.8)
place('pour', 0.0, -9, seg=(0.9, 4.75), fade_in=0.7, fade_out=0.3)
# 4.1-6.5 s: needle tool in the grounds: left quiet on purpose (no honest sound in the catalogue)
# 6.95 s: the finger presses the power button
place('click', 6.95, -11)
# 8.5 s: the lights come on, the pump starts and runs through the extraction
place('pump', 8.60, -9, fade_in=0.2, fade_out=0.5)
# 9.45-11.1 s: the espresso stream into the cup, then the last drops
place('stream', 9.45, +4, seg=(0.5, 2.3), fade_in=0.2, fade_out=0.35)
place('drop_1', 11.35, -10); place('drop_2', 11.62, -14)
# 12.55 s: the logo becomes readable: one soft low hit
place('logo', 12.55, 0, peak_s=0.30)
pk = np.abs(mix).max(); mix *= 10**(-2/20) / pk
sf.write(OUTWAV, mix.astype(np.float32), SR, subtype='PCM_24')

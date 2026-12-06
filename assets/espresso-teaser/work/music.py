# Teaser soundtrack: 90 BPM, D major, 20 s. Warm pad, soft pulse that builds, one low hit on the reveal, a chime on the end card.
import numpy as np, wave, sys
SR = 48000; BPM = 90; BEAT = 60 / BPM
NOREV = len(sys.argv) > 2 and sys.argv[2] == "noreveal"  # end card straight after the pour, no device shot
DUR = 16.0 if NOREV else 20.0; CHIME = 12.0 if NOREV else 16.0
t = np.arange(int(SR * DUR)) / SR
out = np.zeros_like(t)

def note(f): return 440 * 2 ** ((f - 69) / 12)
def env(start, length, a=0.05, r=0.3):
    e = np.zeros_like(t); i0 = int(start * SR); i1 = min(len(t), int((start + length + r) * SR))
    tt = t[i0:i1] - start
    e[i0:i1] = np.clip(tt / a, 0, 1) * np.where(tt > length, np.exp(-(tt - length) / (r / 4)), 1)
    return e

# Pad: two bars per chord (8 beats = 5.33 s). Dmaj9 -> Bm7 -> Gmaj7 -> (reveal) Dmaj9
chords = [[50, 57, 61, 64, 66], [47, 54, 57, 62, 66], [43, 50, 54, 59, 62], [50, 57, 62, 64, 69]]
starts = [0, 16 / 3, 32 / 3, 12.0]  # last chord lands on the reveal
for i, ch in enumerate(chords):
    s = starts[i]; L = (starts[i + 1] if i + 1 < len(starts) else DUR) - s
    e = env(s, L - 0.4, a=1.2 if i == 0 else 0.6, r=1.5)
    for m in ch:
        f = note(m)
        for det in (-0.12, 0.12):
            ff = f * 2 ** (det / 12)
            out += 0.035 * e * (np.sin(2 * np.pi * ff * t) + 0.3 * np.sin(2 * np.pi * 2 * ff * t + 0.5))

# Soft kick on every beat from 4 s to 12 s, getting louder; then a held low hit at 12 s
def kick(at, g):
    i0 = int(at * SR); n = int(0.45 * SR); tt = np.arange(n) / SR
    f = 48 + 70 * np.exp(-tt * 28); ph = 2 * np.pi * np.cumsum(f) / SR
    seg = g * np.sin(ph) * np.exp(-tt * 7)
    out[i0:i0 + n] += seg[:len(out) - i0]
b = 4.0
while b < 11.99:
    kick(b, 0.12 + 0.18 * (b - 4) / 8); b += BEAT
# Riser into the reveal (filtered noise swell 10.67 -> 12)
rng = np.random.default_rng(7); nz = rng.standard_normal(len(t))
nz = np.convolve(nz, np.ones(24) / 24, mode="same")
sw = np.clip((t - 10.67) / 1.33, 0, 1) ** 2 * (t < 12)
out += 0.25 * nz * sw
# Reveal: deep boom
kick(12.0, 0.55)
i0 = int(12 * SR); n = int(3.5 * SR); tt = np.arange(n) / SR
out[i0:i0 + n] += 0.18 * np.sin(2 * np.pi * note(38) * tt) * np.exp(-tt * 1.2)
# End card chime at 16 s and a softer echo
for at, g in ((CHIME, 0.09), (CHIME + BEAT * 1.5, 0.04)):
    i0 = int(at * SR); n = int(3.5 * SR); tt = np.arange(n) / SR
    for m, w in ((81, 1), (88, 0.5), (93, 0.25)):
        seg = g * w * np.sin(2 * np.pi * note(m) * tt) * np.exp(-tt * 1.6)
        out[i0:i0 + n] += seg[:len(out) - i0]
# Button click at 8 s (clip 3 press), quiet
i0 = int(8.0 * SR); n = int(0.03 * SR)
out[i0:i0 + n] += 0.12 * rng.standard_normal(n) * np.exp(-np.arange(n) / (0.004 * SR))

# Fade in/out, soft limit
out *= np.clip(t / 0.8, 0, 1) * np.clip((DUR - t) / 1.5, 0, 1)
out = np.tanh(out * 1.4) / np.tanh(1.4) * 0.8
st = np.stack([out, np.roll(out, 240) * 0.98], 1)  # tiny width
pcm = (np.clip(st, -1, 1) * 32767).astype(np.int16)
with wave.open(sys.argv[1], "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())

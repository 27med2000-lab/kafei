# Sound design for the 16 s teaser (no music): each sound sits on what is on screen.
# 0-4 water pour + steam | 4-6.67 needles stirring grounds | 6.67-9.33 button click, LED ticks, pump starts
# 9.33-12 espresso streams then drips | 12-16 end card: one ceramic "tink", room tone fades out
import numpy as np, wave, sys
SR = 48000; DUR = 16.0; N = int(SR * DUR)
rng = np.random.default_rng(11)
t = np.arange(N) / SR
L = np.zeros(N); R = np.zeros(N)

def band(x, lo, hi):  # FFT band-pass
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR)
    X[(f < lo) | (f > hi)] = 0
    return np.fft.irfft(X, len(x))
def ramp(a, b, fa=0.3, fb=0.3):  # 0..1 window from a to b with fades
    return np.clip((t - a) / fa, 0, 1) * np.clip((b - t) / fb, 0, 1)
def add(sig, at, g=1.0, pan=0.0):
    i0 = int(at * SR); n = min(len(sig), N - i0)
    if n <= 0: return
    L[i0:i0 + n] += sig[:n] * g * (1 - max(pan, 0)); R[i0:i0 + n] += sig[:n] * g * (1 + min(pan, 0))
def bubble(f0, dec, rise=0.15):  # Minnaert bubble: decaying sine with a slight upward chirp
    n = int(dec * 6 * SR); tt = np.arange(n) / SR
    f = f0 * (1 + rise * tt / dec / 6)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt / dec) * np.clip(tt / 0.0015, 0, 1)
def grain(lo, hi, ms):
    n = int(ms / 1000 * SR); g = band(rng.standard_normal(n * 4), lo, hi)[:n]
    return g * np.hanning(n)

# Room tone under everything
room = band(rng.standard_normal(N), 60, 900) * 0.010
L += room; R += np.roll(room, 777)

# 1. Water pour (0.2-4.0): bubbles + bright splash bed; steam hiss swells
env = ramp(0.25, 3.95, 0.35, 0.3)
bed = band(rng.standard_normal(N), 900, 7000) * env * 0.05
L += bed; R += np.roll(bed, 300)
for at in np.sort(rng.uniform(0.3, 3.9, 520)):
    add(bubble(rng.uniform(500, 2600), rng.uniform(0.006, 0.02)), at, rng.uniform(0.02, 0.07) * env[int(at * SR)], pan=rng.uniform(-0.3, 0.3))
hiss = band(rng.standard_normal(N), 4500, 14000) * ramp(0.6, 4.1, 1.5, 0.4) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.7 * t)) * 0.03
L += hiss; R += np.roll(hiss, 500)

# 2. Needles stirring grounds (4.0-6.67): two slow circles of fine scratches + faint metal ticks
for at in np.arange(4.12, 6.5, 0.006):
    ph = (at - 4.12) / 1.15  # one circle per ~1.15 s
    dens = 0.5 + 0.5 * np.sin(2 * np.pi * ph)
    if rng.random() < 0.25 + 0.6 * dens:
        add(grain(1800, 7500, rng.uniform(4, 14)), at, 0.05 + 0.05 * dens, pan=0.35 * np.sin(2 * np.pi * ph))
for at in rng.uniform(4.2, 6.4, 7):
    add(bubble(rng.uniform(5200, 7400), 0.004, 0), at, 0.02)

# 3. Button (6.67-9.33): press click at 6.9, release at 7.95, four LED ticks, then the pump
add(grain(1500, 5000, 3) * 3, 6.90, 0.35); add(bubble(1100, 0.003, 0), 6.90, 0.35)
add(grain(2500, 6000, 2) * 2, 7.95, 0.18)
for k in range(4):
    add(np.sin(2 * np.pi * (1400 + 140 * k) * np.arange(int(0.05 * SR)) / SR) * np.exp(-np.arange(int(0.05 * SR)) / SR / 0.012), 8.25 + 0.15 * k, 0.035)
pump_env = np.clip((t - 8.5) / 0.6, 0, 1) * np.clip((12.1 - t) / 0.5, 0, 1)
pump = (np.sin(2 * np.pi * 100 * t) + 0.5 * np.sin(2 * np.pi * 200 * t + 0.3) + 0.25 * np.sign(np.sin(2 * np.pi * 50 * t)) * 0.4)
pump = band(pump + 0.3 * rng.standard_normal(N), 90, 1200) * (0.85 + 0.15 * np.sin(2 * np.pi * 6 * t)) * pump_env * 0.02
L += pump; R += pump

# 4. Espresso (9.33-12): thick streams (low bubbles + trickle bed) 9.4-11.0, then single drips
s_env = ramp(9.4, 11.05, 0.2, 0.35)
trick = band(rng.standard_normal(N), 300, 3500) * s_env * (0.6 + 0.4 * np.abs(np.sin(2 * np.pi * 9 * t))) * 0.04
L += trick; R += np.roll(trick, 200)
for at in np.sort(rng.uniform(9.45, 11.0, 260)):
    add(bubble(rng.uniform(250, 1100), rng.uniform(0.01, 0.03), 0.25), at, rng.uniform(0.02, 0.06) * s_env[int(at * SR)])
for at in (11.15, 11.42, 11.63, 11.86):
    add(bubble(rng.uniform(700, 1000), 0.025, 0.4), at, 0.10)

# 5. End card (12-16): one ceramic tink at 12.25, a soft echo, then quiet
def tink():
    n = int(1.6 * SR); tt = np.arange(n) / SR
    s = sum(a * np.sin(2 * np.pi * f * tt) * np.exp(-tt / d) for f, a, d in ((2960, 1, 0.45), (4410, 0.5, 0.3), (6120, 0.3, 0.18), (8350, 0.15, 0.1)))
    return s * np.clip(tt / 0.0008, 0, 1)
add(tink(), 12.25, 0.07, pan=0.1)
add(tink(), 12.25 + 0.21, 0.015, pan=-0.2)

# Master: fade in/out, gentle limit
fade = np.clip(t / 0.4, 0, 1) * np.clip((DUR - t) / 1.6, 0, 1)
st = np.stack([L, R], 1) * fade[:, None]
st = np.tanh(st / 0.5) * 0.5
st *= 0.89 / np.abs(st).max()
with wave.open(sys.argv[1], "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st * 32767).astype(np.int16).tobytes())

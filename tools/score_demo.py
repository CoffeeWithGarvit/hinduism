"""Raktabija demo v2: a score and SFX per section, with hits locked to the narration.
Writes music.wav (score, ducked later under the voice) and sfx.wav (hits, not ducked)."""
import numpy as np, wave, sys
SR = 48000; T = 15.0; N = int(SR * T); OUT = sys.argv[1]
R = np.random.default_rng(1)

# ---------------- helpers
def tt(n): return np.arange(n) / SR
def fft_filter(x, lo=0, hi=SR / 2, order=4):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR)
    g = np.ones_like(f)
    if hi < SR / 2: g *= 1 / (1 + (f / hi) ** order)
    if lo > 0: g *= 1 / (1 + (lo / np.maximum(f, 1e-3)) ** order)
    return np.fft.irfft(X * g, len(x))
def noise(n, seed): return np.random.default_rng(seed).standard_normal(n)
def norm(x): return x / (np.abs(x).max() + 1e-9)
def env(n, a, d, hold=0.0):
    e = np.ones(n); A = max(1, int(a * SR)); H = int(hold * SR)
    e[:A] = np.linspace(0, 1, A); e[A + H:] = np.exp(-np.arange(n - A - H) / (d * SR)); return e
def place(buf, sig, at, g=1.0):
    i = int(at * SR)
    if i < 0: sig = sig[-i:]; i = 0
    j = min(len(buf), i + len(sig)); buf[i:j] += g * sig[:j - i]
def saw(fq, n, ph=0.0):
    p = np.cumsum(np.broadcast_to(fq, (n,)) / SR) + ph; return 2 * (p % 1) - 1
def sweep_band(x, c0, c1, q=0.35, frame=2048):
    """band-pass whose centre glides from c0 to c1 (overlap-add)"""
    n = len(x); hop = frame // 2; w = np.hanning(frame); y = np.zeros(n + frame)
    f = np.fft.rfftfreq(frame, 1 / SR); xs = np.concatenate([x, np.zeros(frame)])
    for k, s in enumerate(range(0, n, hop)):
        u = s / max(1, n); c = c0 * (c1 / c0) ** u
        g = np.exp(-0.5 * (np.log(np.maximum(f, 1) / c) / q) ** 2)
        y[s:s + frame] += np.fft.irfft(np.fft.rfft(xs[s:s + frame] * w) * g, frame) * w
    return y[:n]
IR = None
def reverb(x, secs=2.2, mix=0.35, seed=5, damp=3000):
    global IR
    n = int(secs * SR)
    ir = noise(n, seed) * np.exp(-tt(n) * 6.9 / secs); ir = fft_filter(ir, 120, damp); ir /= np.sqrt((ir ** 2).sum())
    L = len(x) + n; F = 1 << (L - 1).bit_length()
    wet = np.fft.irfft(np.fft.rfft(x, F) * np.fft.rfft(ir, F), F)[:L]
    out = np.zeros(L); out[:len(x)] += x * (1 - mix); out += wet * mix * 3; return out
def sat(x, k=2.5): return np.tanh(k * x) / np.tanh(k)

# ---------------- instruments
def boom(d=3.0, f0=110, f1=28, g=1.0, seed=0):
    n = int(d * SR); t = tt(n); fq = f1 + (f0 - f1) * np.exp(-t * 7)
    s = np.sin(2 * np.pi * np.cumsum(fq) / SR) * env(n, 0.003, 0.9)
    s += 0.6 * fft_filter(noise(n, seed), 40, 900) * env(n, 0.001, 0.08)   # skin / debris
    s += 0.25 * fft_filter(noise(n, seed + 1), 2000, 9000) * env(n, 0.001, 0.02)  # crack
    return g * sat(s, 1.8)
def taiko(g=1.0, f0=95, f1=55, d=0.9, seed=0):
    n = int(d * SR); t = tt(n); fq = f1 + (f0 - f1) * np.exp(-t * 18)
    s = np.sin(2 * np.pi * np.cumsum(fq) / SR) * env(n, 0.002, 0.22)
    s += 0.35 * fft_filter(noise(n, seed), 100, 1500) * env(n, 0.001, 0.03)
    return g * s
def whoosh(d, c0, c1, seed, q=0.4):
    n = int(d * SR); x = sweep_band(noise(n, seed), c0, c1, q)
    return norm(x) * np.sin(np.pi * np.linspace(0, 1, n)) ** 1.5
def shing(d=1.6, seed=0):
    n = int(d * SR); t = tt(n)
    parts = [(1830, .5, 3.0), (2710, .35, 4.0), (3620, .3, 5.0), (4890, .2, 7.0), (6230, .12, 9.0)]
    s = sum(a * np.sin(2 * np.pi * f * t * (1 + 0.002 * np.sin(2 * np.pi * 6 * t))) * np.exp(-t * k) for f, a, k in parts)
    s += 0.5 * fft_filter(noise(n, seed), 3000, 12000) * env(n, 0.001, 0.04)
    return norm(s)
def gush(d=0.9, seed=0):
    n = int(d * SR); x = fft_filter(noise(n, seed), 150, 1400)
    am = 0.5 + 0.5 * np.abs(np.sin(2 * np.pi * 23 * tt(n) + noise(n, seed + 1).cumsum() / SR * 30))
    return norm(x * am) * env(n, 0.02, 0.3)
def splat(seed=0, g=1.0):
    n = int(0.35 * SR); x = fft_filter(noise(n, seed), 80, 700) * env(n, 0.001, 0.05)
    x += 0.5 * np.sin(2 * np.pi * (70 + 40 * np.exp(-tt(n) * 30)) * tt(n)) * env(n, 0.001, 0.08)
    return g * norm(x)
def drip(fq=900, seed=0):
    n = int(0.4 * SR); t = tt(n); f = fq * (1 + 1.2 * np.exp(-t * 40))
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, 0.001, 0.06)
def growl(d=1.5, f=55, seed=0):
    n = int(d * SR); t = tt(n); fq = f * (1 + 0.08 * np.sin(2 * np.pi * 5.5 * t)) * (1 + 0.15 * t / d)
    x = saw(fq, n) + 0.6 * saw(fq * 1.007, n)
    x *= 0.6 + 0.4 * np.abs(fft_filter(noise(n, seed), 0, 30)) * 3
    y = sum(sweep_band(x, c, c * 1.4, 0.25) * a for c, a in [(380, 1.0), (900, 0.6), (2300, 0.25)])
    return sat(norm(y) * np.sin(np.pi * np.linspace(0, 1, n)) ** 0.7, 1.5)
def roar(d, seed=0, n_voices=9):
    return norm(sum(growl(d, 45 + 40 * np.random.default_rng(seed + i).random(), seed + i) for i in range(n_voices)) + 0.6 * fft_filter(noise(int(d * SR), seed + 99), 200, 2500))
def strings(notes, n, trem=11.0, cut=1800, seed=0):
    t = tt(n); x = sum(saw(f * (1 + 0.003 * k), n, ph=0.13 * k) for f in notes for k in (-1, 0, 1))
    x = fft_filter(x, 80, cut); x *= 0.65 + 0.35 * np.sin(2 * np.pi * trem * t); return norm(x)
def brass(notes, d, seed=0):
    n = int(d * SR); x = sum(saw(f, n) + saw(f * 1.004, n) for f in notes)
    bright = fft_filter(x, 60, 2400); dark = fft_filter(x, 60, 600)
    e = env(n, 0.01, 0.6); return sat(norm(bright * e + dark * (1 - e) * env(n, 0.01, 1.4)), 2.0)
def choir(notes, d, seed=0):
    n = int(d * SR); t = tt(n)
    x = sum(saw(f * (1 + 0.004 * np.sin(2 * np.pi * (4.7 + k) * t + k)), n) for f in notes for k in range(3))
    y = sum(sweep_band(x, c, c, 0.18) * a for c, a in [(700, 1.0), (1150, 0.7), (2600, 0.25)])  # "ah"
    return norm(y) * env(n, 0.25, 1.6, 0.4)
def riser(d, c0=150, c1=4000, seed=0):
    n = int(d * SR); x = sweep_band(noise(n, seed), c0, c1, 0.5)
    return norm(x) * np.linspace(0, 1, n) ** 2.5
def reverse_swell(d, seed=0):
    return reverb(boom(1.2, 90, 40, 1.0, seed), 1.6, 0.9)[: int(d * SR)][::-1] * np.linspace(0, 1, int(d * SR)) ** 2

D = 36.71  # D1: the whole demo sits in D phrygian (D, Eb, F, A)
m = np.zeros(N); s = np.zeros(N)

# ================= SECTION 1  0.0-4.1  THE HORDE: war drums, rising strings, distant roar
n1 = int(4.1 * SR); t1 = tt(n1)
drone = fft_filter(saw(D * 2, n1) + saw(D * 2 * 1.005, n1) + 0.7 * np.sin(2 * np.pi * D * t1), 0, 400)
m[:n1] += 0.55 * norm(drone) * np.clip(t1 / 0.6, 0, 1)
st = strings([D * 8, D * 8 * 16 / 15, D * 12], n1, trem=12)          # D, Eb, A cluster tremolo
m[:n1] += 0.35 * st * np.linspace(0.15, 1, n1) ** 2
place(m, 0.35 * roar(3.3, 10) * np.linspace(0.2, 1, int(3.3 * SR)), 0.1)  # the horde, far away
for k, at in enumerate(np.arange(0.0, 3.0, 0.375)):                  # war drums, 80 bpm 8ths, louder each bar
    place(m, taiko(0.35 + 0.08 * (k % 4 == 0) + 0.05 * k / 8, seed=k), at)
place(s, reverb(boom(3.0, 120, 30, 1.0, 1), 2.5, 0.35), 3.09, 0.9)     # 'demon'
place(s, 0.5 * whoosh(0.9, 200, 1500, 2), 2.25)                       # camera push on 'copies'
place(s, 0.35 * reverse_swell(0.9, 3), 2.2)                           # suck-in before the hit

# ================= SECTION 2  4.1-7.9  THE CUT: near silence, heartbeat, riser, slash, blood
for at in (4.15, 4.75):                                               # heartbeat in the gap
    place(m, taiko(0.5, 70, 40, 0.6, 20), at); place(m, taiko(0.3, 70, 40, 0.6, 21), at + 0.22)
place(m, 0.22 * strings([D * 16, D * 16 * 16 / 15], int(1.3 * SR), trem=16, cut=5000), 4.05)  # high nervous strings
place(s, 0.45 * riser(1.15, 200, 6000, 30), 4.2)                     # pull to the cut
place(s, 0.6 * reverse_swell(1.1, 31), 4.25)
HIT = 5.35
place(s, 0.8 * whoosh(0.35, 800, 7000, 32, 0.3), HIT - 0.3)           # blade
place(s, 0.45 * reverb(shing(1.6, 33), 1.8, 0.3), HIT)               # steel
place(s, 0.9 * reverb(boom(2.4, 140, 26, 1.0, 34), 2.2, 0.3), HIT)   # impact
place(s, 0.6 * splat(35), HIT + 0.02)                                 # flesh
place(m, 0.4 * reverb(brass([D * 2, D * 4, D * 4 * 16 / 15, D * 6], 2.4, 36), 2.5, 0.35), HIT)  # dissonant stab
n2 = int(2.6 * SR)
place(m, 0.3 * strings([D * 4, D * 4 * 16 / 15], n2, trem=8, cut=900) * np.linspace(1, 0.4, n2), HIT + 0.2)  # low dread
place(s, 0.55 * reverb(gush(0.9, 37), 1.2, 0.25), 6.25)               # 'blood' spurts
for i, at in enumerate([7.05, 7.12, 7.18, 7.24, 7.31, 7.4, 7.5]):    # 'ground'
    place(s, splat(40 + i, 0.5 + 0.1 * (i == 0)), at)
place(s, 0.7 * boom(1.4, 90, 35, 1.0, 48), 7.12)

# ================= SECTION 3  7.9-15.0  THE MULTIPLICATION: drips, ostinato, growls, the big hit
for i, at in enumerate([8.83, 8.93, 9.03, 9.13, 9.23]):              # each drop lands
    place(s, reverb(drip(700 + 120 * i, 50 + i), 1.6, 0.5), at, 0.35)
n3 = int(7.1 * SR); t3 = tt(n3)
pulse = np.zeros(n3)                                                  # ostinato: D-Eb, quickening
tt_, k = 9.45 - 7.9, 0
while tt_ < 13.0 - 7.9:
    f = D * 2 * (16 / 15 if (k // 4) % 2 else 1)
    n = int(0.25 * SR); seg = fft_filter(saw(f, n) + saw(f * 2, n) * 0.4, 0, 700) * env(n, 0.003, 0.12)
    place(pulse, seg, tt_, 0.5); place(pulse, taiko(0.35 if k % 2 else 0.55, seed=60 + k), tt_)
    tt_ += 0.30 * (1 - 0.35 * (tt_ - 1.55) / 3.5); k += 1
m[int(7.9 * SR):int(7.9 * SR) + n3] += pulse
m[int(7.9 * SR):int(7.9 * SR) + n3] += 0.25 * strings([D * 4, D * 6, D * 8 * 16 / 15], n3, trem=10, cut=1400) * np.clip((t3 - 1.4) / 4, 0, 1) ** 1.5
rise = [9.67, 9.83, 10.0, 10.17, 10.33]                               # the five demons break the ground
for i, at in enumerate(rise):
    place(s, 0.22 * growl(1.3, 48 + 6 * i, 70 + i), at)
    place(s, 0.4 * boom(1.2, 80, 32, 1.0, 75 + i), at + 0.55)          # foot lands
place(s, 0.3 * whoosh(1.0, 100, 900, 80), 9.5)                        # earth tears
place(s, 0.4 * reverb(shing(1.4, 81) * 0.7, 1.5, 0.4), 11.74)         # 'tall': the measuring line rings
for i, at in enumerate([11.85, 12.1, 12.35]):                         # demons step forward
    place(s, 0.3 * boom(0.8, 70, 35, 1.0, 82 + i), at)
place(s, 0.55 * riser(0.9, 120, 5000, 85), 12.17)                     # build to 'strong'
place(s, 0.6 * reverse_swell(0.85, 86), 12.22)
BIG = 13.07
place(s, reverb(boom(3.5, 150, 24, 1.0, 87), 3.0, 0.4), BIG)
for j in range(4): place(s, taiko(0.8, 110 - 10 * j, 50, 1.2, 88 + j), BIG + 0.012 * j)  # drum ensemble
place(s, 0.55 * reverb(roar(1.9, 90, 12), 2.0, 0.35), BIG + 0.05)      # the horde answers
place(m, 0.6 * reverb(choir([D * 4, D * 6, D * 8, D * 8 * 6 / 5], 1.9, 91), 2.5, 0.45), BIG)
place(m, 0.5 * reverb(brass([D * 2, D * 3, D * 4, D * 6], 1.9, 92), 2.5, 0.4), BIG)

# fades
fade = np.clip((T - np.arange(N) / SR) / 0.9, 0, 1); m *= fade; s *= fade
def wr(path, x, g):
    x = norm(x) * g; y = (np.clip(x, -1, 1) * 32767).astype('<i2'); y = np.stack([y, y], 1).ravel()
    with wave.open(path, 'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(y.tobytes())
wr(OUT + '/music.wav', m, 0.5); wr(OUT + '/sfx.wav', s, 0.7)
print('ok')

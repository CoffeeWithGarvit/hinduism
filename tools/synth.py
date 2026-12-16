"""Raktabija demo v2: a score and SFX per section, with hits locked to the narration.
Writes music.wav (score, ducked later under the voice) and sfx.wav (hits, not ducked)."""
import numpy as np, wave, sys
SR = 48000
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


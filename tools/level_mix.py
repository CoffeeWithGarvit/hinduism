"""Level every layer against the voice and write the final mixed audio.
voice: EQ + compression (ffmpeg), normalised to -16 LUFS
score: rides at least 16 dB under the voice while it speaks, max -32 LUFS-momentary in gaps
sfx:   rides at least 8 dB under the voice's phrase loudness (hits included), max -24 in gaps
then a peak limiter at -1.5 dBFS and a final gain to -14 LUFS integrated.
usage: python3 tools/level_mix.py vo.mp3 music.flac sfx.flac out.wav"""
import sys, subprocess, numpy as np, pyloudnorm as pyln
SR = 48000
vo_p, mu_p, fx_p, out_p = sys.argv[1:5]
def load(p, af=None):
    cmd = ['ffmpeg', '-v', 'error', '-i', p] + (['-af', af] if af else []) + ['-ac', '1', '-ar', str(SR), '-f', 'f32le', '-']
    return np.frombuffer(subprocess.run(cmd, capture_output=True, check=True).stdout, np.float32).astype(np.float64)
VO_CHAIN = ('highpass=f=70,equalizer=f=130:t=q:w=1:g=3,equalizer=f=3200:t=q:w=1.2:g=2.5,'
            'acompressor=threshold=0.08:ratio=4:attack=5:release=90:makeup=2,aecho=0.85:0.5:35|65:0.12|0.08')
v, m, s = load(vo_p, VO_CHAIN), load(mu_p), load(fx_p)
N = max(len(m), len(s), len(v))  # whole length (the demo was 15 s)
v, m, s = [np.pad(x, (0, max(0, N - len(x))))[:N] for x in (v, m, s)]
meter = pyln.Meter(SR)
v *= 10 ** ((-16 - meter.integrated_loudness(v)) / 20)

def kw(x):  # K-weighting approximation: high-pass ~100 Hz + high-shelf presence
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR)
    g = 1 / np.sqrt(1 + (100 / np.maximum(f, 1)) ** 4) * (1 + 0.58 * (1 / (1 + (1500 / np.maximum(f, 1)) ** 2)))
    return np.fft.irfft(X * g, len(x))
def momentary(x, win=0.4, hop=0.01):
    y = kw(x) ** 2; c = np.concatenate([[0], np.cumsum(y)]); W = int(win * SR); H = int(hop * SR)
    idx = np.arange(0, len(x), H); a = np.clip(idx - W // 2, 0, len(x)); b = np.clip(idx + W // 2, 0, len(x))
    return idx, 10 * np.log10((c[b] - c[a]) / np.maximum(b - a, 1) + 1e-12) - 0.691
_, Lv = momentary(v)
idx, _ = momentary(v)
# hold the voice's phrase level (max over 0.6 s) so ceilings don't dip at word edges
from numpy.lib.stride_tricks import sliding_window_view as swv
Vh = swv(np.pad(Lv, 30, constant_values=-70), 61).max(1)
Lv_s = Vh; spk_s = Vh > -24  # really speaking (phrase level near -16)
def ceiling(under, gap):
    # under the voice wherever it speaks; the looser gap ceiling only where the voice is silent
    return np.where(Vh > -36, Vh - under, np.maximum(Vh - under, gap))
def ride_curve(x, ceil):
    _, L = momentary(x)
    g_db = np.minimum(0, ceil - L)
    g_db = np.lib.stride_tricks.sliding_window_view(np.pad(g_db, 12, mode='edge'), 25).min(1)  # look ahead 0.12 s so fast hits never poke through
    out = np.empty_like(g_db); cur = 0.0; a = np.exp(-0.01 / 0.02); r = np.exp(-0.01 / 0.3)
    for i, t in enumerate(g_db):
        cur = a * cur + (1 - a) * t if t < cur else r * cur + (1 - r) * t
        out[i] = cur
    return x * 10 ** (np.interp(np.arange(len(x)), idx, out) / 20)
# Garvit 2026-12-16: score and sfx 15% higher (x1.15 amplitude = +1.2 dB) than the v3 levels
B = 20 * np.log10(1.15)
m2 = ride_curve(m, ceiling(18, -34))  # Bhasmasura: Garvit wants the bgm lower, words always clear
s2 = ride_curve(s, ceiling(8, -24))
mix = v + m2 + s2
# peak limiter, 5 ms lookahead
pk = np.abs(mix); lim = 10 ** (-2.0 / 20)
need = np.minimum(1, lim / np.maximum(pk, 1e-9))
la = int(0.005 * SR)
B32 = 32; n32 = -(-N // B32)  # work in 32-sample blocks: same limiter, much faster
nb = np.pad(need, (0, n32 * B32 - N), constant_values=1).reshape(n32, B32).min(1)
k = la // B32 + 1; nb = np.lib.stride_tricks.sliding_window_view(np.pad(nb, (1, k), constant_values=1), k + 2).min(1)
gb = np.empty(n32); cur = 1.0; rel = np.exp(-B32 / (0.08 * SR))
for i, t in enumerate(nb):
    cur = t if t < cur else rel * cur + (1 - rel) * t
    gb[i] = cur
g = np.minimum(np.interp(np.arange(N), np.arange(n32) * B32 + B32 / 2, gb), 1)
mix *= g
mix *= 10 ** ((-17.01 - meter.integrated_loudness(mix)) / 20)  # mono measured; dual-mono stereo reads +3 dB = -14
mix = np.clip(mix, -lim, lim)
# report
def lu(x): return meter.integrated_loudness(x) if np.abs(x).max() > 1e-6 else -99
print('LUFS  voice %.1f  score %.1f  sfx %.1f  mix %.1f  peak %.1f dBFS' % (lu(v), lu(m2), lu(s2), lu(mix), 20 * np.log10(np.abs(mix).max())))
_, Lm = momentary(m2); _, Ls = momentary(s2)
print('while speaking: sfx under voice by min %.1f dB, score by min %.1f dB' % (np.min((Lv_s - Ls)[spk_s]), np.min((Lv_s - Lm)[spk_s])))
y = (np.stack([mix, mix], 1) * 32767).astype('<i2')
import wave
with wave.open(out_p, 'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(y.tobytes())
if '--debug' in sys.argv:
    d = (Lv_s - Ls); bad = np.where(spk_s & (d < 8))[0]
    for i in bad[::10][:40]: print('t=%.2f voice %.1f sfx %.1f score %.1f ceil %.1f' % (idx[i] / SR, Lv_s[i], Ls[i], Lm[i], ceiling(6, -22)[i]))

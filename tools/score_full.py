"""Raktabija full video: a score per SECTION (own instruments and energy) and SFX hits locked to
the narrator's words. Writes music.wav and sfx.wav; tools/level_mix.py then levels them under the voice.
usage: python3 tools/score_full.py outdir"""
import json, re, sys, os
import numpy as np
sys.path.insert(0, os.path.dirname(__file__))
from synth import *  # noqa: F401,F403  (helpers + instruments shared with the demo)

OUT = sys.argv[1]
W = json.load(open('src/data/words.json'))
S = json.load(open('src/data/sentences.json'))
T = S[-1]['e'] + 2.5
N = int(T * SR)
nrm = lambda x: re.sub(r"[^a-z0-9']", '', x.lower()).removesuffix("'s")


def cue(n, tok, nth=0):
    s = S[n - 1]; t = nrm(tok); k = 0
    for i in range(s['a'], s['b'] + 1):
        if nrm(W[i]['w']).startswith(t):
            if k == nth: return W[i]['s']
            k += 1
    print('cue not found', n, tok); return s['s']


def ss(n): return S[n - 1]['s']


D = 36.71
m = np.zeros(N + SR * 4); s = np.zeros(N + SR * 4)

# ---------------------------------------------------------------- extra instruments
def bell(f0=220, d=4.0, seed=0):
    n = int(d * SR); t = tt(n)
    parts = [(1, 1, 1.2), (2.01, .6, 1.8), (2.76, .5, 2.4), (5.4, .3, 4), (8.9, .15, 6)]
    x = sum(a * np.sin(2 * np.pi * f0 * r * t) * np.exp(-t * k) for r, a, k in parts)
    x += 0.3 * fft_filter(noise(n, seed), 2000, 9000) * env(n, 0.001, 0.01)
    return norm(x)
def crackle(d=1.6, seed=0):
    n = int(d * SR); r = np.random.default_rng(seed); x = np.zeros(n)
    for i in r.integers(0, n - 400, int(60 * d)): x[i:i + 300] += r.standard_normal(300) * np.exp(-np.arange(300) / 40) * r.random()
    x += 0.4 * fft_filter(noise(n, seed + 1), 200, 1200) * (0.5 + 0.5 * np.sin(np.pi * np.linspace(0, 1, n)))
    return norm(x) * np.sin(np.pi * np.linspace(0, 1, n)) ** 0.5
def crunch(seed=0):
    out = np.zeros(int(0.9 * SR)); r = np.random.default_rng(seed)
    for k in range(4):
        n = int(0.09 * SR); b = fft_filter(noise(n, seed + k), 300, 3500) * env(n, 0.001, 0.025)
        place(out, b, k * 0.17 + 0.02 * r.random(), 0.7 + 0.3 * r.random())
        place(out, splat(seed + 10 + k, 0.4), k * 0.17)
    return norm(out)
def howl(seed=0, d=1.8):
    n = int(d * SR); t = tt(n); r = np.random.default_rng(seed)
    f = (520 + 180 * np.sin(np.pi * t / d)) * (1 + 0.02 * np.sin(2 * np.pi * 6 * t)) * (0.9 + 0.2 * r.random())
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) + 0.3 * np.sin(4 * np.pi * np.cumsum(f) / SR)
    return norm(x) * np.sin(np.pi * np.linspace(0, 1, n)) ** 1.2
def thunder(seed=0):
    n = int(2.6 * SR); x = fft_filter(noise(n, seed), 1500, 9000) * env(n, 0.001, 0.05)
    return norm(x + boom(2.6, 90, 25, 1.0, seed + 1) * 0.9 + 0.5 * fft_filter(noise(n, seed + 2), 30, 300) * env(n, 0.05, 0.9))

# ---------------------------------------------------------------- hits on the words
def h_big(t, k):
    place(s, 0.5 * riser(0.9, 120, 5000, k), t - 0.9); place(s, 0.5 * reverse_swell(0.8, k + 1), t - 0.78)
    place(s, reverb(boom(3.2, 150, 24, 1.0, k + 2), 2.8, 0.4), t)
    for j in range(3): place(s, taiko(0.7, 110 - 10 * j, 50, 1.2, k + 3 + j), t + 0.012 * j)
    place(m, 0.45 * reverb(brass([D * 2, D * 3, D * 4, D * 6], 1.8, k + 7), 2.2, 0.4), t)
def h_boom(t, k): place(s, 0.75 * reverb(boom(2.2, 120, 30, 1.0, k), 2.0, 0.3), t)
def h_step(t, k): place(s, taiko(0.7, 85, 45, 0.9, k), t); place(s, 0.4 * boom(1.0, 70, 35, 1.0, k + 1), t)
def h_slash(t, k):
    place(s, 0.75 * whoosh(0.35, 800, 7000, k, 0.3), t - 0.3); place(s, 0.4 * reverb(shing(1.4, k + 1), 1.6, 0.3), t)
    place(s, 0.75 * boom(1.8, 140, 28, 1.0, k + 2), t); place(s, 0.6 * splat(k + 3), t + 0.02)
def h_stab(t, k):
    place(s, 0.6 * whoosh(0.3, 600, 5000, k, 0.3), t - 0.25); place(s, 0.7 * splat(k + 1), t); place(s, 0.5 * boom(1.2, 110, 40, 1.0, k + 2), t)
def h_gush(t, k): place(s, 0.6 * reverb(gush(0.9, k), 1.2, 0.25), t)
def h_splats(t, k):
    for i in range(6): place(s, splat(k + i, 0.55), t + i * 0.07)
    place(s, 0.6 * boom(1.3, 90, 35, 1.0, k + 9), t)
def h_drips(t, k):
    for i in range(5): place(s, reverb(drip(650 + 110 * i, k + i), 1.6, 0.5), t + i * 0.11, 0.35)
def h_growl(t, k): place(s, 0.35 * reverb(growl(1.4, 50, k), 1.4, 0.3), t - 0.1)
def h_roar(t, k): place(s, 0.5 * reverb(roar(1.8, k, 8), 1.8, 0.3), t)
def h_laugh(t, k):
    place(s, 0.5 * reverse_swell(0.8, k), t - 0.75); place(s, 0.6 * reverb(boom(2.0, 100, 30, 1.0, k + 1), 2.4, 0.5), t)
    place(m, 0.4 * reverb(choir([D * 4, D * 6, D * 8], 1.5, k + 2), 2.4, 0.5), t)
def h_choirhit(t, k):
    place(m, 0.55 * reverb(choir([D * 4, D * 6, D * 8, D * 10], 2.0, k), 2.6, 0.5), t - 0.05)
    place(s, 0.6 * reverb(boom(2.4, 110, 30, 1.0, k + 1), 2.6, 0.45), t); place(s, 0.3 * reverb(bell(D * 16, 3.0, k + 2), 2.0, 0.5), t)
def h_bell(t, k): place(s, 0.45 * reverb(bell(D * (8 if k % 2 else 6), 4.0, k), 2.5, 0.5), t)
def h_fire(t, k): place(s, 0.45 * crackle(1.6, k), t - 0.2); place(s, 0.3 * whoosh(0.8, 150, 1200, k + 1), t - 0.2)
def h_whoosh(t, k): place(s, 0.5 * whoosh(0.7, 200, 2500, k), t - 0.45)
def h_crunch(t, k): place(s, 0.6 * crunch(k), t)
def h_howl(t, k):
    for i in range(4): place(s, 0.22 * reverb(howl(k + i), 1.8, 0.45), t + i * 0.18)
def h_thunder(t, k): place(s, 0.75 * reverb(thunder(k), 2.0, 0.35), t)
def h_shock(t, k):
    place(s, 0.6 * reverse_swell(0.6, k), t - 0.6); place(s, reverb(boom(3.0, 160, 22, 1.0, k + 1), 3.0, 0.5), t)
    place(s, 0.4 * reverb(shing(2.0, k + 2), 2.4, 0.5), t)

H = dict(big=h_big, boom=h_boom, step=h_step, slash=h_slash, stab=h_stab, gush=h_gush, splats=h_splats, drips=h_drips, growl=h_growl,
         roar=h_roar, laugh=h_laugh, choirhit=h_choirhit, bell=h_bell, fire=h_fire, whoosh=h_whoosh, crunch=h_crunch, howl=h_howl,
         thunder=h_thunder, shock=h_shock)
HITS = """1 demon big|2 cuts slash|2 blood gush|2 ground splats|2 drop drips|2 stands growl|2 strong big|3 split whoosh|3 army boom|
4 laughs laugh|4 kali boom|4 four step|5 wide big|5 film fire|6 mahatmya whoosh|6 temples bell|6 navaratri bell|7 demon growl|7 stronger boom|
8 kali boom|8 eaten crunch|9 power thunder|10 blood gush|12 drank gush|12 wild roar|12 stepped boom|13 control boom|14 later fire|
16 darker big|16 deliberate drips|17 stolen boom|18 seat step|19 ambika choirhit|20 palace step|21 vow boom|22 husband step|23 hair whoosh|
24 hum shock|24 ash fire|25 raktabija growl|26 seed boom|26 remember drips|27 generals step|27 army roar|29 ink boom|30 tears gush|31 kali big|
33 skulls step|33 noose whoosh|34 red boom|35 tongue growl|37 eats crunch|38 elephants roar|38 bells bell|38 mouth crunch|39 teeth crunch|
40 hair stab|40 throat stab|41 kicks boom|41 crushes splats|42 discs whoosh|42 vanish crunch|42 storm thunder|43 laughs laugh|44 head slash|
45 munda slash|46 sacrifice boom|46 chamunda choirhit|48 fury boom|48 feed growl|50 ends boom|51 empties boom|52 march roar|54 one big|
55 pouring whoosh|56 mount choirhit|57 swan bell|58 bull step|58 snakes whoosh|59 peacock bell|60 garuda whoosh|61 boar growl|62 lion roar|
62 stars bell|63 thunderbolt thunder|64 mothers big|65 bursts big|65 jackals howl|66 shiva boom|67 crawl growl|68 feast howl|69 demons roar|
70 drains whoosh|71 tusks stab|72 claws stab|73 laughs laugh|73 fear boom|74 run roar|75 one boom|76 raktabija big|77 swings whoosh|
77 thunderbolt thunder|78 blood gush|78 rise growl|79 shape step|80 strength step|81 fury boom|82 demons roar|84 bleed big|86 say step|
88 shiva big|91 side boom|92 blessing choirhit|94 discus slash|95 thousands roar|96 spear stab|96 sword slash|96 trident stab|97 fountain gush|
97 army roar|98 covered boom|98 hope drips|100 wound stab|101 empty big|102 laughs laugh|103 wide big|104 swallow crunch|105 eat crunch|
106 die boom|107 spear slash|107 mouth growl|108 swings whoosh|108 feel boom|109 drinks gush|110 chews crunch|111 spear stab|112 thunderbolt thunder|
113 arrows whoosh|114 swords slash|115 earth drips|116 red boom|117 pale whoosh|117 falls big|119 drained drips|120 axe slash|120 pieces crunch|
121 rejoice choirhit|122 drunk boom|125 drunk big|127 dead boom|127 alone step|128 sneers growl|129 others boom|132 alone boom|134 look big|
135 flows whoosh|135 one choirhit|136 spear slash|136 shakes big|137 demon boom|139 never boom|140 himself roar|141 one big"""
hit_times = []
for k, item in enumerate(x.strip() for x in HITS.replace('\n', '').split('|')):
    n, tok, kind = item.split()
    t = cue(int(n), tok); H[kind](t, 1000 + 17 * k); hit_times.append(t)

# ---------------------------------------------------------------- the score, one per section
def pad(notes, L, cut=1600, trem=0.0, seed=0):
    n = int(L * SR); t = tt(n); x = sum(saw(f * (1 + 0.003 * k), n, ph=0.17 * k) for f in notes for k in (-1, 0, 1))
    x = fft_filter(x, 60, cut)
    if trem: x *= 0.65 + 0.35 * np.sin(2 * np.pi * trem * t)
    return norm(x)
def drone(L, f=D * 2):
    n = int(L * SR); t = tt(n)
    return norm(fft_filter(saw(f, n) + saw(f * 1.005, n) + 0.8 * np.sin(2 * np.pi * f / 2 * t), 0, 380))
def drums(L, bpm, pat='x.x.', g=0.5, f0=95, seed=0, accel=0.0):
    out = np.zeros(int(L * SR) + SR); t, k = 0.0, 0
    while t < L:
        c = pat[k % len(pat)]
        if c != '.': place(out, taiko(g * (1.0 if c == 'X' else 0.6), f0, 50, 0.8, seed + k), t)
        t += 60 / bpm / 2 * (1 - accel * t / L); k += 1
    return out[:int(L * SR)]
def ostinato(L, bpm, notes, g=0.5, seed=0, accel=0.0):
    out = np.zeros(int(L * SR) + SR); t, k = 0.0, 0
    while t < L:
        f = notes[(k // 2) % len(notes)]; n = int(0.22 * SR)
        place(out, fft_filter(saw(f, n) + 0.4 * saw(f * 2, n), 0, 900) * env(n, 0.003, 0.1), t, g)
        t += 60 / bpm / 2 * (1 - accel * t / L); k += 1
    return out[:int(L * SR)]
def tanpura(L, seed=0):
    out = np.zeros(int(L * SR) + 3 * SR); t, k = 0.0, 0; notes = [D * 3, D * 4, D * 4, D * 2]
    while t < L:
        f = notes[k % 4]; n = int(2.5 * SR); tt_ = tt(n)
        x = sum(np.sin(2 * np.pi * f * h * tt_) / h ** 1.2 * np.exp(-tt_ * (1.2 + 0.4 * h)) for h in range(1, 9))
        place(out, x, t, 0.35); t += 0.75; k += 1
    return norm(out[:int(L * SR)])
def heartbeat(L, bpm=56, g=0.6):
    out = np.zeros(int(L * SR) + SR); t = 0.0
    while t < L: place(out, taiko(g, 70, 40, 0.6, 7), t); place(out, taiko(g * 0.6, 70, 40, 0.6, 8), t + 0.22); t += 60 / bpm
    return out[:int(L * SR)]
def swell(L, x):  # a section grows through its length
    return x * np.linspace(0.35, 1, len(x)) ** 1.5

Eb, F, A, C, G = 16 / 15, 6 / 5, 3 / 2, 9 / 5, 4 / 3
def sec_hook(L):        # horde: drone, cluster tremolo strings, war drums
    return 0.5 * drone(L) + swell(L, 0.35 * pad([D * 8, D * 8 * Eb, D * 12], L, 1800, 12)) + drums(L, 80, 'X.x.x.x.', 0.45, seed=1)
def sec_mystery(L):     # questions: high nervous strings, low pulse, sparse drum
    return 0.35 * drone(L, D) + 0.25 * pad([D * 16, D * 16 * Eb], L, 5000, 16) + ostinato(L, 70, [D * 2, D * 2 * Eb], 0.35, 2) + drums(L, 35, 'X...', 0.4, seed=3)
def sec_text(L):        # scripture vs poster: tanpura, soft pad, a few bells live in the hits
    return 0.55 * tanpura(L, 4) + 0.2 * pad([D * 4, D * 6, D * 8], L, 900) + 0.3 * drone(L, D)
def sec_royal(L):       # two brothers, Ambika: slow regal march, brass bed
    return 0.3 * drone(L, D * 2) + 0.3 * pad([D * 4, D * 4 * F, D * 6], L, 1200) + drums(L, 64, 'X..x..x.', 0.5, seed=5) + 0.25 * tanpura(L, 6)
def sec_seed(L):        # Raktabija named / anger gets a body: sub drone, heartbeat, rising strings
    return 0.6 * drone(L, D) + heartbeat(L, 60, 0.6) + swell(L, 0.3 * pad([D * 8, D * 8 * Eb], L, 2500, 10))
def sec_kali(L):        # Kali eats an army: fast ostinato, pounding drums, choir bed
    return ostinato(L, 118, [D * 2, D * 2 * Eb, D * 2, D * 2 * F], 0.5, 7) + drums(L, 118, 'X.xxX.x.', 0.5, seed=8) + 0.2 * pad([D * 4, D * 6, D * 8 * Eb], L, 1400, 9) + 0.3 * drone(L)
def sec_reflect(L):     # "Hold on to that": still, low, ominous
    return 0.45 * drone(L, D) + 0.3 * pad([D * 4, D * 6, D * 8 * Eb], L, 900) + drums(L, 30, 'X...', 0.35, seed=10)
def sec_mothers(L):     # clans march, gods pour out the Mothers: march into bright choir and tanpura
    return drums(L, 96, 'X.x.X.xx', 0.45, seed=11) + 0.3 * tanpura(L, 12) + swell(L, 0.3 * pad([D * 4, D * 4 * 5 / 4, D * 6, D * 8], L, 2200, 6)) + 0.25 * drone(L)
def sec_battle(L):      # Mothers rout the demons, Raktabija bleeds copies: driving 126 bpm
    return ostinato(L, 126, [D * 2, D * 2 * Eb, D * 2 * F, D * 2 * Eb], 0.5, 13) + drums(L, 126, 'X.xXx.xx', 0.55, seed=14) + 0.25 * pad([D * 4, D * 6, D * 8 * Eb], L, 1800, 12) + 0.35 * drone(L)
def sec_boon(L):        # who gave him the power: eerie high strings, ticking, low drone
    tick = np.zeros(int(L * SR) + SR); t = 0.0
    while t < L: place(tick, drip(2400, int(t * 10)), t, 0.25); t += 0.5
    return 0.5 * drone(L, D) + 0.25 * pad([D * 16, D * 16 * Eb, D * 24], L, 6000, 7) + tick[:int(L * SR)]
def sec_multiply(L):    # heaven's weapons make more of him: relentless, accelerating
    return ostinato(L, 112, [D * 2, D * 2 * Eb], 0.5, 15, 0.25) + drums(L, 112, 'XxxxXxXx', 0.5, seed=16, accel=0.25) + swell(L, 0.35 * pad([D * 8, D * 8 * Eb, D * 12], L, 3000, 14)) + 0.4 * drone(L)
def sec_empty(L):       # "You empty it": heartbeat, ostinato building to the drinking
    return heartbeat(L, 64, 0.55) + swell(L, ostinato(L, 100, [D * 2, D * 2 * Eb, D * 2, D * 2 * A / 2 * 2], 0.45, 17, 0.2)) + 0.35 * drone(L, D) + swell(L, 0.25 * pad([D * 4, D * 6, D * 8], L, 1600, 8))
def sec_drain(L):       # strikes, pale, falls: hammering drums thinning to a hollow drone
    x = drums(L, 120, 'X.X.X.X.', 0.6, seed=18) * np.linspace(1, 0.2, int(L * SR)) + 0.45 * drone(L, D) + 0.25 * pad([D * 4, D * 4 * Eb], L, 700)
    return x
def sec_dance(L):       # drunk Mothers dance: fast dhol-like groove, tanpura, bright
    return drums(L, 138, 'XxX.xXx.', 0.5, f0=120, seed=19) + 0.35 * tanpura(L, 20) + 0.2 * pad([D * 4, D * 4 * 5 / 4, D * 6], L, 2400) + 0.25 * drone(L)
def sec_last(L):        # Shumbha alone, "Look": tension strings rising to the spear
    return swell(L, 0.35 * pad([D * 8, D * 8 * Eb, D * 12], L, 3000, 13)) + 0.45 * drone(L, D) + swell(L, drums(L, 90, 'X...x.x.', 0.5, seed=21))
def sec_end(L):         # back to the battlefield: the hook motif returns, choir resolves, fades
    n = int(L * SR)
    x = 0.45 * drone(L) + drums(L, 80, 'X.x.x.x.', 0.4, seed=22) * np.clip((L - tt(n)) / 6, 0, 1) + 0.3 * pad([D * 4, D * 6, D * 8, D * 10], L, 1800)
    return x

SECTIONS = [(1, sec_hook), (3, sec_mystery), (11, sec_text), (17, sec_royal), (25, sec_seed), (32, sec_kali), (47, sec_reflect),
            (51, sec_mothers), (65, sec_battle), (85, sec_boon), (93, sec_multiply), (99, sec_empty), (111, sec_drain),
            (121, sec_dance), (126, sec_last), (137, sec_end)]
XF = 1.2
for i, (n, fn) in enumerate(SECTIONS):
    t0 = 0.0 if i == 0 else ss(n) - 0.35
    t1 = (ss(SECTIONS[i + 1][0]) - 0.35) if i + 1 < len(SECTIONS) else T
    L = t1 - t0 + XF
    x = norm(fn(L)); k = len(x); e = np.ones(k)
    fi = int(0.4 * SR) if i else 1; fo = int(XF * SR)
    e[:fi] = np.linspace(0, 1, fi); e[-fo:] = np.linspace(1, 0, fo)
    # a short breath of silence in the score just before each section's first big hit
    place(m, x * e, t0)
    print(f'section {i:2d} s{n:3d} {t0:6.1f}-{t1:6.1f} {fn.__name__}')

# duck the score briefly before big hits (silence before the big ones)
for t in [cue(int(it.split()[0]), it.split()[1]) for it in (x.strip() for x in HITS.replace('\n', '').split('|')) if it.endswith(' big')]:
    a, b = int((t - 0.7) * SR), int(t * SR)
    if a > 0: m[a:b] *= np.linspace(1, 0.25, b - a)

m = m[:N]; s = s[:N]
fade = np.clip((T - np.arange(N) / SR) / 2.0, 0, 1); m *= fade; s *= fade
def wr(path, x, g):
    x = norm(x) * g; y = (np.clip(x, -1, 1) * 32767).astype('<i2'); y = np.stack([y, y], 1).ravel()
    with wave.open(path, 'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(y.tobytes())
wr(OUT + '/music.wav', m, 0.5); wr(OUT + '/sfx.wav', s, 0.7)
print('hits', len(hit_times), 'max gap between hits', round(max(np.diff(sorted(hit_times))), 1), 's; length', round(T, 1))

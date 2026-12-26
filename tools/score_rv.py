"""Ravana lifts Kailash: a score per SECTION (own instruments and energy), long crossfades between sections,
and SFX hits locked to the narrator's words. Writes music.wav and sfx.wav for level_mix.py.
usage: python3 score_rv.py outdir"""
import json, re, sys, os
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from synth import *  # noqa

OUT = sys.argv[1]
W = json.load(open('words.json')); S = json.load(open('sentences.json'))
T = S[-1]['e'] + 3.0; N = int(T * SR)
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
m = np.zeros(N + SR * 6); s = np.zeros(N + SR * 6)

# ---------------- extra instruments
def bell(f0=220, d=4.0, seed=0):
    n = int(d * SR); t = tt(n)
    x = sum(a * np.sin(2 * np.pi * f0 * r * t) * np.exp(-t * k) for r, a, k in [(1, 1, 1.2), (2.01, .6, 1.8), (2.76, .5, 2.4), (5.4, .3, 4), (8.9, .15, 6)])
    return norm(x + 0.3 * fft_filter(noise(n, seed), 2000, 9000) * env(n, 0.001, 0.01))
def crackle(d=1.6, seed=0):
    n = int(d * SR); r = np.random.default_rng(seed); x = np.zeros(n)
    for i in r.integers(0, n - 400, int(60 * d)): x[i:i + 300] += r.standard_normal(300) * np.exp(-np.arange(300) / 40) * r.random()
    x += 0.4 * fft_filter(noise(n, seed + 1), 200, 1200) * (0.5 + 0.5 * np.sin(np.pi * np.linspace(0, 1, n)))
    return norm(x) * np.sin(np.pi * np.linspace(0, 1, n)) ** 0.5
def howl(seed=0, d=1.8):
    n = int(d * SR); t = tt(n); r = np.random.default_rng(seed)
    f = (420 + 220 * np.sin(np.pi * t / d)) * (1 + 0.02 * np.sin(2 * np.pi * 6 * t)) * (0.9 + 0.2 * r.random())
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) + 0.3 * np.sin(4 * np.pi * np.cumsum(f) / SR)
    return norm(x) * np.sin(np.pi * np.linspace(0, 1, n)) ** 1.2
def thunder(seed=0):
    n = int(2.6 * SR); x = fft_filter(noise(n, seed), 1500, 9000) * env(n, 0.001, 0.05)
    return norm(x + boom(2.6, 90, 25, 1.0, seed + 1) * 0.9 + 0.5 * fft_filter(noise(n, seed + 2), 30, 300) * env(n, 0.05, 0.9))
def hiss(d=1.2, seed=0):
    n = int(d * SR); return norm(fft_filter(noise(n, seed), 3500, 11000)) * env(n, 0.15, 0.35, 0.3)
def poof(seed=0):
    n = int(1.2 * SR); x = fft_filter(noise(n, seed), 150, 3000) * env(n, 0.005, 0.25)
    return norm(x + 0.5 * crackle(1.2, seed + 1))
def flute(notes, step, L, seed=0):
    out = np.zeros(int(L * SR) + 2 * SR); t = 0.0; k = 0
    while t < L:
        f = notes[k % len(notes)]; n = int(step * 1.4 * SR); u = tt(n)
        x = np.sin(2 * np.pi * f * u * (1 + 0.004 * np.sin(2 * np.pi * 5 * u))) + 0.15 * np.sin(4 * np.pi * f * u)
        x += 0.08 * fft_filter(noise(n, seed + k), 1500, 6000)
        place(out, x * env(n, 0.12, step * 0.6, step * 0.4), t, 0.5); t += step; k += 1
    return norm(out[:int(L * SR)])

# ---------------- hits on the words
def h_big(t, k):
    place(s, 0.45 * riser(0.9, 120, 5000, k), t - 0.9); place(s, 0.45 * reverse_swell(0.8, k + 1), t - 0.78)
    place(s, reverb(boom(3.0, 150, 24, 1.0, k + 2), 2.8, 0.4), t)
    for j in range(2): place(s, taiko(0.6, 110 - 10 * j, 50, 1.2, k + 3 + j), t + 0.012 * j)
    place(m, 0.4 * reverb(brass([D * 2, D * 3, D * 4], 1.6, k + 7), 2.2, 0.4), t)
def h_boom(t, k): place(s, 0.65 * reverb(boom(2.0, 120, 30, 1.0, k), 2.0, 0.3), t)
def h_step(t, k): place(s, taiko(0.6, 85, 45, 0.9, k), t); place(s, 0.3 * boom(1.0, 70, 35, 1.0, k + 1), t)
def h_slash(t, k):
    place(s, 0.65 * whoosh(0.35, 800, 7000, k, 0.3), t - 0.3); place(s, 0.4 * reverb(shing(1.4, k + 1), 1.6, 0.3), t); place(s, 0.5 * boom(1.5, 130, 30, 1.0, k + 2), t)
def h_stab(t, k): place(s, 0.5 * whoosh(0.3, 600, 5000, k, 0.3), t - 0.25); place(s, 0.6 * splat(k + 1), t); place(s, 0.4 * boom(1.2, 110, 40, 1.0, k + 2), t)
def h_drips(t, k):
    for i in range(4): place(s, reverb(drip(650 + 110 * i, k + i), 1.6, 0.5), t + i * 0.12, 0.3)
def h_growl(t, k): place(s, 0.32 * reverb(growl(1.4, 50, k), 1.4, 0.3), t - 0.1)
def h_roar(t, k): place(s, 0.4 * reverb(roar(1.6, k, 7), 1.8, 0.3), t)
def h_laugh(t, k):
    place(s, 0.45 * reverse_swell(0.8, k), t - 0.75); place(s, 0.55 * reverb(boom(2.0, 100, 30, 1.0, k + 1), 2.4, 0.5), t)
    place(m, 0.35 * reverb(choir([D * 4, D * 6, D * 8], 1.5, k + 2), 2.4, 0.5), t)
def h_choirhit(t, k):
    place(m, 0.5 * reverb(choir([D * 4, D * 6, D * 8, D * 10], 2.2, k), 2.6, 0.5), t - 0.05)
    place(s, 0.5 * reverb(boom(2.4, 110, 30, 1.0, k + 1), 2.6, 0.45), t); place(s, 0.3 * reverb(bell(D * 16, 3.0, k + 2), 2.0, 0.5), t)
def h_bell(t, k): place(s, 0.4 * reverb(bell(D * (8 if k % 2 else 6), 4.0, k), 2.5, 0.5), t)
def h_fire(t, k): place(s, 0.45 * crackle(1.6, k), t - 0.2); place(s, 0.3 * whoosh(0.8, 150, 1200, k + 1), t - 0.2)
def h_whoosh(t, k): place(s, 0.45 * whoosh(0.7, 200, 2500, k), t - 0.45)
def h_howl(t, k):
    for i in range(2): place(s, 0.22 * reverb(howl(k + i, 2.2), 2.2, 0.5), t + i * 0.3)
def h_thunder(t, k): place(s, 0.65 * reverb(thunder(k), 2.0, 0.35), t)
def h_shock(t, k):
    place(s, 0.55 * reverse_swell(0.6, k), t - 0.6); place(s, reverb(boom(3.0, 160, 22, 1.0, k + 1), 3.0, 0.5), t); place(s, 0.35 * reverb(shing(2.0, k + 2), 2.4, 0.5), t)
def h_hiss(t, k): place(s, 0.35 * hiss(1.3, k), t - 0.1)
def h_poof(t, k): place(s, 0.6 * reverb(poof(k), 1.4, 0.35), t)
def h_burst(t, k):   # the climax: long riser, a breath of silence, then the biggest hit
    place(s, 0.55 * riser(3.0, 80, 6000, k), t - 3.3); place(s, 0.5 * reverse_swell(1.0, k + 1), t - 1.0)
    place(s, 1.2 * reverb(boom(4.0, 170, 20, 1.0, k + 2), 3.5, 0.5), t); place(s, 0.8 * reverb(thunder(k + 3), 2.6, 0.4), t)
    place(s, 0.6 * splat(k + 4), t + 0.03); place(m, 0.5 * reverb(brass([D * 2, D * 3, D * 4, D * 6], 2.2, k + 5), 2.8, 0.45), t)
def h_twang(t, k):   # the bowstring: riser, breath, crack of the string, sub boom
    place(s, 0.45 * riser(1.2, 120, 6000, k), t - 1.3); place(s, 0.45 * reverse_swell(0.8, k + 1), t - 0.8)
    n = int(2.6 * SR); u = tt(n); f = 62 * (1 + 0.5 * np.exp(-u * 9))
    st = sum(np.sin(2 * np.pi * np.cumsum(f) * h / SR) / h * np.exp(-u * (1.4 + 0.5 * h)) for h in range(1, 14))
    place(s, 0.9 * reverb(norm(st), 2.4, 0.4), t); place(s, 0.6 * fft_filter(noise(int(0.08 * SR), k), 1500, 12000) * env(int(0.08 * SR), 0.001, 0.02), t)
    place(s, reverb(boom(3.0, 160, 24, 1.0, k + 2), 2.8, 0.45), t); place(m, 0.4 * reverb(brass([D * 2, D * 3, D * 4], 1.6, k + 7), 2.2, 0.4), t)
def h_snap(t, k):    # the climax: burst plus the string
    h_burst(t, k); h_twang(t, k + 40); place(s, 0.8 * reverb(boom(4.0, 170, 20, 1.0, k + 50), 3.0, 0.5), t + 0.02)
def h_chew(t, k):    # tiny jaws in dry wood
    r = np.random.default_rng(k)
    for i in range(11):
        n = int(0.05 * SR); place(s, 0.45 * fft_filter(r.standard_normal(n), 1800, 7000) * env(n, 0.002, 0.012), t + i * 0.11 + 0.04 * r.random(), 0.5 + 0.5 * r.random())
def h_creak(t, k):
    n = int(0.9 * SR); u = tt(n); r = np.random.default_rng(k); g = (np.sin(2 * np.pi * np.cumsum(28 + 30 * u) / SR) > 0.93) * r.random(n)
    place(s, 0.6 * reverb(norm(fft_filter(g, 300, 2600)) * np.sin(np.pi * u / 0.9), 1.2, 0.3), t - 0.3)
def h_splash(t, k): place(s, 0.6 * reverb(gush(1.2, k), 1.8, 0.4), t); place(s, 0.5 * boom(1.6, 90, 32, 1.0, k + 1), t)
def h_wave(t, k):
    n = int(2.6 * SR); place(s, 0.45 * fft_filter(noise(n, k), 120, 1800) * np.sin(np.pi * np.linspace(0, 1, n)) ** 2, t - 0.9)
def h_hammer(t, k):
    place(s, 0.45 * reverb(shing(0.9, k), 1.2, 0.3), t); place(s, taiko(0.7, 120, 60, 0.5, k + 1), t)
def h_chime(t, k):
    for i, r in enumerate((16, 20, 24, 32)): place(s, 0.22 * reverb(bell(D * r, 2.0, k + i), 2.0, 0.5), t + i * 0.09)
def h_snapr(t, k):   # reins pulled tight
    place(s, 0.5 * fft_filter(noise(int(0.06 * SR), k), 1200, 9000) * env(int(0.06 * SR), 0.001, 0.015), t); h_step(t, k + 1)
H = {k[2:]: v for k, v in globals().items() if k.startswith('h_')}
def scream(d=2.6, seed=0):   # ten throats at once: gliding saws with a shaking pitch, plus breath
    n = int(d * SR); u = tt(n); r = np.random.default_rng(seed); x = np.zeros(n); e = np.minimum(1, u / 0.12) * np.exp(-np.maximum(0, u - d * 0.45) * 2.2)
    for i in range(10):
        f0 = D * r.choice([4, 6, 8, 8.5, 12]) * (1 + 0.02 * r.standard_normal()); f = f0 * (0.8 + 0.35 * np.minimum(1, u / 0.35) - 0.12 * u / d) * (1 + 0.022 * np.sin(2 * np.pi * (6 + 2 * r.random()) * u + i))
        p = np.cumsum(f) / SR; x += 2 * (p % 1) - 1
    x = fft_filter(x, 300, 1100) + 0.7 * fft_filter(x, 1100, 2900) + 1.2 * fft_filter(noise(n, seed), 700, 4000) * 0.6
    return norm(x) * e
def rockfall(d=2.0, seed=0):
    n = int(d * SR); r = np.random.default_rng(seed); x = np.zeros(n + SR)
    for i in range(26):
        t0 = d * 0.85 * r.random() ** 1.4; k = int((0.05 + 0.12 * r.random()) * SR); lo = 90 + 500 * r.random()
        place(x, fft_filter(noise(k, seed + i), lo, lo * 5) * env(k, 0.001, 0.03), t0, 0.3 + 0.7 * r.random() ** 2)
    return norm(x[:n])
def h_scream(t, k):
    place(s, 0.4 * reverse_swell(0.6, k), t - 0.6); place(s, 0.62 * reverb(scream(2.8, k + 1), 2.6, 0.45), t - 0.05); place(s, reverb(boom(3.0, 150, 24, 1.0, k + 2), 2.8, 0.4), t)
def h_rocks(t, k): place(s, 0.6 * reverb(rockfall(1.8, k), 1.4, 0.25), t - 0.05); place(s, 0.45 * boom(1.8, 80, 28, 1.0, k + 1), t)
def h_rumble(t, k):
    n = int(3.4 * SR); place(s, 0.8 * norm(fft_filter(noise(n, k), 24, 120)) * np.sin(np.pi * np.linspace(0, 1, n)) ** 0.7, t - 0.7); h_rocks(t, k + 1); place(s, 0.6 * reverb(boom(3.0, 90, 22, 1.0, k + 9), 2.6, 0.4), t)
def h_press(t, k):   # the toe: a breath of silence, one soft tap, then the whole mountain
    place(s, 0.4 * reverse_swell(0.8, k), t - 0.8); place(s, 0.4 * taiko(0.5, 140, 80, 0.5, k + 1), t); place(s, 1.1 * reverb(boom(3.6, 150, 20, 1.0, k + 2), 3.2, 0.45), t + 0.09); place(s, 0.6 * reverb(rockfall(2.2, k + 3), 1.6, 0.3), t + 0.12)
H = {k[2:]: v for k, v in globals().items() if k.startswith('h_')}
HITS = """1 screaming scream|2 trapped boom|2 mountain rocks|2 sound shock|2 gods whoosh|2 lose step|3 sitting bell|4 toe step|5 strange chime|6 two chime|6 gifts bell|7 sword slash|8 ravana big|9 called creak|10 reward bell|10 tear rocks|11 said drips|11 foot step|11 burn fire|
12 picture whoosh|13 carved hammer|14 ten step|14 twenty step|14 tilting rocks|14 calm bell|15 demon growl|15 devotee bell|16 last whoosh|16 curse hiss|17 laughs laugh|18 born chime|18 ten step|19 dashagriva bell|20 ten hammer|21 golden choirhit|21 down whoosh|22 kubera bell|22 wealth chime|
23 look step|24 yourself wave|25 become boom|26 never fire|27 equal rocks|28 greater boom|29 starves drips|29 ten bell|30 thousand creak|30 cuts slash|30 fire fire|31 one stab|32 three stab|33 six stab|34 nine stab|35 blade slash|35 brahma choirhit|36 never boom|37 not step|38 list whoosh|
39 god step|39 kill hammer|40 demon growl|41 serpent hiss|41 spirit howl|42 men step|43 animals step|44 straw whoosh|45 remember bell|46 kill boom|47 heads step|47 back boom|48 takes boom|49 follows step|49 beats hammer|49 ground boom|50 golden choirhit|50 boy drips|51 gold chime|51 emerald chime|51 flies whoosh|
52 climbs step|53 looks wave|53 all boom|54 mountain whoosh|54 stops shock|55 touched drips|56 hangs creak|56 not step|57 somebody fire|58 nandi big|59 bull bell|59 temples chime|60 stands step|60 burning fire|60 face hammer|61 go boom|62 shiva choirhit|63 nobody fire|64 birds whoosh|64 serpents hiss|64 gods bell|
65 climbs step|65 red growl|66 shiva bell|67 looks whoosh|67 face step|68 mouths step|68 laugh laugh|69 lift creak|70 speaks boom|71 monkey step|72 monkeys chime|72 born boom|72 strength step|73 nails slash|73 teeth roar|74 end boom|74 family boom|75 one drips|76 kill slash|76 now fire|77 no step|78 killed big|
79 you drips|79 said step|80 turn whoosh|81 not step|82 stopped boom|83 pull creak|83 root rocks|84 walks step|84 foot step|85 pushes rocks|85 twenty step|86 lifts big|87 moves rumble|88 tear rocks|89 snakes hiss|90 panic roar|91 throws whoosh|91 neck chime|92 working boom|93 air choirhit|93 demon growl|
94 shiva bell|95 laughs chime|96 stand drips|97 third bell|98 toe step|98 game chime|99 presses press|100 down rumble|100 arms stab|101 scream scream|102 pain stab|102 rage roar|102 loud shock|102 world boom|103 oceans splash|104 mountains rumble|105 heaven bell|105 miss step|106 not boom|
107 close step|108 fight step|109 he bell|110 sing choirhit|111 arms rocks|111 sing choirhit|112 shiva bell|112 tandava boom|112 sung bell|113 never drips|114 praised choirhit|114 cried howl|115 head fire|116 pride boom|117 toe chime|117 lifts choirhit|118 not bell|119 pleased chime|120 courage bell|120 bear rocks|
121 cried howl|121 three step|121 worlds boom|122 gods bell|122 men step|123 ravana big|124 scream shock|125 name bell|126 crown choirhit|127 lost boom|128 always step|129 more boom|130 life chime|130 weapon slash|131 sword slash|131 moon chime|132 contempt boom|132 back whoosh|133 name bell|133 sword slash|134 rock rocks|134 changed drips|
135 climbs step|135 war big|136 not drips|137 face step|137 go boom|138 years creak|139 steals whoosh|139 hides drips|140 drag creak|140 ropes snapr|141 monkey boom|142 cold shock|143 fifth bell|144 hanuman step|144 nandi hammer|145 cursed hiss|145 shook rumble|146 remembers boom|147 time drips|148 do step|149 fire fire|
150 lanka boom|150 burns burst|151 army step|151 sea wave|152 thousands step|152 nails slash|152 teeth roar|153 man choirhit|154 straw slash|155 beaten step|155 counts creak|155 warnings hammer|156 nandi big|157 true boom|158 mountain boom|158 go chime|159 name bell|159 sword slash|159 second chime|160 ending drips|160 bottom step|160 funny step|
161 mountain rocks|161 off choirhit|162 laugh laugh|162 never big"""
items = [x.strip() for x in HITS.replace('\n', '').split('|')]
hit_t = []
seen = {}
for k, it in enumerate(items):
    n, tok, kind = it.split(); nth = seen.get((n, tok), 0); seen[(n, tok)] = nth + 1; t = cue(int(n), tok, nth); H[kind](t, 2000 + 17 * k); hit_t.append(t)

# ---------------- score, one per section
def pad(notes, L, cut=1600, trem=0.0):
    n = int(L * SR); t = tt(n); x = sum(saw(f * (1 + 0.003 * k), n, ph=0.17 * k) for f in notes for k in (-1, 0, 1))
    x = fft_filter(x, 60, cut)
    if trem: x *= 0.65 + 0.35 * np.sin(2 * np.pi * trem * t)
    return norm(x)
def drone(L, f=D * 2):
    n = int(L * SR); t = tt(n); return norm(fft_filter(saw(f, n) + saw(f * 1.005, n) + 0.8 * np.sin(2 * np.pi * f / 2 * t), 0, 380))
def drums(L, bpm, pat='x.x.', g=0.5, f0=95, seed=0, accel=0.0):
    out = np.zeros(int(L * SR) + SR); t, k = 0.0, 0
    while t < L:
        c = pat[k % len(pat)]
        if c != '.': place(out, taiko(g * (1.0 if c == 'X' else 0.6), f0, 50, 0.8, seed + k), t)
        t += 60 / bpm / 2 * (1 - accel * t / L); k += 1
    return out[:int(L * SR)]
def ostinato(L, bpm, notes, g=0.5, seed=0, accel=0.0, cut=900):
    out = np.zeros(int(L * SR) + SR); t, k = 0.0, 0
    while t < L:
        f = notes[(k // 2) % len(notes)]; n = int(0.22 * SR)
        place(out, fft_filter(saw(f, n) + 0.4 * saw(f * 2, n), 0, cut) * env(n, 0.003, 0.1), t, g)
        t += 60 / bpm / 2 * (1 - accel * t / L); k += 1
    return out[:int(L * SR)]
def tanpura(L, seed=0):
    out = np.zeros(int(L * SR) + 3 * SR); t, k = 0.0, 0; notes = [D * 3, D * 4, D * 4, D * 2]
    while t < L:
        f = notes[k % 4]; n = int(2.5 * SR); u = tt(n)
        place(out, sum(np.sin(2 * np.pi * f * h * u) / h ** 1.2 * np.exp(-u * (1.2 + 0.4 * h)) for h in range(1, 9)), t, 0.35); t += 0.75; k += 1
    return norm(out[:int(L * SR)])
def heartbeat(L, bpm=56, g=0.6, slow=0.0):
    out = np.zeros(int(L * SR) + SR); t = 0.0
    while t < L:
        place(out, taiko(g, 70, 40, 0.6, 7), t); place(out, taiko(g * 0.6, 70, 40, 0.6, 8), t + 0.22); t += 60 / (bpm * (1 - slow * t / L))
    return out[:int(L * SR)]
def fire_bed(L, seed=0):
    n = int(L * SR); x = np.zeros(n + 2 * SR); t = 0.0; k = 0
    while t < L: place(x, crackle(2.0, seed + k), t, 0.6); t += 1.4; k += 1
    return norm(x[:n] + 0.5 * fft_filter(noise(n, seed + 50), 40, 300))
def ticks(L, every=0.5, f=2400):
    out = np.zeros(int(L * SR) + SR); t = 0.0
    while t < L: place(out, drip(f, int(t * 10)), t, 0.25); t += every
    return out[:int(L * SR)]
def swell(x, a=0.35): return x * np.linspace(a, 1, len(x)) ** 1.5

Eb, F, Mj = 16 / 15, 6 / 5, 5 / 4
def pizz(L, step, notes, seed=0, cut=2600):
    out = np.zeros(int(L * SR) + SR); t, k = 0.0, 0; r = np.random.default_rng(seed)
    while t < L:
        f = notes[k % len(notes)]
        if f:
            n = int(0.35 * SR); u = tt(n); place(out, sum(np.sin(2 * np.pi * f * h * u) / h * np.exp(-u * (9 + 5 * h)) for h in range(1, 7)), t + 0.01 * r.random(), 0.4)
        t += step; k += 1
    return fft_filter(out[:int(L * SR)], 0, cut)
def wind(L, seed, lo=150, hi=800):
    n = int(L * SR); return norm(fft_filter(noise(n, seed), lo, hi)) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.11 * tt(n)))
def clash(L, bpm, seed=0):
    out = np.zeros(int(L * SR) + SR); t, k = 0.0, 0
    while t < L: place(out, shing(0.5, seed + k), t, 0.16 if k % 4 else 0.3); t += 60 / bpm; k += 1
    return out[:int(L * SR)]
def G(L, a): return np.clip((np.linspace(0, 1, int(L * SR)) - a) * 6, 0, 1)
def sec_scream(L):    # pinned under the rock: war drums, a low brass snarl
    return 0.45 * drone(L) + 0.3 * pad([D * 4, D * 4 * Eb, D * 6], L, 1500, 6) + drums(L, 80, 'X..xX.xx', 0.5, f0=78, seed=1) + 0.2 * brass([D * 2, D * 2 * Eb], L, 2)
def sec_gifts(L):     # the strange part: plucked questions
    return 0.35 * drone(L, D) + pizz(L, 0.41, [D * 8, 0, D * 8 * Eb, 0, D * 12, 0, D * 8 * F, 0], 3) + 0.2 * pad([D * 16, D * 16 * Eb], L, 5000, 12) + drums(L, 73, 'X...', 0.3, seed=4)
def sec_temple(L):    # the carving: tanpura and temple drums
    return 0.45 * tanpura(L, 5) + drums(L, 88, 'X.xxX.x.', 0.35, f0=105, seed=6) + 0.3 * choir([D * 4, D * 6, D * 8], L, 7) + 0.2 * drone(L)
def sec_curse(L):     # something wrong inside the story
    return 0.45 * drone(L, D) + 0.3 * pad([D * 4, D * 4 * Eb, D * 6], L, 1200, 3) + swell(0.25 * pad([D * 16, D * 16 * Eb], L, 4800, 7), 0.1) + heartbeat(L, 58, 0.4)
def sec_boy(L):       # the boy: a small flute tune
    return 0.4 * tanpura(L, 8) + 0.4 * flute([D * 8, D * 9, D * 8 * Mj, D * 12, D * 9, D * 8], 1.0, L, 9) + 0.5 * pizz(L, 0.5, [D * 8, D * 12, D * 10, D * 12], 10)
def sec_envy(L):      # the golden brother: bright, then sour
    return 0.35 * tanpura(L, 11) + (1 - G(L, .45)) * 0.35 * pad([D * 4, D * 6, D * 8 * Mj], L, 2600, 5) + G(L, .4) * 0.35 * pad([D * 4, D * 4 * F, D * 6], L, 1300) + ostinato(L, 84, [D * 4, D * 4 * F, D * 6, D * 4 * F], 0.25, 12) + 0.25 * drone(L)
def sec_vow(L):       # ten thousand years, a head for each: fire and a slow drum
    return 0.35 * fire_bed(L, 13) + 0.45 * drone(L, D) + drums(L, 56, 'X...x.x.', 0.5, f0=75, seed=14, accel=0.3) + swell(0.35 * pad([D * 8, D * 8 * Eb, D * 12], L, 2400, 5), 0.1)
def sec_boon(L):      # Brahma and the list
    return 0.35 * choir([D * 4, D * 6, D * 8], L, 16) + 0.4 * tanpura(L, 17) + 0.7 * pizz(L, 0.4, [D * 8, D * 12, D * 16, D * 12, D * 10, D * 12], 18, 4000) + 0.2 * drone(L)
def sec_straw(L):     # straw: the tune drops to almost nothing
    return 0.4 * drone(L, D) + ticks(L, 0.6, 2300) + 0.6 * pizz(L, 0.6, [D * 8, 0, D * 8 * Eb, 0, D * 6, 0], 19) + 0.2 * wind(L, 20)
def sec_conquer(L):   # Lanka, the mace, the chariot
    return ostinato(L, 112, [D * 2, D * 2, D * 3, D * 2 * F], 0.45, 21) + drums(L, 112, 'X.xXx.xx', 0.5, seed=22) + 0.25 * brass([D * 2, D * 3], L, 23) + 0.25 * drone(L)
def sec_fly(L):       # the flying palace: wide and golden
    return 0.4 * pad([D * 4, D * 6, D * 8 * Mj, D * 12], L, 2800, 4) + ostinato(L, 104, [D * 4, D * 6, D * 8, D * 6], 0.3, 24) + drums(L, 104, 'X...x.x.', 0.35, f0=105, seed=25) + 0.3 * tanpura(L, 26)
def sec_stop(L):      # it hangs there: wind and one string
    return 0.45 * wind(L, 27, 120, 900) + 0.4 * drone(L, D) + swell(0.3 * pad([D * 16, D * 16 * Eb], L, 5000, 7), 0.15)
def sec_nandi(L):     # the gatekeeper: slow heavy drum, low choir
    return 0.4 * choir([D * 3, D * 4, D * 6], L, 28) + drums(L, 60, 'X..xX...', 0.5, f0=80, seed=29) + 0.35 * drone(L) + 0.25 * tanpura(L, 30)
def sec_mock(L):      # ten mouths laughing: a lurching, ugly dance
    return ostinato(L, 126, [D * 2, D * 2 * Eb, D * 3, D * 2 * Eb, D * 2 * F, D * 2 * Eb], 0.4, 31) + drums(L, 126, 'X..x..x.x..x', 0.45, seed=32) + 0.8 * pizz(L, 0.24, [D * 8, 0, D * 8 * Eb, D * 8 * F, 0, D * 8], 33) + 0.25 * drone(L)
def sec_spoken(L):    # the curse, quietly: choir over a heartbeat, no tune
    return heartbeat(L, 52, 0.55) + 0.4 * choir([D * 4, D * 4 * Eb, D * 6], L, 34) + 0.4 * drone(L, D) + swell(0.3 * pad([D * 8, D * 8 * F, D * 12], L, 2200, 3), 0.1)
def sec_ask(L):       # what would you do
    return 0.4 * drone(L, D) + pizz(L, 0.45, [D * 8, 0, D * 12, 0, D * 8 * F, 0, D * 8 * Eb, 0], 35) + 0.25 * wind(L, 36)
def sec_lift(L):      # he digs in and lifts: everything climbs
    return swell(ostinato(L, 104, [D * 2, D * 2 * Eb, D * 2 * F, D * 3], 0.5, 37, accel=0.2), 0.3) + swell(drums(L, 104, 'X.xxX.xx', 0.6, seed=38, accel=0.2), 0.3) + 0.35 * drone(L) + swell(0.4 * brass([D * 2, D * 3, D * 4], L, 39), 0.1)
def sec_air(L):       # the mountain is in the air
    return drums(L, 132, 'XxxXxxXx', 0.5, f0=95, seed=40) + 0.4 * pad([D * 4, D * 6, D * 8 * F, D * 12], L, 2800, 9) + 0.35 * brass([D * 2, D * 3, D * 4], L, 41) + 0.25 * drone(L)
def sec_calm(L):      # Shiva: it all falls quiet, a tanpura and a smile
    return 0.55 * tanpura(L, 42) + 0.35 * flute([D * 8, D * 9, D * 8 * Mj, D * 12], 1.3, L, 43) + 0.2 * choir([D * 4, D * 6], L, 44) + G(L, .8) * 0.4 * heartbeat(L, 50, 0.6)
def sec_agony(L):     # the scream
    return 0.5 * drone(L) + drums(L, 96, 'X.xXx.xX', 0.6, f0=72, seed=45) + 0.4 * pad([D * 4, D * 4 * Eb, D * 6, D * 8 * Eb], L, 2400, 11) + 0.3 * brass([D * 2, D * 2 * Eb, D * 3], L, 46)
def sec_beg(L):       # the ministers whisper
    return 0.4 * drone(L, D) + 0.3 * wind(L, 47, 100, 600) + 0.6 * pizz(L, 0.6, [D * 8, 0, D * 8 * F, D * 8 * Eb, 0, D * 6], 48) + heartbeat(L, 48, 0.4)
def sec_hymn(L):      # the hymn: choir, tanpura and a Tandava rhythm
    return 0.4 * tanpura(L, 49) + 0.45 * choir([D * 4, D * 6, D * 8, D * 9], L, 50) + swell(drums(L, 116, 'X.xxX.xXx.x.', 0.45, f0=100, seed=51), 0.3) + 0.25 * drone(L)
def sec_years(L):     # a thousand years: a slow clock
    return ticks(L, 0.55, 2100) + 0.4 * drone(L, D) + 0.35 * flute([D * 8 * F, D * 8, D * 6, D * 8 * Eb], 1.6, L, 52) + 0.25 * pad([D * 4, D * 4 * F, D * 6], L, 1000)
def sec_pleased(L):   # the toe lifts: light comes in
    return 0.45 * tanpura(L, 53) + swell(0.45 * choir([D * 4, D * 6, D * 8, D * 10], L, 54), 0.3) + 0.3 * flute([D * 8, D * 9, D * 8 * Mj, D * 12, D * 9], 1.2, L, 55) + 0.2 * drone(L)
def sec_name(L):      # the name
    return drums(L, 84, 'X..xX.x.', 0.5, f0=85, seed=56) + 0.35 * brass([D * 2, D * 3, D * 4], L, 57) + 0.35 * pad([D * 4, D * 4 * F, D * 6], L, 1800, 4) + 0.3 * drone(L)
def sec_sword(L):     # the moon sword: glassy
    return 0.4 * pad([D * 8, D * 12, D * 16], L, 5200, 5) + 0.7 * pizz(L, 0.36, [D * 16, D * 12, D * 20, D * 16, D * 24, D * 16], 58, 5200) + 0.35 * drone(L) + drums(L, 70, 'X...', 0.35, seed=59)
def sec_war(L):       # nothing learned: war
    return ostinato(L, 138, [D * 2, D * 2, D * 2 * F, D * 2 * Eb], 0.45, 60) + drums(L, 138, 'XxxXxxXx', 0.5, f0=95, seed=61) + 0.25 * drone(L)
def sec_forgot(L):    # the voice he forgot
    return 0.45 * drone(L, D) + 0.35 * choir([D * 4, D * 4 * Eb], L, 62) + 0.3 * wind(L, 63) + heartbeat(L, 48, 0.45)
def sec_steal(L):     # Sita, then the prisoner
    return 0.35 * drone(L) + 0.35 * flute([D * 8 * F, D * 8, D * 8 * Eb, D * 6], 1.4, L, 64) + drums(L, 76, 'X.x.X..x', 0.4, seed=65) + 0.2 * pad([D * 4, D * 4 * F], L, 1200)
def sec_cold(L):      # is this Nandi: one tight string, a heart
    return heartbeat(L, 60, 0.55) + 0.4 * drone(L, D) + swell(0.35 * pad([D * 16, D * 16 * Eb, D * 12], L, 5000, 8), 0.2) + 0.25 * choir([D * 4, D * 4 * Eb], L, 66)
def sec_burn(L):      # the city burns
    return 0.4 * fire_bed(L, 67) + drums(L, 120, 'X.xXx.xx', 0.5, seed=68) + 0.35 * brass([D * 2, D * 2 * F, D * 3], L, 69) + 0.35 * pad([D * 4, D * 4 * F, D * 6, D * 8], L, 2400, 7)
def sec_army(L):      # the army
    return ostinato(L, 126, [D * 2, D * 3, D * 2, D * 2 * F], 0.45, 70) + drums(L, 126, 'X.xxX.xx', 0.55, f0=95, seed=71) + swell(0.4 * brass([D * 2, D * 3, D * 4, D * 6], L, 72), 0.3) + 0.25 * drone(L)
def sec_throne(L):    # the king alone
    return 0.45 * drone(L, D) + 0.4 * flute([D * 8 * F, D * 8, D * 6, D * 8 * Eb, D * 8], 1.6, L, 73) + 0.3 * pad([D * 4, D * 4 * F, D * 6], L, 1000) + drums(L, 44, 'X...', 0.35, seed=74)
def sec_end(L):       # name, sword, chance; then the laugh that stayed
    return 0.4 * tanpura(L, 75) + swell(0.4 * choir([D * 4, D * 6, D * 8], L, 76), 0.2) + 0.3 * drone(L, D) + 0.3 * flute([D * 8, D * 9, D * 8 * F, D * 8, D * 6], 1.6, L, 77)

SECTIONS = [(1, sec_scream), (5, sec_gifts), (12, sec_temple), (16, sec_curse), (18, sec_boy), (21, sec_envy), (29, sec_vow), (36, sec_boon), (42, sec_straw), (47, sec_conquer), (51, sec_fly), (55, sec_stop),
            (58, sec_nandi), (65, sec_mock), (69, sec_spoken), (79, sec_ask), (82, sec_lift), (87, sec_air), (94, sec_calm), (100, sec_agony), (107, sec_beg), (111, sec_hymn), (115, sec_years), (117, sec_pleased),
            (122, sec_name), (128, sec_sword), (133, sec_war), (136, sec_forgot), (138, sec_steal), (142, sec_cold), (149, sec_burn), (151, sec_army), (155, sec_throne), (158, sec_end)]
XF = 2.5   # long, smooth crossfades
for i, (n, fn) in enumerate(SECTIONS):
    t0 = 0.0 if i == 0 else ss(n) - 1.6
    t1 = (ss(SECTIONS[i + 1][0]) - 1.6) if i + 1 < len(SECTIONS) else T
    L = t1 - t0 + XF
    x = norm(fn(L)); k = len(x); e = np.ones(k)
    fi = int(XF * SR) if i else int(0.3 * SR); fo = int(XF * SR)
    e[:fi] = np.sin(np.linspace(0, np.pi / 2, fi)) ** 2; e[-fo:] = np.cos(np.linspace(0, np.pi / 2, fo)) ** 2
    place(m, x * e, t0)
    if i: place(s, 0.25 * whoosh(1.6, 150, 1800, 900 + i), ss(n) - 1.2)   # soft paper rustle marks the change
    print(f'section {i:2d} s{n:3d} {t0:6.1f}-{t1:6.1f} {fn.__name__}')
# short breath before big hits
for it, t in zip(items, hit_t):
    n, tok, kind = it.split()
    if kind in ('big', 'burst', 'snap', 'twang', 'press', 'scream'):
        a, b = int((t - (1.2 if kind in ('burst', 'snap', 'press') else 0.6)) * SR), int(t * SR)
        m[a:b] *= np.linspace(1, 0.15 if kind in ('burst', 'snap', 'press') else 0.3, b - a)
m = m[:N]; s = s[:N]
fade = np.clip((T - np.arange(N) / SR) / 3.0, 0, 1); m *= fade; s *= fade
def wr(path, x, g):
    x = norm(x) * g; y = (np.clip(x, -1, 1) * 32767).astype('<i2'); y = np.stack([y, y], 1).ravel()
    with wave.open(path, 'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(y.tobytes())
wr(OUT + '/music.wav', m, 0.5); wr(OUT + '/sfx.wav', s, 0.7)
print('hits', len(hit_t), 'max gap', round(max(np.diff(sorted(hit_t))), 1), 'length', round(T, 1))

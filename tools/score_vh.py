"""Vishnu loses his head: a score per SECTION (own instruments and energy), long crossfades between sections,
and SFX hits locked to the narrator's words. Writes music.wav and sfx.wav for level_mix.py.
usage: python3 score_vh.py outdir"""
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
H = {k[2:]: v for k, v in globals().items() if k.startswith('h_')}
HITS = """1 snaps twang|1 gone boom|2 torn slash|3 shakes thunder|4 climbs wave|5 drops whoosh|5 sky boom|6 lifts drips|6 nothing big|7 devi bell|7 first step|
8 who boom|9 laugh laugh|10 killers drips|11 horse big|12 way bell|13 hayagriva choirhit|13 moon chime|13 knowledge bell|14 steal whoosh|14 horse boom|14 back chime|
15 mahabharata step|16 horse step|16 head boom|17 devi bell|18 tired drips|19 ten step|19 thousand boom|20 home whoosh|21 down step|21 bow boom|22 strung creak|23 force creak|
24 rests step|24 asleep drips|25 bow big|26 sacrifice fire|27 vishnu bell|27 home whoosh|28 search whoosh|28 find bell|28 alone drips|29 problem step|30 wakes boom|
31 shiva boom|32 break slash|32 anger fire|33 powerful step|33 whispering hiss|34 idea chime|35 name step|36 small drips|37 vamri chew|38 white chew|39 eat chew|40 slip creak|40 spring whoosh|40 wake boom|
41 blame step|42 strange drips|43 refuse boom|44 sin boom|45 mother drips|46 nothing step|47 smallest chew|47 wrong boom|48 powerful step|49 share chime|50 butter drips|50 fire fire|51 eat chew|
52 see step|53 loaded creak|54 breath hiss|55 tiny chew|55 chewing chew|56 gives creak|57 war boom|58 heartbeat step|59 loose snap|59 leaps whoosh|59 splits thunder|59 crown bell|59 vanishes whoosh|
60 mountains thunder|61 burning fire|61 fall boom|62 light bell|62 weep drips|63 who boom|64 demon step|65 enemy step|66 worst drips|67 we big|68 sacrifice fire|68 this boom|69 brihaspati bell|69 tears drips|
70 head slash|70 power chime|71 goddess choirhit|72 mother bell|73 vedas chime|73 sing choirhit|74 everyone step|75 why boom|76 proud step|77 angry step|78 lakshmi laugh|79 voice choirhit|80 afraid bell|81 cause boom|
82 secret drips|83 ants chew|84 lakshmi chime|85 face bell|85 laughed laugh|86 all drips|87 never step|88 text step|89 laugh drips|89 cold hiss|90 see boom|91 ugly step|92 now step|93 worse drips|94 else boom|
95 nobody drips|96 anger fire|96 darkness growl|97 quietly hiss|98 head big|99 dead drips|100 weigh step|101 loose whoosh|102 bow creak|103 end step|104 not boom|105 second step|106 hayagriva boom|107 demon growl|
108 sat step|108 river wave|108 syllable bell|109 lion roar|109 gift chime|110 immortal boom|111 refused step|112 die boom|113 thought drips|114 die boom|114 head step|114 horse shock|115 clever growl|116 where whoosh|
117 agreed bell|118 nothing roar|119 suffered boom|119 end drips|120 headless boom|121 laugh laugh|122 curse hiss|123 bow creak|123 ants chew|124 disaster thunder|125 together shock|126 empty drips|126 shoulders step|126 horse big|
127 vishvakarma hammer|128 axe slash|128 sets hammer|129 grace chime|129 lives choirhit|130 open bell|131 stands shock|132 meets boom|132 demon growl|132 killed step|133 kills big|134 dark drips|135 head boom|
136 falls whoosh|136 ocean splash|136 back wave|137 shatapatha bell|138 bow creak|139 ants chew|140 curse step|140 pride boom|141 cut twang|141 flies whoosh|142 where drips|143 fell whoosh|143 sun shock|
144 laugh laugh|145 loved bell|145 nobody drips|146 head boom|147 demon boom|148 oldest bell|148 face boom|149 rises choirhit|149 morning chime"""
items = [x.strip() for x in HITS.replace('\n', '').split('|')]
hit_t = []
for k, it in enumerate(items):
    n, tok, kind = it.split(); t = cue(int(n), tok); H[kind](t, 2000 + 17 * k); hit_t.append(t)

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
def sec_snap(L):      # hook: the world breaks; low brass bed, slow war drums, tremolo
    return 0.5 * drone(L) + 0.3 * pad([D * 4, D * 4 * Eb, D * 6], L, 1500, 9) + drums(L, 72, 'X..xX.xx', 0.5, f0=80, seed=1) + 0.2 * wind(L, 2)
def sec_questions(L): # questions: nervous high strings, plucked clock
    return 0.35 * drone(L, D) + 0.2 * pad([D * 16, D * 16 * Eb], L, 5000, 12) + pizz(L, 0.43, [D * 8, 0, D * 8 * Eb, 0, D * 12, 0, D * 8 * F, 0], 3) + drums(L, 70, 'X...', 0.3, seed=4)
def sec_white(L):     # the white Hayagriva: tanpura, harp plucks, bright choir
    return 0.5 * tanpura(L, 5) + pizz(L, 0.32, [D * 8, D * 12, D * 16, D * 20, D * 16, D * 12], 6, 5000) + 0.25 * choir([D * 8, D * 10, D * 12], L, 7) + 0.2 * pad([D * 4, D * 6], L, 1200)
def sec_tired(L):     # ten thousand years: a tired low flute over wind and drone
    return 0.45 * drone(L, D) + 0.35 * flute([D * 6, D * 4 * F, D * 4, D * 4 * 9 / 8, D * 4], 1.7, L, 8) + 0.25 * wind(L, 9) + 0.15 * pad([D * 4, D * 4 * F, D * 6], L, 900)
def sec_yajna(L):     # the sacrifice and the whispering gods: fire bed, ritual drum, uneasy strings
    return 0.35 * fire_bed(L, 10) + 0.35 * drone(L) + drums(L, 60, 'X.xx..x.', 0.35, f0=105, seed=11) + swell(0.22 * pad([D * 8, D * 8 * F, D * 8 * Eb], L, 2200, 5))
def sec_ants(L):      # the ants bargain: tiptoe plucks, dry ticks, sly bass
    return 0.3 * drone(L, D) + 1.1 * pizz(L, 0.24, [D * 8, 0, D * 8 * F, D * 8 * Eb, 0, D * 8, D * 6, 0, D * 8, 0, D * 12, 0, D * 8 * F, 0, D * 8 * Eb, 0], 12) + ticks(L, 0.48, 2600) + ostinato(L, 62, [D * 2, D * 2, D * 2 * Eb], 0.22, 13, cut=500)
def sec_loaded(L):    # god asleep on a loaded weapon: heartbeat, one high string tightening
    return heartbeat(L, 54, 0.55, -0.35) + 0.45 * drone(L, D) + swell(0.35 * pad([D * 16, D * 16 * Eb], L, 5000, 7), 0.15)
def sec_break(L):     # the sky breaks: storm drums and cluster, burning down to nothing
    n = int(L * SR); return (drums(L, 100, 'XxxXx.XX', 0.55, f0=75, seed=14) + 0.4 * pad([D * 4, D * 4 * Eb, D * 6, D * 8], L, 1600, 10)) * np.linspace(1, 0.2, n) + 0.45 * drone(L) + 0.3 * wind(L, 15)
def sec_guilt(L):     # "We did": slow minor strings, almost no rhythm
    return 0.4 * drone(L, D) + 0.4 * pad([D * 4, D * 4 * F, D * 6], L, 1100) + 0.2 * flute([D * 8 * F, D * 8, D * 6, D * 8 * Eb], 2.2, L, 16) + drums(L, 40, 'X...', 0.3, seed=17)
def sec_goddess(L):   # Mahamaya: chorus, tanpura, bells
    return 0.4 * choir([D * 4, D * 6, D * 8, D * 12], L, 18) + 0.4 * tanpura(L, 19) + 0.3 * pad([D * 4, D * 6, D * 8 * Mj], L, 1900) + 0.25 * drone(L)
def sec_lakshmi(L):   # the laugh: tender flute and harp, soft
    return 0.4 * tanpura(L, 20) + 0.4 * flute([D * 12, D * 8 * Mj, D * 9, D * 8, D * 8 * Mj, D * 12], 0.95, L, 21) + 0.7 * pizz(L, 0.475, [D * 8, D * 12, D * 16, D * 12], 22) + 0.12 * pad([D * 4, D * 6], L, 800)
def sec_doubt(L):     # the cold thought: glassy strings, slow drip clock, the harp gone wrong
    return 0.4 * drone(L, D) + 0.25 * pad([D * 12, D * 12 * Eb, D * 16], L, 4200, 4) + 0.7 * pizz(L, 0.95, [D * 8, D * 12 * Eb, D * 8, D * 8 * Eb], 23) + ticks(L, 0.95, 1500)
def sec_curse(L):     # hurt to anger to darkness
    return swell(0.45 * pad([D * 4, D * 4 * Eb, D * 6, D * 6 * Eb], L, 1500, 8), 0.4) + 0.5 * drone(L, D) + heartbeat(L, 66, 0.45) + 0.2 * wind(L, 24, 80, 500)
def sec_demon(L):     # the demon's penance: throat drone, slow drum, river
    return 0.55 * drone(L, D) + 0.3 * drone(L, D * 3) + drums(L, 50, 'X..x..x.', 0.45, f0=70, seed=25) + 0.25 * wind(L, 26, 200, 1500) + swell(ostinato(L, 75, [D * 2, D * 2 * Eb, D * 2 * F, D * 2 * Eb], 0.3, 27, cut=700), 0.1)
def sec_terror(L):    # nothing could stop him
    return ostinato(L, 116, [D * 2, D * 2 * Eb, D * 2 * F, D * 2 * Eb], 0.45, 28) + drums(L, 116, 'X.xXx.xx', 0.5, seed=29) + 0.35 * drone(L) + 0.25 * pad([D * 8, D * 8 * Eb], L, 2200, 12)
def sec_design(L):    # the pieces fall into place: one layer added after another
    n = int(L * SR); u = np.linspace(0, 1, n); g = lambda a: np.clip((u - a) * 6, 0, 1)
    return 0.4 * drone(L, D) + pizz(L, 0.3, [D * 8, D * 8 * F, D * 12, D * 8 * F], 30) + g(.2) * ostinato(L, 100, [D * 2, D * 2 * F, D * 3], 0.35, 31) + g(.45) * drums(L, 100, 'X.x.X.xx', 0.45, seed=32) + g(.65) * 0.35 * pad([D * 8, D * 8 * F, D * 12], L, 2600, 6)
def sec_forge(L):     # the builder of heaven: anvil rhythm, rising major brass bed
    return 0.35 * drone(L) + clash(L, 100, 33) + drums(L, 100, 'X.X.X.xx', 0.45, f0=100, seed=34) + swell(0.4 * pad([D * 4, D * 4 * Mj, D * 6, D * 8], L, 2200))
def sec_battle(L):    # god Hayagriva against demon Hayagriva
    return ostinato(L, 138, [D * 2, D * 2, D * 2 * F, D * 2 * Eb], 0.45, 35) + drums(L, 138, 'X.xXx.XX', 0.55, seed=36) + 0.35 * pad([D * 8, D * 12, D * 16], L, 2600, 12) + 0.3 * brass([D * 2, D * 3], L, 37)
def sec_ocean(L):     # the lost head: deep water, long bells, emptiness
    return 0.5 * drone(L, D) + 0.35 * wind(L, 38, 80, 700) + 0.25 * pad([D * 8, D * 8 * F, D * 12], L, 1600, 3) + 0.4 * pizz(L, 1.4, [D * 12, D * 8 * F, D * 8, D * 6], 39)
def sec_older(L):     # the older text: tanpura and a chant-like bass
    return 0.5 * tanpura(L, 40) + 0.35 * drone(L) + 0.3 * choir([D * 3, D * 4], L, 41) + drums(L, 66, 'X..x', 0.3, f0=90, seed=42) + swell(0.3 * pad([D * 8, D * 12], L, 2400, 6), 0.1)
def sec_sun(L):       # it became the sun, and the closing thought: opens out, warm, then lets go
    n = int(L * SR); return 0.35 * choir([D * 4, D * 6, D * 8, D * 10], L, 43) + 0.35 * tanpura(L, 44) + 0.3 * flute([D * 12, D * 8 * Mj, D * 9, D * 8], 1.5, L, 45) + swell(0.35 * pad([D * 4, D * 6, D * 8 * Mj, D * 12], L, 2400)) + 0.25 * drone(L)

SECTIONS = [(1, sec_snap), (8, sec_questions), (12, sec_white), (18, sec_tired), (26, sec_yajna), (36, sec_ants), (52, sec_loaded), (60, sec_break),
            (63, sec_guilt), (71, sec_goddess), (82, sec_lakshmi), (89, sec_doubt), (96, sec_curse), (103, sec_demon), (117, sec_terror), (120, sec_design),
            (127, sec_forge), (132, sec_battle), (134, sec_ocean), (137, sec_older), (143, sec_sun)]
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
for it in items:
    n, tok, kind = it.split()
    if kind in ('big', 'burst', 'snap', 'twang'):
        t = cue(int(n), tok); a, b = int((t - (1.2 if kind in ('burst', 'snap') else 0.6)) * SR), int(t * SR)
        m[a:b] *= np.linspace(1, 0.15 if kind in ('burst', 'snap') else 0.3, b - a)
m = m[:N]; s = s[:N]
fade = np.clip((T - np.arange(N) / SR) / 3.0, 0, 1); m *= fade; s *= fade
def wr(path, x, g):
    x = norm(x) * g; y = (np.clip(x, -1, 1) * 32767).astype('<i2'); y = np.stack([y, y], 1).ravel()
    with wave.open(path, 'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(y.tobytes())
wr(OUT + '/music.wav', m, 0.5); wr(OUT + '/sfx.wav', s, 0.7)
print('hits', len(hit_t), 'max gap', round(max(np.diff(sorted(hit_t))), 1), 'length', round(T, 1))

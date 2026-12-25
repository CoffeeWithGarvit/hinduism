"""Shiva and the three cities: a score per SECTION (own instruments and energy), long crossfades between sections,
and SFX hits locked to the narrator's words. Writes music.wav and sfx.wav for level_mix.py.
usage: python3 score_tr.py outdir"""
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
HITS = """1 fired twang|1 three boom|2 landed whoosh|2 crying drips|3 shame big|4 shame boom|5 famous bell|5 victory boom|5 matsya bell|6 inside step|7 refused boom|7 refused boom|8 gods whoosh|8 fired slash|9 save whoosh|9 air whoosh|
10 short step|11 three boom|11 flying whoosh|11 arrow slash|12 burns fire|12 cheer choirhit|12 tripurantaka bell|12 ended boom|13 shiva bell|13 leaves drips|14 loved choirhit|15 brothers step|16 taraka roar|16 terrified growl|16 killed slash|17 remember step|18 skanda bell|18 son boom|
19 cave whoosh|19 punish step|20 fires fire|21 water wave|22 one step|22 hundred drips|22 brahma choirhit|22 want bell|23 never chime|24 refuses boom|25 nobody step|26 else drips|27 three step|28 gold shock|29 silver chime|30 iron hammer|
31 moving whoosh|32 thousand step|32 moon chime|32 line shock|33 destroyed boom|33 god step|33 arrow slash|34 god step|35 shiva choirhit|36 text drips|37 quarrel step|38 worship bell|39 burn fire|40 see step|41 fortress boom|41 lock hammer|41 friendship bell|
42 maya bell|42 raises hammer|42 cities boom|43 gardens chime|43 rivers wave|43 temples bell|43 shiva choirhit|44 sons step|44 son stab|44 father boom|45 drive slash|45 worlds thunder|46 beaten step|46 destroy boom|
47 no big|48 devotees bell|49 betray stab|49 friends drips|50 way chime|50 sin bell|51 turns slash|51 trusted drips|51 none big|52 hold step|53 need boom|
54 vishnu bell|55 force shock|56 fire fire|56 thousands growl|56 tridents roar|56 break stab|56 burn fire|57 enter whoosh|57 burn fire|57 moths poof|57 flame fire|58 understands drips|59 weapon step|59 work boom|60 pray choirhit|60 touch shock|61 stopped hiss|
62 himself whoosh|62 man chime|63 gentle drips|64 new creak|64 deceive hiss|64 sends whoosh|65 fails step|66 devoted bell|67 someone step|67 trusts boom|68 narada bell|68 bows step|68 student boom|69 king step|69 never drips|70 believes boom|
72 narada shock|73 initiated hiss|73 brothers hiss|74 house step|74 house step|74 cities boom|75 heaven chime|75 hell fire|75 only drips|75 empty creak|76 out poof|77 silent bell|78 three step|78 nobody boom|
79 hurry whoosh|80 look step|81 left hiss|82 kill slash|83 knows boom|84 understood step|85 magic chime|86 narada step|87 devotees bell|87 tricked stab|88 back step|88 second boom|89 vishnu bell|90 else drips|91 no boom|
92 brahma choirhit|93 king bell|93 everything boom|94 protecting step|94 duty boom|95 sin drips|96 answer drips|97 no step|97 chariot boom|98 excuse creak|99 leap whoosh|100 build hammer|100 universe choirhit|101 mountains boom|101 seasons chime|101 sun shock|101 moon chime|
102 vedas bell|102 horses step|103 brahma whoosh|103 reins snapr|104 vishnu bell|104 lie hiss|104 arrow shock|105 board boom|105 horses creak|105 fall boom|105 shakes thunder|105 weight boom|106 rides whoosh|106 string creak|106 waits drips|
107 count drips|107 eyes step|108 gold hammer|109 silver hammer|110 iron hammer|111 turn creak|112 moon chime|112 star bell|113 climbs whoosh|113 top bell|114 moment step|114 one big|115 now roar|116 now boom|117 go snap|
118 gold choirhit|119 cheering bell|119 nandi step|119 face drips|119 wrong boom|120 what step|121 matsya bell|122 shame big|123 why drips|124 maya boom|125 builder hammer|126 devoted bell|126 die big|127 flying whoosh|128 runs shock|
129 wind howl|129 thought whoosh|129 reaches step|129 arrow whoosh|130 maya bell|130 end boom|131 house step|131 go whoosh|132 goes chime|133 down burst|134 burn fire|134 cup creak|134 leaf fire|135 lifts whoosh|135 begs fire|
136 child drips|137 much bell|138 not fire|139 purana bell|139 flames fire|139 up boom|140 curse growl|140 burning fire|141 prays choirhit|142 born chime|142 stay bell|143 trick hiss|143 not boom|143 end bell|144 everyone chime|144 taken whoosh|144 followers choirhit|
145 heaven bell|146 dropped whoosh|146 sea splash|147 name bell|147 sing choirhit|147 ender boom|148 remember step|148 first bell|149 turns slash|149 trusted drips|149 no big|150 knew step|150 bow boom|151 three fire|151 one chime|151 house choirhit"""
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
def sec_shame(L):     # the shot and the cry: war drums cut by a grieving line
    return 0.45 * drone(L) + 0.3 * pad([D * 4, D * 4 * F, D * 6], L, 1500, 6) + drums(L, 76, 'X..xX.xx', 0.5, f0=80, seed=1) + 0.3 * flute([D * 8 * F, D * 8, D * 6, D * 8 * Eb], 1.6, L, 2)
def sec_questions(L): # questions: nervous strings, plucked clock
    return 0.35 * drone(L, D) + 0.2 * pad([D * 16, D * 16 * Eb], L, 5000, 12) + pizz(L, 0.41, [D * 8, 0, D * 8 * Eb, 0, D * 12, 0, D * 8 * F, 0], 3) + drums(L, 73, 'X...', 0.3, seed=4)
def sec_victory(L):   # the short version everyone sings: festival drums, bright brass
    return 0.35 * tanpura(L, 5) + drums(L, 112, 'X.xxX.x.', 0.45, f0=105, seed=6) + 0.35 * pad([D * 4, D * 6, D * 8 * Mj], L, 2400, 5) + ostinato(L, 112, [D * 4, D * 4 * Mj, D * 6, D * 4 * Mj], 0.25, 7)
def sec_devout(L):    # but they loved Shiva: turn inward
    return 0.5 * tanpura(L, 8) + 0.3 * choir([D * 4, D * 6, D * 8], L, 9) + 0.25 * flute([D * 8, D * 9, D * 8 * F, D * 8], 1.5, L, 10) + 0.2 * drone(L)
def sec_brothers(L):  # the killed father: low brass and a heavy walk
    return 0.5 * drone(L, D) + ostinato(L, 84, [D * 2, D * 2, D * 2 * Eb, D * 2], 0.35, 11, cut=700) + drums(L, 84, 'X..x..x.', 0.45, f0=75, seed=12) + 0.25 * brass([D * 2, D * 3], L, 13)
def sec_penance(L):   # fire, water, a hundred years
    return 0.5 * drone(L, D) + 0.25 * drone(L, D * 3) + 0.25 * wind(L, 14) + drums(L, 52, 'X...x...', 0.4, f0=85, seed=15) + swell(0.3 * pad([D * 8, D * 12], L, 2000, 5), 0.1)
def sec_boon(L):      # Brahma and the bargain
    return 0.4 * choir([D * 4, D * 6, D * 8], L, 16) + 0.4 * tanpura(L, 17) + 0.7 * pizz(L, 0.4, [D * 8, D * 12, D * 16, D * 12, D * 10, D * 12], 18, 4000) + 0.2 * drone(L)
def sec_cities(L):    # three cities, the clockwork: one layer added after another
    n = int(L * SR); u = np.linspace(0, 1, n); g = lambda a: np.clip((u - a) * 6, 0, 1)
    return 0.35 * drone(L, D) + pizz(L, 0.3, [D * 8, D * 8 * F, D * 12, D * 8 * F], 19) + ticks(L, 0.6, 2200) + g(.2) * ostinato(L, 100, [D * 2, D * 2 * F, D * 3], 0.3, 20) + g(.5) * drums(L, 100, 'X.x.X.xx', 0.4, seed=21) + g(.7) * 0.3 * pad([D * 8, D * 8 * F, D * 12], L, 2600, 6)
def sec_lock(L):      # the god they worship is the only one who can: warm then uneasy
    return 0.45 * tanpura(L, 22) + 0.3 * pad([D * 4, D * 6, D * 8 * F], L, 1400) + swell(0.3 * pad([D * 12 * Eb, D * 12], L, 3200, 7), 0.1) + 0.2 * drone(L)
def sec_forge(L):     # Maya builds: anvils, rising major
    return 0.35 * drone(L) + clash(L, 100, 33) + drums(L, 100, 'X.X.X.xx', 0.45, f0=100, seed=34) + swell(0.4 * pad([D * 4, D * 4 * Mj, D * 6, D * 8], L, 2200))
def sec_refuse(L):    # the first no: almost still, one heavy drum
    return 0.45 * drone(L, D) + 0.35 * pad([D * 4, D * 4 * F, D * 6], L, 1100) + drums(L, 44, 'X...x...', 0.4, f0=70, seed=35) + 0.25 * flute([D * 6, D * 4 * F, D * 4, D * 4 * 9 / 8], 1.9, L, 36)
def sec_moths(L):     # the spirits attack and burn
    return ostinato(L, 126, [D * 2, D * 2 * Eb, D * 2 * F, D * 2 * Eb], 0.45, 37) + drums(L, 126, 'X.xXx.xx', 0.5, seed=38) + 0.3 * fire_bed(L, 39) + 0.3 * drone(L)
def sec_plan(L):      # a sly plan: tiptoe plucks, dry ticks
    return 0.3 * drone(L, D) + 1.1 * pizz(L, 0.25, [D * 8, 0, D * 8 * F, D * 8 * Eb, 0, D * 8, D * 6, 0, D * 8, 0, D * 12, 0, D * 8 * F, 0, D * 8 * Eb, 0], 40) + ticks(L, 0.5, 2600) + 0.15 * pad([D * 4, D * 4 * Eb], L, 900)
def sec_narada(L):    # the trusted one: a sweet tune with a wrong note in it
    return 0.4 * tanpura(L, 41) + 0.4 * flute([D * 12, D * 8 * Mj, D * 9, D * 8, D * 8 * Eb, D * 8], 0.9, L, 42) + 0.6 * pizz(L, 0.45, [D * 8, D * 12, D * 16, D * 12 * Eb], 43) + swell(0.25 * pad([D * 4, D * 4 * Eb], L, 1000, 4), 0.1)
def sec_silent(L):    # the lamps go out: layers fall away
    n = int(L * SR); d = np.linspace(1, 0.12, n); return 0.4 * drone(L, D) + d * 0.35 * choir([D * 4, D * 4 * F, D * 6], L, 44) + 0.35 * wind(L, 45, 80, 700) + d * 0.6 * pizz(L, 0.95, [D * 8, D * 8 * F, D * 8 * Eb, D * 6], 46)
def sec_knows(L):     # he already knows: heartbeat, one tight high string
    return heartbeat(L, 56, 0.5) + 0.45 * drone(L, D) + 0.25 * pad([D * 4, D * 4 * F, D * 6], L, 1100) + swell(0.25 * pad([D * 16, D * 16 * Eb], L, 5000, 7), 0.15)
def sec_brahma(L):    # the argument: slow and formal, then a sly pause
    return 0.4 * tanpura(L, 47) + 0.3 * choir([D * 3, D * 4, D * 6], L, 48) + drums(L, 58, 'X..x', 0.3, f0=90, seed=49) + 0.2 * drone(L)
def sec_chariot(L):   # the gods build the universe into a chariot
    n = int(L * SR); u = np.linspace(0, 1, n); g = lambda a: np.clip((u - a) * 6, 0, 1)
    return 0.35 * drone(L) + clash(L, 104, 50) + ostinato(L, 104, [D * 4, D * 6, D * 4 * Mj, D * 6], 0.3, 51) + drums(L, 104, 'X.x.X.xx', 0.45, seed=52) + g(.35) * 0.4 * pad([D * 4, D * 6, D * 8 * Mj, D * 12], L, 2400) + g(.6) * 0.25 * brass([D * 2, D * 3, D * 4], L, 53)
def sec_wait(L):      # he waits for a thousand years: near silence, a slow breath
    return 0.45 * drone(L, D) + 0.25 * wind(L, 54, 100, 600) + heartbeat(L, 44, 0.4) + swell(0.3 * pad([D * 12, D * 16], L, 3600, 2), 0.1)
def sec_align(L):     # the cities turn: everything climbs to the shot
    return swell(ostinato(L, 108, [D * 2, D * 2 * Eb, D * 2 * F, D * 3], 0.45, 55, accel=0.2), 0.25) + swell(drums(L, 108, 'X.xxX.xx', 0.55, seed=56, accel=0.2), 0.2) + 0.3 * drone(L) + swell(0.4 * pad([D * 8, D * 8 * F, D * 12, D * 16], L, 3400, 9), 0.1)
def sec_after(L):     # gold sky and one face: the festival drains out
    n = int(L * SR); d = np.linspace(1, 0, n) ** 1.6; return d * (0.4 * pad([D * 4, D * 6, D * 8 * Mj], L, 2400, 5) + drums(L, 96, 'X.xxX.x.', 0.4, f0=105, seed=57)) + 0.4 * drone(L, D) + (1 - d) * 0.35 * pad([D * 4, D * 4 * F, D * 6], L, 1200)
def sec_shame2(L):    # why he wept: solo flute over almost nothing
    return 0.4 * drone(L, D) + 0.45 * flute([D * 8 * F, D * 8, D * 6, D * 8 * Eb, D * 8], 1.5, L, 58) + 0.25 * pad([D * 4, D * 4 * F, D * 6], L, 1000) + drums(L, 42, 'X...', 0.35, seed=59)
def sec_run(L):       # Nandi's run
    return ostinato(L, 152, [D * 2, D * 2, D * 3, D * 2 * F], 0.45, 60) + drums(L, 152, 'XxxXxxXx', 0.5, f0=100, seed=61) + swell(0.35 * pad([D * 8, D * 8 * F, D * 12], L, 3000, 13), 0.3) + 0.25 * drone(L)
def sec_burn(L):      # the cities burn; the mother: choir over fire, no beat
    return 0.4 * fire_bed(L, 62) + 0.4 * choir([D * 4, D * 4 * F, D * 6, D * 8], L, 63) + 0.35 * drone(L, D) + 0.25 * flute([D * 8 * F, D * 8, D * 8 * Eb, D * 6], 1.9, L, 64)
def sec_prayer(L):    # Tarakaksha prays: the fire thins, warmth comes in
    n = int(L * SR); u = np.linspace(0, 1, n); return 0.25 * (1 - u) * fire_bed(L, 65) + 0.45 * tanpura(L, 66) + swell(0.45 * choir([D * 4, D * 6, D * 8, D * 10], L, 67), 0.3) + 0.3 * flute([D * 8, D * 9, D * 8 * Mj, D * 12, D * 8 * Mj, D * 9], 1.3, L, 68)
def sec_name(L):      # temples and bells
    return 0.4 * tanpura(L, 69) + drums(L, 92, 'X.xxX.x.', 0.35, f0=105, seed=70) + 0.35 * choir([D * 4, D * 6, D * 8], L, 71) + 0.25 * drone(L)
def sec_sentence(L):  # the sentence again, then one house: opens out and lets go
    return 0.35 * drone(L, D) + 0.35 * pad([D * 4, D * 4 * F, D * 6], L, 1200) + swell(0.45 * choir([D * 4, D * 6, D * 8, D * 10], L, 72), 0.05) + 0.35 * flute([D * 8 * F, D * 8, D * 6, D * 8, D * 9, D * 8 * Mj], 1.6, L, 73) + 0.2 * tanpura(L, 74)

SECTIONS = [(1, sec_shame), (6, sec_questions), (10, sec_victory), (13, sec_devout), (15, sec_brothers), (19, sec_penance), (22, sec_boon), (27, sec_cities), (34, sec_lock),
            (42, sec_forge), (47, sec_refuse), (54, sec_moths), (61, sec_plan), (67, sec_narada), (75, sec_silent), (79, sec_knows), (92, sec_brahma), (99, sec_chariot), (106, sec_wait),
            (111, sec_align), (118, sec_after), (121, sec_shame2), (127, sec_run), (133, sec_burn), (139, sec_prayer), (145, sec_name), (148, sec_sentence)]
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
    if kind in ('big', 'burst', 'snap', 'twang'):
        a, b = int((t - (1.2 if kind in ('burst', 'snap') else 0.6)) * SR), int(t * SR)
        m[a:b] *= np.linspace(1, 0.15 if kind in ('burst', 'snap') else 0.3, b - a)
m = m[:N]; s = s[:N]
fade = np.clip((T - np.arange(N) / SR) / 3.0, 0, 1); m *= fade; s *= fade
def wr(path, x, g):
    x = norm(x) * g; y = (np.clip(x, -1, 1) * 32767).astype('<i2'); y = np.stack([y, y], 1).ravel()
    with wave.open(path, 'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(y.tobytes())
wr(OUT + '/music.wav', m, 0.5); wr(OUT + '/sfx.wav', s, 0.7)
print('hits', len(hit_t), 'max gap', round(max(np.diff(sorted(hit_t))), 1), 'length', round(T, 1))

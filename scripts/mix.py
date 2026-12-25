#!/usr/bin/env python3
"""مؤثرات تقطيرة (كلها مولّدة بالكود، بدون أي لحن أو ملف خارجي) + المكس النهائي.
  mix.py cues.json voice.wav out.wav --len 38.2
cues: [{"at":5.3,"sfx":"pour","db":-20,"pitch":1,"len":2.5}]  ← من window.EVENTS في scene.js
pop نقرة ناعمة · tick عداد · tap خشب/سيراميك · drip قطرة · pour صب موية (len) · bubble فقاعات (len) · grind طحن (len)
whoosh حركة · whip انتقال سريع · hit ارتطام ناعم · steam بخار (len) · glass رنة زجاج قصيرة · riser تصاعد"""
import argparse, json, subprocess
from pathlib import Path
import numpy as np
SR = 48000


def band(x, lo, hi, soft=0.25):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR) + 1e-6
    return np.fft.irfft(X / (1 + (lo / f) ** 4) ** .5 / (1 + (f / hi) ** 4) ** .5, len(x))


def ex(n, a, d): t = np.arange(n) / SR; return np.minimum(1, t / a) * np.exp(-t / d)
def fade(n, a=.12, b=.2):
    e = np.ones(n); i, j = min(n // 2, int(a * SR)), min(n // 2, int(b * SR)); e[:i] = np.linspace(0, 1, i) ** 1.5; e[-j:] = np.linspace(1, 0, j) ** 1.5; return e


def make(k, p, L, r):
    """يرجع (الموجة، وين ذروتها بالثواني)"""
    N = lambda s: r.standard_normal(int(s * SR)); T = lambda s: np.arange(int(s * SR)) / SR
    blip = lambda f0, f1, s, d: np.sin(2 * np.pi * np.cumsum(f0 + (f1 - f0) * (1 - np.exp(-T(s) * 60))) / SR) * ex(int(s * SR), .002, d)
    if k == "pop": return blip(980 * p, 480 * p, .16, .035), .004
    if k == "tick": return band(N(.05), 2500 * p, 7000 * p) * ex(int(.05 * SR), .0005, .006), .001
    if k == "tap": return band(N(.12), 300, 2600 * p) * ex(int(.12 * SR), .0006, .014) + .7 * blip(420 * p, 260 * p, .12, .03), .002
    if k == "drip": x = blip(620 * p, 1500 * p, .16, .03); return x, .006
    if k == "hit": x = blip(190 * p, 72 * p, .6, .16); x[:int(.12 * SR)] += .25 * band(N(.12), 100, 1400) * ex(int(.12 * SR), .001, .03); return x, .008
    if k == "glass":
        t = T(.45); return sum(a * np.sin(2 * np.pi * 2350 * p * q * t) * np.exp(-t / d) for q, a, d in ((1, 1, .09), (2.71, .5, .05), (5.2, .25, .025))) * np.minimum(1, t / .001), .002
    if k in ("pour", "bubble", "steam", "grind"):
        L = L or 1.6; n = int(L * SR); t = np.arange(n) / SR
        if k == "steam": x = band(N(L), 2800, 11000) * .8
        elif k == "grind": x = band(N(L), 250, 3800 * p) * (.55 + .45 * np.sign(np.sin(2 * np.pi * 31 * t + 2 * np.sin(2 * np.pi * 1.7 * t))) * .6)
        else:
            x = band(N(L), 700, 5200) * (.35 if k == "pour" else 0) * (1 + .3 * np.sin(2 * np.pi * 7 * t))
            for _ in range(int(L * (46 if k == "pour" else 13))):  # فقاعات صغيرة = صوت الموية
                d = r.uniform(.02, .07); f = r.uniform(420, 1500) * p; b = blip(f, f * r.uniform(1.1, 1.7), d, d / 3) * r.uniform(.15, .8); i = r.integers(0, max(1, n - len(b))); x[i:i + len(b)] += b
        return x * fade(n), 0
    if k in ("whoosh", "whip"):
        L = {"whoosh": .75, "whip": .36}[k]; n = int(L * SR); u = np.linspace(0, 1, n); s = np.sin(np.pi * u) ** 2
        x = band(N(L), 250, 1400 * p) * (1 - s) + band(N(L), 700, 5200 * p) * s; return x * s ** .8, L / 2
    if k == "riser": L = L or 1.2; n = int(L * SR); u = np.linspace(0, 1, n); return (band(N(L), 300, 1500) * (1 - u) + band(N(L), 1500, 8000) * u) * u ** 2, L
    raise SystemExit(f"مؤثر غير معروف: {k}")


ap = argparse.ArgumentParser(); ap.add_argument("cues"); ap.add_argument("voice"); ap.add_argument("out"); ap.add_argument("--len", type=float, required=True); a = ap.parse_args()
raw = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", a.voice, "-af", "highpass=f=70,acompressor=threshold=-20dB:ratio=2.5:attack=8:release=120:makeup=2", "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"], capture_output=True, check=True).stdout
v = np.frombuffer(raw, "<f4").astype(float); v *= .8 / max(1e-6, np.abs(v).max()); N = int(a.len * SR); voice = np.zeros(N); voice[:min(N, len(v))] = v[:N]
fx = np.zeros((N, 2)); cues = json.load(open(a.cues))
G = json.loads((Path(__file__).resolve().parent.parent / "config/settings.json").read_text(encoding="utf-8"))["audio"]
def rms(x):
    h = int(.05 * SR); n = max(1, len(x) // h); return np.sqrt(np.mean(np.resize(x, n * h).reshape(n, h) ** 2, 1) + 1e-12)
vl = np.percentile(rms(voice), 75); cap = vl * 10 ** (-G["sfx_below_voice_db"] / 20)  # مستوى الكلام، وأعلى مستوى مسموح لأي مؤثر
for i, c in enumerate(cues):
    x, pk = make(c["sfx"], c.get("pitch", 1), c.get("len"), np.random.default_rng(i + 1)); x = x / (np.abs(x).max() + 1e-9) * 10 ** ((min(-15, c.get("db", -20)) + G["sfx_gain_db"]) / 20); x *= min(1, cap / rms(x).max())
    s = int((c["at"] - pk) * SR); k = max(0, -s); s = max(0, s); m = min(len(x) - k, N - s); pan = .5 + .18 * np.sin(i * 2.4)
    if m > 0: fx[s:s + m, 0] += x[k:k + m] * np.sqrt(2 * (1 - pan)); fx[s:s + m, 1] += x[k:k + m] * np.sqrt(2 * pan)
w = int(.05 * SR); env = np.sqrt(np.convolve(voice ** 2, np.ones(w) / w, "same")); duck = 1 - .6 * np.clip(env / .12, 0, 1)  # الكلام فوق المؤثرات دايماً
mix = voice[:, None] + fx * duck[:, None]
k = int(.012 * SR); mix[-k:] *= np.linspace(1, 0, k)[:, None]  # قطع مباشر بدون طقّة، مو تلاشي
ff = lambda af, out: subprocess.run(["ffmpeg", "-y", "-hide_banner", "-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", "-", "-af", af, *out], input=mix.astype("<f4").tobytes(), capture_output=True, check=True).stderr.decode()
j = json.loads("{" + ff("loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json", ["-f", "null", "-"]).rsplit("{", 1)[1].split("}")[0] + "}")
ff("loudnorm=I=-14:TP=-1.5:LRA=11:linear=true:" + ":".join(f"measured_{k}={j[q]}" for k, q in (("I", "input_i"), ("TP", "input_tp"), ("LRA", "input_lra"), ("thresh", "input_thresh"))) + f":offset={j['target_offset']}", ["-ar", str(SR), a.out])
f = rms((fx * duck[:, None]).mean(1)); print(f"مكس: {len(cues)} مؤثر، {a.len:.2f} ث | أعلى مؤثر تحت الكلام بـ {20*np.log10(vl/f.max()):.0f} dB، والمتوسط بـ {20*np.log10(vl/np.sqrt(np.mean(f**2))):.0f} dB")

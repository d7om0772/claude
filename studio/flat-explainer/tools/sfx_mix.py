"""المؤثرات (مولّدة بـ numpy، بدون لحن) + المزيج النهائي حسب timeline.json.
القسم 13: ووش 350–500ms (−24 dBFS)، فقاعة 60–90ms (−26)، تكّة 15–30ms (−30)، سحبة ورق 120–250ms، لمعة ضوضاء مفلترة.
HP 120 / LP 9k، fade-in 10ms / fade-out 60ms، أخفض من الكلام 12dB+، ducking 6dB إضافية تحت الكلام (أتمتة حتمية من timeline)."""
import json, os, subprocess, sys
import numpy as np
def lfilter(b, a, x, zi=None):
    """Direct-form II transposed biquad (بديل scipy)."""
    y = np.empty(len(x)); z1, z2 = (zi if zi is not None else (0.0, 0.0))
    b0, b1, b2 = b; _, a1, a2 = a
    for i, xi in enumerate(x):
        yi = b0 * xi + z1; z1 = b1 * xi - a1 * yi + z2; z2 = b2 * xi - a2 * yi; y[i] = yi
    return (y, np.array([z1, z2])) if zi is not None else y
W = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); SR = 48000
TL = json.load(open(f"{W}/timeline.json")); FPS = TL["fps"]; N = int(TL["frames"] / FPS * SR)
R = np.random.default_rng(20261207)
def bq(x, kind, f0, q=0.707):
    """RBJ biquad (حتمي)."""
    w = 2 * np.pi * f0 / SR; a = np.sin(w) / (2 * q); c = np.cos(w)
    if kind == "hp": b0, b1, b2 = (1 + c) / 2, -(1 + c), (1 + c) / 2
    elif kind == "lp": b0, b1, b2 = (1 - c) / 2, 1 - c, (1 - c) / 2
    else: b0, b1, b2 = a, 0, -a   # band-pass
    a0, a1, a2 = 1 + a, -2 * c, 1 - a
    return lfilter([b0 / a0, b1 / a0, b2 / a0], [1, a1 / a0, a2 / a0], x)
def tv_bp(x, f_start, f_end, q=1.2):
    """band-pass يكنس التردد (للووش) — بلوكات 5ms."""
    out = np.zeros_like(x); blk = 240; n = len(x); zi = None
    st = np.zeros(2)
    for i in range(0, n, blk):
        p = i / n; f0 = f_start * (f_end / f_start) ** p
        w = 2 * np.pi * f0 / SR; a = np.sin(w) / (2 * q); c = np.cos(w)
        b = np.array([a, 0, -a]) / (1 + a); aa = np.array([1, -2 * c / (1 + a), (1 - a) / (1 + a)])
        out[i:i + blk], st = lfilter(b, aa, x[i:i + blk], zi=st)
    return out
def pink(n):
    w = R.standard_normal(n); f = np.fft.rfft(w); k = np.arange(len(f)); k[0] = 1
    return np.fft.irfft(f / np.sqrt(k), n)
def env(n, att, rel):
    e = np.ones(n); a = min(int(att * SR), int(n * .15)); r = min(int(rel * SR), int(n * .5))  # المؤثرات القصيرة: الـ fade يتقصّر بنسبة طولها
    e[:a] = np.linspace(0, 1, a); e[-r:] *= np.linspace(1, 0, r); return e
def finish(x, peak_db):
    x = bq(bq(x, "hp", 120), "lp", 9000)
    x *= env(len(x), 0.010, 0.060)
    return x / np.abs(x).max() * 10 ** (peak_db / 20)
def whoosh():
    n = int(0.44 * SR); x = tv_bp(pink(n), 300, 3000, 1.0)
    t = np.linspace(0, 1, n); x *= np.sin(np.pi * t) ** 1.6
    return finish(x, -24)
def bubble():
    n = int(0.075 * SR); t = np.arange(n) / SR; f = 380 * (220 / 380) ** (t / t[-1])
    ph = 2 * np.pi * np.cumsum(f) / SR; x = np.sin(ph) * np.exp(-t / 0.018)
    return finish(x, -26)
def tick():
    n = int(0.022 * SR); x = R.standard_normal(n) * np.exp(-np.arange(n) / SR / 0.004)
    x = bq(x, "bp", 2500, 3.0); return finish(x, -30)
def paper():
    n = int(0.19 * SR); x = bq(pink(n), "bp", 1800, 0.8) + 0.4 * bq(R.standard_normal(n), "bp", 4200, 1.5)
    t = np.linspace(0, 1, n); x *= np.sin(np.pi * t ** 0.7) ** 1.2
    return finish(x, -28)
def sparkle():
    n = int(0.30 * SR); x = bq(bq(R.standard_normal(n), "hp", 5000), "lp", 8500)
    t = np.arange(n) / SR; x *= np.exp(-t / 0.09) * (0.6 + 0.4 * np.abs(np.sin(2 * np.pi * 23 * t)))
    return finish(x, -30)
LIB = {"whoosh": whoosh(), "bubble": bubble(), "tick": tick(), "paper": paper(), "sparkle": sparkle()}
def wav(path, x, ch=1):
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", str(ch), "-i", "-", "-c:a", "pcm_f32le", path],
                   input=x.astype(np.float32).tobytes(), check=True)
for k, v in LIB.items(): wav(f"{W}/sfx/{k}.wav", v)
def rd(path):
    r = subprocess.run(["ffmpeg", "-v", "error", "-i", path, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True)
    return np.frombuffer(r.stdout, np.float32).astype(np.float64)
# التعليق بدقة العيّنة
vo = np.zeros(N + SR)
speech = np.zeros(N + SR, bool)
for sc in TL["scenes"]:
    x = rd(f"{W}/vo/scene_{sc['n']:02d}.wav"); o = round(sc["vo_start"] / FPS * SR); vo[o:o + len(x)] += x
    speech[o:o + len(x)] = True
# أتمتة الكسب: −6dB تحت الكلام، بانتقال 30ms
g = np.where(speech, 10 ** (-6 / 20), 1.0); k = int(0.03 * SR); g = np.convolve(g, np.ones(k) / k, mode="same")
fx = np.zeros(N + SR); log = []
for e in TL["sfx"]:
    x = LIB[e["type"]]; o = round(e["t"] / FPS * SR); fx[o:o + len(x)] += x[:len(fx) - o]; log.append((e["t"], e["type"]))
fx *= g
mix = (vo + fx)[:N]
# فحص: المؤثرات أخفض من الكلام 12dB+ (قمة مقابل قمة)
def pk(x): return 20 * np.log10(np.abs(x).max() + 1e-12)
print(f"VO peak {pk(vo):.1f} dBFS · FX peak {pk(fx):.1f} dBFS · diff {pk(vo)-pk(fx):.1f} dB")
wav(f"{W}/mix_pre.wav", np.stack([mix, mix], 1).reshape(-1), ch=2)
json.dump({"events": log, "vo_peak_db": round(pk(vo), 2), "fx_peak_db": round(pk(fx), 2)}, open(f"{W}/sfx/sfx_report.json", "w"))

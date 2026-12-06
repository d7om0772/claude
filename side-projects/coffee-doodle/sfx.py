# مؤثرات صوتية بدون موسيقى، متزامنة مع الرسم: خربشة قلم حسب كمية الخط المرسوم بكل فريم،
# صفير خفيف مع حركة الكاميرا، ونقرات/طحن/صب/تحميص في لحظاتها. → out/sfx.wav (48kHz ستيريو)
import json, wave, numpy as np

SR = 48000
act = json.load(open("out/activity.json"))
fps = act["fps"]; fr = act["frames"]
N = len(fr); dur = N / fps; L = int(dur * SR)
t = np.arange(L) / SR
rng = np.random.default_rng(3)

def band(x, lo, hi, soft=0.15):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR)
    m = 1 / (1 + np.exp(np.clip(-(f - lo) / (lo * soft + 1), -60, 60))) * 1 / (1 + np.exp(np.clip((f - hi) / (hi * soft + 1), -60, 60)))
    return np.fft.irfft(X * m, len(x))

def frame_env(vals):
    ft = np.arange(N) / fps
    return np.interp(t, ft, vals)

def win(t0, t1, fade=0.08):
    return np.clip((t - t0) / fade, 0, 1) * np.clip((t1 - t) / fade, 0, 1)

def norm(x): return x / (np.max(np.abs(x)) + 1e-9)

mix = np.zeros(L)

# 1) خربشة القلم
a = np.array([f["act"] if f else 0 for f in fr], float)
a = np.clip(a / 3800, 0, 1.4) ** 0.55
env = frame_env(a)
env = np.convolve(env, np.ones(480) / 480, mode="same")  # ~10ms
grain = np.abs(band(rng.standard_normal(L), 15, 70)); grain = 0.45 + 0.55 * norm(grain)
scratch = norm(band(rng.standard_normal(L), 1800, 7500)) * 0.8 + norm(band(rng.standard_normal(L), 700, 1800)) * 0.35
mix += scratch * grain * env * 0.85

# 2) صفير حركة الكاميرا
c = np.array([f["cam"] if f else 0 for f in fr], float)
w = np.clip((c - 70) / 380, 0, 1) ** 1.3
wenv = np.convolve(frame_env(w), np.ones(2400) / 2400, mode="same")
whoosh = norm(band(rng.standard_normal(L), 180, 1400)) * 0.7 + norm(band(rng.standard_normal(L), 1400, 4000)) * 0.25
mix += whoosh * wenv * 0.45

# 3) أحداث قصيرة
def add_at(t0, sig, gain=1.0):
    i = int(t0 * SR)
    if i >= L: return
    n = min(len(sig), L - i); mix[i:i + n] += sig[:n] * gain

def plop(f0=320, f1=110, d=0.11):
    tt = np.arange(int(d * SR)) / SR
    f = f1 + (f0 - f1) * np.exp(-tt * 40)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 38)

def tick(f=2200, d=0.05):
    tt = np.arange(int(d * SR)) / SR
    return np.sin(2 * np.pi * f * tt) * np.exp(-tt * 90) * 0.6 + rng.standard_normal(len(tt)) * np.exp(-tt * 300) * 0.25

def swish(d=0.35, lo=900, hi=8000):
    n = int(d * SR); x = band(rng.standard_normal(n), lo, hi)
    e = np.sin(np.pi * np.linspace(0, 1, n)) ** 2
    return norm(x) * e

def thud(d=0.12):
    tt = np.arange(int(d * SR)) / SR
    return (np.sin(2 * np.pi * (90 + 60 * np.exp(-tt * 30)) * tt) * 0.8 + band(rng.standard_normal(len(tt)), 200, 900) * 0.6) * np.exp(-tt * 30)

for tt0, g in [(1.45, 0.5), (16.0, 0.35), (17.95, 0.3), (24.45, 0.3), (24.7, 0.3), (24.95, 0.3), (26.2, 0.45), (40.6, 0.35), (46.4, 0.3), (46.5, 0.3)]:
    add_at(tt0, plop(), g)
for k in range(15):
    add_at(6.42 + k * 0.06, plop(420 + (k % 4) * 40, 160, 0.07), 0.16)
for k in range(13):
    add_at(17.42 + k * 0.045, plop(520, 200, 0.06), 0.12)
for tt0 in [1.55, 1.65, 40.75, 40.85]:
    add_at(tt0, tick(2400 + rng.uniform(-200, 200)), 0.12)
add_at(13.58, swish(0.45, 1500, 10000), 0.35)      # القطع
add_at(13.88, thud(), 0.35)
add_at(17.33, thud(), 0.45); add_at(17.38, thud(), 0.35)   # هبوط البذرتين
add_at(27.62, thud(0.16), 0.45)                    # الحبة تطيح في المطحنة
add_at(20.1, swish(0.6, 600, 5000), 0.18)          # امتداد أشعة الشمس
for m in [35.85, 37.25, 38.65, 40.05]:              # تحوّل الأدوات
    add_at(m, swish(0.7, 500, 4500), 0.2)
add_at(44.75, plop(260, 90, 0.16), 0.3); add_at(45.45, plop(240, 80, 0.16), 0.3)

# 4) التحميص: هدير منخفض + فرقعة (first crack)
rumble = norm(band(np.cumsum(rng.standard_normal(L)) * 0.02, 35, 180)) * win(22.9, 26.45, 0.4)
mix += rumble * 0.12
mix += norm(band(rng.standard_normal(L), 900, 3200)) * win(22.9, 26.45, 0.4) * 0.025
for tt0 in np.sort(rng.uniform(25.1, 26.35, 14)):
    n = int(0.012 * SR); add_at(tt0, band(rng.standard_normal(n), 1500, 9000) * np.exp(-np.arange(n) / SR * 400), 0.5)

# 5) الطحن: دفعات خشنة مع دوران الذراع
ang = np.maximum(0, t - 28.0) * (5.5 + 2 * np.minimum(1, np.maximum(0, t - 28.0)))
crunch = norm(band(rng.standard_normal(L), 900, 5000)) * (0.35 + 0.65 * np.abs(np.sin(ang * 3))) * win(28.0, 31.0, 0.15)
mix += crunch * 0.11
for tt0 in np.sort(rng.uniform(28.1, 30.9, 60)):
    n = int(0.008 * SR); add_at(tt0, band(rng.standard_normal(n), 2000, 9000) * np.exp(-np.arange(n) / SR * 500), 0.25)
mix += norm(band(rng.standard_normal(L), 4000, 11000)) * win(28.6, 32.0, 0.3) * 0.02  # بن ينزل

# 6) الصب: ماء مع فقاعات
water = norm(band(rng.standard_normal(L), 450, 2600)) * (0.6 + 0.4 * norm(np.abs(band(rng.standard_normal(L), 6, 20))))
mix += water * win(33.05, 35.25, 0.2) * 0.12
for tt0 in np.sort(rng.uniform(33.2, 35.2, 26)):
    d = 0.04; tt = np.arange(int(d * SR)) / SR; f = rng.uniform(500, 1100)
    add_at(tt0, np.sin(2 * np.pi * (f + 900 * tt / d) * tt) * np.exp(-tt * 70), 0.06)

# 7) بخار الكوب
mix += norm(band(rng.standard_normal(L), 2500, 9000)) * win(40.9, 44.0, 0.5) * 0.02

# نَفَس غرفة خفيف عشان ما فيه صمت رقمي تام
mix += norm(band(rng.standard_normal(L), 250, 6000)) * 0.006

# مكس نهائي: ستيريو خفيف + تطبيع
mix = band(mix, 40, 15000, 0.1)
mix = np.tanh(mix * 1.4) / 1.4
mix = mix / (np.max(np.abs(mix)) + 1e-9) * 0.89
fade = np.clip((dur - t) / 0.6, 0, 1); mix *= fade
d = int(0.0007 * SR)
L_ch = mix; R_ch = np.concatenate([np.zeros(d), mix[:-d]]) * 0.97 + mix * 0.03
st = np.stack([L_ch, R_ch], 1)
with wave.open("out/sfx.wav", "wb") as wf:
    wf.setnchannels(2); wf.setsampwidth(2); wf.setframerate(SR)
    wf.writeframes((st * 32767).astype(np.int16).tobytes())
print("sfx ok", dur, "s")

#!/usr/bin/env python3
"""صوت المقطع: Gemini TTS بصوت Puck دايماً + توقيت كل كلمة + مطابقة الكلام مع السكربت.

  voice.py 2026-12-26-1 [--takes 2] [--speed 1.0]

يقرأ  pipeline/D/N/voice.txt   (سطر لكل جملة، بالتشكيل اللازم للنطق فقط، والأرقام بالحروف)
يكتب voice.wav (بعد تقصير السكتات) + voice.m4a (للحفظ) + words.json (كل كلمة وتوقيتها، وكل جملة) + voice_report.json
المفتاح من GEMINI_API_KEY أو GOOGLE_API_KEY فقط، وما ينطبع أبداً."""
import argparse, base64, difflib, hashlib, json, os, re, subprocess, sys, time, urllib.error, urllib.request
import numpy as np
from common import *

SR = 24000
# ممنوع أي تعليمات أسلوب مع النص: Puck يقراها بصوته أحياناً (صار مرتين 2026-12-25، بالعربي وبالإنجليزي).
# الأسلوب يجي من كتابة النص نفسه: ترقيم، جمل قصيرة، علامة استفهام.


class DailyQuota(Exception): pass


def tts(text, model):
    key = os.environ.get("GEMINI_API_KEY") or os.environ.get("GOOGLE_API_KEY") or die("مفتاح Gemini مو موجود في متغيرات البيئة")
    body = {"contents": [{"parts": [{"text": text}]}], "generationConfig": {"responseModalities": ["AUDIO"],
            "speechConfig": {"voiceConfig": {"prebuiltVoiceConfig": {"voiceName": "Puck"}}}}}
    err = ""
    for k in range(4):
        try:
            r = urllib.request.Request(f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent",
                                       data=json.dumps(body).encode(), headers={"Content-Type": "application/json", "x-goog-api-key": key})
            d = json.load(urllib.request.urlopen(r, timeout=180))
            raw = base64.b64decode(d["candidates"][0]["content"]["parts"][0]["inlineData"]["data"])
            fmt = [] if raw[:4] == b"RIFF" else ["-f", "s16le", "-ar", "24000", "-ac", "1"]
            pcm = subprocess.run(["ffmpeg", "-loglevel", "error", *fmt, "-i", "-", "-f", "s16le", "-ac", "1", "-ar", str(SR), "-"], input=raw, capture_output=True, check=True).stdout
            return np.frombuffer(pcm, "<i2").astype("float32") / 32768
        except urllib.error.HTTPError as e:
            full = e.read().decode("utf-8", "ignore"); err = f"HTTP {e.code} " + re.sub(r"\s+", " ", full[:200])
            if e.code == 429 and "PerDay" in full: raise DailyQuota(model)  # الإعادة ما تنفع لين ترجع الحصة
            if e.code in (400, 401, 403, 404): break
        except Exception as e:
            err = f"{type(e).__name__}: {e}"
        time.sleep(3 * 2 ** k)
    die("Gemini TTS فشل: " + err)


def tempo(x, k):
    if abs(k - 1) < .01: return x
    k = min(1.0, max(.92, k))  # يهدّي بس. التسريع ممنوع (طلب صاحب الحساب 2026-12-25)
    r = subprocess.run(["ffmpeg", "-loglevel", "error", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-af", f"atempo={k}", "-f", "f32le", "-"], input=x.astype("<f4").tobytes(), capture_output=True, check=True).stdout
    return np.frombuffer(r, "<f4")


def cap_gaps(x, keep=0.45, limit=0.60, thr_db=-42):
    """يقص الصمت في الأول والأخير، ويقصر السكتات الطويلة بس (أطول من limit) إلى keep. السكتة الطبيعية تبقى عشان الكلام ما يبان مستعجل."""
    h = SR // 100; n = len(x) // h
    rms = np.sqrt(np.mean(x[:n * h].reshape(n, h) ** 2, 1) + 1e-12); on = 20 * np.log10(rms / (np.percentile(rms, 95) + 1e-9)) > thr_db + 12
    idx = np.flatnonzero(on)
    if not len(idx): die("الصوت الراجع صامت")
    out, i, end = [], max(0, idx[0] - 4), min(n, idx[-1] + 12)
    while i < end:
        j = i
        while j < end and on[j] == on[i]: j += 1
        seg = x[i * h:j * h]
        if not on[i] and i > idx[0] and j < idx[-1] and (j - i) / 100 > limit:
            k = int(keep / 2 * SR); a, b = seg[:k].copy(), seg[-k:].copy(); f = np.linspace(0, 1, SR // 200)
            a[-len(f):] *= f[::-1]; b[:len(f)] *= f; seg = np.concatenate([a, b])
        out.append(seg); i = j
    return np.concatenate(out)


_M = None
def heard(x, prompt):
    global _M
    if _M is None:
        from faster_whisper import WhisperModel
        _M = WhisperModel("large-v3-turbo", device="cpu", compute_type="int8", cpu_threads=os.cpu_count() or 4)
    y = np.interp(np.arange(0, len(x), SR / 16000), np.arange(len(x)), x).astype("float32")
    lead = 0.6; y = np.concatenate([np.zeros(int(lead * 16000), "float32"), y])  # سكتة قبل الكلام: بدونها التفريغ يضيّع أول جملة لو بدت من الثانية صفر
    seg, _ = _M.transcribe(y, language="ar", beam_size=3, word_timestamps=True, initial_prompt=prompt[:220], condition_on_previous_text=False)
    return [(w.word.strip(), max(0.0, float(w.start) - lead), max(0.05, float(w.end) - lead)) for s in seg for w in s.words]


# التفريغ يكتب الأرقام مرة بالحروف ومرة «5» أو «10%»: نساويها قبل المقارنة
_NUM = {}
for n, ws in {1: "واحد وحده", 2: "اثنين ثنتين", 3: "ثلاث ثلاثه", 4: "اربع اربعه", 5: "خمس خمسه", 6: "ست سته", 7: "سبع سبعه", 8: "ثمان ثماني ثمانيه", 9: "تسع تسعه", 10: "عشر عشره",
              11: "احدعشر", 12: "اثنعشر", 15: "خمستعشر", 16: "ستعشر", 20: "عشرين", 30: "ثلاثين", 40: "اربعين", 50: "خمسين", 60: "ستين", 70: "سبعين", 80: "ثمانين", 90: "تسعين", 100: "ميه"}.items():
    for q in ws.split(): _NUM[q] = str(n)
_AR = str.maketrans("٠١٢٣٤٥٦٧٨٩", "0123456789")
def key(w):
    if w.strip() in ("%", "٪"): return norm("بالمية")
    w = norm(w).translate(_AR); return _NUM.get(w, w)


def align(lines, hw, dur):
    W = [(li, w) for li, l in enumerate(lines) for w in l.split() if norm(w)]
    hw = [q for h in hw for q in ([(h[0].replace("%", ""), h[1], (h[1] + h[2]) / 2), ("بالمية", (h[1] + h[2]) / 2, h[2])] if re.search(r"\d\s*%", h[0]) else [h])]
    A, B = [key(w) for _, w in W], [key(h[0]) for h in hw]
    T = [None] * len(W); miss = []
    for tag, i1, i2, j1, j2 in difflib.SequenceMatcher(None, A, B, autojunk=False).get_opcodes():
        if tag == "equal":
            for k in range(i2 - i1): T[i1 + k] = (hw[j1 + k][1], hw[j1 + k][2])
        elif i2 > i1 or j2 > j1:
            a, b = "".join(A[i1:i2]), "".join(B[j1:j2])
            if j2 > j1 and i2 > i1:  # نفس المكان بكلمات قريبة (إملاء ثاني أو رقم): وزّع الوقت بطول الكلمة
                s0, e0 = hw[j1][1], hw[j2 - 1][2]; L = np.cumsum([0] + [len(x) + 1 for x in A[i1:i2]]); L = L / L[-1]
                for k in range(i2 - i1): T[i1 + k] = (s0 + (e0 - s0) * L[k], s0 + (e0 - s0) * L[k + 1])
            if difflib.SequenceMatcher(None, a, b).ratio() < 0.75:
                miss.append({"script": " ".join(w for _, w in W[i1:i2]), "heard": " ".join(h[0] for h in hw[j1:j2]), "at": round(hw[min(j1, len(hw) - 1)][1], 2), "chars": max(len(a), len(b))})
    for i in range(len(T)):  # كلمات ما انسمعت: بين جيرانها
        if T[i] is None:
            p = T[i - 1][1] if i else 0.0; q = next((x[0] for x in T[i:] if x), dur); T[i] = (p, max(p + 0.05, min(q, p + 0.4)))
    score = 1 - sum(m["chars"] for m in miss) / max(1, sum(map(len, A)))
    words = [{"w": w, "line": li, "s": round(t[0], 3), "e": round(max(t[1], t[0] + 0.05), 3)} for (li, w), t in zip(W, T)]
    return words, miss, round(score, 3)


ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
ap.add_argument("id"); ap.add_argument("--takes", type=int, default=2); ap.add_argument("--speed", type=float, default=1.0, help="0.92-1.0 تهدية بدون تغيير الطبقة. ما فيه تسريع"); ap.add_argument("--realign", action="store_true", help="نفس voice.wav الموجود بدون تسجيل جديد: يعيد التفريغ والتوقيت بس"); a = ap.parse_args()
s = settings()
if s["voice"]["name"] != "Puck": die("المؤدي دايماً Puck")
D = video_dir(a.id); lines = [l.strip() for l in (D / "voice.txt").read_text(encoding="utf-8").splitlines() if l.strip()]
text = "\n".join(lines)
if re.search(r"[0-9٠-٩]", text): die("اكتب الأرقام بالحروف في voice.txt")
if any(w in re.sub(r"[\u064B-\u0652]", "", text) for w in ("برعاية", s["sponsor"]["name"], "karaza")): die("الرعاية ما تنقال صوتياً")
if (c := closing(lines[-1])): die(c)
# الحصة المجانية محدودة في اليوم لكل موديل، والمفتاح مشترك مع نظام ثاني يستخدم الموديل الاحتياطي حقنا: تسجيل واحد، والثاني بس لو الأول ما نجح
models = [m for m in (s["voice"]["model"], s["voice"].get("fallback_model")) if m]; best = None; used = 0
for i in range(max(1, min(3, a.takes))):
    while True:
        try:
            if a.realign: raw = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", str(D / "voice.wav"), "-f", "s16le", "-ar", str(SR), "-ac", "1", "-"], capture_output=True, check=True).stdout, dtype="<i2").astype(np.float64) / 32768; a.takes = 1; break
            raw = tts(text, models[0]); used += 1; break
        except DailyQuota as q:
            print(f"⚠ حصة اليوم خلصت لموديل {q}"); models.pop(0)
            if not models:
                if best: break
                die("حصة Gemini اليومية خلصت لكل الموديلات. ترجع نص الليل بتوقيت المحيط الهادي (10 أو 11 الصبح بالرياض)")
    if not models: break
    x = cap_gaps(tempo(raw, a.speed)); dur = len(x) / SR; w, miss, sc = align(lines, heard(x, re.sub(r"[\u064B-\u0652]", "", text)), dur)
    lead, tail = w[0]["s"], dur - w[-1]["e"]; extra = lead > .7 or tail > 1.0  # كلام مو من السكربت، حتى لو التفريغ ما كتبه
    print(f"تسجيل {i+1}: {dur:.1f} ث | مطابقة {sc:.0%} | {len(w)/dur:.1f} كلمة/ث" + (f" | مرفوض: صوت زايد (بداية {lead:.1f} ث، نهاية {tail:.1f} ث)" if extra else ""))
    if extra: continue
    # الأفضل: هوك تحت 3 ثواني، ومدة داخل المسموح، ثم المطابقة
    vd = s["video"]; hook = max(q["e"] for q in w if q["line"] == 0); fit = (sc >= .93, hook <= vd["hook_max_seconds"], vd["min_seconds"] <= dur <= vd["max_seconds"]); rank = (sum(fit), sc)
    if best is None or rank > top: best, top = (sc, x, w, miss, dur, models[0]), rank
    if sc >= .95 and all(fit): break
if best is None: die("كل التسجيلات فيها كلام زايد. أعد التشغيل")
sc, x, w, miss, dur, model = best
pcm = (np.clip(x / max(1e-6, np.abs(x).max()) * 0.89, -1, 1) * 32767).astype("<i2").tobytes()
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "s16le", "-ar", str(SR), "-ac", "1", "-i", "-", str(D / "voice.wav"), "-c:a", "aac", "-b:a", "96k", str(D / "voice.m4a")], input=pcm, check=True)
L = [{"line": i, "text": l, "s": min(q["s"] for q in w if q["line"] == i), "e": max(q["e"] for q in w if q["line"] == i)} for i, l in enumerate(lines)]
(D / "words.json").write_text(json.dumps({"voice_sha": hashlib.sha256((D / "voice.wav").read_bytes()).hexdigest()[:16], "duration": round(dur, 3), "lines": L, "words": w}, ensure_ascii=False, indent=1), encoding="utf-8")
rep = {"voice": "Puck", "model": model, "requests": used, "match": sc, "duration": round(dur, 2), "hook_seconds": round(L[0]["e"], 2), "words_per_sec": round(len(w) / dur, 2), "differences": miss}
(D / "voice_report.json").write_text(json.dumps(rep, ensure_ascii=False, indent=1), encoding="utf-8")
print(json.dumps(rep, ensure_ascii=False, indent=1)); print("\n".join(f"{l['s']:6.2f}–{l['e']:5.2f}  {l['text']}" for l in L))
warn = []
if sc < 0.93: warn.append("المطابقة أقل من 93%: اسمع الفروقات فوق وعدّل كتابة الكلمة في voice.txt وأعد")
if L[0]["e"] > s["video"]["hook_max_seconds"]: warn.append("الهوك أطول من 3 ثواني")
vd = s["video"]
if not vd["min_seconds"] <= dur <= vd["max_seconds"]: warn.append(f"المدة {dur:.1f} ث برّا المسموح ({vd['min_seconds']} إلى {vd['max_seconds']}). الحل في عدد الكلمات مو في السرعة: رجّعه للمنسق يعدّل السكربت")
if len(w) / dur > 2.9: warn.append(f"الكلام سريع ({len(w)/dur:.1f} كلمة/ث). هدّه: --speed 0.95")
print("\n".join("⚠ " + q for q in warn) or "✓ الصوت سليم")

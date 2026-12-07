"""timeline.json: الصورة تتبع الصوت (القسم 7.2) — كل الأزمنة بالفريم (60fps)."""
import json, os, re, difflib, subprocess, sys
import numpy as np
W = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
S = json.load(open(f"{W}/script.json")); R = json.load(open(f"{W}/vo/vo_report.json"))
FPS = 60; TR = 39  # 0.65s
fr = lambda s: int(round(s * FPS))
AR = re.compile("[ؐ-ًؚ-ٰٟۖ-ۭـ]")
def norm(s):
    s = AR.sub("", s)
    for a, b in (("أ","ا"),("إ","ا"),("آ","ا"),("ى","ي"),("ة","ه"),("ؤ","و"),("ئ","ي")): s = s.replace(a, b)
    return re.sub(r"[^\w]", "", s.lower())
NUMS = {"80": "ثمانين", "15": "خمسطعش", "10": "عشر"}
def align(tts_tokens, words):
    """محاذاة تسلسلية على مستوى الحروف: كل توكن TTS ياخذ زمن أول وآخر حرف مطابق في تفريغ Whisper."""
    ref, own = "", []
    for i, t in enumerate(tts_tokens):
        n = norm(t); ref += n; own += [i] * len(n)
    hyp, ht = "", []
    for w in words:
        n = norm(NUMS.get(re.sub(r"[^\d]", "", w["w"]) or "_", w["w"]))
        for k in range(len(n)):
            hyp += n[k]; ht.append(w["start"] + (w["end"] - w["start"]) * (k + 0.5) / len(n))
    sm = difflib.SequenceMatcher(None, ref, hyp, autojunk=False)
    times = [[] for _ in tts_tokens]
    for a, b, size in sm.get_matching_blocks():
        for k in range(size): times[own[a + k]].append(ht[b + k])
    out = []
    for i, ts in enumerate(times):
        out.append([min(ts), max(ts)] if ts else None)
    # فراغات: استيفاء خطي
    for i, v in enumerate(out):
        if v is None:
            prev = next((out[j][1] for j in range(i - 1, -1, -1) if out[j]), 0.0)
            nxt = next((out[j][0] for j in range(i + 1, len(out)) if out[j]), prev + 0.3)
            out[i] = [prev, nxt]
    # حدود الكلمة: من بداية الكلمة لبداية اللي بعدها
    starts = [max(0.0, v[0] - 0.04) for v in out]
    return starts, [v[1] for v in out]
def chunks(units):
    """مقاطع الترجمة: 2–5 كلمات، والقطع عند علامات الترقيم."""
    res, cur, wc = [], [], 0
    for i, u in enumerate(units):
        n = len(u.split()); cur.append(i); wc += n
        punct = u[-1] in "،.؟!…:"
        rest = sum(len(x.split()) for x in units[i + 1:])
        if (punct and wc >= 2 and (rest == 0 or rest >= 2)) or wc >= 5 or (wc >= 4 and rest == 1 and False):
            res.append(cur); cur, wc = [], 0
    if cur:
        if res and sum(len(units[j].split()) for j in cur) < 2: res[-1] += cur
        else: res.append(cur)
    return res
# ---- مزامنة المقاطع: كلمة مفتاحية ← لحظة في المصدر (من analysis.md)
SYNC = {1: None, 2: ("حزمة", 2.6), 3: ("تنزل", 24.0), 4: ("تنقص", 34.75), 5: ("تلف", 9.0), 6: ("للرقم", 12.75),
        7: None, 8: ("نص", 40.6), 9: ("يطلع", 70.25), 10: None}
HOOK_SRC = 63.8
TYPES = {2: "anchor", 3: "zoom", 4: "push", 5: "wipe", 6: "flip", 7: "push", 8: "wipe", 9: "zoom", 10: "anchor", "loop": "wipe"}
scenes = []; X_prev = None
for s in S["scenes"]:
    n = s["n"]; rep = R[str(n)]; d = fr(rep["dur"])
    if n == 1: vs = 0; settle = fr(0.8); tin = None
    else: tin = X_prev; vs = X_prev + 24; settle = X_prev + TR
    ve = vs + d
    caps = [p[0] for p in s["pairs"]]; ttsw = [p[1] for p in s["pairs"]]
    st, en = align(ttsw, rep["words"])
    words = [{"cap": caps[i], "tts": ttsw[i], "start": vs + fr(st[i]), "end": vs + fr(en[i])} for i in range(len(caps))]
    for i in range(len(words) - 1): words[i]["end"] = max(words[i]["end"], words[i + 1]["start"])
    words[-1]["end"] = max(words[-1]["end"], ve)
    X = ve + 15 if n < len(S["scenes"]) else ve + fr(0.9)
    X = max(X, settle + 96) if n < len(S["scenes"]) else X
    scenes.append({"n": n, "role": s["role"], "title": s["title"], "accent": s["accent"], "trans_in": tin,
                   "trans_type": TYPES.get(n) if n > 1 else None, "settle": settle, "vo_start": vs, "vo_end": ve,
                   "trans_out": X, "words": words, "chunks": s.get("chunks") or chunks(caps)})
    X_prev = X
T = scenes[-1]["trans_out"] + TR
# ---- نافذة ظهور الفيديو المرفق لكل مشهد ومقطعه
for i, sc in enumerate(scenes):
    a = 0 if i == 0 else sc["trans_in"] + 20
    b = T if i == len(scenes) - 1 else sc["trans_out"] + 20
    n = sc["n"]
    if n == 7: sc["clip"] = None; continue
    if n == 1: src0 = HOOK_SRC; key = None
    elif n == 10: src0 = HOOK_SRC - (T - a) / FPS; key = None  # آخر فريم = أول فريم في الخطّاف
    else:
        kw, srck = SYNC[n]; w = next(w for w in sc["words"] if w["cap"].startswith(kw))
        src0 = srck - (w["start"] - a) / FPS; key = {"word": kw, "t": w["start"], "src": srck}
    sc["clip"] = {"id": f"c{n:02d}", "t0": a, "t1": b, "src0": round(src0, 4), "src1": round(src0 + (b - a) / FPS, 4), "sync": key}
# ---- الإبرازات (accent) مربوطة بكلمات — بحد أقصى ثنتين لكل مشهد
ACC = {2: [("حزمة", "paper"), ("15", "bubble")], 3: [("تنزل", "paper"), ("اسمها", "tick")], 4: [("سعر", "tick"), ("تنقص", "tick")],
       5: [("0.5", "tick"), ("تلف", "paper")], 6: [("والأزرق", "bubble"), ("المهمة", "tick")], 7: [("موسيقى", "paper")],
       8: [("أرواح", "tick"), ("نص", "tick")], 9: [("الشاشة", "sparkle"), ("الفريمات", "bubble")], 10: [("اكتبه", "bubble")]}
sfx = [{"t": 0, "type": "bubble", "why": "hook f0"}, {"t": 4, "type": "whoosh", "why": "hook f4-f34"}]
for sc in scenes:
    sc["accents"] = []
    for kw, snd in ACC.get(sc["n"], []):
        w = next(w for w in sc["words"] if w["cap"].startswith(kw))
        sc["accents"].append({"word": kw, "t": w["start"], "dur": 22}); sfx.append({"t": w["start"], "type": snd, "why": f"S{sc['n']} accent {kw}"})
    if sc["trans_out"] is not None:
        sfx.append({"t": sc["trans_out"] + 6, "type": "whoosh", "why": f"S{sc['n']}→{'S'+str(sc['n']+1) if sc['n']<len(scenes) else 'loop'} {TYPES.get(sc['n']+1, TYPES['loop'])}"})
sfx.sort(key=lambda e: e["t"])
# ---- RMS للتعليق (للموجة في مشهد الصوت) — 60 قيمة بالثانية
def pcm(path):
    r = subprocess.run(["ffmpeg", "-v", "error", "-i", path, "-ac", "1", "-ar", "48000", "-f", "f32le", "-"], capture_output=True, check=True)
    return np.frombuffer(r.stdout, np.float32)
vo = np.zeros(int(T / FPS * 48000) + 48000, np.float32)
for sc in scenes:
    x = pcm(f"{W}/vo/scene_{sc['n']:02d}.wav"); o = int(sc["vo_start"] / FPS * 48000); vo[o:o + len(x)] += x
hop = 800; rms = [float(np.sqrt((vo[i*hop:(i+1)*hop] ** 2).mean())) for i in range(T + 1)]
mx = max(rms); rms = [round(min(1, v / mx), 3) for v in rms]
tl = {"fps": FPS, "frames": T, "duration": round(T / FPS, 4), "transition_frames": TR, "scenes": scenes, "sfx": sfx,
      "loop": {"trans_in": scenes[-1]["trans_out"], "type": TYPES["loop"]}, "rms": rms,
      "source_video": {"file": "03_preview.mp4", "fps": 30, "w": 1080, "h": 1920}}
json.dump(tl, open(f"{W}/timeline.json", "w"), ensure_ascii=False, indent=1)
print("T =", T, "frames =", round(T / FPS, 2), "s")
for sc in scenes:
    c = sc["clip"]
    print(f"S{sc['n']:>2} in={sc['trans_in']} settle={sc['settle']} vo={sc['vo_start']}-{sc['vo_end']} out={sc['trans_out']} hold={(sc['trans_out']-sc['settle'])/60:.2f}s "
          f"clip={'-' if not c else f'{c['src0']:.2f}-{c['src1']:.2f}'} chunks={[ ' '.join(sc['words'][j]['cap'] for j in ch) for ch in sc['chunks']]}")
print("sfx:", [(e["t"], e["type"]) for e in sfx])

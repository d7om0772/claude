#!/usr/bin/env python3
"""تجميع ورندر مقطع.
  build.py ID check                 فحص المشهد آلياً قبل الرندر (ثواني)
  build.py ID stills [t1 t2 ..]     لقطات سريعة + ورقة work/ID/stills.jpg (بدون أوقات: يختارها لحاله)
  build.py ID video                 فحص + مكس + رندر كامل → pipeline/D/N/video.mp4"""
import json, shutil, subprocess, sys
from common import *

R = ["node", str(ROOT / "scripts/render.mjs")]


def assemble(vid):
    D, W = video_dir(vid), ROOT / "work" / vid
    if not (D / "scene.js").exists(): die(f"ناقص {D/'scene.js'}")
    W.mkdir(parents=True, exist_ok=True)
    for f in (ROOT / "studio").iterdir():
        if f.is_file(): shutil.copy(f, W / f.name)
    shutil.copytree(ROOT / "studio/fonts", W / "fonts", dirs_exist_ok=True); shutil.copytree(ROOT / "assets", W / "assets", dirs_exist_ok=True)
    shutil.copy(D / "scene.js", W / "scene.js")
    (W / "words.js").write_text("window.VO=" + (D / "words.json").read_text(encoding="utf-8") + ";", encoding="utf-8")
    from PIL import Image
    s = settings(); sp = s["sponsor"]; im = Image.open(ROOT / sp["logo"]).convert("RGBA"); y0, y1 = sp.get("logo_rows") or (0, im.height); im = im.crop((0, y0, im.width, y1)); b = im.getchannel("A").point(lambda v: 255 * (v > 16)).getbbox()
    name, text = sp["name"], sp["badge_text"]
    if not text.endswith(name): die("sponsor.badge_text لازم ينتهي باسم الراعي")
    cfg = {"sponsor": {"l1": text[:-len(name)].strip(), "l2": name, "logo": sp["logo"], "crop": [b[0], b[1] + y0, b[2] - b[0], b[3] - b[1]], "color": sp["color"]}, "screen_words": s["screen_words"]}
    (W / "cfg.js").write_text("window.CFG=" + json.dumps(cfg, ensure_ascii=False) + ";", encoding="utf-8")
    return D, W


def probe(vid):
    D, W = assemble(vid)
    if subprocess.run([*R, "probe", str(W / "video.html"), str(W / "probe.json")]).returncode: sys.exit(1)
    return D, W, json.loads((W / "probe.json").read_text(encoding="utf-8"))


def hit(a, b, m=0): return a[0] < b[0] + b[2] + m and b[0] < a[0] + a[2] + m and a[1] < b[1] + b[3] + m and b[1] < a[1] + a[3] + m


def unsafe(x, y, w, h):
    if x < 36 or x + w > 1044: return "طالع من الجوانب"
    if y < 215: return "فوق المنطقة الآمنة"
    if y + h > 1560: return "تحت المنطقة الآمنة (y>1560)"
    if y + h > 780 and x + w > 950: return "تحت أزرار تيك توك (يمين x>950)"


def check_scene(p, words):
    """يرجع (أخطاء، تنبيهات)"""
    s = settings(); sp, vd = s["sponsor"], s["video"]; E, Wn = [], []
    S, T = p["sponsor"], p["total"]; hook = words["lines"][0]["e"]
    lo, hi = sp["appearances"]; a, b = sp["seconds"]
    if not lo <= len(S) <= hi: E.append(f"الشارة تظهر {len(S)} مرات، المطلوب {lo}-{hi}")
    rect = lambda t: next((f["badge"] for f in p["frames"] if abs(f["t"] - t) < .06), None)
    shot = lambda t: next((x["id"] for x in p["shots"] if x["a"] <= t < x["b"]), "?"); seen = []
    for i, q in enumerate(sorted(S, key=lambda q: q["a"])):
        d, m = q["b"] - q["a"], (q["a"] + q["b"]) / 2; r = rect(round(m, 1))
        if not a - .01 <= d <= b + .01: E.append(f"ظهور {i+1} مدته {d:.1f} ث (المطلوب {a}-{b})")
        if q["a"] < hook: E.append(f"ظهور {i+1} قبل نهاية الهوك ({hook:.1f} ث)")
        if q["b"] > T - .3: E.append(f"ظهور {i+1} لازم يختفي قبل نهاية المقطع ({T:.1f} ث)")
        if not r: E.append(f"ظهور {i+1} ما انرسم"); continue
        if (u := unsafe(*r)): E.append(f"ظهور {i+1}: {u}")
        if r[0] < 540 or r[1] + r[3] > 640: E.append(f"ظهور {i+1} لازم فوق على اليمين (القالب يحطها لحاله)")
        if shot(m) in seen: E.append(f"ظهور {i+1} في نفس لقطة ظهور ثاني ({shot(m)})")
        seen.append(shot(m))
        for f in p["frames"]:
            if q["a"] <= f["t"] <= q["b"] and f["badge"]:
                for x in f["text"]:
                    if hit(f["badge"], x[:4], 8): E.append(f"الشارة تغطي النص «{x[4]}» عند {f['t']} ث"); break
                if f["box"] and len(f["box"]) > 4 and f["box"][4] > .04: E.append(f"الشارة تغطي {f['box'][4]:.0%} من عنصر مرسوم تحتها عند {f['t']} ث"); break
    for x in p["shots"]:  # كل شي في المنتصف
        d = (x.get("trans") or {}).get("dur", 0); e = min(x["b"], T)
        C = [(f["t"], (f["box"][0] + f["box"][2]) / 2 - 540, f["box"][2] - f["box"][0]) for f in p["frames"] if f["box"] and x["a"] + d <= f["t"] < e]
        if not C: continue
        avg = sum(c[1] for c in C) / len(C); worst = max(C, key=lambda c: abs(c[1])); wide = max(c[2] for c in C)
        if abs(avg) > 30: E.append(f"لقطة {x['id']}: المحتوى مو في المنتصف (منزاح {avg:+.0f} بكسل)")
        elif abs(worst[1]) > 110: E.append(f"لقطة {x['id']}: المحتوى ينزاح {worst[1]:+.0f} بكسل عند {worst[0]} ث")
        if wide < 420: Wn.append(f"لقطة {x['id']}: العنصر صغير (عرضه {wide:.0f} بكسل، المعتاد 560-800)")
    if len(S) > 1 and max(q["a"] for q in S) - min(q["a"] for q in S) < .3 * T: E.append("ظهورات الشارة متلاصقة، وزعها على المقطع")
    bad = {}
    for f in p["frames"]:
        for x in f["text"]:
            if (u := unsafe(*x[:4])): bad.setdefault((x[4], u), f["t"])
        L = [x for x in f["text"]]
        for i in range(len(L)):
            for j in range(i):
                if hit(L[i], L[j], -10): bad.setdefault((f"{L[j][4]} / {L[i][4]}", "نصين فوق بعض"), f["t"])
    E += [f"نص «{k[0]}»: {k[1]} (عند {t} ث)" for k, t in bad.items()]
    if not any(x["a"] <= .35 for x in p["text"]): E.append("نص الهوك لازم يبان قبل 0.35 ث")
    for x in p["text"]:
        if x["b"] - x["a"] < .55: Wn.append(f"نص «{x['s']}» يظهر {x['b']-x['a']:.1f} ث بس، الكلام سريع هنا")
        if any(w in x["s"] for w in (sp["name"], "برعاية", "خصم")): E.append(f"نص «{x['s']}» فيه كلام دعائي")
    # النهاية: قطع مباشر مع آخر كلمة، بدون أي تمهيد
    if abs(T - p["end"]) > .02: E.append(f"المقطع لازم ينتهي عند END ({p['end']:.2f} ث) مو {T:.2f}. شيل total من start")
    for x in p["text"]:
        if T - .8 < x["b"] < T: E.append(f"نص «{x['s']}» يختفي قبل القطع. خله b:END+1 عشان يبقى على الشاشة")
    if len(p["shots"]) > 1 and T - p["shots"][-1]["a"] < 1.5: E.append("آخر لقطة أقصر من 1.5 ث، تبان كأنها ختام")
    for x in p["events"]:
        if x["at"] > T - .6 and x["sfx"] in ("hit", "glass", "riser"): E.append(f"مؤثر ختام ({x['sfx']}) في آخر المقطع، شيله")
    if (c := closing(words["lines"][-1]["text"])): E.append(c)
    if T > vd["max_seconds"]: E.append(f"المدة {T:.1f} ث أطول من {vd['max_seconds']}")
    if T < vd["min_seconds"]: E.append(f"المدة {T:.1f} ث أقصر من {vd['min_seconds']}")
    if not vd["target_seconds"][0] <= T <= vd["target_seconds"][1]: Wn.append(f"المدة {T:.1f} ث برّا الهدف {vd['target_seconds']}")
    if hook > vd["hook_max_seconds"]: E.append(f"الهوك {hook:.1f} ث أطول من {vd['hook_max_seconds']}")
    for x in p["shots"]:
        if x["b"] - x["a"] > 9: Wn.append(f"لقطة {x['id']} طولها {x['b']-x['a']:.1f} ث، تأكد إن فيها أحداث كافية")
    if len(p["events"]) < T / 4: Wn.append("المؤثرات الصوتية قليلة")
    return E, Wn


if __name__ == "__main__":
    if len(sys.argv) < 3 or sys.argv[2] not in ("check", "stills", "video"): sys.exit(__doc__)
    vid, cmd = sys.argv[1:3]; D, W, p = probe(vid); words = json.loads((D / "words.json").read_text(encoding="utf-8"))
    E, Wn = check_scene(p, words); T = p["total"]
    print("\n".join(["✗ " + e for e in E] + ["⚠ " + e for e in Wn]) or "✓ المشهد سليم")
    if cmd == "stills":
        ts = sys.argv[3:]
        if not ts:
            ts = {.3, 1.2, T - .3} | {round(x["a"] + k * (x["b"] - x["a"]), 2) for x in p["shots"] for k in (.12, .5, .88)} | {round((q["a"] + q["b"]) / 2, 2) for q in p["sponsor"]}
            ts = [str(t) for t in sorted(ts) if t < T]
        shutil.rmtree(W / "stills", ignore_errors=True)
        if subprocess.run([*R, "stills", str(W / "video.html"), str(W / "stills"), "--scale", "0.5", *ts]).returncode: sys.exit(1)
        subprocess.run([sys.executable, str(ROOT / "scripts/sheet.py"), str(W / "stills"), str(W / "stills.jpg")], check=True)
    if cmd == "video":
        import hashlib
        if not (D / "voice.wav").exists() or hashlib.sha256((D / "voice.wav").read_bytes()).hexdigest()[:16] != words.get("voice_sha"): die("words.json مو من نفس voice.wav. أعد scripts/voice.py")
        if E: die("صلّح الأخطاء قبل الرندر")
        (W / "cues.json").write_text(json.dumps(p["events"]))
        subprocess.run([sys.executable, str(ROOT / "scripts/mix.py"), str(W / "cues.json"), str(D / "voice.wav"), str(W / "mix.wav"), "--len", f"{T:.3f}"], check=True)
        if subprocess.run([*R, "video", str(W / "video.html"), str(D / "video.mp4"), "--audio", str(W / "mix.wav")]).returncode: sys.exit(1)
    sys.exit(bool(E))

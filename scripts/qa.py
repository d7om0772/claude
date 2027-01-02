#!/usr/bin/env python3
"""الفحص النهائي على ملف الفيديو نفسه: qa.py ID
يكتب work/ID/qa/ (sheet.jpg لكل المقطع، badge_N.jpg لكل ظهور للشارة، hook.jpg، end.jpg آخر فريم، بالحجم الكامل) و pipeline/D/N/qa_auto.json"""
import json, re, shutil, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
import numpy as np
from common import *
from build import probe, check_scene

vid = sys.argv[1] if len(sys.argv) == 2 else sys.exit(__doc__)
D, W, p = probe(vid); words = json.loads((D / "words.json").read_text(encoding="utf-8")); mp4 = D / "video.mp4"
if not mp4.exists(): die("ما فيه video.mp4")
s = settings(); E, Wn = check_scene(p, words); T = p["total"]; Q = W / "qa"; shutil.rmtree(Q, ignore_errors=True); (Q / "all").mkdir(parents=True)
if mp4.stat().st_mtime < (D / "scene.js").stat().st_mtime: E.append("scene.js تغيّر بعد الرندر، أعد الرندر")
run = lambda *c: subprocess.run(c, capture_output=True, text=True)


def frame(t, out, w=1080): run("ffmpeg", "-y", "-loglevel", "error", "-ss", f"{t:.2f}", "-i", str(mp4), "-frames:v", "1", "-vf", f"scale={w}:-2", "-q:v", "3", str(out))


def heard():
    from faster_whisper import WhisperModel
    raw = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", str(mp4), "-f", "f32le", "-ac", "1", "-ar", "16000", "-"], capture_output=True, check=True).stdout
    m = WhisperModel("large-v3-turbo", device="cpu", compute_type="int8", cpu_threads=3)
    lead = 0.6  # سكتة قبل الكلام: بدونها التفريغ يتلخبط في أول جملة ويطلع words_clear متذبذب لنفس المقطع
    seg, _ = m.transcribe(np.concatenate([np.zeros(int(lead * 16000), "<f4"), np.frombuffer(raw, "<f4")]), language="ar", beam_size=1, word_timestamps=True, initial_prompt=" ".join(l["text"] for l in words["lines"])[:200], condition_on_previous_text=False)
    return [(norm(w.word), max(0.0, w.start - lead)) for x in seg for w in x.words]


sp = sorted(p["sponsor"], key=lambda q: q["a"]); jobs = [((q["a"] + q["b"]) / 2, Q / f"badge_{i+1}.jpg", 1080) for i, q in enumerate(sp)]
jobs += [(.8, Q / "hook.jpg", 1080), (T - .07, Q / "end.jpg", 1080)]
ts = {.3, 1.0} | {round(x["a"] + k * (x["b"] - x["a"]), 2) for x in p["shots"] for k in (.08, .35, .65, .92)} | {round(q["a"] + .2, 2) for q in sp} | {round((q["a"] + q["b"]) / 2, 2) for q in sp} | {round(T - .6, 2), round(T - .07, 2)}
jobs += [(t, Q / "all" / f"{t:05.2f}.jpg", 405) for t in sorted(ts) if t < T]
with ThreadPoolExecutor(6) as ex:
    h = ex.submit(heard); ld = ex.submit(run, "ffmpeg", "-hide_banner", "-i", str(mp4), "-af", "ebur128=peak=true", "-vf", "scale=270:-2,freezedetect=n=0.0004:d=1.4,blackdetect=d=0.3:pix_th=0.04", "-f", "null", "-")
    list(ex.map(lambda j: frame(*j), jobs)); H = h.result(); L = ld.result().stderr
v = json.loads(run("ffprobe", "-v", "error", "-show_entries", "stream=codec_type,width,height,r_frame_rate:format=duration,size", "-of", "json", str(mp4)).stdout)
vs = next(x for x in v["streams"] if x["codec_type"] == "video"); dur = float(v["format"]["duration"])
if (vs["width"], vs["height"]) != (1080, 1920): E.append("المقاس مو 1080×1920")
if not any(x["codec_type"] == "audio" for x in v["streams"]): E.append("ما فيه صوت")
if abs(dur - T) > .2: E.append(f"المدة {dur:.2f} والمفروض {T:.2f}")
if int(v["format"]["size"]) > 95e6: E.append("الحجم أكبر من 95MB")
I = float(re.findall(r"I:\s+(-?[\d.]+) LUFS", L)[-1]); pk = float(re.findall(r"Peak:\s+(-?[\d.]+) dBFS", L)[-1])
if not -16 <= I <= -12.5: E.append(f"مستوى الصوت {I} LUFS")
if pk > -.3: E.append(f"الصوت يقص {pk} dB")
for a in re.findall(r"freeze_start: ([\d.]+)", L):
    Wn.append(f"الصورة واقفة من {float(a):.1f} ث")
# النهاية: الصورة تتحرك والصوت شغال لين القطع
g = [np.frombuffer(subprocess.run(["ffmpeg", "-loglevel", "error", "-ss", f"{T-k:.2f}", "-i", str(mp4), "-frames:v", "1", "-vf", "scale=270:480,format=gray", "-f", "rawvideo", "-"], capture_output=True).stdout, "u1").astype(int) for k in (.5, .07)]
move = float((np.abs(g[0] - g[1]) > 10).mean()) if g[0].size and g[0].size == g[1].size else 0
if move < .001: E.append("الصورة واقفة في آخر نص ثانية. خل الحركة مستمرة لين القطع")
pcm = np.frombuffer(subprocess.run(["ffmpeg", "-loglevel", "error", "-i", str(mp4), "-f", "f32le", "-ac", "1", "-ar", "16000", "-"], capture_output=True).stdout, "<f4"); pcm = pcm[:int(T * 16000)]
lv = np.sqrt(np.mean(pcm[:len(pcm) // 320 * 320].reshape(-1, 320) ** 2, 1)); quiet = round((len(lv) - 1 - np.flatnonzero(lv > lv.max() * .03)[-1]) * .02, 2)
if quiet > .35: E.append(f"سكوت {quiet} ث في آخر المقطع، لازم يقطع مع آخر كلمة")
if "black_start" in L: E.append("فيه فريمات سودا")
exp = [(norm(w["w"]), w["s"]) for w in words["words"]]; import difflib
mt = [m for m in difflib.SequenceMatcher(None, [x[0] for x in exp], [x[0] for x in H], autojunk=False).get_matching_blocks()]
off = [H[m.b + k][1] - exp[m.a + k][1] for m in mt for k in range(m.size)]; clear = len(off) / max(1, len(exp)); sync = float(np.median(np.abs(off))) if off else 9
if clear < .7: E.append(f"الكلام مو واضح في المكس: انسمع {clear:.0%} من الكلمات")
late = float(np.percentile(np.abs(off), 90)) if off else 9
if sync > .07 or late > .3: E.append(f"الصوت مو متزامن مع التوقيت (الوسيط {sync:.2f} ث، وأسوأ 10% {late:.2f} ث)")
rep = json.loads((D / "voice_report.json").read_text(encoding="utf-8"))
if rep["voice"] != "Puck": E.append("المؤدي مو Puck")
if rep["match"] < .9: Wn.append(f"مطابقة النطق {rep['match']:.0%}، راجع differences في voice_report.json")
subprocess.run([sys.executable, str(ROOT / "scripts/sheet.py"), str(Q / "all"), str(Q / "sheet.jpg")])
R = {"id": vid, "at": now().isoformat(timespec="seconds"), "pass_auto": not E, "errors": E, "warnings": Wn, "seconds": round(dur, 2), "size_mb": round(int(v["format"]["size"]) / 1e6, 1), "lufs": I, "peak_db": pk, "words_clear": round(clear, 2), "sync_error_s": round(sync, 3),
     "end": {"motion": round(move, 4), "quiet_s": quiet}, "sponsor": [{"from": round(q["a"], 2), "to": round(q["b"], 2)} for q in sp]}
(D / "qa_auto.json").write_text(json.dumps(R, ensure_ascii=False, indent=2), encoding="utf-8"); print(json.dumps(R, ensure_ascii=False, indent=2)); print("شوف:", Q); sys.exit(bool(E))

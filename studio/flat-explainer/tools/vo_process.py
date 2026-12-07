"""VO processing: 48k, HP70, trim silence (lead<=30ms, tail<=80ms), -16 LUFS per clip, whisper verify (CER) + word times."""
import json, os, re, subprocess, sys, wave, difflib
import numpy as np
W = sys.argv[1]; S = json.load(open(os.path.join(W, "script.json")))
SR = 48000
def ff_read(path, af):
    r = subprocess.run(["ffmpeg", "-v", "error", "-i", path, "-af", af, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True)
    return np.frombuffer(r.stdout, np.float32).copy()
def write_wav(path, x):
    subprocess.run(["ffmpeg","-v","error","-y","-f","f32le","-ar",str(SR),"-ac","1","-i","-","-c:a","pcm_f32le",path], input=x.astype(np.float32).tobytes(), check=True)
def lufs(path):
    r = subprocess.run(["ffmpeg", "-nostats", "-i", path, "-af", "ebur128=peak=true", "-f", "null", "-"], capture_output=True, text=True)
    I = float(re.findall(r"I:\s+(-?[\d.]+) LUFS", r.stderr)[-1]); TP = float(re.findall(r"Peak:\s+(-?[\d.]+) dBFS", r.stderr)[-1])
    return I, TP
def trim(x):
    win = int(0.010 * SR); n = len(x) // win
    e = np.sqrt((x[:n*win].reshape(n, win) ** 2).mean(1) + 1e-12); db = 20 * np.log10(e)
    thr = db.max() - 40
    idx = np.where(db > thr)[0]; a = idx[0] * win; b = (idx[-1] + 1) * win
    a = max(0, a - int(0.020 * SR)); b = min(len(x), b + int(0.070 * SR))
    y = x[a:b].copy(); fi = int(0.004 * SR); fo = int(0.015 * SR)
    y[:fi] *= np.linspace(0, 1, fi); y[-fo:] *= np.linspace(1, 0, fo)
    return y
AR = re.compile("[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]")
def norm(s):
    s = re.sub(r"\[[a-z_]+\]", "", s); s = AR.sub("", s)
    for a, b in (("أ","ا"),("إ","ا"),("آ","ا"),("ى","ي"),("ة","ه"),("ؤ","و"),("ئ","ي")): s = s.replace(a, b)
    s = re.sub(r"[^\w\s]", " ", s.lower()); return re.sub(r"\s+", " ", s).strip()
from faster_whisper import WhisperModel
model = WhisperModel("large-v3-turbo", device="cpu", compute_type="int8")
report = {}
for s in S["scenes"]:
    n = s["n"]; raw = os.path.join(W, "vo", "raw", f"scene_{n:02d}.wav"); out = os.path.join(W, "vo", f"scene_{n:02d}.wav")
    x = ff_read(raw, "highpass=f=70")
    y = trim(x); tmp = out + ".tmp.wav"; write_wav(tmp, y)
    I, _ = lufs(tmp); g = 10 ** ((-16 - I) / 20); y = y * g
    write_wav(out, y); os.remove(tmp); I2, TP = lufs(out)
    a16 = subprocess.run(["ffmpeg","-v","error","-i",out,"-ac","1","-ar","16000","-f","f32le","-"],capture_output=True,check=True).stdout
    segs, _ = model.transcribe(np.frombuffer(a16,np.float32), language="ar", word_timestamps=True, beam_size=5, vad_filter=False, condition_on_previous_text=False)
    words = [{"w": w.word.strip(), "start": round(w.start, 3), "end": round(w.end, 3)} for sg in segs for w in sg.words]
    hyp_txt = " ".join(w["w"] for w in words)
    for d, sp in (("80","ثمانين"),("15","خمسطعش"),("10","عشر")): hyp_txt = re.sub(r"(?<!\d)"+d+r"(?!\d)", sp, hyp_txt)
    hyp = norm(hyp_txt); ref = norm(" ".join(p[1] for p in s["pairs"]))
    sm = difflib.SequenceMatcher(None, ref.replace(" ", ""), hyp.replace(" ", ""))
    dist = sum(max(i2 - i1, j2 - j1) for op, i1, i2, j1, j2 in sm.get_opcodes() if op != "equal")
    cer = dist / max(1, len(ref.replace(" ", "")))
    report[n] = {"dur": round(len(y) / SR, 3), "lufs": I2, "tp": TP, "cer": round(cer, 3), "hyp": " ".join(w["w"] for w in words), "words": words}
    print(f"S{n}: {len(y)/SR:.2f}s I={I2} TP={TP} CER={cer:.3f} | {report[n]['hyp']}")
json.dump(report, open(os.path.join(W, "vo", "vo_report.json"), "w"), ensure_ascii=False, indent=1)

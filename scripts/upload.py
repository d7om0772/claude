#!/usr/bin/env python3
"""رفع الفيديو إلى Cloudinary بتوقيع من أداة sign-upload، وتسجيل الرابط اللي رجع.
  upload.py ID --public-id                         يطبع public_id اللي تطلب توقيعه
  upload.py ID --cover-ms N < sign.json            sign.json = العنصر اللي رجعته sign-upload (upload_params, api_key, signature, host, cloud_name)
التوقيع مؤقت: مرره بـ heredoc ولا تحفظه في ملف داخل المشروع."""
import argparse, json, subprocess, sys
import requests
from common import *
ap = argparse.ArgumentParser(); ap.add_argument("id"); ap.add_argument("--public-id", action="store_true"); ap.add_argument("--cover-ms", type=int, default=900); a = ap.parse_args()
_, v = get_video(a.id); pid = f"taqteera/{a.id}-r{v['qa_rounds'] or 1}"
if a.public_id: print(pid); sys.exit()
if v["stage"] != "qa_passed": die("الرفع بعد نجاح الفحص بس")
g = json.load(sys.stdin); g = g[0] if isinstance(g, list) else g; g = (g.get("uploads") or [g])[0] if "uploads" in g else g
if g["upload_params"].get("public_id") != pid: die(f"public_id لازم يكون {pid}")
f = video_dir(a.id) / "video.mp4"
r = requests.post(f"https://{g['host']}/v1_1/{g['cloud_name']}/video/upload", data={**{k: str(x).lower() if isinstance(x, bool) else str(x) for k, x in g["upload_params"].items()}, "api_key": g["api_key"], "signature": g["signature"]}, files={"file": (f.name, open(f, "rb"), "video/mp4")}, timeout=280)
if not r.ok: die(f"Cloudinary {r.status_code}: {r.text[:300]}")
u = r.json()["secure_url"]
h = requests.head(u, timeout=60, allow_redirects=True)
if not h.ok: die(f"الرابط ما يفتح: {h.status_code}")
subprocess.run([sys.executable, str(ROOT / "scripts/batch.py"), "media", a.id, "--url", u, "--cover-ms", str(a.cover_ms), "--seconds", str(r.json()["duration"])], check=True); print(u)

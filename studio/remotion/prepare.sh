#!/usr/bin/env bash
# =============================================================================
# prepare.sh <ID> [audio]: يجهّز public/ لفيديو من خط الإنتاج عشان Remotion يرندره.
#   - الخطوط (studio/fonts) والشعار (brand/logo/full_transparent.png)
#   - props/<ID>.json = { scene: content/production/<ID>/scene.json, audio: "<ID>.m4a" }
#   - الصوت: [audio] لو انعطى (mix.wav من work/<ID>/)، وإلا work/<ID>/mix.wav،
#     وإلا يسحب صوت الفيديو المنشور من رابط Cloudinary في upload.json (نفس المكس بالضبط).
# بعدها:  npx remotion render TechNews out/<ID>.mp4 --props=props/<ID>.json
# =============================================================================
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")"
ROOT="$(cd ../.. && pwd)"
ID="${1:?ID مطلوب، مثال: 2026-12-08-01}"
PROD="$ROOT/content/production/$ID"
[ -f "$PROD/scene.json" ] || { echo "ما لقيت $PROD/scene.json"; exit 1; }

mkdir -p public props out
cp -f "$ROOT"/studio/fonts/*.woff2 public/
cp -f "$ROOT/brand/logo/full_transparent.png" public/logo.png

AUDIO_SRC="${2:-$ROOT/work/$ID/mix.wav}"
if [ -f "$AUDIO_SRC" ]; then
  ffmpeg -v error -y -i "$AUDIO_SRC" -vn -c:a aac -b:a 192k "public/$ID.m4a"
else
  URL="$(python3 -I -c "import json,sys;print(json.load(open(sys.argv[1]))['video_url'])" "$PROD/upload.json")"
  echo "[prepare] الصوت من الفيديو المنشور: $URL"
  curl -sSfL -o "public/$ID.src.mp4" "$URL"
  ffmpeg -v error -y -i "public/$ID.src.mp4" -vn -c:a copy "public/$ID.m4a"
  rm -f "public/$ID.src.mp4"
fi

python3 -I - "$PROD/scene.json" "$ID" > "props/$ID.json" <<'PY'
import json, sys
scene = json.load(open(sys.argv[1], encoding="utf-8"))
print(json.dumps({"scene": scene, "audio": f"{sys.argv[2]}.m4a"}, ensure_ascii=False))
PY
echo "[prepare] ✓ props/$ID.json · public/$ID.m4a"

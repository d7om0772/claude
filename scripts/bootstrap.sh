#!/usr/bin/env bash
# أول شي في كل تشغيلة: يتأكد إن كل شي موجود.
cd "$(dirname "$0")/.."; ok=1
need(){ if eval "$2" >/dev/null 2>&1; then echo "✓ $1"; else echo "✗ $1"; ok=0; fi; }
python3 -c 'import faster_whisper,numpy,PIL,requests' 2>/dev/null || pip install -q --break-system-packages faster-whisper numpy pillow requests
need "فرع taqteera" '[ "$(git branch --show-current)" = taqteera ]'
need "ffmpeg" "command -v ffmpeg"
need "node + playwright" "node -e \"const m=require('module');m.createRequire('/opt/node22/lib/node_modules/')('playwright')\" || node -e \"require('playwright')\""
need "مكتبات بايثون" "python3 -c 'import faster_whisper,numpy,PIL,requests'"
need "مفتاح Gemini (موجود، بدون طباعته)" '[ -n "${GEMINI_API_KEY:-$GOOGLE_API_KEY}" ]'
need "الشعارات" "[ -s assets/taqteera-logo.png ] && [ -s assets/karaza-logo.png ]"
[ -f PAUSE ] && echo "⏸ ملف PAUSE موجود: لا نشر"
[ $ok = 1 ] && echo "جاهز" || exit 1

#!/usr/bin/env python3
"""ورقة لقطات مرقمة بالوقت: sheet.py مجلد out.jpg [--w 270]"""
import sys
from pathlib import Path
from PIL import Image, ImageDraw
d, o = Path(sys.argv[1]), sys.argv[2]; w = int(sys.argv[4]) if len(sys.argv) > 4 else 270; h = w * 16 // 9
F = sorted(d.glob("*.jpg")); c = min(8, len(F)); S = Image.new("RGB", (c * w, -(-len(F) // c) * h))
for i, f in enumerate(F):
    x, y = i % c * w, i // c * h; S.paste(Image.open(f).convert("RGB").resize((w, h), Image.LANCZOS), (x, y)); g = ImageDraw.Draw(S); g.rectangle([x, y, x + 58, y + 16], fill=0); g.text((x + 4, y + 3), f.stem, fill="white")
S.save(o, quality=88); print(o, len(F))

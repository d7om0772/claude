# python3 sheet.py out_dir sheet.jpg [cols]  → contact sheet with time labels
import sys, os, glob
from PIL import Image, ImageDraw
d, out = sys.argv[1], sys.argv[2]; cols = int(sys.argv[3]) if len(sys.argv) > 3 else 6
fs = sorted(glob.glob(os.path.join(d, "t*.png")))
tw, th = 270, 480
rows = (len(fs) + cols - 1) // cols
S = Image.new("RGB", (cols * tw, rows * (th + 24)), "white")
dr = ImageDraw.Draw(S)
for i, f in enumerate(fs):
    im = Image.open(f).convert("RGB").resize((tw, th))
    x, y = (i % cols) * tw, (i // cols) * (th + 24)
    S.paste(im, (x, y + 24)); dr.text((x + 6, y + 5), os.path.basename(f)[1:-4] + "s", fill="black")
S.save(out, quality=88)

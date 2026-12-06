import sys, glob, os
from PIL import Image, ImageDraw
d = sys.argv[1]; cols = int(sys.argv[2]) if len(sys.argv) > 2 else 4
fs = sorted(glob.glob(os.path.join(d, "t*.png")))
w, h = 270, 480
rows = (len(fs) + cols - 1) // cols
sh = Image.new("RGB", (cols * w, rows * (h + 22)), "white")
dr = ImageDraw.Draw(sh)
for i, f in enumerate(fs):
    im = Image.open(f).convert("RGB").resize((w, h))
    x, y = (i % cols) * w, (i // cols) * (h + 22)
    sh.paste(im, (x, y + 22)); dr.text((x + 5, y + 4), os.path.basename(f)[1:-4], fill="black")
sh.save(os.path.join(d, "sheet.jpg"), quality=88)
print(os.path.join(d, "sheet.jpg"))

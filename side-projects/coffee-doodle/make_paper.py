# ورق كريمي بملمس خفيف (حبيبات + بقع ناعمة + ألياف) — 1080×1920
import numpy as np
from PIL import Image, ImageFilter
rng = np.random.default_rng(7)
W, H = 1080, 1920
base = np.array([244, 235, 220], np.float32)  # كريمي
def blur_noise(scale, amp):
    n = rng.standard_normal((H // scale + 2, W // scale + 2)).astype(np.float32)
    im = Image.fromarray(((n - n.min()) / (n.max() - n.min()) * 255).astype(np.uint8)).resize((W, H), Image.BICUBIC)
    a = np.asarray(im, np.float32) / 255 - 0.5
    return a * amp
lum = blur_noise(240, 10) + blur_noise(60, 6) + blur_noise(12, 4) + rng.standard_normal((H, W)).astype(np.float32) * 3.2
img = base[None, None, :] + lum[..., None] * np.array([1, 0.97, 0.9])[None, None, :]
# ألياف خفيفة
fib = Image.new("L", (W, H), 0)
from PIL import ImageDraw
d = ImageDraw.Draw(fib)
for _ in range(260):
    x, y = rng.uniform(0, W), rng.uniform(0, H)
    ang = rng.uniform(0, np.pi); L = rng.uniform(8, 30)
    pts = [(x + np.cos(ang) * t + rng.normal(0, .6), y + np.sin(ang) * t + rng.normal(0, .6)) for t in np.linspace(0, L, 6)]
    d.line(pts, fill=int(rng.uniform(40, 90)), width=1)
fib = np.asarray(fib.filter(ImageFilter.GaussianBlur(0.6)), np.float32) / 255
img -= fib[..., None] * np.array([28, 30, 34])[None, None, :]
# تظليل أطراف
yy, xx = np.mgrid[0:H, 0:W]
r = np.sqrt(((xx - W / 2) / (W * 0.62)) ** 2 + ((yy - H / 2) / (H * 0.62)) ** 2)
img *= (1 - 0.13 * np.clip(r - 0.45, 0, 1) ** 1.6)[..., None]
Image.fromarray(np.clip(img, 0, 255).astype(np.uint8)).save("paper.jpg", quality=92)
# طبقة الملمس فوق الرسم (multiply): رمادي فاتح حول الأبيض
tex = 255 - np.clip((-(lum) * 2.2 + fib * 60), 0, 60)
Image.fromarray(np.clip(tex, 0, 255).astype(np.uint8)).save("grain.png")
print("ok")

# رحلة القهوة المختصة — فيديو Doodle Motion (1080×1920، 48.5 ث)

مشروع جانبي مستقل (مو جزء من نظام تيربو). كل الحركة حتمية: `renderFrame(t)` يرسم حالة الفيديو عند الثانية t.

| الملف | الدور |
|---|---|
| `engine.js` | المحرك: رسم الخطوط تدريجياً، تحويل خط لخط (morph)، الكاميرا وتتبّعها، "غليان" الخطوط، النص العربي حرف حرف |
| `scene.js` | المشاهد والتوقيت (الشجرة ← الثمرة ← التجفيف ← التحميص ← الطحن ← التحضير ← الكوب ← الخريطة) |
| `build_text.mjs` | يشكّل النصوص العربية بـ HarfBuzz ويحوّلها لمسارات → `text.js` (عدّل `TEXTS` هنا لتغيير أي نص) |
| `make_paper.py` | يولّد ملمس الورق `paper.jpg` و`grain.png` |
| `render.cjs` | رندر بـ Playwright على عدة متصفحات + ffmpeg → `out/video_silent.mp4` + `out/activity.json` |
| `sfx.py` | مؤثرات صوتية بدون موسيقى متزامنة مع الرسم → `out/sfx.wav` |

## التشغيل
```bash
npm i                                   # @fontsource/marhey + harfbuzzjs
pip install fonttools brotli numpy pillow
python3 -c "from fontTools.ttLib import TTFont
for s in ['arabic','latin']:
  for w in [500,700]:
    f=TTFont(f'node_modules/@fontsource/marhey/files/marhey-{s}-{w}-normal.woff'); f.flavor=None; f.save(f'fonts/marhey-{s}-{w}.ttf')"
node build_text.mjs && python3 make_paper.py
node preview.cjs /tmp/pv 3.6 15 25 && python3 sheet.py /tmp/pv     # معاينة لقطات
node render.cjs --workers 4 && python3 sfx.py
ffmpeg -i out/video_silent.mp4 -i out/sfx.wav -map 0:v -map 1:a -c:v copy -af loudnorm=I=-17:TP=-1.5 -c:a aac -b:a 192k -shortest -movflags +faststart out/coffee_doodle.mp4
```
الخط: Marhey (SIL Open Font License). الألوان: بني، أسود، كريمي، بيج.

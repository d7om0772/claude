# flat-explainer: شرح Flat Illustration والفيديو المرفق داخل جوال

خط إنتاج مستقل لفيديو شرح عمودي (1080×1920، 60fps) بأسلوب Flat فاتح، والفيديو المرفق يشتغل داخل جوال مسطّح هو بطل المشاهد.
أول استخدام كان في 2026-12-07، لشرح حزمة `15_iso_build_drop`. المخرجات والتوثيق في `content/production/flat-iso-explainer/`.

> **مختلف عن قوالب السلاسل** (`studio/<series>/`، Three.js): هذا صفحة HTML/SVG حتمية فيها `renderFrame(t)`، بدون CSS animations وبدون requestAnimationFrame وبدون Date.now.

## الملفات
| الملف | الدور |
|---|---|
| `page/index.html` | الصفحة كاملة: مكتبة رسومات SVG، وخلفية بثلاث طبقات، والجوال البطل (تخطيطات مشتركة)، ومشاهد S1–S10، والكبسولة، والانتقالات (anchor/zoom/push/wipe/flip)، وطبقة `?debug=1` للمناطق الآمنة |
| `tools/hv_gen.py` | تعليق HUMAIN: طلب واحد لكل مشهد، والصوت يتحدد بالـ profile (ars، ذكر). المفتاح من `HUMAIN_VOICE_API_KEY` فقط |
| `tools/vo_process.py` | 48k، وHP70، وقص الصمت (30ms قبل، 80ms بعد)، و−16 LUFS لكل مقطع، والتحقق بـ Whisper (CER) مع أزمنة الكلمات |
| `tools/build_timeline.py` | `timeline.json`: انتقالات 39 فريم، وX = نهاية التعليق + 0.25، والمقاطع مزامنة مع كلماتها، والمؤثرات، وRMS للموجة |
| `tools/sfx_mix.py` | المؤثرات مولّدة بالكود (whoosh/bubble/tick/paper/sparkle)، والتعليق في مكانه بدقة العينة، وخفض 6dB تحت الكلام |
| `tools/capture.cjs` | تصوير الفريمات بـ Playwright (dsf 1): `node capture.cjs <url> <out> <from> <to>` أو `--list a,b` |
| `tools/qa_page.cjs` | فحص المناطق الآمنة كل 6 فريمات، وفحص إن النص ما يتحرك أثناء الثبات |
| `tools/write_plan.py` | يولّد `plan.md` من `script.json` و`timeline.json` |

## التشغيل (في `work/<name>/`، وكل شي هناك ما ينحفظ)
```bash
mkdir -p work/X && cp -r studio/flat-explainer/{page,tools} work/X/
ln -s ../../../studio/fonts work/X/page/fonts
cd work/X
# 1) script.json (المشاهد: title, pairs [كابشن, نطق], accent) + مقاطع الفيديو المرفق في clips/cNN/%04d.jpg (540×960)
python3 tools/hv_gen.py $PWD && python3 tools/vo_process.py $PWD
python3 tools/build_timeline.py          # عدّل SYNC/TYPES داخله حسب الموضوع
ln -s ../timeline.json page/timeline.json && ln -s ../clips page/clips
(cd page && python3 -m http.server 8765 --bind 127.0.0.1 &)
NODE_PATH=$(npm root -g) node tools/capture.cjs http://127.0.0.1:8765/index.html frames 0 2429
python3 tools/sfx_mix.py                  # ثم alimiter + loudnorm (−14 LUFS، TP −1.5) ← mix.wav
```
الترميز بأمر ffmpeg المطلوب (crf 16، aq-mode=3، وسوم bt709، faststart).

**المشاهد S1–S10 مكتوبة لموضوع الحزمة 15.** لموضوع ثاني: أعد كتابة دوال المشاهد في `page/index.html`. البنية (`mk`، `sceneState`، `idleOf`، الجوال، الكبسولة، الانتقالات) تبقى زي ما هي.

## قواعد تعلّمناها
- كل رسمة غير نصية لازم يكون فيها حركة دائمة (`idleOf`، ودورتها مضبوطة على طول الفيديو `snapP`). الكروت اللي فيها نص تبقى ثابتة، والحركة تكون في الرسومات اللي داخلها.
- عرض العناوين 800px (مو 840)، عشان تجاوز easeOutBack ما يطلع يمين x=960.
- النص المكرر (مثل "ثانية" مرتين) يتطابق في فحص الثبات بالترتيب، مو بالنص بس.

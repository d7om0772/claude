# studio/remotion: تجربة قالب tech-news بـ Remotion

**الحالة:** تجربة للمقارنة فقط (2026-12-08، بطلب صاحب الحساب). **خط الإنتاج الرسمي ما تغيّر:** `produce.py` والمهام المجدولة يستخدمون `studio/tech-news/` زي ما هو.

## وش هو
نسخة من قالب `studio/tech-news` (حزمة `16_quick_explainer`) مكتوبة بـ [Remotion](https://www.remotion.dev) 4.0.549 (React)، بناءً على مهارات Remotion الرسمية (`.claude/skills/remotion-*`).
- **نفس المدخلات:** تقرأ `content/production/<ID>/scene.json` حق خط الإنتاج الحالي كما هو، فأي فيديو tech-news قديم أو جديد ينعاد رندره بدون تعديل.
- **نفس الرسومات والستايل:** الأيقونات من `studio/tech-news/icons.js` مباشرة، و`src/tn.css` منقول من `style.css`، والخطوط نفسها من `studio/fonts`.
- **كل عناصر الحزمة:** E01–E14 وX01 والكابشن العلوي E16 والحلقة E15.
- **الفرق في الكود:** كل لقطة `<Sequence>` باسم عنصرها (تبان في تايملاين Remotion Studio)، والظهور بـ `spring()` حق Remotion بدل الارتداد اليدوي، والحلقة بـ `<Freeze frame={0}>` بدل التقاط صورة للفريم الأول.

| الملف | وش فيه |
|---|---|
| `src/Root.tsx` | تسجيل `TechNews` (1080×1920، 30fps، المدة من `scene.duration`) |
| `src/TechNews.tsx` | العوالم والعناصر والكابشن والوميض والحلقة |
| `src/lib.tsx` | الوقت والحركة (spring) والنص العربي مع عزل اللاتيني |
| `src/fonts.ts` · `src/tn.css` | الخطوط (`@remotion/fonts`) والستايل |
| `prepare.sh` | يجهّز `public/` و`props/<ID>.json` لفيديو من خط الإنتاج |

## التشغيل
```bash
cd studio/remotion
npm ci --ignore-scripts          # أول مرة
npx remotion browser ensure      # أول مرة: متصفح Remotion للرندر (~100MB)
bash prepare.sh 2026-12-08-01    # الصوت من work/<ID>/mix.wav، أو من الفيديو المنشور على Cloudinary
npx remotion render TechNews out/2026-12-08-01.mp4 --props=props/2026-12-08-01.json --concurrency=4
python3 -I ../tools/qa_video.py out/2026-12-08-01.mp4 --sheets out/sheets
npx remotion studio              # معاينة وتعديل حي (على جهاز فيه متصفح)
```

## نتيجة المقارنة (2026-12-08-01، 40.2ث، 1205 فريم، نفس الحاوية)
| | القالب الحالي (`render.cjs`) | Remotion |
|---|---|---|
| وقت الرندر (3 عمّال) | 113ث | **62ث** (أسرع ~1.8×) |
| الحجم (CRF 16) | 15.9MB | 15.5MB |
| `qa_video.py` (1080×1920، H.264، −14 LUFS، الحجم) | ناجح | ناجح (بدون ملاحظات) |
| الشكل | المرجع | نفسه تقريباً بالبكسل؛ الفرق بس في منحنى الظهور (spring) |
| الحلقة (آخر فريم = أول فريم) | ✓ | ✓ (فرق متوسط 0.7 من 255 = ضجيج ضغط) |
| فحص المناطق الآمنة أثناء الرندر | ✓ (`qa.json`) | ✗ (ناقص، تحت) |
| معاينة وتعديل حي | ✗ | ✓ Remotion Studio (تايملاين باسم كل عنصر) |

ملاحظة: في الفيديو المنشور وفي التجربة، سطر الختام "من البكسلات · حسب NVIDIA و AMD" ينكسر و"AMD" تنزل لحالها. هذي مشكلة في نص `bottom` نفسه (طويل على 780px)، مو في المحرك.

## النواقص قبل ما يصير رسمي
1. **فحص المناطق الآمنة والتداخل:** `render.cjs` يطلّع `qa.json` من فحص DOM لكل فريم، والتجربة ما فيها هالفحص للحين (`qa_video.py` يفحص المواصفات والصوت بس).
2. **الغلاف:** `snap.cjs --cover` ما له بديل؛ ممكن `npx remotion still TechNews cover.jpg --frame=<n>`.
3. **الربط:** `produce.py build` ما يعرف Remotion؛ يحتاج خيار `--engine remotion`، و`bootstrap.sh` يحتاج يثبت المكتبات والمتصفح.
4. **باقي القوالب** (budget-builds، shortcuts، troubleshooting) مبنية بـ Three.js 3D، ونقلها شغل أكبر (`@remotion/three`).

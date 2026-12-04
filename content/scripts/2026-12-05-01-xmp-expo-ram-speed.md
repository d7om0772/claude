---
id: 2026-12-05-01
publish_date: 2026-12-05
slot: "08:29"
series: tech-news
topic: "XMP و EXPO في الرام: ليش رامك يمشي أبطأ من سرعته المكتوبة"
status: معتمد
version: 1
target_length_s: 41
researched_at: 2026-12-04
---
# رامك **أبطأ** من المكتوب؟

## الهوك
- **المرئي:** كرت E01 على خلفية عالم الهوية الفاتحة، ظاهر كامل من أول فريم (قاعدة الحلقة)، و**أبطأ** بلون الأكسنت، وكل كلمة تنط لما تنقال. بعده مباشرة (الجواب) شريحة رام (`hero: "ram"`) تدخل بـ punch-in وينختم عليها "JEDEC".
- **الكلام:** رامك أبطأ من المكتوب؟
- **النص على الشاشة:** رامك **أبطأ** من المكتوب؟ (4 كلمات)

## نص الكابشن
رامك أبطأ من المكتوب؟
لأنها تبدأ بسرعة JEDEC الافتراضية، مو المكتوبة.
وليش أبطأ؟
السرعة المكتوبة بروفايل overclock فوق معيار JEDEC، وتفعيله من BIOS.
البروفايل محفوظ في شريحة SPD داخل الرام، والـ BIOS يحمّله منها.
الأول: XMP، من Intel.
الثاني: EXPO، من AMD لمعالجات Ryzen.
الثالث: طقم يدعم الاثنين، مثل طقم DDR5-6000 من Kingston.
وانتبه: هو overclock، وIntel تقول ممكن يقلل الاستقرار.
رامك XMP ولا EXPO؟ اكتبها بالتعليقات.
حسب مواصفات Kingston: افتراضي 4800، وبالبروفايل 6000.
تابع تيربو للجاي.

## نص التعليق الصوتي
رامك أبطأ من المكتوب؟
لأنها تبدأ بسرعة JEDEC الافتراضية، مو المكتوبة.
وليش أبطأ؟
السرعة المكتوبة بروفايل overclock فوق معيار JEDEC، وتفعيله من BIOS.
البروفايل محفوظ في شريحة SPD داخل الرام، والـ BIOS يحمّله منها.
الأول: XMP، من Intel.
الثاني: EXPO، من AMD لمعالجات Ryzen.
الثالث: طقم يدعم الاثنين، مثل طقم DDR five ستة آلاف من Kingston.
وانتبه: هو overclock، وIntel تقول ممكن يقلل الاستقرار.
رامك XMP ولا EXPO؟ اكتبها بالتعليقات.
حسب مواصفات Kingston: افتراضي أربعة آلاف وثمان مية، وبالبروفايل ستة آلاف.
تابع تيربو للجاي.

> 12 جملة في النسختين بنفس الترتيب والترقيم. نص التعليق ≈ 85 كلمة ← ≈ 40ث على 2.1 كلمة/ث + وقفة الجسر 0.35ث + الحلقة 0.85ث ≈ 41ث (ضمن 30–45).
> النطق: DDR5 = **DDR five** · 6000 = ستة آلاف · 4800 = أربعة آلاف وثمان مية · XMP / EXPO / SPD / BIOS حرفاً حرفاً أو ككلمة متعارف عليها (`voice.md §٣.٦`) · **JEDEC تنقال ككلمة وحدة "جيدِك"** (لو المزوّد قراها حرفاً حرفاً، أضف استبدال في `voice-providers.json` بدل تغيير النص) · overclock بالإنجليزي.
> **شرح سريع مو خبر:** بنية القالب (هوك ← جواب ← جسر ← مخطط ← تكبير ← 3 أمثلة ← تنبيه ← CTA ← ختام برقم)، بدون قواعد الخبر الزمنية. **بدون خطوات** (الخطوات نزلت في فيديو 2026-11-20-01؛ هذا يشرح "ليش" و"وش الفرق").

## الادعاءات والمراجع
| # | الادعاء (كما في الكابشن) | المصدر | الرابط | تاريخ الوصول / التسعير |
|---|---|---|---|---|
| 1 | لأنها تبدأ بسرعة JEDEC الافتراضية، مو المكتوبة. | Intel — Intel Extreme Memory Profile (XMP): "Intel® XMP memory modules will first boot with the default JEDEC settings." · Kingston — ورقة مواصفات KF560C36BWE2K2-32: "The SPDs are programmed to JEDEC standard latency DDR5-4800 timing of 40-39-39 at 1.1V" + "Default (JEDEC): DDR5-4800 CL40-39-39 @1.1V" (والطقم مكتوب عليه DDR5-6000) | https://www.intel.com/content/www/us/en/gaming/extreme-memory-profile-xmp.html · https://www.kingston.com/datasheets/KF560C36BWE2K2-32.pdf | 2026-12-04 |
| 2 | السرعة المكتوبة بروفايل overclock فوق معيار JEDEC | Intel: "Intel® XMP overclocks compatible DDR5/DDR4 memory at higher and optimized speeds — beyond the standard settings." · AMD: الاسم نفسه "AMD Extended Profiles for Overclocking (EXPO)" · Kingston: "Each module has been tested to run at DDR5-6000 at a low latency timing of 36-44-44 at 1.35V" (البروفايل) مقابل JEDEC 4800 الافتراضي | https://www.intel.com/content/www/us/en/gaming/extreme-memory-profile-xmp.html · https://www.amd.com/en/products/processors/technologies/expo.html · https://www.kingston.com/datasheets/KF560C36BWE2K2-32.pdf | 2026-12-04 |
| 3 | وتفعيله من BIOS. | Intel: "Enable Intel XMP in the BIOS, the system will automatically apply the best settings for your memory and motherboard." · ASUS FAQ 1042256: الإعداد في BIOS ‏[Ai Tweaker] ← [Ai Overclock Tuner] (للـ XMP والـ EXPO) | https://www.intel.com/content/www/us/en/gaming/extreme-memory-profile-xmp.html · https://www.asus.com/support/faq/1042256/ | 2026-12-04 |
| 4 | البروفايل محفوظ في شريحة SPD داخل الرام، والـ BIOS يحمّله منها. | ASUS FAQ 1042256 (وصف إعداد BIOS): "Load the preset overclock file and DRAM timing from memory SPD chip to quickly overclock to a stable frequency" + "Please refer to BIOS setup Tool\ASUS SPD Information… If DRAM show XMP, it means that the DRAM support XMP" · Kingston: "The SPDs are programmed to…" وتحت "FACTORY TIMING PARAMETERS" بروفايلات "EXPO Profile #0: DDR5-6000…" و"XMP Profile #1: DDR5-6000…" | https://www.asus.com/support/faq/1042256/ · https://www.kingston.com/datasheets/KF560C36BWE2K2-32.pdf | 2026-12-04 |
| 5 | الأول: XMP، من Intel. | Intel: "Intel® Extreme Memory Profile (Intel® XMP)" · ASUS FAQ 1042256: "XMP: Intel Extreme Memory Profile" | https://www.intel.com/content/www/us/en/gaming/extreme-memory-profile-xmp.html · https://www.asus.com/support/faq/1042256/ | 2026-12-04 |
| 6 | الثاني: EXPO، من AMD لمعالجات Ryzen. | AMD — AMD EXPO Technology: "AMD Extended Profiles for Overclocking (EXPO)" + "Created for AMD Ryzen™ processors on socket AM5, users get easy DDR5 memory overclocking with AMD Ryzen-optimized profiles" · ASUS FAQ 1042256: "EXPO: AMD EXtended Profiles for Overclocking" | https://www.amd.com/en/products/processors/technologies/expo.html · https://www.asus.com/support/faq/1042256/ | 2026-12-04 |
| 7 | الثالث: طقم يدعم الاثنين، مثل طقم DDR5-6000 من Kingston. | Kingston KF560C36BWE2K2-32: "DDR5-6000 CL36… Each module kit supports AMD® EXPO v1.1 and Intel® Extreme Memory Profiles (Intel® XMP) 3.0" · AMD (قائمة التوافق) تبيّن لكل طقم "whether each kit supports the AMD EXPO™ Technology… or is compatible with the XMP standard" | https://www.kingston.com/datasheets/KF560C36BWE2K2-32.pdf · https://www.amd.com/en/products/processors/technologies/expo.html | 2026-12-04 |
| 8 | وانتبه: هو overclock، وIntel تقول ممكن يقلل الاستقرار. | Intel: "Intel® XMP overclocks…" + "Altering clock frequency or voltage may void any product warranties and reduce stability, security, performance…" · (AMD تقول نفس الشي وأشد: تشغيل الذاكرة خارج مواصفاتها "will void any applicable AMD product warranty, even when enabled via AMD hardware and/or software" — ما انقال في السكربت للاختصار) | https://www.intel.com/content/www/us/en/gaming/extreme-memory-profile-xmp.html | 2026-12-04 |
| 9 | رامك XMP ولا EXPO؟ اكتبها بالتعليقات. | سؤال CTA (`content/style-notes.md` 2026-11-28) — مو ادعاء | — | — |
| 10 | حسب مواصفات Kingston: افتراضي 4800، وبالبروفايل 6000. | Kingston KF560C36BWE2K2-32 — FACTORY TIMING PARAMETERS: "Default (JEDEC): DDR5-4800 CL40-39-39 @1.1V" · "EXPO Profile #0: DDR5-6000 CL36-44-44 @1.35V" · "XMP Profile #1: DDR5-6000 CL36-44-44 @1.35V" (حمّلت الـ PDF واستخرجت النص بنفسي) | https://www.kingston.com/datasheets/KF560C36BWE2K2-32.pdf | 2026-12-04 |

**ملاحظات البحث والحذف:**
- **صفحة AMD:** WebFetch رجّع 503 مرتين (2026-12-04)، وانفتحت مرة بـ curl نفس اليوم واستخرجت النص منها (الاقتباسات فوق حرفية). نفس الصفحة كانت مرجع معتمد في 2026-11-20-01. **لو المدقق ما قدر يفتحها:** "من AMD" مسنودة بـ ASUS FAQ (#6)، و"لمعالجات Ryzen" هي الوحيدة اللي تعتمد على AMD بس ← احذف "لمعالجات Ryzen" من النسختين وتصير الجملة "الثاني: EXPO، من AMD."
- **ما قلت "كل رام" ولا "دايماً":** الجملة 2 تقول "تبدأ" بنص Intel ("first boot with the default JEDEC settings")، والرقم 4800 مثال لطقم محدد من ورقة مواصفاته. Kingston عندها رامات Plug N Play تبدأ بسرعتها المكتوبة (حسب نتيجة البحث)، بس صفحة الدعم رجّعت 403 فما انذكرت.
- **حذفت (ما لقيت مصدر رسمي يفتح):** سبب وجود JEDEC "عشان التوافق مع كل الأجهزة" (Corsair وCrucial وMSI وASUS Edge Up وصفحات دعم Kingston كلها رجّعت 403/رفض) · إن XMP يشتغل على بوردات AMD والعكس (ASUS FAQ يلمّح له بـ DOCP، بس معقد ويختلف حسب البوردة) · فرق الأداء في الألعاب (يحتاج اختبار منشور) · أي خطوات تفعيل (نزلت في 11-20-01).
- ما فيه أسعار ولا FPS (`approx` ما ينطبق).

## كابشن المنشور
رامك ممكن تكون شغالة أبطأ من سرعتها المكتوبة: الرام تبدأ بسرعة JEDEC الافتراضية، والسرعة المكتوبة بروفايل overclock يتفعّل من BIOS.
XMP من Intel، وEXPO من AMD، وفيه أطقم تدعم الاثنين.
المصدر: Intel وAMD وKingston

## الهاشتاقات
#تيربو #رام #RAM #XMP #EXPO #كمبيوتر #PC #قيمنق

## ملاحظات لصانع الفيديو
- **المسودة:** `hero: "ram"` · `keywords: ["أبطأ"]` (الأرقام تتلوّن تلقائياً). **بدون شعار Intel ولا AMD ولا Kingston ولا ASUS** — الأسماء نص فقط، والرام مرسومة بدون ملصق شركة.
- **البنية:** هوك ← جواب ← وميض ← جسر ← مخطط ← تكبير ← وميض ← 3 أمثلة على الرف ← تنبيه ← CTA ← ختام ← حلقة. (شرح سريع، بدون E08/E12.)

| # | الجملة (الكابشن) | العنصر | التفاصيل |
|---|---|---|---|
| 1 | رامك أبطأ من المكتوب؟ | **E01** | `text: "رامك أبطأ"`، `big: "من **المكتوب**؟"` أو `**أبطأ**` بالأكسنت (`big_at` على الكلمة). ظاهر كامل من أول فريم |
| 2 | لأنها تبدأ بسرعة JEDEC الافتراضية، مو المكتوبة. | **E02** ← **E03** في آخرها | `hero: "ram"`، `stamp: "JEDEC"` على "JEDEC"، `sub: "مو المكتوبة"` على "مو". **بدون `tag` رقم** (4800 مثال لطقم واحد، يجي في الختام) |
| 3 | وليش أبطأ؟ | **E04** | `text: "وليش أبطأ؟"` — الوقفة الوحيدة (~0.35ث) بعده |
| 4 | السرعة المكتوبة بروفايل overclock فوق معيار JEDEC، وتفعيله من BIOS. | **E09** | `center: "السرعة المكتوبة"`، `sub: "حسب Intel"`، `slots_at` على "بروفايل"، `factors`: `{icon: "bolt", text: "overclock"}` على "overclock" · `{icon: "check", text: "فوق JEDEC"}` على "JEDEC" · `{icon: "motherboard", text: "من BIOS"}` على "BIOS" |
| 5 | البروفايل محفوظ في شريحة SPD داخل الرام، والـ BIOS يحمّله منها. | **E10** ← **E03** في آخرها | `focus: 1`، `mode: "flow"`: `from: {icon: "ram", label: "SPD"}` ← `to: {icon: "motherboard", label: "BIOS"}` وقطع تتحرك بينهم على "يحمّله" |
| 6 | (أول الجملة) الأول: | **E05** | `plate: "بروفايلات الرام"`، `slots`: `{icon: "chip", label: "XMP"}` · `{icon: "chip", label: "EXPO"}` · `{icon: "ram", label: "XMP + EXPO", light: true}` (بدون أماكن منقّطة — الثلاثة مؤكدة) |
| 6 | الأول: XMP، من Intel. | **E06** slot 0 | `enter: "zoom"`، `name: "XMP"`، `badges`: `{icon: "chip", text: "من Intel"}` على "Intel" · `{icon: "bolt", text: "overclock"}` |
| 7 | الثاني: EXPO، من AMD لمعالجات Ryzen. | **E06** slot 1 | `enter: "pan"`، `name: "EXPO"`، `badges`: `{icon: "chip", text: "من AMD"}` على "AMD" · `{icon: "cpu", text: "لـ Ryzen"}` على "Ryzen" |
| 8 | الثالث: طقم يدعم الاثنين، مثل طقم DDR5-6000 من Kingston. | **E06** slot 2 | `enter: "whip"`، `name: "**XMP + EXPO**"`، `badges`: `{icon: "check", text: "الاثنين"}` على "الاثنين" · `{icon: "ram", text: "DDR5-6000"}` على "DDR5" |
| 9 | وانتبه: هو overclock، وIntel تقول ممكن يقلل الاستقرار. | **X01** (هوية) | `hero: "ram"`، `name: "overclock"`، `badges`: `{icon: "warn", text: "الاستقرار"}` على "الاستقرار" · `{icon: "doc", text: "حسب Intel"}` على "Intel"، `corner_icon: "warn"`. سجّله في جدول المشاهد |
| 10 | رامك XMP ولا EXPO؟ اكتبها بالتعليقات. | **E13** | `top: "اكتب بالتعليقات"`، `words: ["XMP", "EXPO"]`، `or: "ولا"` — كلمة الـ CTA |
| 11 | حسب مواصفات Kingston: افتراضي 4800، وبالبروفايل 6000. | **E14** | `top: "طقم DDR5-6000 · حسب Kingston"`، `big: "**4800** ← **6000**"` (أو سطرين: افتراضي 4800 / بالبروفايل 6000)، `bottom: "JEDEC ← XMP/EXPO"`، `hero: "ram"` يرجع بانزلاق |
| 12 | تابع تيربو للجاي. | (E14 مستمر) + **E15** | الشعار الصغير تلقائي، والحلقة تذوب في فريم الهوك |

- **الأرقام في البطاقات:** 4800 (Default JEDEC) و6000 (بروفايل EXPO #0 / XMP #1) لطقم Kingston KF560C36BWE2K2-32 بس — مو قاعدة لكل الرامات. ما فيه أسعار ولا FPS (`approx` ما ينطبق).
- **اتجاه الأسهم:** الأرقام والكلمات اللاتينية معزولة LTR، و"4800 ← 6000" يبان من الافتراضي للأسرع (راجع الاتجاه في ورقة اللقطات).
- **الوميض المعكوس مرتين بس:** آخر الجواب (قبل الجسر) وآخر التكبير (قبل الرف).
- **الصوت:** JEDEC = "جيدِك" ككلمة وحدة. لو Whisper كتبها "JDEC" أو "جيديك" فهي نفس الكلمة (أضف مرادف لو نزل التطابق).
- **بدون ذوات أرواح:** رام وبوردة ومعالج وأيقونات جماد فقط.
- **الطول:** لو طلع فوق 45ث: احذف الجملة 9 (التنبيه) من النسختين. ولو طلع تحت 30ث (ما يتوقع): ما يحتاج تطويل.

## التدقيق — جولة 1 — 2026-12-04 22:00
**النتيجة: معتمد**
| # | البند | الحالة | الملاحظة/التصحيح المطلوب (مع المصدر الصحيح) |
|---|---|---|---|
| 1 | كل ادعاء له سطر مرجع | ✅ | 10 أسطر تغطي كل جمل الكابشن (الجملة 9 CTA غير ادعاء). |
| 2 | Intel XMP | ✅ | فتحت الصفحة: "will first boot with the default JEDEC settings"، "overclocks … beyond the standard settings"، "Enable Intel XMP in the BIOS"، وفي الحاشية "Altering clock frequency or voltage may void … reduce stability". |
| 3 | Kingston KF560C36BWE2K2-32 | ✅ | حمّلت الـ PDF واستخرجت النص: "DDR5-6000 at … 36-44-44 at 1.35V"، "SPDs are programmed to JEDEC standard … DDR5-4800 … 1.1V"، "Default (JEDEC): DDR5-4800"، "EXPO Profile #0 / XMP Profile #1: DDR5-6000"، "supports AMD EXPO v1.1 and Intel XMP 3.0". 4800 و6000 مطابقة. |
| 4 | ASUS FAQ 1042256 | ✅ | XMP = Intel Extreme Memory Profile، EXPO = AMD EXtended Profiles for Overclocking، مسار BIOS Ai Tweaker ← Ai OverClock Tuner. جملة "من memory SPD chip" في الصفحة مكتوبة تحت DOCP، لكن مدعومة بورقة Kingston (البروفايلات مبرمجة في SPD) فالجملة 4 سليمة. |
| 5 | صفحة AMD EXPO ("لمعالجات Ryzen") | ✅ | WebFetch رجّع 503 فما فتحتها مباشرة. بديل: بحث ويب يرجّع نص صفحة AMD نفسها ("created for AMD Ryzen processors on socket AM5") + مصادر مستقلة (AnandTech: "AMD EXPO … Profiles For Ryzen 7000"، Tom's Hardware، PC Gamer، PCGH). فما فيه حاجة لحذف "لمعالجات Ryzen". |
| 6 | التعليق الصوتي ↔ الكابشن | ✅ | 12 جملة بـ 12 نفس المعنى؛ DDR5-6000 = "DDR five ستة آلاف"، 4800 = "أربعة آلاف وثمان مية" حسب voice §٣. |
| 7 | الطول (tech-news شرح سريع 30–45ث) | ✅ | ≈ 85–88 كلمة ≈ 41ث. |
| 8 | السياسة والهوك | ✅ | بدون موسيقى/ذوات أرواح/شعارات (أسماء نص فقط)؛ الهوك صادق ويجاوبه الفيديو؛ ما فيه خطوات خطرة (التنبيه عن الـ overclock موجود)؛ لا إشاعات ولا أسعار. |
| 9 | التكرار | ✅ | 2026-11-20-01 كان "فعّل XMP/EXPO" (خطوات)؛ هذا يشرح "ليش/وش الفرق" بزاوية مختلفة، والسكربت نفسه يوضح هذا. |

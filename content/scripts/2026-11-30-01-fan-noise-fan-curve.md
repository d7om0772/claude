---
id: 2026-11-30-01
publish_date: 2026-11-30
slot: "08:53"
series: troubleshooting
topic: "صوت المراوح عالي: ضبط منحنى المراوح"
status: معتمد
version: 1
target_length_s: 58
researched_at: 2026-11-29
---
# جهازك صاير مثل **الطيارة؟**

## الهوك
- **المرئي:** المشهد الواسع (E01) والإضاءة حمراء. مراوح الكيس تلف بسرعة واضحة مع خطوط حركة حولها (`pc_fx` على المراوح لو متاح، أو لفّ أسرع للمراوح الموجودة)، وعلى الشاشة X01 `fan_curve` بحالة `problem`: منحنى أحمر يطلع حاد من أوله، وفوق الكيس "؟" حمراء (E15). مؤثر Error 5 قصير (بدون أي صوت لحني). الفريم الأول (للحلقة) = المراوح تلف + المنحنى الأحمر + العنوان مكتمل. المشكلة تنفهم بدون صوت: الكيس يلف بقوة والمنحنى عالي.
- **الكلام:** جهازك صاير مثل الطيارة؟
- **النص على الشاشة:** جهازك صاير مثل !!الطيارة؟!! (4 كلمات، و"الطيارة؟" بالأحمر)

## نص الكابشن
جهازك صاير مثل الطيارة؟
المراوح تتغير سرعتها حسب الحرارة، وهذا اسمه منحنى المراوح.
وتقدر تضبطه بنفسك من الـ BIOS.
الخطوة 1: ادخل BIOS بزر Delete أو F2 وقت التشغيل، حسب بوردتك.
في بوردات ASUS مثلاً: Monitor ثم Q-Fan Configuration.
الخطوة 2: من CPU Fan Profile، اختر Standard أو Silent بدل Turbo.
أو اختر Manual، وحط سرعة أقل للحرارة المنخفضة، وأعلى لما يسخن.
وASUS تنصح: لو حرارة المعالج تعدّت 75°C، خل المروحة 100%.
ونفس الضبط تلقاه في الويندوز، ببرنامج الشركة مثل Fan Xpert في Armoury Crate.
الخطوة 3: احفظ التغييرات، والعب شوي وراقب الحرارة.
بس لا تنزّل السرعة زيادة، لأنها ممكن تسبب سخونة.
مراوحك على Silent ولا Turbo؟
تابع تيربو عشان ما يفوتك الحل الجاي.

## نص التعليق الصوتي
جهازك صاير مثل الطيارة؟
المراوح تتغير سرعتها حسب الحرارة، وهذا اسمه منحنى المراوح.
وتقدر تضبطه بنفسك من الـ BIOS.
الخطوة واحد: ادخل BIOS بزر Delete أو F two وقت التشغيل، حسب بوردتك.
في بوردات ASUS مثلاً: Monitor ثم Q-Fan Configuration.
الخطوة ثنين: من CPU Fan Profile، اختر Standard أو Silent بدل Turbo.
أو اختر Manual، وحط سرعة أقل للحرارة المنخفضة، وأعلى لما يسخن.
وASUS تنصح: لو حرارة المعالج تعدّت خمسة وسبعين درجة، خل المروحة مية بالمية.
ونفس الضبط تلقاه في الويندوز، ببرنامج الشركة مثل Fan Xpert في Armoury Crate.
الخطوة ثلاث: احفظ التغييرات، والعب شوي وراقب الحرارة.
بس لا تنزّل السرعة زيادة، لأنها ممكن تسبب سخونة.
مراوحك على Silent ولا Turbo؟
تابع تيربو عشان ما يفوتك الحل الجاي.

## الادعاءات والمراجع
| # | الادعاء (كما في الكابشن) | المصدر | الرابط | تاريخ الوصول / التسعير |
|---|---|---|---|---|
| 1 | "المراوح تتغير سرعتها حسب الحرارة، وهذا اسمه منحنى المراوح." | ASUS FAQ 1034000 (Fan Xpert 4): "select up to three thermal sources, and the fan speed will automatically change based on the highest temperature." + PC Gamer (Ryan Fisher، What fan settings should I have on my PC?): "most offer the ability to adjust fan speed for a given temperature. This is usually represented in a graph…" و"When adjusting your fan curves…" | https://www.asus.com/support/faq/1034000/ | 2026-11-29 |
| 1ب | (نفس الادعاء — PC Gamer) | PC Gamer — What fan settings should I have on my PC? (2018-11-11) | https://www.pcgamer.com/what-fan-settings-should-i-have-on-my-pc | 2026-11-29 |
| 2 | "وتقدر تضبطه بنفسك من الـ BIOS." | PC Gamer (#1ب): "nearly every modern motherboard offers fan control features for four pin PWM or three pin fans. Controlling your fans this way requires accessing your motherboard's BIOS." | https://www.pcgamer.com/what-fan-settings-should-i-have-on-my-pc | 2026-11-29 |
| 3 | "ادخل BIOS بزر Delete أو F2 وقت التشغيل، حسب بوردتك." | ASUS FAQ 1008829 ([Windows 11/10] How to Enter the BIOS Configuration Screen): اضغط مطوّلاً F2 مع زر التشغيل، و"you may need to press and hold the [Del] key during startup" لبعض أجهزة الديسكتوب. وPC Gamer (#1ب): "read your manual to find out which key needs to be held down at POST" (= "حسب بوردتك"). | https://www.asus.com/support/faq/1008829/ | 2026-11-29 |
| 4 | "في بوردات ASUS مثلاً: Monitor ثم Q-Fan Configuration." | ASUS ROG STRIX B760 Series BIOS Manual (دليل ASUS، مستضاف على ManualsLib) — قسم Monitor Menu ← Q-Fan Configuration (صفحة 49–51). | https://www.manualslib.com/manual/3013099/Asus-Rog-Strix-B760-Series.html?page=51 | 2026-11-29 |
| 5 | "من CPU Fan Profile، اختر Standard أو Silent بدل Turbo." + "أو اختر Manual" | نفس الدليل (#4): خيارات CPU Fan Profile: [Standard] [Silent] [Turbo] [Full Speed] [Manual]، والملف يختار "the appropriate performance level for the assigned fan". ونفس الأوضاع في Fan Xpert 4: "Silent/Standard/Turbo/Full speed" (ASUS FAQ 1034000). | https://www.manualslib.com/manual/3013099/Asus-Rog-Strix-B760-Series.html?page=51 | 2026-11-29 |
| 6 | "وحط سرعة أقل للحرارة المنخفضة، وأعلى لما يسخن." | PC Gamer (#1ب): "adjust fan speed for a given temperature… adjust existing points, delete points, or add new ones" + دليل ASUS (#4): رفع المروحة لما الحرارة تعلى (سطر 7). | https://www.pcgamer.com/what-fan-settings-should-i-have-on-my-pc | 2026-11-29 |
| 7 | "ASUS تنصح: لو حرارة المعالج تعدّت 75°C، خل المروحة 100%." | دليل ASUS (#4)، الوضع اليدوي: "we suggest raising your fan/pump duty to 100% if your CPU temperature exceeds 75°C." | https://www.manualslib.com/manual/3013099/Asus-Rog-Strix-B760-Series.html?page=51 | 2026-11-29 |
| 8 | "ونفس الضبط تلقاه في الويندوز، ببرنامج الشركة مثل Fan Xpert في Armoury Crate." | ASUS FAQ 1050426 (Introduction to Fan Xpert 4 in Armoury Crate): Start ← Armoury Crate ← Fan Xpert؛ أوضاع Silent / Standard / Turbo / Full Speed + Smart Mode لضبط قوة المروحة على حرارات مختلفة. (يحتاج بوردة Intel 600 أو AMD AM5 أو أحدث؛ الأقدم: Fan Xpert 4 في AI Suite 3 — FAQ 1034000) | https://www.asus.com/support/faq/1050426/ | 2026-11-29 |
| 9 | "احفظ التغييرات" | ASUS FAQ 1042256 (نفس مرجع فيديو XMP 2026-11-20-01): "Press F10 and click OK, the system will auto reboot" | https://www.asus.com/support/faq/1042256/ | 2026-11-19 (مستخدم سابقاً) |
| 10 | "بس لا تنزّل السرعة زيادة، لأنها ممكن تسبب سخونة." | ASUS FAQ 1050426: "Do not set the fan speed too high or too low, as this may affect performance or cause overheating." + دليل ASUS (#4): "CPU performance will throttle due to overheating with inefficient fan/pump duty." + PC Gamer (#1ب): "Keeping noise levels down is important, but should always come second to keeping your system safe…" | https://www.asus.com/support/faq/1050426/ | 2026-11-29 |

**ملاحظات:**
- مسار القوائم مقدّم **كمثال لـ ASUS** ("في بوردات ASUS مثلاً")، لأن صفحات MSI الرسمية (Smart Fan / Hardware Monitor) رجّعت 403 وما قدرت أتأكد منها بنفسي.
- 75°C و100% منسوبة لـ ASUS بالاسم (توصية دليلها للوضع اليدوي)، مو قاعدة عامة لكل المعالجات.
- **حذفت:** أسماء قوائم MSI وGigabyte (Smart Fan، Hardware Monitor) وبرنامج MSI Center — ما فتحت مصدرها الرسمي. وحذفت "المنحنى الافتراضي غالباً حاد" (مصدره Noctua، والصفحة انحجبت 429). وحذفت أي أرقام RPM أو dB أو حرارات تشغيل غير 75°C.
- الغبار ما ذكرته هنا (انشرح في 2026-11-25-02 بمراجعه) عشان ما نكرر.

## كابشن المنشور
جهازك صاير مثل الطيارة؟ ادخل BIOS واضبط منحنى المراوح: Standard أو Silent بدل Turbo، أو ارسمه بنفسك.
ولا تنزّل السرعة زيادة: راقب الحرارة بعد التعديل. (المسار والتوصيات من ASUS الرسمي، ويختلف الاسم حسب بوردتك)

## الهاشتاقات
#تيربو #مشاكل_الكمبيوتر #كمبيوتر #PC #BIOS #تبريد #قيمنق #تقنية

## ملاحظات لصانع الفيديو
- `header.label` = "المشاكل وحلولها" · `header.dots` = 3 · `initial_state` = "problem" · `hook.title.main` = "جهازك صاير مثل !!الطيارة؟!!" · **`camera.variant` = 3** (آخر troubleshooting: 28-02 = 2، 27-01 = 1، 25-02 = 0، 20-01 = 3 — الأقدم).
- **تنويع:** البطل هنا **المنحنى على الشاشة + مراوح الكيس**. لا تستخدم `startup` ولا `ping` ولا `display_settings` ولا ظهر الكيس، و`temps_limit` مرة وحدة بس (الخطوة 3).
- **أرقام الشاشة المسموحة بس:** 75°C و100% (من دليل ASUS، وتظهر مع "ASUS تنصح"). المنحنى نفسه **بدون أرقام على المحاور** (أسهم "حرارة" و"سرعة" بالكلام فقط). لا RPM ولا dB.
- **بدون شعارات:** ASUS وArmoury Crate وFan Xpert **نص فقط** بخط Inter، بدون شعار ASUS/ROG ولا أيقونة البرنامج.
- **المؤثرات:** لا صوت مروحة حقيقي ممتد ولا أي مؤثر لحني؛ Error 5 للهوك، Swipe للانتقالات، ونغمة الحل التلقائية عند `fix_at`.

| # | الجملة | العنصر المقترح |
|---|---|---|
| 1 | جهازك صاير مثل الطيارة؟ | E01 + X01 `fan_curve` `state:"problem"` (منحنى أحمر حاد) + مراوح الكيس تلف بسرعة + E15 "؟"، Error 5 |
| 2 | المراوح تتغير سرعتها حسب الحرارة، وهذا اسمه منحنى المراوح. | X01 `fan_curve` `text:"Fan curve"` `cam:"monitor"`، سهم "حرارة" أفقي وسهم "سرعة" عمودي (بالكلام، بدون أرقام)، المنحنى يتظلل مع "منحنى" |
| 3 | وتقدر تضبطه بنفسك من الـ BIOS. | T `chip:"BIOS"` أو X01 `bios_xmp` بـ `path:["BIOS"]` (شاشة BIOS فاضية) `cam:"wide"` |
| 4 | الخطوة 1: ادخل BIOS بزر Delete أو F2 وقت التشغيل، حسب بوردتك. | E03 `index:1` `keys:["Del","F2"]` `key_times` على "Delete" و"F two"، `fix_at` = "BIOS" |
| 5 | في بوردات ASUS مثلاً: Monitor ثم Q-Fan Configuration. | X01 `bios_xmp` بـ `path`+`nav:["Monitor","Q-Fan Configuration"]` `nav_times` على "Monitor" و"Q-Fan"، `sub:"ASUS · مثال"` |
| 6 | الخطوة 2: من CPU Fan Profile، اختر Standard أو Silent بدل Turbo. | E03 `index:2` + X01 `input_menu` `items:["Standard","Silent","Turbo","Full Speed","Manual"]` `from:"Turbo"` `to:"Silent"` `pick_at` = "Silent"، `fix_at` = "Silent" (الإضاءة تقلب أخضر) |
| 7 | أو اختر Manual، وحط سرعة أقل للحرارة المنخفضة، وأعلى لما يسخن. | X01 `fan_curve` `state:"fix"` (المنحنى ينخفض أوله ويطلع آخره) `cam:"monitor"`، نقاط المنحنى تنزل مع "أقل" وتطلع مع "أعلى" |
| 8 | وASUS تنصح: لو حرارة المعالج تعدّت 75°C، خل المروحة 100%. | X01 `spec_table` `rows:[["CPU","75°C",""],["CPU Fan","100%","fix"]]` (اكتب "تعدّت" بالكلام بدون رمز > )، `sub:"توصية ASUS"` |
| 9 | ونفس الضبط تلقاه في الويندوز، ببرنامج الشركة مثل Fan Xpert في Armoury Crate. | X01 `settings_nav` `items:["Armoury Crate","Fan Xpert","Silent"]` `times` على كل كلمة (نص فقط بدون شعار) |
| 10 | الخطوة 3: احفظ التغييرات، والعب شوي وراقب الحرارة. | E03 `index:3` `fix_at` = "احفظ"، ثم X01 `temps_limit` (أشرطة بدون أرقام، تبقى تحت خط "حد الشركة المصنّعة") + `pc_fx:"fan_ok"` |
| 11 | بس لا تنزّل السرعة زيادة، لأنها ممكن تسبب سخونة. | X01 `fan_curve` `state:"problem"` قصير (منحنى مسطّح جداً يومض أحمر) أو `text` "لا تنزّلها زيادة" `color:"problem"`، `cam:"case"` |
| 12 | مراوحك على Silent ولا Turbo؟ | E16 `title:"مراوحك على Silent ولا Turbo؟"` `desc:"قول بالتعليقات"`، Notification 2 |
| 13 | تابع تيربو عشان ما يفوتك الحل الجاي. | E17 (تلقائي) |

- **النطق:** "F2" في التعليق = **F two** (الأزرار بالإنجليزي حسب voice.md §٣.٤). لو فهد/Charon نطقها غلط، أضف استبدال في `voice-providers.json` بدل تغيير النص.
- نصوص الواجهة بخط Inter: BIOS، Monitor، Q-Fan Configuration، CPU Fan Profile، Standard، Silent، Turbo، Full Speed، Manual، Armoury Crate، Fan Xpert، 75°C، 100%.
- لا ذوات أرواح: كل الفعل بحركة المؤشر (سهم) والقوائم والمراوح نفسها.
- **الطول:** ≈ 118 كلمة في التعليق ← ≈ 57–61ث مع الختام (ضمن 45–65ث). لو طلع أطول من 65ث: اقصص الجملة 9 (Armoury Crate) في النسختين.

## التدقيق — جولة 1 — 2026-11-29 20:30
**النتيجة: معتمد**
| # | البند | الحالة | الملاحظة/التصحيح المطلوب (مع المصدر الصحيح) |
|---|---|---|---|
| 1 | المراجع (كل الروابط انفتحت بنفسي) | ✅ | ASUS FAQ 1034000: "select up to three thermal sources, and the fan speed will automatically change based on the highest temperature" + أوضاع Silent/Standard/Turbo/Full speed. ASUS FAQ 1050426: Start ← Armoury Crate ← Fan Xpert، نفس الأوضاع، وتحذير "Do not set the fan speed too high or too low… cause overheating"، ويحتاج Intel 600 / AM5 أو أحدث. PC Gamer (11-11-2018): "adjust fan speed for a given temperature… graph… adjust existing points, delete points, or add new ones"، "Controlling your fans this way requires accessing your motherboard's BIOS"، "should always come second to keeping your system safe"، "read your manual to find out which key". |
| 2 | مسار BIOS: Monitor ← Q-Fan Configuration ← CPU Fan Profile (Standard/Silent/Turbo/Full Speed/Manual) | ✅ | دليل ASUS ROG STRIX B760 BIOS (ManualsLib ص51): Monitor Menu ص49، Q-Fan Configuration 8.4، الخيارات الخمسة مطابقة. مكتوب "في بوردات ASUS مثلاً" + "يختلف الاسم حسب بوردتك" = صياغة سليمة. |
| 3 | 75°C ← 100% منسوبة لـ ASUS | ✅ | نص الدليل حرفياً: "If you wish to set CPU FAN Profile to [Manual], we suggest raising your fan/pump duty to 100% if your CPU temperature exceeds 75°C" (أكدها بحث ثاني). منسوبة لـ ASUS ومكتوبة بعد "أو اختر Manual" = السياق صحيح؛ لا تعمّمها (مصدرها دليل B760 تحديداً، وجاء في الملاحظات). |
| 4 | زر الدخول Delete / F2 | ✅ | ASUS FAQ 1008829: F2 (تُضغط مع التشغيل)، و"you may need to press and hold the [Del] key during startup" للديسكتوب؛ و"حسب بوردتك" مغطاة بـ PC Gamer. |
| 5 | حفظ التغييرات | ✅ | ASUS FAQ 1042256: "Press <F10> key and click <OK>". |
| 6 | التعليق الصوتي ↔ الكابشن | ✅ | 13 جملة = 13 جملة بنفس المعنى. F2 = F two، 75 = خمسة وسبعين درجة، 100% = مية بالمية (voice.md §٣)، الخطوة واحد/ثنين/ثلاث. |
| 7 | القواعد العامة والتكرار | ✅ | الهوك صادق (منحنى المراوح الحاد = ضجيج)، لا ذوات أرواح، لا شعارات (ASUS/Armoury Crate/Fan Xpert نص)، تحذير "لا تنزّل السرعة زيادة" موجود، لا نصيحة خطيرة. الموضوع غير منشور (25-02 كان عن الحرارة/الإطفاء مو منحنى المراوح؛ 24-02 ملغي). |

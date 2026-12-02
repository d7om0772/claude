---
id: 2026-12-03-01
publish_date: 2026-12-03
slot: "08:58"
series: troubleshooting
topic: "الويندوز يحدّث وقت اللعب: إيقاف التحديثات مؤقتاً"
status: معتمد
version: 1
target_length_s: 60
researched_at: 2026-12-02
---
# الويندوز **يحدّث** وانت تلعب؟

## الهوك
- **المرئي:** المشهد الواسع (E01) والإضاءة حمراء، والشاشة عليها لعبة مجرّدة (X01 `mode:"game"`) وفوقها **بطاقة حمراء "Windows Update"** فيها شريط تقدّم ينبض وسطر "جاري التحديث…" (عنصر مصمَّم بنفس قواعد الحزمة، نص Inter بدون شعار Windows)، وعلامة "؟" حمراء فوق الكيس (E15). الفريم الأول (للحلقة) = هذا المشهد مكتمل مع العنوان. المشكلة تنفهم بدون صوت: لعبة شغالة وتحديث طالع فوقها.
- **الكلام:** الويندوز بدأ يحدّث وانت بنص القيم؟
- **النص على الشاشة:** الويندوز يحدّث **!!وانت تلعب؟!!** (4 كلمات، و"وانت تلعب؟" بالأحمر)

## نص الكابشن
الويندوز بدأ يحدّث وانت بنص القيم؟
فيه حلين من إعدادات الويندوز نفسها.
الخطوة 1: افتح Settings، ثم Windows Update.
عند Pause updates، اختر Pick a date، وحدد اليوم اللي ترجع فيه التحديثات.
أي تحديث كان شغال وقتها، يتلغى.
والتحديثات اللي ممكن تحتاج ريستارت، ما تنزل ولا تنثبت لين ينتهي الإيقاف.
وتقدر توقفها لين 35 يوم بالكثير.
الخطوة 2: من Advanced options، افتح Active hours.
اختر Manually، وحط الساعات اللي تلعب فيها.
كذا الويندوز يعرف متى تستخدم جهازك عادةً، ويتجنب الريستارت المزعج فيها.
وأطول مدة تقدر تحددها 18 ساعة.
انتبه: لا خلص الإيقاف، التحديثات ترجع تلقائياً عشان أمان جهازك.
ولما تخلص لعب، تقدر ترجّعها بنفسك بأي وقت.
كم ساعة تلعب باليوم؟ اكتبها بالتعليقات.
تابع تيربو عشان ما يفوتك الحل الجاي.

## نص التعليق الصوتي
الويندوز بدأ يحدّث وانت بنص القيم؟
فيه حلين من إعدادات الويندوز نفسها.
الخطوة واحد: افتح Settings، ثم Windows Update.
عند Pause updates، اختر Pick a date، وحدد اليوم اللي ترجع فيه التحديثات.
أي تحديث كان شغال وقتها، يتلغى.
والتحديثات اللي ممكن تحتاج ريستارت، ما تنزل ولا تنثبت لين ينتهي الإيقاف.
وتقدر توقفها لين خمسة وثلاثين يوم بالكثير.
الخطوة ثنين: من Advanced options، افتح Active hours.
اختر Manually، وحط الساعات اللي تلعب فيها.
كذا الويندوز يعرف متى تستخدم جهازك عادةً، ويتجنب الريستارت المزعج فيها.
وأطول مدة تقدر تحددها ثمنطعش ساعة.
انتبه: لا خلص الإيقاف، التحديثات ترجع تلقائياً عشان أمان جهازك.
ولما تخلص لعب، تقدر ترجّعها بنفسك بأي وقت.
كم ساعة تلعب باليوم؟ اكتبها بالتعليقات.
تابع تيربو عشان ما يفوتك الحل الجاي.

## الادعاءات والمراجع
| # | الادعاء (كما في الكابشن) | المصدر | الرابط | تاريخ الوصول / التسعير |
|---|---|---|---|---|
| 1 | "فيه حلين من إعدادات الويندوز نفسها." = الإيقاف (Pause updates) وساعات النشاط (Active hours)، وكلهم داخل Start > Settings > Windows Update (السطرين 2 و5) | Microsoft Support (الصفحتين تحت) | https://support.microsoft.com/en-us/windows/pause-updates-in-windows-643e9ea7-3cf6-7da6-a25c-95d4f7f099fe | 2026-12-02 |
| 2 | "الخطوة 1: افتح Settings، ثم Windows Update." + "عند Pause updates، اختر Pick a date، وحدد اليوم اللي ترجع فيه التحديثات." | Microsoft Support — Pause updates in Windows (Applies To: Windows 11, Windows 10)، قسم Windows 11: "To pause updates until a specific date: Select Start > Settings > Windows Update. Select Pick a date on the Pause updates control." + "you can choose a specific end date for the pause" | https://support.microsoft.com/en-us/windows/pause-updates-in-windows-643e9ea7-3cf6-7da6-a25c-95d4f7f099fe | 2026-12-02 |
| 3 | "أي تحديث كان شغال وقتها، يتلغى." | نفس الصفحة: "If updates are in progress when you pause updates, those updates are canceled." | https://support.microsoft.com/en-us/windows/pause-updates-in-windows-643e9ea7-3cf6-7da6-a25c-95d4f7f099fe | 2026-12-02 |
| 4 | "والتحديثات اللي ممكن تحتاج ريستارت، ما تنزل ولا تنثبت لين ينتهي الإيقاف." | نفس الصفحة: "Updates that might require a restart won't be downloaded or installed until the pause ends." + "Your device won't restart automatically to finish installation of the updates until the pause ends." | https://support.microsoft.com/en-us/windows/pause-updates-in-windows-643e9ea7-3cf6-7da6-a25c-95d4f7f099fe | 2026-12-02 |
| 5 | "وتقدر توقفها لين 35 يوم بالكثير." | نفس الصفحة: "You can pause updates for up to 35 days from the current date." | https://support.microsoft.com/en-us/windows/pause-updates-in-windows-643e9ea7-3cf6-7da6-a25c-95d4f7f099fe | 2026-12-02 |
| 6 | "الخطوة 2: من Advanced options، افتح Active hours." + "اختر Manually، وحط الساعات اللي تلعب فيها." | Microsoft Support — Get updates when you're away from your PC with active hours in Windows (Applies To: Windows 11, Windows 10)، قسم Windows 11 "Select your own active hours": "Select Start > Settings > Windows Update > Advanced options. Select Active hours, then choose Manually from the Adjust active hours dropdown." | https://support.microsoft.com/en-us/windows/get-updates-when-you-re-away-from-your-pc-with-active-hours-in-windows-09b5376c-7647-4361-1423-c29aa692a8c4 | 2026-12-02 |
| 7 | "كذا الويندوز يعرف متى تستخدم جهازك عادةً، ويتجنب الريستارت المزعج فيها." | نفس الصفحة: "Occasionally, your PC might need to restart to finish installing the updates. You can set active hours to let us know when you're usually using your PC to help prevent inconvenient restarts." ("يتجنب" = help prevent، مو وعد إنه ما يعيد التشغيل أبداً) | https://support.microsoft.com/en-us/windows/get-updates-when-you-re-away-from-your-pc-with-active-hours-in-windows-09b5376c-7647-4361-1423-c29aa692a8c4 | 2026-12-02 |
| 8 | "وأطول مدة تقدر تحددها 18 ساعة." | Microsoft Learn — Manage device restarts after updates (Applies to: Windows 11, Windows 10؛ ms.date 2025-11-20): "The max active hours length for Windows 10, version 1607 and Windows Server 2016 was 12. Later versions support max active hours length of 18 hours." | https://learn.microsoft.com/en-us/windows/deployment/update/waas-restart | 2026-12-02 |
| 9 | "انتبه: لا خلص الإيقاف، التحديثات ترجع تلقائياً عشان أمان جهازك." | Pause updates (#2): "If you do nothing, updates resume automatically when the pause expires to help keep your device secure and reliable." + "This doesn't permanently turn off automatic updates." | https://support.microsoft.com/en-us/windows/pause-updates-in-windows-643e9ea7-3cf6-7da6-a25c-95d4f7f099fe | 2026-12-02 |
| 10 | "ولما تخلص لعب، تقدر ترجّعها بنفسك بأي وقت." | Pause updates (#2): "You can resume updates manually at any time. When you resume updates, your device checks for updates and then downloads and installs the latest available updates." | https://support.microsoft.com/en-us/windows/pause-updates-in-windows-643e9ea7-3cf6-7da6-a25c-95d4f7f099fe | 2026-12-02 |

**ملاحظات:**
- صفحة Microsoft الحالية تشرح واجهة الإيقاف الجديدة في Windows 11 (**Pick a date** بتقويم). بعض الأجهزة اللي ما تحدّثت ممكن تشوف قائمة مدد بدلها؛ ما لقيت لها وصف في صفحة Microsoft الحالية، فالسكربت يذكر بس اللي في الصفحة.
- **حذفت:** الوقت الافتراضي لـ Active hours (صفحة Microsoft Learn تقول 8 الصبح لين 5 العصر، بس هي للأجهزة المُدارة من الشركات ومو أكيد إنها نفس الافتراضي للأجهزة المنزلية) · أي ادعاء إن التحديث يبطّئ النت أو يرفع البنق وقت اللعب (ما فيه مصدر رسمي) · تحديد سرعة تنزيل التحديثات (Delivery Optimization) عشان الطول · وعد إن الويندوز "ما يعيد التشغيل أبداً" وقت Active hours (المصدر يقول "help prevent").
- اسم زر الرجوع ما ينكتب على الشاشة لأنه مو مذكور في صفحة Microsoft؛ تنكتب "رجّع التحديثات" بالعربي بس.

## كابشن المنشور
الويندوز يحدّث وقت لعبك؟ من Settings ← Windows Update:
Pause updates يوقف التحديثات لين 35 يوم بالكثير، وActive hours يخلي الويندوز يتجنب الريستارت وقت استخدامك.
لا تخليها موقفة على طول، التحديثات فيها أمان جهازك. (الخطوات من Microsoft Support)

## الهاشتاقات
#تيربو #مشاكل_الكمبيوتر #ويندوز11 #Windows11 #قيمنق #كمبيوتر #PC #تقنية

## ملاحظات لصانع الفيديو
- `header.label` = "المشاكل وحلولها" · `header.dots` = 2 · `initial_state` = "problem" · `hook.title.main` = "الويندوز يحدّث !!وانت تلعب؟!!" · **`camera.variant` = 1** (آخر troubleshooting: 12-01-02 = 0، 30-01 = 3، 28-02 = 2، 27-01 = 1 — الأقدم).
- **تنويع:** البطل هنا **شاشة Settings ← Windows Update** (Pause updates وتقويم صغير، ثم Active hours). لا تستخدم `temps_limit` ولا `bios_xmp` ولا `fan_curve` ولا `ping` ولا `startup` ولا `spec_table` بنفس شكل فيديو الـ SSD (12-01-02)، ولا ظهر الكيس (E08).
- **كل نصوص الواجهة بخط Inter وبدون شعار Windows:** Settings، Windows Update، Pause updates، Pick a date، Advanced options، Active hours، Adjust active hours، Manually، Automatically.
- **الساعات على الشاشة:** لا تكتب أوقات محددة كأنها افتراضية. لو تبي مثال (مثل 8:00 PM – 2:00 AM) اكتب جنبه "مثال".

| # | الجملة | العنصر المقترح |
|---|---|---|
| 1 | الويندوز بدأ يحدّث وانت بنص القيم؟ | E01 + X01 `mode:"game"` + بطاقة "Windows Update" الحمراء (عنصر مصمَّم: شريط تقدّم + "جاري التحديث…")، E15 "؟"، Error 5 |
| 2 | فيه حلين من إعدادات الويندوز نفسها. | T `chip:"حلين"` `chip_color:"fix"`، `main:"من Settings نفسها"` (`cam:"monitor"`) |
| 3 | الخطوة 1: افتح Settings، ثم Windows Update. | E03 `index:1`، ثم X01 `settings_nav` `items:["Settings","Windows Update"]` و`times` على الكلمتين |
| 4 | عند Pause updates، اختر Pick a date، وحدد اليوم اللي ترجع فيه التحديثات. | X01 `input_menu` `items:["Pause updates","Pick a date"]` `pick_at` = "Pick"، ثم تقويم صغير (عنصر مصمَّم: شبكة أيام بدون أرقام شهر محدد) يتحدد فيه يوم بالأزرق مع "اليوم" |
| 5 | أي تحديث كان شغال وقتها، يتلغى. | بطاقة "Windows Update" من الهوك ترجع، وشريط التقدم يوقف وتطلع عليه X ثم تختفي (`state:"fix"` على "يتلغى"، Selection 12 forward) |
| 6 | والتحديثات اللي ممكن تحتاج ريستارت، ما تنزل ولا تنثبت لين ينتهي الإيقاف. | X01 `text` `"Restart"` مشطوب + `sub:"لين ينتهي الإيقاف"`، `color:"fix"` |
| 7 | وتقدر توقفها لين 35 يوم بالكثير. | X01 `text` `"35 يوم"` كبير `ring` + `sub:"أطول إيقاف"` |
| 8 | الخطوة 2: من Advanced options، افتح Active hours. | E03 `index:2` + X01 `settings_nav` `items:["Windows Update","Advanced options","Active hours"]` |
| 9 | اختر Manually، وحط الساعات اللي تلعب فيها. | X01 `input_menu` `items:["Automatically","Manually"]` `pick_at` = "Manually"، ثم شريط ساعات (عنصر مصمَّم) يتلوّن أزرق على "الساعات" — نص "ساعات لعبك" بدون أوقات محددة |
| 10 | كذا الويندوز يعرف متى تستخدم جهازك عادةً، ويتجنب الريستارت المزعج فيها. | الشاشة ترجع للعبة (X01 `game`) بدون البطاقة الحمراء، الإضاءة تقلب خضراء ✓ (`fix_at` = "ويتجنب"، Selection 12 forward + Item pick up 4) |
| 11 | وأطول مدة تقدر تحددها 18 ساعة. | X01 `text` `"18 ساعة"` + `sub:"أطول مدة لـ Active hours"` |
| 12 | انتبه: لا خلص الإيقاف، التحديثات ترجع تلقائياً عشان أمان جهازك. | T `chip:"انتبه"` `chip_color:"problem"`، `main:"ترجع تلقائياً"`، `desc:"عشان أمان جهازك"` |
| 13 | ولما تخلص لعب، تقدر ترجّعها بنفسك بأي وقت. | X01 `text` `"رجّع التحديثات"` `color:"fix"` `pulse` (بدون اسم زر إنجليزي) |
| 14 | كم ساعة تلعب باليوم؟ اكتبها بالتعليقات. | E16 `title:"كم ساعة تلعب باليوم؟"`, `desc:"اكتبها بالتعليقات"` |
| 15 | تابع تيربو عشان ما يفوتك الحل الجاي. | E17 الختام (تلقائي) وآخر ثانية تذوب في فريم الهوك، Notification 2 |

- الأرقام اللي تظهر: 35 يوم · 18 ساعة · الخطوة 1 و2. ما فيه أسعار ولا FPS.
- **الطول:** 119 كلمة في التعليق ← ≈ 57–60ث مع الختام (ضمن 45–65). لو طلع أطول من 65ث: احذف الجملة 11 (18 ساعة) في النسختين.

## التدقيق — جولة 1 — 2026-12-02 21:00
**النتيجة: معتمد**
| # | البند | الحالة | الملاحظة/التصحيح المطلوب (مع المصدر الصحيح) |
|---|---|---|---|
| 1 | كل ادعاء له سطر مرجع | ✅ | 10 أسطر تغطي كل جمل الكابشن |
| 2 | Pause updates ← Pick a date، إلغاء التحديث الجاري، ما ينزل/ينثبت لين ينتهي، 35 يوم، يرجع تلقائياً، استئناف يدوي | ✅ | فتحت صفحة Microsoft Support (Applies To: Windows 11, Windows 10) والنصوص مطابقة حرفياً |
| 3 | Active hours: Settings > Windows Update > Advanced options > Active hours > Manually؛ "help prevent inconvenient restarts" | ✅ | صفحة Support الثانية مطابقة؛ "يتجنب" مقبولة (المصدر help prevent) |
| 4 | 18 ساعة أقصى مدة | ✅ | Microsoft Learn (waas-restart، ms.date 2025-11-20): "Later versions support max active hours length of 18 hours" |
| 5 | التعليق الصوتي ↔ الكابشن | ✅ | 15 جملة = 15 جملة، نفس المعنى؛ 35 = خمسة وثلاثين، 18 = ثمنطعش، الأزرار إنجليزي |
| 6 | القواعد العامة (هوك صادق، بدون ذوات أرواح/شعارات، نصيحة آمنة) | ✅ | تحذير الأمان موجود؛ لا أوقات افتراضية مخترعة؛ بدون شعار Windows |
| 7 | التكرار | ✅ | ما فيه فيديو مشابه في published.md |
| 8 | الطول | ✅ | 120 كلمة ≈ 57–60ث ضمن 45–65 |

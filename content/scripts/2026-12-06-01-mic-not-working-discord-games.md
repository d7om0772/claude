---
id: 2026-12-06-01
publish_date: 2026-12-06
slot: "08:16"
series: troubleshooting
topic: "المايك ما يشتغل في الديسكورد والألعاب"
status: معتمد
version: 1
target_length_s: 62
researched_at: 2026-12-05
---
# ما يسمعونك **وسط القيم؟**

## الهوك
- **المرئي:** فريم الحلقة: المكتب الواسع (E01) والإضاءة حمراء، والكاميرا على الشاشة (`cam:"monitor"`). على الشاشة لعبة مجرّدة (X01 `mode:"game"`، بدون شخصيات ولا أرقام)، وفوقها فقاعة شات **نص فقط** "ما نسمعك؟" (بدون أفاتار ولا اسم) تطلع بنطّة مع الكلمة. في زاوية الشاشة أيقونة مايك حمراء عليها خط مائل (عنصر مصمَّم، جماد). المشكلة تنفهم بدون صوت: اللعب شغال، والصوت ما يوصل.
- **الكلام:** وسط القيم تتكلم، وخويك يقول: ما نسمعك؟
- **النص على الشاشة:** ما يسمعونك **!!وسط القيم؟!!** (3 كلمات، و"وسط القيم؟" بالأحمر)

## نص الكابشن
وسط القيم تتكلم، وخويك يقول: ما نسمعك؟
قبل لا تغيّر المايك، شيك على أربع أشياء.
الخطوة 1: لو سماعتك فيها زر Mute، تأكد إنه مو مفعّل.
الخطوة 2: من Settings روح Privacy & security ثم Microphone، وفعّل Microphone access.
وفي نفس الصفحة فعّل Let desktop apps access your microphone.
لأن Discord من موقعه، والألعاب اللي من برا Microsoft Store، يتحكم فيها هذا المفتاح.
الخطوة 3: من Settings روح System ثم Sound، وتحت Input اختر المايك حقك.
الخطوة 4: في Discord افتح User Settings ثم Voice & Video، واختر المايك من Input Device.
واضغط Let's Check عشان تتأكد إنه شغال.
وتأكد إن Input Mode مو على Push to Talk بالغلط.
أي خطوة حلّتها معك؟ اكتب رقمها بالتعليقات.
تابع تيربو عشان ما يفوتك الحل الجاي.

## نص التعليق الصوتي
وسط القيم تتكلم، وخويك يقول: ما نسمعك؟
قبل لا تغيّر المايك، شيك على أربع أشياء.
الخطوة واحد: لو سماعتك فيها زر Mute، تأكد إنه مو مفعّل.
الخطوة ثنين: من Settings روح Privacy and security ثم Microphone، وفعّل Microphone access.
وفي نفس الصفحة فعّل Let desktop apps access your microphone.
لأن Discord من موقعه، والألعاب اللي من برا Microsoft Store، يتحكم فيها هذا المفتاح.
الخطوة ثلاث: من Settings روح System ثم Sound، وتحت Input اختر المايك حقك.
الخطوة أربع: في Discord افتح User Settings ثم Voice and Video، واختر المايك من Input Device.
واضغط Let's Check عشان تتأكد إنه شغال.
وتأكد إن Input Mode مو على Push to Talk بالغلط.
أي خطوة حلّتها معك؟ اكتب رقمها بالتعليقات.
تابع تيربو عشان ما يفوتك الحل الجاي.

> 12 جملة في النسختين بنفس الترتيب والترقيم. نص التعليق 123 كلمة ← ≈ 60ث كلام (2.05 كلمة/ث) + الختام ≈ 62ث (ضمن 45–65 للحزمة).
> النطق: أسماء الإعدادات بالإنجليزي كما هي. الفرق الوحيد غير الأرقام: "&" في الكابشن (كما تظهر في ويندوز وDiscord) تنقرأ "and" (Privacy and security، Voice and Video). Discord وMicrosoft Store بالإنجليزي.

## الادعاءات والمراجع
> **المرجع الأساسي (ويندوز):** Microsoft Support **"Fix microphone problems"** — "Applies To Windows 11 Windows 10". فتحته بـ curl (HTTP 200) ونسخت الجمل حرفياً من قسم Windows 11.
> **المرجع الأساسي (Discord):** Discord Support **"Discord Voice and Video Troubleshooting Guide"** (مقال 360045138471). صفحة الـ HTML ترجّع 403 للأدوات الآلية (حماية)، ففتحت **نفس المقال من واجهة مركز المساعدة الرسمية على نفس الدومين** (رابط `.json` تحت) وHTTP 200، والنص منسوخ منه حرفياً (`updated_at` 2026-12-05).

| # | الادعاء (كما في الكابشن) | المصدر | الرابط | تاريخ الوصول / التسعير |
|---|---|---|---|---|
| 1 | "وخويك يقول: ما نسمعك؟" (المشكلة نفسها) — الخطوات 1 و3 من قسم **"Others can't hear me"** في نفس الصفحة | Microsoft Support — Fix microphone problems | https://support.microsoft.com/en-us/windows/hardware/drivers/fix-microphone-problems | 2026-12-05 |
| 2 | "الخطوة 1: لو سماعتك فيها زر Mute، تأكد إنه مو مفعّل.": "If your headset has a Mute button, make sure it isn't active." | Microsoft Support — Fix microphone problems | نفس الرابط | 2026-12-05 |
| 3 | "الخطوة 2: من Settings روح Privacy & security ثم Microphone، وفعّل Microphone access.": "Select Start > Settings > Privacy & security > Microphone and make sure Microphone access is turned on." | Microsoft Support — Fix microphone problems (+ تأكيد: Turn on app permissions for your microphone in Windows، Applies To Windows 10 Windows 11) | نفس الرابط · https://support.microsoft.com/en-us/windows/turn-on-app-permissions-for-your-microphone-in-windows-94991183-f69d-b4cf-4679-c98ca45f577a | 2026-12-05 |
| 4 | "وفي نفس الصفحة فعّل Let desktop apps access your microphone.": "To give access to desktop apps, make sure that Let desktop apps access your microphone is turned on." | Microsoft Support — Fix microphone problems | نفس الرابط | 2026-12-05 |
| 5 | "لأن Discord من موقعه، والألعاب اللي من برا Microsoft Store، يتحكم فيها هذا المفتاح.": (أ) Microsoft تعرّف desktop apps بأنها البرامج اللي من برا المتجر: "give access to non-Microsoft-Store desktop apps by ensuring that the switch beneath Allow desktop apps to access your microphone is set to On" (قسم Windows 10 في نفس الصفحة)، وفي Windows 11: "Desktop apps won't appear in this list. To give access to desktop apps, make sure that Let desktop apps access your microphone is turned on. You can't turn off microphone access for individual apps." · (ب) Discord نفسه يحيل لإعداد صلاحيات ويندوز: "Check your app permissions for Discord and make sure you have microphone and camera enabled permissions for Discord. Windows users: Windows App permissions guide"، ونسخته من الموقع: "Download a fresh copy from discord.com/download" | Microsoft Support + Discord Support | https://support.microsoft.com/en-us/windows/hardware/drivers/fix-microphone-problems · https://support.discord.com/hc/en-us/articles/360045138471-Discord-Voice-and-Video-Troubleshooting-Guide (النص من: https://support.discord.com/api/v2/help_center/en-us/articles/360045138471.json) | 2026-12-05 |
| 6 | "الخطوة 3: من Settings روح System ثم Sound، وتحت Input اختر المايك حقك.": "Make sure that your microphone or headset is the system default recording device. … Select Start > Settings > System > Sound. In Input, go to Choose a device for speaking or recording and select the device to use." | Microsoft Support — Fix microphone problems | https://support.microsoft.com/en-us/windows/hardware/drivers/fix-microphone-problems | 2026-12-05 |
| 7 | "الخطوة 4: في Discord افتح User Settings ثم Voice & Video، واختر المايك من Input Device.": "Open User Settings by pressing the cogwheel in the bottom left corner and select Voice & Video in the left sidebar." + (قسم Microphone Not Working) "Check your Discord input settings by going to User Settings > Voice & Video settings > Voice tab. Select your microphone from the Input Device dropdown menu." | Discord Support — Voice and Video Troubleshooting Guide | نفس روابط Discord في #5 | 2026-12-05 |
| 8 | "واضغط Let's Check عشان تتأكد إنه شغال.": "Use the Mic Test feature by pressing the Let's Check button to confirm your microphone works." | Discord Support | نفس روابط Discord في #5 | 2026-12-05 |
| 9 | "وتأكد إن Input Mode مو على Push to Talk بالغلط.": "Under the Voice tab, verify your Input Mode is set correctly (not accidentally on Push to Talk)." | Discord Support | نفس روابط Discord في #5 | 2026-12-05 |

**ما ذكرته عمداً / حذفته:**
- "غالباً مو المايك" (من زاوية المفكر): ما لقيت مصدر يقول إن السبب الأشيع إعداد. صارت "قبل لا تغيّر المايك، شيك على أربع أشياء" (وعد صادق: أربع خطوات وبس).
- **إعداد المايك داخل اللعبة نفسها:** يختلف من لعبة للعبة، وصفحة Epic Games (Fortnite) ترجّع 403 وما قدرت أفتحها، وما فيه مصدر رسمي من Steam (نتائج البحث منتديات ومواقع غير رسمية). فالألعاب داخلة في الفيديو من جهة إعدادات ويندوز بس (#5 و#6).
- Microphone test في Settings، وتحديث/إعادة تثبيت الدرايفر من Device Manager، وReset Voice and Video Settings في Discord، وصلاحيات المتصفح: موجودة في المصادر بس شلتها عشان الطول.

## كابشن المنشور
المايك ما يشتغل وقت القيم وخويك يقول ما نسمعك؟ قبل لا تغيّره: زر Mute بالسماعة ← Microphone access و Let desktop apps access your microphone ← المايك تحت Input في Sound ← Input Device و Push to Talk في Discord.
المصدر: Microsoft Support و Discord Support

## الهاشتاقات
#تيربو #مشاكل_الكمبيوتر #المايك #ديسكورد #قيمنق #PC #Discord #Windows11

## ملاحظات لصانع الفيديو
- `header.label` = "المشاكل وحلولها" · `header.dots` = 4 · `initial_state` = "problem" · `hook.title.main` = "ما يسمعونك !!وسط القيم؟!!" · **`camera.variant` = 3** (آخر troubleshooting: 12-04-02 = 2، 12-03-01 = 1، 12-01-02 = 0، 11-30-01 = 3 — الأقدم).
- **تنويع:** البطل هنا **أيقونة المايك** (عنصر مصمَّم بنفس قواعد الحزمة، جماد: كبسولة + حامل على شكل U، أحمر بخط مائل ← أخضر مع ✓) + شاشات ويندوز وDiscord **نص فقط**. سجّله في جدول المشاهد. لا تستخدم `temps_limit` ولا `bios_xmp` ولا `fan_curve` ولا `ping` ولا `startup` ولا E08.
- **ممنوع:** أي شخص أو رأس أو يد. السماعة (Headset) لو انرسمت تكون **موضوعة على المكتب أو على ستاند**، مو على رأس. فقاعة الشات بدون أفاتار ولا اسم مستخدم. Discord وMicrosoft وWindows **نص فقط بخط Inter بدون شعارات**، وما فيه رسم لأيقونة Discord. اللعبة مجرّدة بدون اسم لعبة.

| # | الجملة | العنصر المقترح |
|---|---|---|
| 1 | وسط القيم تتكلم، وخويك يقول: ما نسمعك؟ | E01 + الهوك الموصوف فوق: X01 `mode:"game"` + فقاعة "ما نسمعك؟" (نص) عند "نسمعك" + أيقونة المايك الحمراء بالخط المائل، Error 5 |
| 2 | قبل لا تغيّر المايك، شيك على أربع أشياء. | E15 (؟ فوق الكيس) ← `cam:"desk"`: أيقونة المايك تتكبر وجنبها 4 نقاط التقدم تنور حمراء بالترتيب |
| 3 | الخطوة 1: لو سماعتك فيها زر Mute، تأكد إنه مو مفعّل. | E03 `index:1` `title:"زر Mute"` + سماعة على ستاند فوق المكتب (عنصر مصمَّم) وعليها لمبة صغيرة حمراء "MUTE" تطفي عند "مفعّل" (`fix_at` = "مفعّل")؛ بديل أبسط: X01 `mode:"text"` `text:"Mute"` `color:"problem"` ثم `fix` |
| 4 | الخطوة 2: من Settings روح Privacy & security ثم Microphone، وفعّل Microphone access. | E03 `index:2` + X01 `settings_nav` `items:["Settings","Privacy & security","Microphone","Microphone access"]` `times` على كل كلمة |
| 5 | وفي نفس الصفحة فعّل Let desktop apps access your microphone. | X01 `spec_table` `rows:[["Microphone access","On","fix"],["Let desktop apps access your microphone","Off","problem"]]` ← السطر الثاني يقلب "On" أخضر عند "microphone" (`fix_at`) |
| 6 | لأن Discord من موقعه، والألعاب اللي من برا Microsoft Store، يتحكم فيها هذا المفتاح. | X01 `spec_table` `rows:[["Discord","desktop app"],["اللعبة","desktop app"]]` وسهم أزرق منهم للمفتاح (نبضة) — بدون شعارات |
| 7 | الخطوة 3: من Settings روح System ثم Sound، وتحت Input اختر المايك حقك. | E03 `index:3` + X01 `settings_nav` `items:["Settings","System","Sound","Input"]` ثم `input_menu` `items:["Headset Microphone","Webcam Microphone"]` `pick_at` = "حقك" (أسماء عامة بدون ماركات) |
| 8 | الخطوة 4: في Discord افتح User Settings ثم Voice & Video، واختر المايك من Input Device. | E03 `index:4` + X01 `settings_nav` `items:["User Settings","Voice & Video","Input Device"]` ثم `input_menu` `items:["Webcam Microphone","Headset Microphone"]` `pick_at` = "Device" |
| 9 | واضغط Let's Check عشان تتأكد إنه شغال. | X01 `mode:"text"` `text:"Let's Check"` + شريط مستوى صوت أزرق يتحرك (بدون أرقام) ← `fix_at` = "شغال": أيقونة المايك تقلب أخضر ✓ (Selection 12 forward + Item pick up 4) |
| 10 | وتأكد إن Input Mode مو على Push to Talk بالغلط. | X01 `spec_table` `rows:[["Input Mode","Push to Talk","problem"]]` — "Push to Talk" يومض أحمر ويتشطب عند "بالغلط" (لا تكتب اسم الخيار الثاني، ما هو في المصدر) |
| 11 | أي خطوة حلّتها معك؟ اكتب رقمها بالتعليقات. | E16 `title:"أي خطوة حلّتها؟"`, `desc:"اكتب رقمها بالتعليقات"` + نقاط التقدم الأربع خضراء في الهيدر |
| 12 | تابع تيربو عشان ما يفوتك الحل الجاي. | E17 الختام (تلقائي)، وآخر ثانية تذوب في فريم الهوك، Notification 2 |

- نصوص الواجهة بخط Inter كما هي: Mute، Settings، Privacy & security، Microphone، Microphone access، Let desktop apps access your microphone، System، Sound، Input، User Settings، Voice & Video، Input Device، Let's Check، Input Mode، Push to Talk.
- ما فيه أسعار ولا FPS ولا أرقام أداء.
- **الطول:** لو طلع أطول من 65ث: احذف الجملة 6 من النسختين (تبقى #4 لحالها صحيحة).

## التدقيق — جولة 1 — 2026-12-05 17:20
**النتيجة: معتمد**
| # | البند | الحالة | الملاحظة/التصحيح المطلوب (مع المصدر الصحيح) |
|---|---|---|---|
| 1 | مرجع لكل ادعاء (9 ادعاءات) | ✅ | كلها لها سطر في الجدول |
| 2 | فتح الروابط | ✅ | Microsoft "Fix microphone problems" (Applies To: Windows 11, Windows 10): Mute، Privacy & security > Microphone، Let desktop apps access your microphone، System > Sound > Input كلها حرفية، و"Desktop apps won't appear in this list" و"individual apps" في قسم Windows 11 و"non-Microsoft-Store desktop apps" في قسم Windows 10. صفحة App permissions تأكد المسار. Discord عبر واجهة `.json` الرسمية (updated_at 2026-12-05): Voice & Video، Input Device، Let's Check، Input Mode/Push to Talk، discord.com/download كلها مطابقة |
| 3 | الأسعار / المواصفات / الأداء | ✅ | لا يوجد |
| 4 | مسارات الإعدادات في Windows 11 | ✅ | مطابقة للمصدر حرفياً |
| 5 | التعليق ↔ الكابشن | ✅ | 12 جملة بالنسختين، نفس المعنى؛ الأرقام 1-4 = واحد/ثنين/ثلاث/أربع صح؛ & ← and مقبول |
| 6 | القواعد العامة والسياسة | ✅ | لا موسيقى، لا ذوات أرواح (فقاعة شات بدون أفاتار، سماعة على ستاند)، Discord/Microsoft نص فقط، لا خطوات خطيرة، الهوك صادق (4 فحوصات فعلاً) |
| 7 | التكرار | ✅ | I-005 فقط؛ ما فيه مايك/Discord سابق في published.md؛ تنويع الفئة سليم |

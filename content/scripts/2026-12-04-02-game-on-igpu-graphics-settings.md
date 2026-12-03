---
id: 2026-12-04-02
publish_date: 2026-12-04
slot: "17:36"
series: troubleshooting
topic: "اللعبة شغالة على الكرت المدمج بدل كرت الشاشة: اختيار كرت الشاشة لكل برنامج"
status: معتمد
version: 1
target_length_s: 60
researched_at: 2026-12-03
---
# اللعبة على **الكرت الغلط**؟

## الهوك
- **المرئي:** المشهد الواسع (E01) والإضاءة حمراء، والكاميرا على الشاشة (`cam:"monitor"`). على الشاشة لعبة مجرّدة (X01 `mode:"game"`، جبال وطريق بدون أرقام) تتقطّع (`glitch_at`)، وفي زاويتها ملصق أحمر "الكرت المدمج". داخل الكيس كرت الشاشة مطفي الإضاءة وفوقه "؟" حمراء (E15). الفريم الأول (للحلقة) = هذا المشهد مكتمل مع العنوان. المشكلة تنفهم بدون صوت: كرت الشاشة موجود، بس اللعبة على المدمج.
- **الكلام:** جهازك فيه كرت شاشة، بس اللعبة مو شغالة عليه؟
- **النص على الشاشة:** اللعبة على **!!الكرت الغلط؟!!** (4 كلمات، و"الكرت الغلط؟" بالأحمر)

## نص الكابشن
جهازك فيه كرت شاشة، بس اللعبة مو شغالة عليه؟
لو جهازك فيه أكثر من كرت، الويندوز يخليك تختار الكرت لكل لعبة.
الخطوة 1: تأكد أول من Task Manager.
عمود GPU engine، فعّله بكليك يمين على الأعمدة، يوريك اللعبة على أي GPU.
الخطوة 2: من Start افتح Settings، وروح System ثم Display ثم Graphics.
الخطوة 3: تحت Custom options for apps، اختر اللعبة واضغط Options.
ولو اللعبة مو في القائمة، أضفها من Add desktop app.
الخطوة 4: في Graphics preference اختر High performance، واضغط Save.
High performance يعني الكرت الأقوى، مثل كرت الشاشة المنفصل.
الخطوة 5: سكّر اللعبة وشغّلها من جديد.
وفي الجهاز المكتبي، كيبل الشاشة لازم يكون في كرت الشاشة، مو في الماذربورد.
جهازك لابتوب ولا مكتبي؟ اكتبها بالتعليقات.
تابع تيربو عشان ما يفوتك الحل الجاي.

## نص التعليق الصوتي
جهازك فيه كرت شاشة، بس اللعبة مو شغالة عليه؟
لو جهازك فيه أكثر من كرت، الويندوز يخليك تختار الكرت لكل لعبة.
الخطوة واحد: تأكد أول من Task Manager.
عمود GPU engine، فعّله بكليك يمين على الأعمدة، يوريك اللعبة على أي GPU.
الخطوة ثنين: من Start افتح Settings، وروح System ثم Display ثم Graphics.
الخطوة ثلاث: تحت Custom options for apps، اختر اللعبة واضغط Options.
ولو اللعبة مو في القائمة، أضفها من Add desktop app.
الخطوة أربع: في Graphics preference اختر High performance، واضغط Save.
High performance يعني الكرت الأقوى، مثل كرت الشاشة المنفصل.
الخطوة خمس: سكّر اللعبة وشغّلها من جديد.
وفي الجهاز المكتبي، كيبل الشاشة لازم يكون في كرت الشاشة، مو في الماذربورد.
جهازك لابتوب ولا مكتبي؟ اكتبها بالتعليقات.
تابع تيربو عشان ما يفوتك الحل الجاي.

> 13 جملة في النسختين بنفس الترتيب والترقيم. نص التعليق ≈ 120 كلمة ← ≈ 58ث كلام + الختام ≈ 60ث (ضمن 45–65).
> النطق: أسماء الإعدادات والأزرار بالإنجليزي كما هي (Task Manager، GPU engine، Start، Settings، System، Display، Graphics، Custom options for apps، Options، Add desktop app، Graphics preference، High performance، Save). GPU = جي بي يو بالإنجليزي.

## الادعاءات والمراجع
| # | الادعاء (كما في الكابشن) | المصدر | الرابط | تاريخ الوصول / التسعير |
|---|---|---|---|---|
| 1 | "لو جهازك فيه أكثر من كرت، الويندوز يخليك تختار الكرت لكل لعبة." | Microsoft Support — Optimizations for windowed games in Windows 11 (Applies To: Windows 11): "If your PC has more than one graphics processor (GPU), select one of the graphics performance setting to use for the app or game" | https://support.microsoft.com/en-us/topic/3f006843-2c7e-4ed0-9a5e-f9389e535952 | 2026-12-03 |
| 2 | "تأكد أول من Task Manager. عمود GPU engine، فعّله بكليك يمين على الأعمدة، يوريك اللعبة على أي GPU." | Microsoft DirectX Dev Blog — "GPUs in the Task Manager" (July 21, 2017): عمود الـ GPU لكل عملية، و"we added a second column, which indicates which GPU and Engine combination" النسبة تخصه، والكروت تتسمى "GPU 0"... · والعمود موجود في Task Manager الحالي: Windows IT Pro Blog (Microsoft Tech Community، Aug 19, 2026، وسم windows 11): "the GPU engine column lists GPU – Neural" (مثال "GPU 0 - Neural")، وطريقة إظهاره: "Right-click in the column area and select ... GPU engine" | https://devblogs.microsoft.com/directx/gpus-in-the-task-manager/ · https://techcommunity.microsoft.com/blog/windows-itpro-blog/task-manager-features-for-visibility-into-ai-workloads/4545150 | 2026-12-03 |
| 3 | "من Start افتح Settings، وروح System ثم Display ثم Graphics." | Microsoft Support (#1): "Select the Start button, then select Settings." + "In Settings, select System > Display > Graphics." | https://support.microsoft.com/en-us/topic/3f006843-2c7e-4ed0-9a5e-f9389e535952 | 2026-12-03 |
| 4 | "تحت Custom options for apps، اختر اللعبة واضغط Options." | Microsoft Support (#1): "Under Custom options for apps, select the app or game you want to change the graphics settings for, then select Options." | https://support.microsoft.com/en-us/topic/3f006843-2c7e-4ed0-9a5e-f9389e535952 | 2026-12-03 |
| 5 | "ولو اللعبة مو في القائمة، أضفها من Add desktop app." | Microsoft DirectX Dev Blog — "Navigating the redesigned graphics settings page" (Jan 19, 2023): "you can add it to the app list with the button 'Add desktop app' or 'Add Windows Store app'" (الـ desktop app تحدده من نافذة الملفات) · تأكيد من ASUS FAQ 1044213: "If the app isn't listed, click Browse" | https://devblogs.microsoft.com/directx/navigating-the-redesigned-graphics-settings-page · https://www.asus.com/global/support/FAQ/1044213/ | 2026-12-03 |
| 6 | "في Graphics preference اختر High performance، واضغط Save." | Microsoft Support (#1): "In Graphics preference … select one of the graphics performance setting: Let Windows decide (Power saving) · Power saving · High performance" + "Select Save." | https://support.microsoft.com/en-us/topic/3f006843-2c7e-4ed0-9a5e-f9389e535952 | 2026-12-03 |
| 7 | "High performance يعني الكرت الأقوى، مثل كرت الشاشة المنفصل." | Microsoft Learn — DXGI_GPU_PREFERENCE: "HIGH_PERFORMANCE: Preference for the highest performing GPU, such as a discrete graphics processor (dGPU) or external graphics processor (xGPU)." (و MINIMUM_POWER = "such as an integrated graphics processor, or iGPU") | https://learn.microsoft.com/en-us/windows/win32/api/dxgi1_6/ne-dxgi1_6-dxgi_gpu_preference | 2026-12-03 |
| 8 | "سكّر اللعبة وشغّلها من جديد." | Microsoft Support (#1)، آخر خطوة: "Restart your game or app." | https://support.microsoft.com/en-us/topic/3f006843-2c7e-4ed0-9a5e-f9389e535952 | 2026-12-03 |
| 9 | "وفي الجهاز المكتبي، كيبل الشاشة لازم يكون في كرت الشاشة، مو في الماذربورد." | NZXT — PC powers on but no display: "the display must be connected to the card, not to the motherboard's rear video ports." + "The motherboard's video output is driven by the CPU's integrated graphics" | https://nzxt.com/blogs/news/pc-powers-on-but-no-display | 2026-12-03 |

**ملاحظات البحث:**
- الخطوات 2–5 حرفياً من صفحة Microsoft Support (Windows 11)، وأسماء الأزرار كما تظهر فيها. صفحة ASUS (شركة لابتوبات) تأكد نفس المسار (Custom options for apps ← Options ← Save).
- **حذفت (بدون مصدر أو برا النطاق):** إعداد كرت الشاشة من لوحة تحكم الشركة المصنّعة (يختلف من شركة لشركة) · إن بعض الألعاب تتجاهل إعداد الويندوز (من موقع غير رسمي) · ربط رقم GPU 0/1 باسم الكرت في تبويب Performance (ما تأكدت من الصياغة في المصدر) · أي أرقام FPS · خيار "Specific GPU" (ما هو في صفحة Microsoft Support).
- تنبيه الكيبل انذكر في فيديو 2026-11-16-03 (الشاشة السوداء)، وهنا جملة وحدة كتنبيه بس، والفكرة الأساسية مختلفة (إعداد لكل برنامج).

## كابشن المنشور
كرت الشاشة موجود بس اللعبة شغالة على المدمج؟ تأكد من Task Manager، وبعدها: Settings ← System ← Display ← Graphics ← اختر اللعبة ← Options ← High performance ← Save، وأعد تشغيل اللعبة. (الخطوات من Microsoft Support)

## الهاشتاقات
#تيربو #مشاكل_الكمبيوتر #كرت_الشاشة #ويندوز11 #قيمنق #PC #Windows11 #GPU

## ملاحظات لصانع الفيديو
- `header.label` = "المشاكل وحلولها" · `header.dots` = 5 · `initial_state` = "problem" · `hook.title.main` = "اللعبة على !!الكرت الغلط؟!!" · **`camera.variant` = 2** (آخر troubleshooting: 12-03-01 = 1، 12-01-02 = 0، 11-30-01 = 3).
- **تنويع:** البطل هنا **شاشات Windows** (Task Manager وصفحة Graphics) + كرت الشاشة داخل الكيس. لا تستخدم `temps_limit` ولا `bios_xmp` ولا `fan_curve` ولا `ping` ولا `startup`.
- **اللعبة مجرّدة:** `mode:"game"` (جبال، طريق، تصويب، HUD بدون أرقام) — **بدون أي شخصية ولا غلاف لعبة حقيقية ولا اسم لعبة**. أسماء الكروت عامة نص فقط: "الكرت المدمج" و"كرت الشاشة" (أو "GPU 0" و"GPU 1") — بدون أسماء موديلات ولا شعارات NVIDIA/AMD/Intel ولا شعار Windows. المؤشر سهم عادي (مو كف).

| # | الجملة | العنصر المقترح |
|---|---|---|
| 1 | جهازك فيه كرت شاشة، بس اللعبة مو شغالة عليه؟ | E01 + الهوك الموصوف فوق: X01 `mode:"game"` `glitch_at` على "مو"، ملصق "الكرت المدمج" أحمر، E15 "؟" فوق الكيس، Error 5 |
| 2 | لو جهازك فيه أكثر من كرت، الويندوز يخليك تختار الكرت لكل لعبة. | `cam:"case"` + `ram_tag:"كرتين"` (problem)، ثم X01 `spec_table` rows `[["GPU 0","الكرت المدمج"],["GPU 1","كرت الشاشة"]]` |
| 3 | الخطوة 1: تأكد أول من Task Manager. | E03 `index:1` `title:"تأكد أول"` `desc:"Task Manager"` |
| 4 | عمود GPU engine، فعّله بكليك يمين على الأعمدة، يوريك اللعبة على أي GPU. | X01 `spec_table` بشكل Task Manager: عنوان "Task Manager · GPU engine"، rows `[["اللعبة","GPU 0 - 3D","problem"]]` — السطر ينبض أحمر مع "أي GPU" |
| 5 | الخطوة 2: من Start افتح Settings، وروح System ثم Display ثم Graphics. | E03 `index:2` + X01 `settings_nav` `items:["Start","Settings","System","Display","Graphics"]` `times` على كل كلمة |
| 6 | الخطوة 3: تحت Custom options for apps، اختر اللعبة واضغط Options. | E03 `index:3` + X01 `settings_nav` `items:["Custom options for apps","اللعبة","Options"]` `times` على "Custom" و"اللعبة" و"Options" |
| 7 | ولو اللعبة مو في القائمة، أضفها من Add desktop app. | X01 `input_menu` `items:["Add desktop app","Add Microsoft Store app"]` `pick_at` = "Add" |
| 8 | الخطوة 4: في Graphics preference اختر High performance، واضغط Save. | E03 `index:4` `fix_at` = "Save" + X01 `input_menu` `items:["Let Windows decide (Power saving)","Power saving","High performance"]` `pick_at` = "High" (التحديد يقلب أخضر) |
| 9 | High performance يعني الكرت الأقوى، مثل كرت الشاشة المنفصل. | `cam:"case"`: كرت الشاشة داخل الكيس يتوهج أخضر (`ram_tag:"High performance"` فوقه، `ram_tag_color:"fix"`) |
| 10 | الخطوة 5: سكّر اللعبة وشغّلها من جديد. | E03 `index:5` `fix_at` = "جديد" + X01 `mode:"game"` سلس بدون تقطيع، `state:"fix"`، ثم `spec_table` `[["اللعبة","GPU 1 - 3D","fix"]]` ✓ (Selection 12 forward + Item pick up 4) |
| 11 | وفي الجهاز المكتبي، كيبل الشاشة لازم يكون في كرت الشاشة، مو في الماذربورد. | E08 `from:"mobo_hdmi"` `to:"gpu_out"` `plug_at` على "كرت" |
| 12 | جهازك لابتوب ولا مكتبي؟ اكتبها بالتعليقات. | E16 `title:"لابتوب ولا مكتبي؟"`, `desc:"اكتبها بالتعليقات"` |
| 13 | تابع تيربو عشان ما يفوتك الحل الجاي. | E17 الختام (تلقائي) وآخر ثانية تذوب في فريم الهوك، Notification 2 |

- نصوص الواجهة بخط Inter: Task Manager، GPU engine، GPU 0 - 3D، GPU 1 - 3D، Start، Settings، System، Display، Graphics، Custom options for apps، Options، Add desktop app، Graphics preference، Let Windows decide (Power saving)، Power saving، High performance، Save.
- ما فيه أسعار ولا FPS ولا أرقام أداء (العداد في الهوك **بدون رقم**).
- **الطول:** لو طلع أطول من 65ث: احذف الجملة 7 (Add desktop app) من النسختين.

## التدقيق — جولة 1 — 2026-12-03 17:30
**النتيجة: مرفوض**
| # | البند | الحالة | الملاحظة/التصحيح المطلوب (مع المصدر الصحيح) |
|---|---|---|---|
| 1 | الخطوات 2–5 (Start ← Settings ← System ← Display ← Graphics ← Custom options for apps ← Options ← Graphics preference ← High performance ← Save ← Restart) | ✅ | فتحت Microsoft Support 3f006843: مطابقة حرفياً (وفيها "If your PC has more than one GPU") |
| 2 | جملة 4: "عمود GPU engine يوريك اللعبة على أي GPU" (ادعاء #2) | ❌ | العمود مو ظاهر دايماً. مصدر 2017 يقول ظاهر افتراضياً في Processes (Windows 10)، بس مصدر Microsoft الأحدث المذكور بالمرجع نفسه (Windows IT Pro Blog، 19 أغسطس 2026) يقول لازم: "Right-click in the column area and select ... GPU engine". المشاهد على ويندوز 11 ممكن ما يلقى العمود. **التصحيح:** عدّل الجملة 4 في الكابشن والتعليق وجدول المشاهد إلى مثل: "عمود GPU engine، فعّله بكليك يمين على الأعمدة، يوريك اللعبة على أي GPU." (التعليق: "عمود GPU engine، فعّله بكليك يمين على الأعمدة، يوريك اللعبة على أي GPU.") وأضف للمرجع #2 اقتباس الـ Tech Community المؤيد، وزد عدد الكلمات ~6 (يبقى ضمن 45–65ث) |
| 3 | Add desktop app (#5) | ✅ | DirectX Dev Blog (19/1/2023): "'Add desktop app' or 'Add Windows Store app'"؛ ASUS FAQ 1044213 يؤكد Browse. (ملاحظة: Microsoft Support ما يذكره، والمصدر 2023 بس مقبول) |
| 4 | High performance = الكرت الأقوى مثل المنفصل (#7) | ✅ | Microsoft Learn DXGI_GPU_PREFERENCE: "highest performing GPU, such as a discrete graphics processor (dGPU)". (مصدر API رسمي، مقبول) |
| 5 | كيبل الشاشة في كرت الشاشة (#9) | ✅ | NZXT: "the display must be connected to the card, not to the motherboard's rear video ports" |
| 6 | التعليق ↔ الكابشن | ✅ | 13 جملة بنفس الترتيب والمعنى؛ الأرقام واحد/ثنين/ثلاث/أربع/خمس والأزرار بالإنجليزي صحيحة؛ ≈118 كلمة ≈ 57–60ث |
| 7 | السياسة (لا ذوات أرواح/شعارات/موسيقى، قالب، هوك صادق) | ✅ | مشاهد جماد (لعبة مجرّدة، كيس، شاشات)، المؤشر سهم، بدون شعارات؛ troubleshooting مناسب؛ الهوك يتحقق |
| 8 | التكرار | ✅ | مختلف عن 11-16 (الكيبل) وغيره |
| 9 | أسعار/أرقام أداء/اختصارات | ✅ | ما فيه |

**التصحيح المطلوب (واحد):** الجملة 4 تضيف طريقة إظهار عمود GPU engine (كليك يمين على رأس الأعمدة) في الكابشن + التعليق + جدول المشاهد (صف 4)، وتحديث المرجع #2. بعدها جولة 2 على هذي الجملة فقط.

## التدقيق — جولة 2 — 2026-12-03 17:45
**النتيجة: معتمد**
| # | البند | الحالة | الملاحظة/التصحيح المطلوب (مع المصدر الصحيح) |
|---|---|---|---|
| 1 | الجملة 4 (إظهار عمود GPU engine بكليك يمين) | ✅ | مطابقة لـ Microsoft Tech Community (19/8/2026): "Right-click ... in the column area and select ... GPU engine"؛ المرجع #2 تحدّث بالاقتباس |
| 2 | التعليق ↔ الكابشن | ✅ | الجملة 4 متطابقة حرفياً في النسختين وجدول المشاهد (صف 4)؛ ما زالت 13 جملة بنفس الترتيب |
| 3 | الطول | ✅ | ≈ 124 كلمة ≈ 59–60ث (ضمن 45–65) |

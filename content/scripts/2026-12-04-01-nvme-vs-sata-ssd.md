---
id: 2026-12-04-01
publish_date: 2026-12-04
slot: "08:01"
series: tech-news
topic: "وش الفرق بين SSD NVMe و SSD SATA وأي واحد يناسبك"
status: معتمد
version: 1
target_length_s: 44
researched_at: 2026-12-03
---
# M.2 مو دايماً **NVMe**

## الهوك
- **المرئي:** كرت E01 على خلفية عالم الهوية الفاتحة، ظاهر كامل من أول فريم (قاعدة الحلقة)، بدون أي عنصر. كل كلمة تنط لما تنقال، و**NVMe** بلون الأكسنت. بعده مباشرة (الجواب) قطعة M.2 (`hero: "ssd"`) تدخل بـ punch-in وعليها ختم "SATA".
- **الكلام:** M.2 مو دايماً NVMe.
- **النص على الشاشة:** M.2 مو دايماً **NVMe** (4 كلمات)

## نص الكابشن
M.2 مو دايماً NVMe.
بعضها SATA، وممكن تكون أبطأ بأضعاف.
وليش أبطأ؟
لأن لكل نوع سقف: SATA، أو PCIe.
عند Samsung مثلاً: قراءة SATA بـ 560، و NVMe لين 7,450MB/s.
الأول: SATA بمقاس 2.5 إنش.
الثاني: M.2 SATA، بسقف SATA.
الثالث: M.2 NVMe، الأسرع.
قبل تشتري، شيّك دليل البوردة: بعض منافذ M.2 ما تقرأ SATA.
جهازك NVMe ولا SATA؟ اكتبها بالتعليقات.
سقف SATA: حوالي 600MB/s، حسب SATA-IO.
تابع تيربو للجاي.

## نص التعليق الصوتي
M dot two مو دايماً NVMe.
بعضها SATA، وممكن تكون أبطأ بأضعاف.
وليش أبطأ؟
لأن لكل نوع سقف: SATA، أو PCI express.
عند Samsung مثلاً: قراءة SATA بخمس مية وستين، و NVMe لين سبعة آلاف وأربع مية وخمسين ميقا بالثانية.
الأول: SATA بمقاس ثنين ونص إنش.
الثاني: M dot two SATA، بسقف SATA.
الثالث: M dot two NVMe، الأسرع.
قبل تشتري، شيّك دليل البوردة: بعض منافذ M dot two ما تقرأ SATA.
جهازك NVMe ولا SATA؟ اكتبها بالتعليقات.
سقف SATA: حوالي ست مية ميقا بالثانية، حسب SATA IO.
تابع تيربو للجاي.

> 12 جملة في النسختين بنفس الترتيب والترقيم. نص التعليق ≈ 91 كلمة (M dot two = 3 كلمات، والواو المنفصلة كلمة) ← ≈ 43ث على 2.1 كلمة/ث + وقفة الجسر 0.35ث + الحلقة 0.85ث ≈ 44ث (ضمن 30–45).
> النطق: M.2 = **M dot two** · PCIe = PCI express · MB/s = ميقا بالثانية · 2.5 = ثنين ونص · SATA-IO = SATA IO · 7,450 = سبعة آلاف وأربع مية وخمسين.
> **شرح سريع مو خبر:** بنية القالب (هوك ← جواب ← جسر ← مخطط ← تكبير ← 3 أمثلة ← CTA ← ختام برقم)، بدون قواعد الخبر الزمنية.

## الادعاءات والمراجع
| # | الادعاء (كما في الكابشن) | المصدر | الرابط | تاريخ الوصول / التسعير |
|---|---|---|---|---|
| 1 | M.2 مو دايماً NVMe. / بعضها SATA | ASUS FAQ "[Motherboard] Troubleshooting - Cannot find the hard disk drive or SSD(M.2) after motherboard powers on": "M.2_1 port can support SATA mode and PCIE mode" + "if you connect SATA mode M.2 SSD to M.2_2 port, the computer can't recognize" (يعني فيه أقراص M.2 تشتغل SATA) · ومثال NVMe: Samsung 990 PRO: Form factor "M.2 (2280)"، Interface "PCIe Gen 4.0 x4, NVMe 2.0" | https://www.asus.com/global/support/faq/1044083/ · https://www.samsung.com/uk/business/memory-storage/nvme-ssd/990-pro-1tb-nvme-pcie-gen-4-mz-v9p1t0bw/ | 2026-12-03 |
| 2 | وممكن تكون أبطأ بأضعاف | السقف النظري لـ SATA 6Gb/s "~600 MB/s" (SATA-IO، #7) مقابل "PCIe 4.0's best theoretical sequential read is 8000 MB/s" (Samsung، صفحة 990 PRO) ≈ 13 ضعف · ومثال منتجين من نفس الشركة: 560 مقابل 7,450MB/s (#4) ≈ 13 ضعف. **"ممكن" مقصودة:** الفرق الفعلي يختلف من قرص NVMe لثاني | https://sata-io.org/sites/default/files/documents/SATA-6Gbs-Fast-Just-Got-Faster_1.pdf · https://www.samsung.com/uk/business/memory-storage/nvme-ssd/990-pro-1tb-nvme-pcie-gen-4-mz-v9p1t0bw/ | 2026-12-03 |
| 3 | لأن لكل نوع سقف: SATA، أو PCIe. | SATA-IO: "theoretical maximum throughput of ~600 MB/s offered by SATA 6Gb/s" · Samsung (990 PRO): Interface "PCIe Gen 4.0 x4, NVMe 2.0" + "PCIe 4.0's best theoretical sequential read is 8000 MB/s" | https://sata-io.org/sites/default/files/documents/SATA-6Gbs-Fast-Just-Got-Faster_1.pdf · https://www.samsung.com/uk/business/memory-storage/nvme-ssd/990-pro-1tb-nvme-pcie-gen-4-mz-v9p1t0bw/ | 2026-12-03 |
| 4 | عند Samsung مثلاً: قراءة SATA بـ 560، و NVMe لين 7,450MB/s. | **870 EVO (SATA):** Samsung Data Sheet Rev1.1: "Interface: SATA 6 Gb/s"، "Form Factor: 2.5 inch"، "Sequential Read: 560 MB/s" (استخرجت نص الـ PDF بنفسي) · **990 PRO (NVMe):** صفحة Samsung: "Sequential read: Up to 7,450 MB/s" ("Performance may vary based on system hardware & configuration") | https://download.semiconductor.samsung.com/resources/data-sheet/Samsung_SSD_870_EVO_Data_Sheet_Rev1.1_230509_10129500053000.pdf · https://www.samsung.com/uk/business/memory-storage/nvme-ssd/990-pro-1tb-nvme-pcie-gen-4-mz-v9p1t0bw/ | 2026-12-03 |
| 5 | الأول: SATA بمقاس 2.5 إنش. | Samsung 870 EVO Data Sheet: "Form Factor 2.5 inch" + "SATA 6 Gb/s Interface" | https://download.semiconductor.samsung.com/resources/data-sheet/Samsung_SSD_870_EVO_Data_Sheet_Rev1.1_230509_10129500053000.pdf | 2026-12-03 |
| 6 | الثاني: M.2 SATA، بسقف SATA. | ASUS FAQ (#1): "SATA mode M.2 SSD" · والسقف من SATA-IO (#3): السرعة القصوى النظرية لـ SATA 6Gb/s "~600 MB/s" | https://www.asus.com/global/support/faq/1044083/ · https://sata-io.org/sites/default/files/documents/SATA-6Gbs-Fast-Just-Got-Faster_1.pdf | 2026-12-03 |
| 7 | الثالث: M.2 NVMe، الأسرع. | Samsung 990 PRO: "M.2 (2280)"، "PCIe Gen 4.0 x4, NVMe 2.0"، لين 7,450MB/s (أعلى من سقف SATA النظري ~600MB/s) · ASUS FAQ: كل منفذ M.2 له أوضاع يدعمها ("M.2_1 port can support SATA mode and PCIE mode"، و"M.2_2 port can only support PCIE mode") | https://www.samsung.com/uk/business/memory-storage/nvme-ssd/990-pro-1tb-nvme-pcie-gen-4-mz-v9p1t0bw/ · https://www.asus.com/global/support/faq/1044083/ | 2026-12-03 |
| 8 | قبل تشتري، شيّك دليل البوردة: بعض منافذ M.2 ما تقرأ SATA. | ASUS FAQ: "Please check user manual on ASUS Official Website." + "M.2_2 port can only support PCIE mode and can't support SATA mode" + "if you connect SATA mode M.2 SSD to M.2_2 port, the computer can't recognize." | https://www.asus.com/global/support/faq/1044083/ | 2026-12-03 |
| 9 | سقف SATA: حوالي 600MB/s، حسب SATA-IO. | SATA-IO whitepaper "Fast Just Got Faster: SATA 6Gb/s" (www.sata-io.org): "the theoretical maximum throughput of ~600 MB/s offered by SATA 6Gb/s" (حمّلت الـ PDF واستخرجت النص بنفسي) | https://sata-io.org/sites/default/files/documents/SATA-6Gbs-Fast-Just-Got-Faster_1.pdf | 2026-12-03 |

**ملاحظات البحث:**
- السرعات كلها **قراءة متتابعة** (Sequential Read) من الشركة المصنّعة، و"لين" لأن Samsung تكتب "Up to" للـ 990 PRO. ما فيه أسعار في السكربت (ما يحتاج تاريخ تسعير).
- **حذفت (ما لقيت مصدر فتحته بنفسي):** إن قرص NVMe ما يشتغل في منفذ M.2 يدعم SATA بس (Kingston تقوله حسب نتيجة البحث، بس صفحتها رجّعت 403) · فرق المفاتيح B+M و M (نفس السبب) · إن الفرق ما يبان في تحميل الألعاب للمستخدم العادي (يحتاج اختبار منشور) · مقارنة مع الهارديسك · أي سعر.
- ASUS مثال لبوردة وحدة (M.2_1 / M.2_2)، والسكربت يقول "بعض المنافذ" مو كلها.

## كابشن المنشور
M.2 مو دايماً NVMe: فيه أقراص M.2 تشتغل SATA، وسقف SATA النظري حوالي 600MB/s.
قبل تشتري، شيّك دليل البوردة: وش يدعم كل منفذ M.2.
المصدر: SATA-IO وSamsung وASUS

## الهاشتاقات
#تيربو #SSD #NVMe #كمبيوتر #PC #تجميعة #قيمنق #تقنية

## ملاحظات لصانع الفيديو
- **المسودة:** `hero: "ssd"` · `keywords: ["NVMe"]` (الأرقام تتلوّن تلقائياً). **بدون شعار Samsung ولا SATA-IO ولا ASUS** — الأسماء نص فقط، والقطع مرسومة بدون ملصقات شركات.
- **البنية:** هوك ← جواب ← وميض ← جسر ← مخطط ← تكبير ← وميض ← 3 أمثلة على الرف ← دليل البوردة ← CTA ← ختام ← حلقة. (شرح سريع، بدون E08/E11/E12.)

| # | الجملة (الكابشن) | العنصر | التفاصيل |
|---|---|---|---|
| 1 | M.2 مو دايماً NVMe. | **E01** | `text: "M.2 مو دايماً"`، `big: "**NVMe**"` (`big_at` على "NVMe"). بدون عنصر، ظاهر كامل من أول فريم |
| 2 | بعضها SATA، وممكن تكون أبطأ بأضعاف. | **E02** ← **E03** في آخرها | `hero: "ssd"`، `tag: "M.2"`، `stamp: "SATA"` على "SATA"، `sub: "أبطأ بأضعاف"` على "أبطأ". الجواب يخلص قبل الثانية 5 تقريباً |
| 3 | وليش أبطأ؟ | **E04** | `text: "وليش أبطأ؟"` — الوقفة الوحيدة (~0.35ث) بعده |
| 4 | لأن لكل نوع سقف: SATA، أو PCIe. | **E09** | `center: "سقف السرعة"`، `sub: "لكل نوع"`، `slots_at` على "سقف"، `factors`: `{icon: "ssd", text: "SATA"}` على "SATA" · `{icon: "speed", text: "PCIe"}` على "PCIe" (عاملين) |
| 5 | عند Samsung مثلاً: قراءة SATA بـ 560، و NVMe لين 7,450MB/s. | **E10** ← **E03** في آخرها | `focus: 1`، `mode: "bars"`: `{label: "870 EVO · SATA", value: 560, text: "560MB/s"}` · `{label: "990 PRO · NVMe", value: 7450, text: "7,450MB/s", accent: true}`. عنوان صغير "قراءة متتابعة · حسب Samsung". **مو approx** (أرقام الشركة الرسمية) |
| 6 | (أول الجملة) الأول: | **E05** | `plate: "أنواع SSD"`، `slots`: `{icon: "ssd", label: "SATA 2.5"}` · `{icon: "ssd", label: "M.2 SATA"}` · `{icon: "ssd", label: "M.2 NVMe", light: true}` (بدون أماكن منقّطة — الثلاثة مؤكدة) |
| 6 | الأول: SATA بمقاس 2.5 إنش. | **E06** slot 0 | `enter: "zoom"`، `name: "SATA 2.5\""`، `badges`: `{icon: "ssd", text: "2.5 إنش"}` · `{icon: "speed", text: "سقف SATA"}` |
| 7 | الثاني: M.2 SATA، بسقف SATA. | **E06** slot 1 | `enter: "pan"`، `name: "M.2 SATA"`، `badges`: `{icon: "motherboard", text: "منفذ M.2"}` · `{icon: "speed", text: "سقف SATA"}` على "بسقف" |
| 8 | الثالث: M.2 NVMe، الأسرع. | **E06** slot 2 | `enter: "whip"`، `name: "**M.2 NVMe**"`، `badges`: `{icon: "bolt", text: "PCIe"}` · `{icon: "check", text: "الأسرع"}` على "الأسرع" |
| 9 | قبل تشتري، شيّك دليل البوردة: بعض منافذ M.2 ما تقرأ SATA. | **X01** (هوية) | `hero: "motherboard"`، `name: "دليل البوردة"`، `badges`: `{icon: "doc", text: "منفذ M.2"}` على "دليل" · `{icon: "x", text: "ما يقرأ SATA"}` على "تقرأ"، `corner_icon: "doc"`. سجّله في جدول المشاهد |
| 10 | جهازك NVMe ولا SATA؟ اكتبها بالتعليقات. | **E13** | `top: "اكتب بالتعليقات"`، `words: ["NVMe", "SATA"]`، `or: "ولا"` — كلمة الـ CTA |
| 11 | سقف SATA: حوالي 600MB/s، حسب SATA-IO. | **E14** | `top: "سقف SATA"`، `big: "**~600MB/s**"`، `bottom: "حسب SATA-IO"`، `hero: "ssd"` يرجع بانزلاق |
| 12 | تابع تيربو للجاي. | (E14 مستمر) + **E15** | الشعار الصغير تلقائي، والحلقة تذوب في فريم الهوك |

- **الأرقام في البطاقات:** 560MB/s (870 EVO، قراءة) · 7,450MB/s (990 PRO، قراءة، "لين") · ~600MB/s (سقف SATA النظري). ما فيه أسعار ولا FPS (`approx` ما ينطبق).
- **الوميض المعكوس مرتين بس:** آخر الجواب (قبل الجسر) وآخر التكبير (قبل الرف).
- **الصوت:** "M.2" بالتعليق = "M dot two". لو Whisper كتبها "M.2" أو "M 2" فهي نفس الكلمة (أضف مرادف لو نزل التطابق).
- **بدون ذوات أرواح:** قطع SSD وبوردة وأيقونات جماد فقط.
- **الطول:** لو طلع فوق 45ث: احذف الجملة 7 (الثاني) من النسختين وخلّ الرف بمثالين (`slots` ×2).

## التدقيق — جولة 1 — 2026-12-03 17:30
**النتيجة: معتمد**
| # | البند | الحالة | الملاحظة/التصحيح المطلوب (مع المصدر الصحيح) |
|---|---|---|---|
| 1 | مرجع لكل ادعاء + فتح الروابط | ✅ | فتحت ASUS FAQ 1044083 (M.2_1 يدعم SATA وPCIE، M.2_2 PCIE فقط، "check user manual")، صفحة Samsung 990 PRO (M.2 2280، PCIe Gen 4.0 x4 NVMe 2.0، up to 7,450 MB/s، 8000 نظري)، وحمّلت PDF الـ SATA-IO ("~600 MB/s") وData Sheet الـ 870 EVO (SATA 6Gb/s، 2.5 inch، 560 MB/s) واستخرجت النص. كلها مطابقة |
| 2 | الأرقام (560 / 7,450 / ~600 / "أضعاف") | ✅ | 7,450/560 ≈ 13 ضعف، "ممكن" مناسبة |
| 3 | الاختصارات/الأسعار | ✅ | ما فيه (لا أسعار، لا اختصارات) |
| 4 | التعليق ↔ الكابشن | ✅ | 12 جملة بنفس الترتيب والمعنى؛ التحويلات صحيحة (560 = خمس مية وستين، 7,450 = سبعة آلاف وأربع مية وخمسين، 2.5 = ثنين ونص، 600 = ست مية، M dot two) |
| 5 | السياسة (لا موسيقى/ذوات أرواح/شعارات، هوك صادق، قالب) | ✅ | قطع جماد فقط؛ "شرح سريع" ضمن tech-news حسب `brand/series.md` و`policy.md §٣`؛ الهوك يتحقق في الفيديو |
| 6 | التكرار | ✅ | مو منشور قبل (`published.md` + سكربتات سابقة)؛ SSD الجديد ما يطلع (12-01-02) موضوع مختلف |
| 7 | قواعد الأخبار 10–15 | ✅ (لا تنطبق) | الفيديو شرح سريع مو خبر، والسكربت يوضحه؛ كل حقيقة بمصدر رسمي |

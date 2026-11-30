---
id: 2026-12-01-02
publish_date: 2026-12-01
slot: "17:12"
series: troubleshooting
topic: "الـ SSD الجديد ما يطلع في الويندوز"
status: معتمد
version: 1
target_length_s: 62
researched_at: 2026-11-30
---
# **SSD** جديد وما طلع؟

## الهوك
- **المرئي:** المشهد الواسع (E01) والإضاءة حمراء، والكاميرا قريبة من الكيس (`cam:"case"`) وداخل الكيس قطعة SSD جديدة بإطار أحمر نابض. على الشاشة نافذة "This PC" فيها قرص واحد "C:" وجنبه **مكان قرص فاضي بإطار أحمر متقطع وعلامة "؟"** (E02 بنفس الشكل). الفريم الأول (للحلقة) = هذا المشهد مكتمل مع العنوان. المشكلة تنفهم بدون صوت: قرص منركّب بس الويندوز ما يعرضه.
- **الكلام:** ركّبت SSD جديد والويندوز ما يشوفه؟
- **النص على الشاشة:** **SSD** جديد وما **!!طلع؟!!** (4 كلمات، و"طلع؟" بالأحمر)

## نص الكابشن
ركّبت SSD جديد والويندوز ما يشوفه؟
القرص الجديد ما يطلع في File Explorer إلا بعد ما تهيّئه.
الخطوة 1: كليك يمين على زر Start، واختر Disk Management.
الخطوة 2: دوّر على القرص المكتوب عليه Not Initialized.
ولو مكتوب عليه Offline، كليك يمين واختر Online.
الخطوة 3: كليك يمين على القرص، واختر Initialize Disk.
وخلّ نوع التقسيم على GPT، هو الافتراضي.
الخطوة 4: كليك يمين على المساحة Unallocated، واختر New Simple Volume.
وكمّل: المساحة كاملة، وحرف للقرص، و NTFS، ثم Finish.
وكذا يصير جاهز تحفظ عليه ملفاتك.
انتبه: التهيئة تمسح كل شي في القرص، فلو فيه ملفات انسخها قبل.
وما طلع أصلاً في Disk Management؟ طفّ الجهاز، وتأكد إن القرص راكب صح.
كم SSD في جهازك؟ اكتبها بالتعليقات.
تابع تيربو عشان ما يفوتك الحل الجاي.

## نص التعليق الصوتي
ركّبت SSD جديد والويندوز ما يشوفه؟
القرص الجديد ما يطلع في File Explorer إلا بعد ما تهيّئه.
الخطوة واحد: كليك يمين على زر Start، واختر Disk Management.
الخطوة ثنين: دوّر على القرص المكتوب عليه Not Initialized.
ولو مكتوب عليه Offline، كليك يمين واختر Online.
الخطوة ثلاث: كليك يمين على القرص، واختر Initialize Disk.
وخلّ نوع التقسيم على GPT، هو الافتراضي.
الخطوة أربع: كليك يمين على المساحة Unallocated، واختر New Simple Volume.
وكمّل: المساحة كاملة، وحرف للقرص، و NTFS، ثم Finish.
وكذا يصير جاهز تحفظ عليه ملفاتك.
انتبه: التهيئة تمسح كل شي في القرص، فلو فيه ملفات انسخها قبل.
وما طلع أصلاً في Disk Management؟ طفّ الجهاز، وتأكد إن القرص راكب صح.
كم SSD في جهازك؟ اكتبها بالتعليقات.
تابع تيربو عشان ما يفوتك الحل الجاي.

## الادعاءات والمراجع
| # | الادعاء (كما في الكابشن) | المصدر | الرابط | تاريخ الوصول / التسعير |
|---|---|---|---|---|
| 1 | "القرص الجديد ما يطلع في File Explorer إلا بعد ما تهيّئه." | Microsoft Learn — Initialize New Disks (محدّث 2026-02-16): "When you add a new disk to your computer, the disk isn't immediately available in Windows File Explorer. First, you need to initialize the disk so it's ready for use by Windows. You might also need to assign a drive letter to the disk." | https://learn.microsoft.com/en-us/windows-server/storage/disk-management/initialize-new-disks | 2026-11-30 |
| 2 | "كليك يمين على زر Start، واختر Disk Management." (Windows 11) | Microsoft Support — Disk Management in Windows ("Applies To Windows 11 Windows 10"): "Right‑click (or long‑press) the Start button, then select Disk Management." | https://support.microsoft.com/en-us/help/4027721/windows-10-help-in-disk-management | 2026-11-30 |
| 3 | "دوّر على القرص المكتوب عليه Not Initialized." | Microsoft Learn — Troubleshoot Disk Management، "Disks that are missing or not initialized" (Applies to: … Windows 10، محدّث 2026-02-18): "If you don't see the disk in File Explorer and it's listed in Disk Management as Not Initialized … the disk was never initialized and formatted" + "If the drive is new and just needs to be initialized, the solution is to initialize the disk." | https://learn.microsoft.com/en-us/troubleshoot/windows-server/backup-and-storage/troubleshoot-disk-management | 2026-11-30 |
| 4 | "ولو مكتوب عليه Offline، كليك يمين واختر Online." | Initialize New Disks (#1)، الخطوة 3: "In Disk Management, locate the disk to initialize. If the disk is Offline, right-click the disk and select Online." (ونفسها في Troubleshoot #3) | https://learn.microsoft.com/en-us/windows-server/storage/disk-management/initialize-new-disks | 2026-11-30 |
| 5 | "كليك يمين على القرص، واختر Initialize Disk." | Initialize New Disks (#1)، الخطوة 4: "Right-click the disk and select Initialize Disk" | https://learn.microsoft.com/en-us/windows-server/storage/disk-management/initialize-new-disks | 2026-11-30 |
| 6 | "وخلّ نوع التقسيم على GPT، هو الافتراضي." | Initialize New Disks (#1): "The default partition style is GUID Partition Table (GPT)." + "Most computers use the GPT disk type for hard drives and solid-state drives (SSDs)." | https://learn.microsoft.com/en-us/windows-server/storage/disk-management/initialize-new-disks | 2026-11-30 |
| 7 | "كليك يمين على المساحة Unallocated، واختر New Simple Volume." | Initialize New Disks (#1)، الخطوة 6: "Right-click the Unallocated space on the drive, select New Simple Volume, and select Next." | https://learn.microsoft.com/en-us/windows-server/storage/disk-management/initialize-new-disks | 2026-11-30 |
| 8 | "وكمّل: المساحة كاملة، وحرف للقرص، و NTFS، ثم Finish." | Initialize New Disks (#1): "The common approach is to accept the default size, which uses the entire drive." + "Specify the drive letter to assign to the volume" + "Specify the file system to use (usually NTFS)" + "Select Finish to prepare the new disk." | https://learn.microsoft.com/en-us/windows-server/storage/disk-management/initialize-new-disks | 2026-11-30 |
| 9 | "وكذا يصير جاهز تحفظ عليه ملفاتك." | Initialize New Disks (#1): "After you initialize the disk, you can format it and store files on the disk." | https://learn.microsoft.com/en-us/windows-server/storage/disk-management/initialize-new-disks | 2026-11-30 |
| 10 | "انتبه: التهيئة تمسح كل شي في القرص، فلو فيه ملفات انسخها قبل." | Initialize New Disks (#1)، Warning: "If you want to initialize a disk already in use, first save the existing files to a backup location. The initialization process erases all data on the disk." | https://learn.microsoft.com/en-us/windows-server/storage/disk-management/initialize-new-disks | 2026-11-30 |
| 11 | "وما طلع أصلاً في Disk Management؟ طفّ الجهاز، وتأكد إن القرص راكب صح." | Troubleshoot Disk Management (#3): "If you have an internal disk in a desktop PC, you need to shut down your PC before switching cables. See your PC's manual for details." + (Offline or Missing) "Make sure that the physical disk is turned on, plugged in, and attached to the computer." | https://learn.microsoft.com/en-us/troubleshoot/windows-server/backup-and-storage/troubleshoot-disk-management | 2026-11-30 |

**ملاحظات:**
- صفحة Initialize New Disks على Microsoft Learn ضمن توثيق Windows Server، بس الأداة نفسها (Disk Management) هي اللي صفحة Microsoft Support تقول إنها لـ Windows 11 (#2)، وصفحة Troubleshoot تذكر Windows 10 صراحة. الخطوات (Initialize Disk ← New Simple Volume) نفسها.
- "إلا بعد ما تهيّئه" مقصود فيها القرص الجديد اللي ما تهيّأ (نص Microsoft: "First, you need to initialize the disk")، والجملة 4 (Offline) والجملة 12 تغطي الحالات الثانية بدون وعد إن التهيئة تحل كل شي.
- **حذفت:** إن بعض منافذ M.2 تتشارك مع منافذ SATA في بعض الماذربوردات وتعطّلها (تحتاج دليل الشركة المصنّعة لكل بوردة، وما فيه مصدر عام) · فحص BIOS/UEFI (ما لقيته في صفحات Microsoft) · Device Manager وعلامة التعجب (موجود في صفحة Troubleshoot بس حذفته عشان الطول) · أي أرقام (أحجام أو سرعات).

## كابشن المنشور
ركّبت SSD جديد والويندوز ما يشوفه؟ افتح Disk Management، وهيّئ القرص (Initialize Disk ← GPT)، ثم New Simple Volume.
انتبه: التهيئة تمسح كل شي في القرص. (الخطوات من Microsoft Support و Microsoft Learn الرسمية)

## الهاشتاقات
#تيربو #مشاكل_الكمبيوتر #SSD #ويندوز11 #كمبيوتر #PC #Windows11 #تقنية

## ملاحظات لصانع الفيديو
- `header.label` = "المشاكل وحلولها" · `header.dots` = 4 · `initial_state` = "problem" · `hook.title.main` = "**SSD** جديد وما !!طلع؟!!" · **`camera.variant` = 0** (آخر troubleshooting: 30-01 = 3، 28-02 = 2، 27-01 = 1، 25-02 = 0 — الأقدم).
- **تنويع:** البطل هنا **نافذة Disk Management** (جدول الأقراص وحالاتها) والكيس من قدام. لا تستخدم `temps_limit` ولا `bios_xmp` ولا `display_settings` ولا `ping` ولا `fan_curve` ولا `startup`، ولا ظهر الكيس (E08).
- **قطعة الـ SSD داخل الكيس:** ما فيه عنصر جاهز لها — استخدم أقرب شي موجود: `cam:"case"` + `ram_tag:"SSD"` (`ram_tag_color` problem ثم fix) كملصق نص فوق القطعة، أو X01 `text` بـ`ring`. **بدون اسم شركة ولا شعار** على القطعة.
- **أسماء الأقراص في الجداول عامة نص فقط:** "Disk 0 · C: · Healthy" و"Disk 1 · Not Initialized" — بدون أسماء موديلات ولا أحجام (ما فيه رقم من مصدر). نافذة Disk Management نص فقط (Inter) بدون شعار Windows. المؤشر سهم عادي (مو كف).

| # | الجملة | العنصر المقترح |
|---|---|---|
| 1 | ركّبت SSD جديد والويندوز ما يشوفه؟ | E01 + الهوك الموصوف فوق (X01 `text` "This PC" بسطر "C:" + مكان فاضي متقطع، E02 "؟")، E15 "؟" فوق الكيس، Error 5 |
| 2 | القرص الجديد ما يطلع في File Explorer إلا بعد ما تهيّئه. | X01 `text` "File Explorer" بالأحمر و`sub` "يحتاج تهيئة"، `cam:"monitor"` |
| 3 | الخطوة 1: كليك يمين على زر Start، واختر Disk Management. | E03 `index:1`، ثم X01 `input_menu` `items:["Device Manager","Disk Management","Computer Management"]` `pick_at` = "Disk"، `fix_at` = "Management" |
| 4 | الخطوة 2: دوّر على القرص المكتوب عليه Not Initialized. | E03 `index:2` + X01 `spec_table` rows `[["Disk 0","C: · Healthy","fix"],["Disk 1","Not Initialized","problem"]]`، السطر الثاني ينبض أحمر مع "Initialized" |
| 5 | ولو مكتوب عليه Offline، كليك يمين واختر Online. | نفس `spec_table` بقيمة "Offline" (problem) ← X01 `input_menu` `items:["Online"]` `pick_at` = "Online"، تقلب "Online" (fix) |
| 6 | الخطوة 3: كليك يمين على القرص، واختر Initialize Disk. | E03 `index:3`، X01 `input_menu` `items:["Initialize Disk","Offline","Properties"]` `pick_at` = "Initialize" |
| 7 | وخلّ نوع التقسيم على GPT، هو الافتراضي. | X01 `spec_table` rows `[["GPT","الافتراضي","fix"],["MBR","",""]]` — GPT يتحدد أخضر مع نطقه |
| 8 | الخطوة 4: كليك يمين على المساحة Unallocated، واختر New Simple Volume. | E03 `index:4` + X01 `input_menu` `items:["New Simple Volume","Properties"]` `pick_at` = "New"، وشريط "Unallocated" أسود يقلب أزرق |
| 9 | وكمّل: المساحة كاملة، وحرف للقرص، و NTFS، ثم Finish. | X01 `settings_nav` `items:["المساحة كاملة","D:","NTFS","Finish"]` `times` على "كاملة" و"حرف" و"NTFS" و"Finish" (حرف القرص مثال عام: "D:") |
| 10 | وكذا يصير جاهز تحفظ عليه ملفاتك. | X01 `text` "This PC" بقرصين "C:" و"D:"، المكان الفاضي يتعبى، الإضاءة تقلب خضراء ✓ (`state:"fix"`، Selection 12 forward + Item pick up 4) |
| 11 | انتبه: التهيئة تمسح كل شي في القرص، فلو فيه ملفات انسخها قبل. | T `chip:"انتبه"` `chip_color:"problem"`، `main:"التهيئة تمسح كل شي"`، `desc:"انسخ ملفاتك قبل"` (بدون أيقونات) |
| 12 | وما طلع أصلاً في Disk Management؟ طفّ الجهاز، وتأكد إن القرص راكب صح. | E06 `at` على "طفّ" (ON ← OFF بالعكس: يبيّن الإطفاء)، ثم `cam:"case"` وملصق "SSD" يتوهج أزرق مع "راكب صح" (بدون أداة ولا يد) |
| 13 | كم SSD في جهازك؟ اكتبها بالتعليقات. | E16 `title:"كم SSD في جهازك؟"`, `desc:"اكتبها بالتعليقات"` |
| 14 | تابع تيربو عشان ما يفوتك الحل الجاي. | E17 الختام (تلقائي) وآخر ثانية تذوب في فريم الهوك، Notification 2 |

- نصوص الواجهة بخط Inter: File Explorer، This PC، Start، Disk Management، Not Initialized، Offline، Online، Initialize Disk، GPT، MBR، Unallocated، New Simple Volume، NTFS، Finish، Healthy.
- **الجملة 12:** لو E06 (زر OFF/ON) يربك المعنى، استخدم X01 `off` قصير بدل منه. لا تعرض فتح الكيس بأدوات ولا أي جزء جسم.
- ما فيه أسعار ولا FPS ولا أحجام.
- **الطول:** ≈ 123 كلمة في التعليق ← ≈ 60ث كلام + الختام ≈ 62ث (ضمن 45–65). لو طلع أطول من 65ث: احذف الجملة 7 (GPT) في النسختين.

## التدقيق — جولة 1 — 2026-11-30 23:30
**النتيجة: معتمد**
| # | البند | الحالة | الملاحظة/التصحيح المطلوب (مع المصدر الصحيح) |
|---|---|---|---|
| 1 | ادعاءات 1 و4 و5 و6 و7 و8 و9 و10 (Initialize New Disks) | ✅ | فتحت الصفحة (محدّثة 2026-02-16): كل الخطوات والاقتباسات مطابقة (File Explorer، Offline→Online، Initialize Disk، GPT افتراضي، Unallocated→New Simple Volume، الحجم الكامل/الحرف/NTFS/Finish، تحذير مسح البيانات) |
| 2 | ادعاء 2 (Start ← Disk Management) | ✅ | Microsoft Support: "Right-click (or long-press) the Start button, then select Disk Management" (Windows 11 + 10) |
| 3 | ادعاء 3 (Not Initialized) | ✅ | Troubleshoot Disk Management: "If the drive is new and just needs to be initialized, the solution is to initialize the disk" |
| 4 | ادعاء 11 (ما طلع في Disk Management ← طفّ الجهاز وتأكد التركيب) | ✅ | مدعوم بشكل معقول: "shut down your PC before switching cables" + "make sure the physical disk is turned on, plugged in, and attached". ملاحظة: الجملة الثانية في قسم الأقراص الديناميكية Offline/Missing، فالصياغة العامة مقبولة بدون وعد بحل مضمون |
| 5 | التعليق الصوتي ↔ الكابشن | ✅ | 14 جملة بـ 14، نفس المعنى؛ "الخطوة واحد/ثنين/ثلاث/أربع" حسب جدول الأرقام §٣ |
| 6 | القواعد العامة والتكرار | ✅ | لا أرقام/أسعار/أحجام، لا ذوات أرواح ولا شعارات؛ الهوك صادق؛ التنبيه عن مسح البيانات موجود؛ الموضوع غير منشور سابقاً |

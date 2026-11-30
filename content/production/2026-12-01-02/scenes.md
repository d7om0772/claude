# جدول المشاهد — 2026-12-01-02 (troubleshooting · الـ SSD الجديد ما يطلع)
الحزمة: `14_desk_pc_red_green` · `camera.variant` = 0 · الصوت Charon · header.dots = 4 · initial_state = problem

| # | الوقت (ث) | النص المنطوق | B | العنصر | الكلمة المتزامنة | المؤثر |
|---|---|---|---|---|---|---|
| 1 | 0.0–2.9 | ركّبت SSD جديد والويندوز ما يشوفه؟ | B1 | E01 + E15 + X01 text "This PC" (C: · ?) + عنوان الهوك | من أول فريم | Error 5 |
| 2 | 3.0–7.4 | القرص الجديد ما يطلع في File Explorer إلا بعد ما تهيّئه | B9 | X01 text "File Explorer" أحمر + "يحتاج تهيئة" + T | تهيّئه | — |
| 3 | 7.5–12.7 | الخطوة 1: كليك يمين على Start واختر Disk Management | B10 | E03 #1 + X01 input_menu (Device Manager / Disk Management / Settings) | Disk | تلقائي (الحل) |
| 4 | 12.8–16.9 | الخطوة 2: دوّر على القرص المكتوب عليه Not Initialized | B10 | E03 #2 + X01 spec_table (Disk 0 Healthy / Disk 1 Not Initialized) | Initialized | — |
| 5 | 17.0–20.9 | ولو مكتوب عليه Offline، كليك يمين واختر Online | B10 | X01 spec_table (Offline) ← X01 input_menu "Online" يقلب أخضر + T | Online | — |
| 6 | 21.0–25.5 | الخطوة 3: كليك يمين على القرص واختر Initialize Disk | B10 | E03 #3 + X01 input_menu (Initialize Disk / Offline / Properties) | Initialize | تلقائي |
| 7 | 25.6–29.0 | وخلّ نوع التقسيم على GPT، هو الافتراضي | B8 | X01 spec_table (GPT · Default أخضر / MBR) + T | GPT / الافتراضي | — |
| 8 | 29.0–34.4 | الخطوة 4: كليك يمين على Unallocated واختر New Simple Volume | B10 | E03 #4 + X01 input_menu (New Simple Volume / Properties) | New | تلقائي |
| 9 | 34.4–39.5 | وكمّل: المساحة كاملة، وحرف للقرص، و NTFS، ثم Finish | B10 | X01 settings_nav (Max size › D: › NTFS › Finish) + T | كاملة/حرف/NTFS/Finish | — |
| 10 | 39.6–42.7 | وكذا يصير جاهز تحفظ عليه ملفاتك | B12 | X01 text "This PC" (C: · D:) أخضر + حلقة ✓ + الإضاءة خضراء | يصير / جاهز | Selection 12 + Item pick up 4 |
| 11 | 42.8–48.6 | انتبه: التهيئة تمسح كل شي… انسخها قبل | B9 | T chip "انتبه" أحمر + X01 text "انتبه" نابض | انتبه | Error 5 |
| 12 | 48.7–54.2 | وما طلع أصلاً في Disk Management؟ طفّ الجهاز وتأكد إن القرص راكب صح | B10 | X01 spec_table (Disk 1 ?) ← X01 off (الشاشة تطفى) ← cam case + ملصق "SSD" أخضر | طفّ / وتأكد | Drop Item 2 |
| 13 | 54.3–57.8 | كم SSD في جهازك؟ اكتبها بالتعليقات | B14 | E16 | كم | Notification 2 |
| 14 | 57.9– | تابع تيربو… | B14 | T + E17 الختام + ذوبان الحلقة | — | تلقائي |

**عناصر مصمَّمة/بدائل (X01 بنفس قواعد الحزمة):**
- قائمة كليك يمين (Start / القرص / Unallocated) ← بديل: X01 `input_menu` (قائمة OSD بنفس الألوان).
- جدول Disk Management ← X01 `spec_table` (أسماء أقراص عامة بدون موديلات ولا أحجام).
- خطوات معالج New Simple Volume ← X01 `settings_nav` بنصوص Inter: Max size · D: (مثال عام) · NTFS · Finish.
- قطعة SSD داخل الكيس غير موجودة ← بديل: ملصق `ram_tag:"SSD"` فوق منطقة البوردة (cam case)، بدون شعار ولا اسم شركة.
- E06 (OFF/ON) ما استُخدم لأنه يبيّن التشغيل لا الإطفاء ← X01 `off` على الشاشة.

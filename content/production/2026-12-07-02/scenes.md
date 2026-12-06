# جدول المشاهد — 2026-12-07-02 (troubleshooting · المساحة ما تكفي)
القالب: `14_desk_pc_red_green` · `camera.variant` = 0 · الصوت: Charon (Gemini) · ~57ث + حلقة.

| # | الوقت | النص المنطوق | B | العنصر | الكلمة المتزامنة | المؤثر |
|---|---|---|---|---|---|---|
| 1 | 0.0–2.0 | تبي تنزّل لعبة، والمساحة ما تكفي؟ | B1 | E01 (cam monitor) + X01 `temps_limit` **مُعاد استخدامه كشريط مساحة** (Storage / Local Disk (C:)، شريط أحمر مليان ينبض، بدون أي رقم) + عنوان "المساحة !!ما تكفي؟!!" | تكفي (w5) | Error 5 ×2 |
| 2 | 2.1–5.8 | نظّف القرص C بأمان، بدون ما تحذف ملفاتك المهمة. | B2 | E15 + X01 keep (cam desk، أحمر) + T "نظّف القرص ++بأمان++" | ملفاتك (w13) | — |
| 3 | 6.3–11.3 | الخطوة 1: افتح Settings، ثم System، ثم Storage. | B10 | E03 #1 "Storage" + X01 `settings_nav` عنصر واحد يتبدّل Settings ← System ← Storage (تجنّباً لانعكاس "›") | Settings/System/Storage (w18/w20/w22) | تلقائي + Selection عند Storage |
| 4 | 11.5–14.8 | لو شريط المساحة أحمر، معناه المساحة قليلة. | B9 | X01 شريط المساحة (temps_limit) أحمر + T "الشريط !!أحمر!!" | أحمر (w26) | Error 5 |
| 5 | 14.9–21.0 | الخطوة 2: شغّل Storage Sense، يمسح الملفات المؤقتة، وسلة المحذوفات بعد مدة. | B10 | E03 #2 (fix_at شغّل) + X01 `spec_table` Storage Sense = On (أخضر) ← Temporary files ✓ / Recycle Bin ✓ | شغّل (w32)، يمسح (w35) | Selection + Item pick up |
| 6 | 21.2–26.0 | انتبه: حذف Downloads مطفي أصلاً، لا تفعّله لو فيها ملفاتك. | B9 | X01 `text` "Downloads" أحمر ينبض (sub: مطفي أصلاً ← لا تفعّله) + T chip Downloads "لا !!تفعّل حذفه!!" | انتبه (w42)، لا (w47) | Error 5 |
| 7 | 26.4–30.3 | الخطوة 3: من نفس الصفحة، افتح Cleanup recommendations. | B10 | E03 #3 "Cleanup" + X01 `settings_nav` Storage ← Cleanup recommendations (عنصر واحد) | Cleanup (w58) | تلقائي |
| 8 | 30.4–36.1 | Windows يقترح ملفات، ويوريك كم بتوفّر. راجع كل قسم… | B6 | X01 `spec_table` Cleanup recommendations: Temporary files / Large or unused files / Unused apps (بدون أحجام) | Windows (w60) | — |
| 9 | 36.2–37.0 | …وحدد بس اللي متأكد منه. | B10 | X01 `text` "Temporary files" أخضر + حلقة ✓ | متأكد (w72) | Selection + Item pick up |
| 10 | 37.0–41.5 | وإذا طلع لك Windows.old، حذفه يمنعك ترجع لنسختك القديمة. | B9 | X01 `text` "Windows.old" أحمر ينبض، sub "ما يتراجع عنه" + T "حذفه !!ما يتراجع عنه!!" | Windows.old (w77)، يمنعك (w79) | Error 5 |
| 11 | 41.6–47.6 | الخطوة 4: ملفاتك الكبيرة في Downloads والفيديوهات، انقلها لفلاش أو قرص خارجي. | B10 | E03 #4 "انقلها" (fix_at انقلها) + X01 `spec_table` Large files: Downloads / Videos ← USB (أخضر) | Downloads (w88)، انقلها (w90) | Lock + Selection |
| 12 | 47.7–50.5 | ولو حذفت شي، فضّي سلة المحذوفات. | B12 | X01 `text` "Recycle Bin" أزرق ← أخضر مع حلقة ✓ + إضاءة خضراء | المحذوفات (w100) | Selection 12 + Item pick up 4 |
| 13 | 50.6–54.0 | كم باقي عندك في C؟ اكتب الرقم بالتعليقات. | B14 | E16 "كم باقي ++عندك؟++" | كم (w101) | Notification 2 |
| 14 | 54.1–57.0 | تابع تيربو عشان ما يفوتك الحل الجاي. | B14 | X01 keep (أخضر) + T "تابع **تيربو**" ← E17 الختام + ذوبان الحلقة | تابع (w109) | Notification 2 (تلقائي) |

**عناصر مصمَّمة/بديلة (بدون تطوير القالب):**
- **شريط مساحة القرص C:** غير موجود في الحزمة ← استُخدم أقرب عنصر: X01 `temps_limit` (نافذة بأشرطة فقط بدون أرقام) بعنوان "Storage" وعنصر "Local Disk (C:)" وقيمة 0.97 (يقلب أحمر وينبض). قلب الشريط للأخضر غير متاح ← لحظة الحل بـ X01 `text` "Recycle Bin" أخضر مع حلقة ✓.
- أيقونة تنزيل اللعبة عليها X، وأيقونة المجلد بالدرع، وفلاش USB بالمنفذ الأمامي: غير موجودة ← العنوان والـ spec_table يوصلون المعنى.
- `spec_table` يتسع لـ 3 صفوف فقط ← عُرضت 3 من فئات Cleanup recommendations (المصدر يقول "including").
- عناوين E03/T بدون مسارات لاتينية طويلة وبدون `&` أو `›` (خلل escape وانكسار السطر)؛ المسارات داخل شاشة Canvas فقط.

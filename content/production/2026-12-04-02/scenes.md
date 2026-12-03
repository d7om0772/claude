# جدول المشاهد — 2026-12-04-02 · اللعبة على الكرت الغلط
السلسلة: troubleshooting · الحزمة 14_desk_pc_red_green · `camera.variant` = 2 · `header.dots` = 5 · الصوت Charon (رصيد ElevenLabs)

| # | الوقت | النص المنطوق | B | العنصر | الكلمة المتزامنة | المؤثر |
|---|---|---|---|---|---|---|
| 1 | 0.00–3.4 | جهازك فيه كرت شاشة، بس اللعبة مو شغالة عليه؟ | B1 | E01 + X01 `game` (تقطّع على "مو") + E15 · عنوان "اللعبة على !!الكرت الغلط؟!!" + "شغالة على الكرت المدمج" | الفريم الأول مكتمل · w6 تقطّع | Error 5 ×2 |
| 2 | 4.0–6.0 | لو جهازك فيه أكثر من كرت | B8 | X01 `keep` cam case + `ram_tag` "كرتين" أحمر (بديل ملصق على الكرت) + T | w9 | — |
| 3 | 6.1–8.5 | الويندوز يخليك تختار الكرت لكل لعبة | B6 | X01 `spec_table` GPU 0 الكرت المدمج / GPU 1 كرت الشاشة + T | w15 | — |
| 4 | 8.8–11.9 | الخطوة 1: تأكد أول من Task Manager | B3/B5 | E03 index 1 + X01 `text` "Task Manager" | w26 | تلقائي |
| 5 | 12.8–16.5 | عمود GPU engine، فعّله بكليك يمين على الأعمدة | B5 | X01 `input_menu` [GPU, GPU engine] (بديل قائمة الأعمدة) | pick w32 | — |
| 6 | 16.9–18.6 | يوريك اللعبة على أي GPU | B8 | X01 `spec_table` "Task Manager · GPU engine" اللعبة GPU 0 - 3D أحمر | w36 | — |
| 7 | 19.5–25.8 | الخطوة 2: Start › Settings › System › Display › Graphics | B3/B5 | E03 index 2 + X01 `settings_nav` | w44 w46 w48 w50 w52 | تلقائي |
| 8 | 25.9–31.5 | الخطوة 3: Custom options for apps، اختر اللعبة، Options | B3/B10 | E03 index 3 + X01 `settings_nav` | w56 w61 w63 | تلقائي |
| 9 | 31.5–35.6 | ولو اللعبة مو في القائمة، أضفها من Add desktop app | B10 | X01 `input_menu` [Add desktop app, Add Microsoft Store app] | pick w71 | — |
| 10 | 35.8–41.4 | الخطوة 4: Graphics preference ← High performance ← Save | B10 | E03 index 4 `fix_at` Save + X01 `input_menu` (3 خيارات) | pick w80 · fix w83 | نغمة الحل |
| 11 | 41.4–45.6 | High performance يعني الكرت الأقوى، مثل كرت الشاشة المنفصل | B8 | X01 `keep` cam case، إضاءة خضراء + `ram_tag` "High performance" أخضر (بديل توهّج الكرت) + T | w84 · w89 | — |
| 12 | 45.7–49.6 | الخطوة 5: سكّر اللعبة وشغّلها من جديد | B10/B12 | E03 index 5 `fix_at` جديد + X01 `game` أخضر بدون تقطيع ← `spec_table` اللعبة GPU 1 - 3D أخضر | w95 · w98 · fix w99 | Selection 12 + Item pick up 4 |
| 13 | 49.6–54.9 | في المكتبي، كيبل الشاشة في كرت الشاشة مو الماذربورد | B9 | E08 `mobo_hdmi → gpu_out` + T chip "المكتبي" | plug w108 | تلقائي |
| 14 | 55.0–58.4 | جهازك لابتوب ولا مكتبي؟ اكتبها بالتعليقات | B14 | E16 | w113 | Notification 2 |
| 15 | 58.6–61.7 | تابع تيربو… | B14 | X01 `keep` fix + T + E17 الختام (تلقائي) والحلقة تذوب في الهوك | — | تلقائي |

**عناصر بديلة (بنفس قواعد الحزمة):** واجهة Task Manager وقائمة الأعمدة = X01 `spec_table`/`input_menu`؛ توهّج كرت الشاشة داخل الكيس = `ram_tag` فوق الرام + إضاءة خضراء (مافيه ملصق خاص بالكرت).

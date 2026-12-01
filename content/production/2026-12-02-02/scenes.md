# جدول المشاهد — 2026-12-02-02 · Win + G: تسجيل اللعب بـ Game Bar
الحزمة: `brand/styles/shortcuts/` (13_mini_desk_diorama) · `camera.variant` = 0 · `keyboard.fn` = true · الصوت: Charon (Gemini، رصيد ElevenLabs غير مؤكد) · المدة 47.9ث

| # | الوقت | النص المنطوق | B | العنصر | الكلمة المتزامنة | المؤثر |
|---|---|---|---|---|---|---|
| 1 | 0.0–1.6 | تبي تسجّل لعبتك؟ | B1 | X01 `snip` + `rec:true` (إطار أحمر + REC من أول فريم) + X01 text "REC" + الهوك | w0 | تلقائي |
| 2 | 1.6–4.3 | الويندوز فيه مسجّل جاهز، اسمه Game Bar | B2 | X01 text "مسجّل جاهز" ← "Game Bar" + "مدمج في الويندوز" + T | جاهز (desc) · Game | selection12 |
| 3 | 4.3–7.9 | اضغط Win + G وتطلع لك أدواته فوق اللعبة | B3 | E03 #1 [Win,G] + X01 `snip` بدون تحديد (شريط أدوات التقاط فوق الشاشة — بديل لوحة Game Bar) | Win · G | كيبورد/كيبل |
| 4 | 7.9–12.9 | وبدون ما تفتحه: Win + Alt + R يبدأ التسجيل | B3 | E03 #2 [Win,Alt,R] + X01 `snip rec` (إطار أحمر وعداد REC) | Win · Alt · R | charging2 |
| 5 | 12.9–14.9 | وتضغطه مرة ثانية، يوقف | B10 | T + E04 [Win,Alt,R] + X01 text "STOP" | تضغطه · يوقف | item_pickup4 |
| 6 | 14.9–20.8 | تبي صوتك معه؟ … Win + Alt + M | B3 | E03 #3 [Win,Alt,M] + X01 `snip rec` + الشاشة الثانية "صوتك؟" ← "MIC ON" ← "MIC OFF" | Win · Alt · M | select_option11 |
| 7 | 20.8–24.8 | وللقطة شاشة: Win + Alt + PrtSc | B3 | E03 #4 [Win,Alt,PrtSc] + X01 `fullshot` | Win · Alt · Print | تلقائي |
| 8 | 24.8–29.4 | وين تنحفظ؟ Videos › Captures | B10 | T + X01 text "Videos" (يمين) و"Captures" (يسار) | Videos · Captures | swipe_grass5 |
| 9 | 29.4–33.6 | الفيديو MP4 واسمه… | B8 | T (MP4 + "اسم اللعبة · التاريخ · الوقت") + X01 text "MP4" | MP4 · اسم | selection9 |
| 10 | 33.6–36.0 | والصورة PNG في نفس المجلد | B8 | T + X01 text "PNG" | PNG | selection9 |
| 11 | 36.0–38.9 | احفظها: Win + Alt + R | B14 | E15 + E04 [Win,Alt,R] | Win · Alt · R | notification2 |
| 12 | 38.9–42.5 | تستخدمه ولا أول مرة… | B14 | E16 ("علّق") | — | تلقائي |
| 13 | 42.5–47.9 | تابع تيربو… | B14 | E17 الختام + الحلقة | — | notification2 |

**عناصر مصمّمة/بدائل:** لوحة Game Bar (Capture: كاميرا/تسجيل/مايك) واللعبة المجرّدة ونافذة المجلد وبطاقات الملفات غير موجودة في القالب ← استُخدم أقرب موجود (X01 `snip` بشريط الالتقاط، X01 text للنصوص) بدون تطوير القالب؛ مسجّلة "مقترح للمدير" في CHANGELOG.md. لا شعارات (Game Bar نص فقط)، لا ذوات أرواح.

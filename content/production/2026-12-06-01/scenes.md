# جدول المشاهد — 2026-12-06-01 (troubleshooting · حزمة 14_desk_pc_red_green)

- الصوت: Charon (Gemini 3.8 flash tts) — رصيد ElevenLabs ما يكفي. التطابق 0.795 (المحاولة 2 من 2): كل الفروقات أسماء إنجليزية كتبها Whisper بحروف عربية (مايكروفون، ستنجز، ديسكورد...) و"جيم" بدل "قيم".
- `camera.variant` = 3 (آخر 3: 12-04-02=2، 12-03-01=1، 12-01-02=0). `header.dots` = 4. `initial_state` = problem.
- الهوك: E01 + X01 `game` (cam monitor) والعنوان "ما يسمعونك !!وسط القيم؟!!" من أول فريم؛ عند "ما نسمعك؟" الشاشة تقلب لفقاعة نص "ما نسمعك؟" حمراء تنبض (بدون أفاتار ولا اسم).

| # | الوقت (كلمة) | النص المنطوق | B | العنصر | الكلمة المتزامنة | المؤثر |
|---|---|---|---|---|---|---|
| 1 | 0 – w6 | وسط القيم تتكلم، وخويك يقول: ما نسمعك؟ | B1 | E01 + X01 game ← X01 text "ما نسمعك؟" (problem, pulse, sub "Mic") | w5 "ما" | Error 5 (0 و w5) |
| 2 | w7 – w14 | قبل لا تغيّر المايك، شيك على أربع أشياء | B9/B3 | E15 + X01 keep (cam desk) + T "قبل لا تغيّر !!المايك!!" / "شيك على 4 أشياء" | w13 "أربع" | تلقائي |
| 3 | w15 – w25 | الخطوة 1: زر Mute | B10 | E03 #1 "زر Mute" + X01 text "Mute" أحمر ← أخضر بحلقة "مو مفعّل" | fix_at w25 "مفعّل" | نغمة الحل تلقائي |
| 4 | w26 – w38 | الخطوة 2: Settings › Privacy & security › Microphone › Microphone access | B5/B10 | E03 #2 (desc "Settings › Microphone" — "&" في desc الشارة يطلع &amp;) + X01 settings_nav (4 عناصر، كل واحد مع كلمته) | w29, w31, w35, w37 | ضغطات تلقائي |
| 5 | w39 – w48 | Let desktop apps access your microphone | B8 | X01 settings_nav (سطرين) ← X01 text "On" أخضر بحلقة | fix_at w48 "microphone" | نغمة الحل |
| 6 | w49 – w62 | Discord والألعاب من برا Microsoft Store | B8 | X01 spec_table [Discord / اللعبة = desktop app] + T "++Discord++ والألعاب" / "من برا Microsoft Store" | w55 "برا" | — |
| 7 | w63 – w75 | الخطوة 3: System › Sound › Input | B10 | E03 #3 + X01 settings_nav + X01 input_menu (Webcam ← Headset Microphone، أسماء عامة) | pick_at w75 "حقك" | نغمة الحل |
| 8 | w76 – w91 | الخطوة 4: Discord · User Settings › Voice & Video › Input Device | B10 | E03 #4 + X01 settings_nav (cam monitor) + X01 input_menu | w81, w84, w87، pick w91 "Device" | ضغطات |
| 9 | w92 – w98 | Let's Check… شغال | B12 | X01 text "Let's Check" (أزرق، نبض، sub "Mic Test") ← أخضر بحلقة ✓ | fix_at w98 "شغال" | Selection 12 fwd + Item pick up 4 |
| 10 | w99 – w108 | Input Mode مو على Push to Talk | B9 | X01 spec_table [Input Mode = Push to Talk] أحمر + T chip "Input Mode" "مو على !!Push to Talk!!" / "بالغلط" | w108 "بالغلط" | تلقائي |
| 11 | w109 – w115 | أي خطوة حلّتها؟ اكتب رقمها | B14 | E16 (فقاعة بدون أفاتار) "أي خطوة ++حلّتها؟++" | w109 | Notification 2 |
| 12 | w116 – w122 | تابع تيربو | B14 | X01 keep (fix) + T "تابع **تيربو**" ← E17 الختام والحلقة للهوك | — | تلقائي |

## عناصر مصمّمة / بدائل (لا تطوير على القالب)
- **أيقونة المايك (حمراء بخط مائل ← خضراء ✓):** ما لها عنصر في الحزمة → بديل X01 `text` (sub "Mic" في الهوك، و"Let's Check" ← "شغال" بحلقة خضراء في الحل).
- **فقاعة الشات فوق شاشة اللعبة:** ما فيه طبقة فوق `game` → X01 `text` "ما نسمعك؟" بعد اللعبة مباشرة.
- **سماعة على ستاند ولمبة MUTE:** بديل X01 `text` "Mute" (البديل الأبسط في السكربت).
- **شريط مستوى صوت المايك / شطب Push to Talk / سهم للمفتاح:** غير موجود → X01 `text` بنبض، و`spec_table` حمراء، وT.
- لا ذوات أرواح، لا شعارات (Discord وMicrosoft نص بخط Inter)، اللعبة مجرّدة بدون اسم.

# الصوت المستخدم
- المزوّد: HUMAIN Voice (SDK humain-voice 0.20.1، الاتصال بـ list_voices ثم synthesize لكل مشهد بطلب منفصل)
- label: `mul_abdullah` · dialect: `ars` · gender: `male` · model: `nebula` (24000Hz PCM16 mono)
- الاختيار: من profile.speaker (dialect=ars، gender=male)، وما طابقنا على الـ label. فيه صوتين يطابقون (mul_abdullah وmul_abdulaziz)، واخترنا عبدالله لأنه صوت الحساب المعتمد (brand/voice.md §٢)
- وسم الأسلوب: `[conversational]` (الصوت يدعم conversational)
- المعالجة: 48kHz، highpass 70Hz، قص الصمت (البداية ≤30ms والنهاية ≤80ms)، −16 LUFS لكل مقطع، بدون صدى ولا تأثيرات
- التحقق: faster-whisper large-v3-turbo، وCER لكل مقطع في vo_report.json (كلها ≤ 5%)
- المفتاح: من متغير البيئة HUMAIN_VOICE_API_KEY فقط. ما انطبع ولا انحفظ في أي ملف

---
description: تشغيلة الفجر (3ص) — الإنتاج ← الفحص ← الجدولة لمقاطع اليوم. أضف trial للحفظ كمسودة.
argument-hint: "[trial]"
---
شغّل تشغيلة الفجر لتقطيرة. الخيارات: `$ARGUMENTS`. ما فيه أحد يرد، فلا تسأل. أنت المنسق: الموظفين يشتغلون بأداة Agent (كل واحد `run_in_background: false`).

1. **التجهيز:** `git fetch origin taqteera && git checkout taqteera && git merge --ff-only origin/taqteera` ثم `bash scripts/bootstrap.sh`.
2. **PAUSE موجود (ومو trial)؟** حوّل أي منشور لتقطيرة لسا مجدول إلى مسودة (`update_post` بـ `status:"DRAFT"`)، سجّل في `logs/runs.md`، احفظ، ووقّف.
3. **منشورات أمس:** لو فيه منشور مر موعده وما له رابط في status.json، شغّل `taqteera-qa-publisher` بمهمة «تأكيد» (ولو كان أول مقطع فعلي: مع فحص المنشن).
4. **الدفعة:** `python3 scripts/batch.py plan --for night` ثم `show --date <publish_date>` (مع trial: آخر دفعة `trial-…`). اشتغل على اللي حالته `approved` بس، والباقي اتركه وسجّل. ما فيه دفعة أو ما فيه معتمد؟ سجّل ووقّف.
5. لكل مقطع **بالترتيب، واحد واحد** (الرندر ثقيل):
   1. `taqteera-producer` (ID).
   2. `taqteera-qa-publisher` بمهمة «فحص» (ID).
   3. رسب (`qa_failed`)؟ رجّعه لـ `taqteera-producer` **مرة وحدة** ثم «فحص» مرة ثانية. صار `blocked`؟ ما ينشر، انتقل للي بعده.
   4. نجح؟ `taqteera-qa-publisher` بمهمة «نشر» (ID)، فعلي أو تجريبي.
   5. تأكد من `status.json` ثم `bash scripts/git_save.sh "الفجر D: ID <الحالة>"`.
6. موظف فشل أو انقطع؟ أعده مرة وحدة، ثم سجّل في `logs/issues.md` وكمّل. قبل ما تعيد مهمة نشر: `list_posts` عشان ما يتكرر منشور.
7. سطر في `logs/runs.md`: `- <التاريخ والوقت بالرياض> | night | D | المطلوب X | انجدول Y | موقوف Z | ملاحظات`، واحفظ.
8. **نهاية اليوم:** `python3 scripts/crew.py due night`. نعم؟ نفّذ `.claude/commands/taqteera-reset.md`.

آخر رسالة: لكل مقطع سطر (العنوان، الموعد، نتيجة الفحص، انجدول أو ليش لا).

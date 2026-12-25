---
description: التقرير الأسبوعي (الأحد 10ص) وتحديث الاستراتيجية.
---
1. `git fetch origin taqteera && git checkout taqteera && git merge --ff-only origin/taqteera`.
2. ما فيه ولا منشور فعلي نزل؟ سجّل في `logs/runs.md` ووقّف.
3. شغّل `taqteera-analyst` بأداة Agent (`run_in_background: false`) وأعطه تاريخ اليوم ومدة الأسبوع.
4. تأكد إن ملف التقرير في `reports/` انكتب و`docs/strategy.md` تحدّث، سجّل سطر في `logs/runs.md`، ثم `bash scripts/git_save.sh "تقرير الأسبوع"`.

آخر رسالة: ملخص المحلل كما هو (5 أسطر لصاحب الحساب).

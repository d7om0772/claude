---
description: تشغيلة المسا (8م) — الفكرة ← السكربت ← التحقق لمقاطع بكرة. أضف trial لدورة تجريبية.
argument-hint: "[trial]"
---
شغّل تشغيلة المسا لتقطيرة. الخيارات: `$ARGUMENTS`. ما فيه أحد يرد، فلا تسأل. أنت المنسق: الموظفين يشتغلون بأداة Agent (كل واحد `run_in_background: false`)، وأنت ما تكتب بدالهم.

**قرار صاحب الحساب (2026-12-31): كل المحتوى عن القهوة المختصة بس.** الجدول في `docs/strategy.md` قسم «المجال». اكتبه في برومبت كل موظف، وأي فكرة برّا المجال ما تمر حتى لو معتمدة من قبل.

1. **التجهيز:** تأكد إنك في مشروع تقطيرة (`config/settings.json → project`). `git fetch origin taqteera && git checkout taqteera && git merge --ff-only origin/taqteera` ثم `bash scripts/bootstrap.sh`.
2. **PAUSE موجود (ومو trial)؟** حوّل أي منشور لتقطيرة لسا مجدول إلى مسودة (`update_post` بـ `status:"DRAFT"` على المعرّفات اللي في status.json)، سجّل في `logs/runs.md`، احفظ، ووقّف.
3. **الدفعة:** `python3 scripts/batch.py plan --for evening` ثم `init --date <publish_date>` (مع trial: `init --trial --date <publish_date>`، والمعرّف يصير `trial-…`). لو الدفعة موجودة وبعض المقاطع خلصت مرحلة، كمّل من وين وقفت ولا تعيد.
   بعد `init` (ومو trial): `python3 scripts/batch.py carry --date <publish_date>`. ينقل أي سكربت معتمد فات موعده وما انتج، ويطبع المعرّفات اللي لسا تحتاج أفكار. ما بقى شي؟ انتقل للخطوة 7 على طول، ولا تشغّل أي موظف.
4. **`taqteera-idea-researcher`** مرة وحدة: أعطه يوم النشر ورقم اليوم والمعرّفات اللي لسا تحتاج أفكار بس (العدد بالضبط).
5. **`taqteera-script-writer`** لكل مقطع. أكثر من مقطع؟ شغّلهم مع بعض.
6. **`taqteera-fact-checker`** لكل مقطع حالته `script`. أكثر من مقطع؟ مع بعض.
7. بعد كل مرحلة: `python3 scripts/batch.py show --date D` وتأكد إن الحالة والملفات فعلاً تغيرت، ثم `bash scripts/git_save.sh "المسا D: <المرحلة>"`. موظف فشل؟ أعده مرة وحدة، ثم سجّل في `logs/issues.md` وكمّل بالباقي.
8. سطر في `logs/runs.md`: `- <التاريخ والوقت بالرياض> | evening | D | المطلوب X | معتمد Y | مرفوض Z | ملاحظات`، واحفظ.

آخر رسالة: 3 أسطر بالعربي (العناوين المعتمدة، المرفوض وسببه، أي عطل).

---
description: استلام الجلسة الجديدة لمواعيد المشغّل من الجلسة القديمة (تشغلها taqteera-reset). أضف test للاختبار.
argument-hint: "[test]"
---
أنت الجلسة الجديدة. الخيارات: `$ARGUMENTS` (مع test أضف `--test` لكل أوامر `crew.py`). ما فيه أحد يرد. **أي خطوة تفشل قبل الخطوة 3: لا تلمس المواعيد، سجّل السبب في `logs/issues.md`، احفظ، ووقّف.** القديمة تكمل عادي.

1. **التجهيز:** `git fetch origin taqteera && git checkout taqteera && git merge --ff-only origin/taqteera` ثم `bash scripts/bootstrap.sh` (لازم يقول جاهز).
2. **الموصلات:** بـ ToolSearch تأكد من `create_post` و`sign-upload` و`call-actor`، ونادِ `list_social_accounts` وتأكد إن الحسابين في `config/settings.json → accounts` موجودين ومتصلين.
3. **المواعيد:** `python3 scripts/crew.py show`، و`get_session` بدون معرّف (معرّفك أنت)، و`list_triggers`. لكل موعد في `triggers` **واحد واحد**:
   1. `create_trigger` بنفس `name` و`prompt` و`cron` (لو `cron` فاضي لا ترسل `cron_expression`)، و`initiation: "human_schedule"`، وبدون `persistent_session_id` (يرتبط فيك لحاله).
   2. القديم كان `enabled: false` في القائمة؟ وقّف الجديد بـ `update_trigger`.
   3. `python3 scripts/crew.py trigger KEY <المعرّف الجديد>` ثم `delete_trigger` للقديم اللي طبعه، ثم `crew.py dropped <القديم>`.
4. **تأكد:** `list_triggers` مرة ثانية: كل اسم من أسماء الملف موجود **مرة وحدة** ومربوط بمعرّفك. مكرر؟ احذف اللي معرّفه في `retired`. لا تلمس أي موعد ثاني في الحساب، هذي لأنظمة ثانية.
5. `python3 scripts/crew.py session <معرّفك>` ثم `bash scripts/git_save.sh "تصفير جلسة المشغّل"`.
6. `set_session_title` لنفسك بالعنوان من الملف، ثم `archive_session` للجلسة `previous_session_id`.

آخر رسالة سطر واحد: `جاهز` والمواعيد اللي استلمتها.

#!/usr/bin/env bash
# حفظ شغل تقطيرة على فرع taqteera بس. بدون force أبداً.
set -euo pipefail
cd "$(dirname "$0")/.."
[ -f config/settings.json ] && grep -q '"project": "taqteera"' config/settings.json || { echo "مو مجلد تقطيرة"; exit 1; }
BR="$(git branch --show-current)"; [ "$BR" = taqteera ] || { echo "الفرع $BR مو taqteera"; exit 1; }
if git grep -nIE 'AIza[0-9A-Za-z_-]{30,}|apify_api_[0-9A-Za-z]{20,}' --untracked -- . >/dev/null 2>&1; then echo "فيه مفتاح داخل الملفات! ما حفظت"; exit 1; fi
git add -A
git diff --cached --quiet || git commit -q -m "${1:-تحديث}" ${GIT_TRAILER:+-m "$GIT_TRAILER"}
for i in 1 2 3 4; do
  git push -q -u origin taqteera && { echo "انحفظ على taqteera: $(git log -1 --format=%h)"; exit 0; }
  git fetch -q origin taqteera && git merge -q --no-edit FETCH_HEAD || { echo "تعارض في الدمج، راجعه يدوياً"; exit 1; }
  sleep $((2**i))
done
echo "ما قدرت أرفع"; exit 1

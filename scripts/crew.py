#!/usr/bin/env python3
"""جلسة المشغّل: تتصفر كل يوم بجلسة جديدة نظيفة تستلم المواعيد (.claude/commands/taqteera-reset.md و taqteera-takeover.md).
  crew.py show                  الحالة + تعريف كل موعد
  crew.py due night|evening     لازم نصفّر الحين؟ (يطبع نعم أو لا)
  crew.py trigger KEY trig_...  سجّل معرّف الموعد الجديد (القديم يروح retired عشان ينحذف)
  crew.py session session_...   سجّل الجلسة الجديدة (القديمة تصير previous عشان تتأرشف)
  crew.py dropped trig_...      انحذف الموعد القديم
أضف --test عشان يشتغل على config/crew.test.json (اختبار بدون لمس الحقيقي)."""
import json, re, sys
from datetime import datetime, timedelta
from common import *

A = [a for a in sys.argv[1:] if a != "--test"]; F = ROOT / ("config/crew.test.json" if "--test" in sys.argv else "config/crew.json")
if not A or not F.exists(): sys.exit(__doc__ if not A else f"ناقص {F}")
c = json.loads(F.read_text(encoding="utf-8")); cmd = A[0]


def save(): F.write_text(json.dumps(c, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


if cmd == "show": print(json.dumps(c, ensure_ascii=False, indent=2))
elif cmd == "due":
    last = c["reset_at"] and datetime.fromisoformat(c["reset_at"])
    if not c["active"]: print("لا (التشغيل المجدول مو مفعّل)")
    elif A[1] == "night": print("نعم")
    else: print("نعم (تصفير الفجر ما صار)" if last is None or now() - last > timedelta(hours=30) else "لا (تصفّرت بعد الفجر)")
elif cmd == "trigger":
    if not re.fullmatch(r"trig_\w+", A[2]): die("معرّف موعد غلط")
    t = c["triggers"].get(A[1]) or die(f"ما فيه موعد اسمه {A[1]}")
    if t["id"] and t["id"] != A[2]: c["retired"].append(t["id"])
    t["id"] = A[2]; save(); print("تسجّل. القديمة اللي تنحذف:", c["retired"] or "ما فيه")
elif cmd == "session":
    if not re.fullmatch(r"session_\w+", A[1]): die("معرّف جلسة غلط")
    if A[1] != c["session_id"]: c["previous_session_id"] = c["session_id"]; c["session_id"] = A[1]
    c["reset_at"] = now().isoformat(timespec="seconds"); save(); print("تسجّلت. القديمة اللي تتأرشف:", c["previous_session_id"])
elif cmd == "dropped":
    if A[1] not in c["retired"]: die("هذا الموعد مو في retired")
    c["retired"].remove(A[1]); save(); print("باقي:", c["retired"] or "ما فيه")
else: sys.exit(__doc__)

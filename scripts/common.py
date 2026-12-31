"""مشترك بين سكربتات تقطيرة: المسارات، الإعدادات، الوقت بتوقيت الرياض، التدرّج، وحالة الدفعات."""
import json, os, re, sys
from datetime import datetime, date, timedelta, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
TZ = timezone(timedelta(hours=3))  # الرياض: +03:00 طول السنة
SETTINGS = ROOT / "config/settings.json"
STAGES = ["idea", "script", "approved", "rejected", "produced", "qa_failed", "qa_passed", "scheduled", "blocked"]


def settings():
    return json.loads(SETTINGS.read_text(encoding="utf-8"))


def now():
    return datetime.now(TZ)


def die(msg):
    print("خطأ:", msg, file=sys.stderr)
    sys.exit(1)


def day_number(pub, s=None):
    """رقم يوم النشر من launch_date. قبل أول نشر فعلي: اليوم 1."""
    s = s or settings()
    if not s.get("launch_date"):
        return 1
    return max(1, (pub - date.fromisoformat(s["launch_date"])).days + 1)


def ramp_for(day, s=None):
    s = s or settings()
    for r in s["ramp"]:
        if day >= r["from_day"] and (r["to_day"] is None or day <= r["to_day"]):
            n = min(r["count"], s["max_per_day"], 1)  # مقطع واحد باليوم، حد ثابت (قرار صاحب الحساب 2026-12-30)
            return n, r["times"][:n]
    die("ما لقيت مرحلة لليوم %d في ramp" % day)


def batch_dir(d):
    return ROOT / "pipeline" / str(d)


def load_status(d):
    p = batch_dir(d) / "status.json"
    if not p.exists():
        die(f"ما فيه دفعة بتاريخ {d}. سوّها: python3 scripts/batch.py init --date {d}")
    return json.loads(p.read_text(encoding="utf-8"))


def save_status(d, st):
    st["updated_at"] = now().isoformat(timespec="seconds")
    p = batch_dir(d) / "status.json"
    p.parent.mkdir(parents=True, exist_ok=True)
    tmp = p.with_suffix(".tmp")
    tmp.write_text(json.dumps(st, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    tmp.replace(p)


def split_id(vid):
    """'2026-12-26-1' أو 'trial-2026-12-26-1' → (الدفعة، الرقم)"""
    m = re.fullmatch(r"((?:trial-)?\d{4}-\d{2}-\d{2})-(\d)", vid)
    if not m:
        die(f"معرّف غلط: {vid} (المتوقع YYYY-MM-DD-N)")
    return m.group(1), int(m.group(2))


def video_dir(vid):
    d, n = split_id(vid)
    return batch_dir(d) / str(n)


def get_video(vid):
    d, n = split_id(vid)
    st = load_status(d)
    for v in st["videos"]:
        if v["n"] == n:
            return st, v
    die(f"ما لقيت {vid} في status.json")


def all_batches():
    for p in sorted((ROOT / "pipeline").glob("*/status.json")):
        try:
            yield p.parent.name, json.loads(p.read_text(encoding="utf-8"))
        except Exception as e:
            print(f"تنبيه: {p} مو مقروء: {e}", file=sys.stderr)


_DIAC = re.compile(r"[\u064B-\u0652\u0670\u0640]")


def norm(w):
    """توحيد كلمة عربية للمقارنة (بدون تشكيل ولا ترقيم)."""
    w = _DIAC.sub("", w)
    w = re.sub(r"[^\w]", "", w).lower()
    return w.translate(str.maketrans({"أ": "ا", "إ": "ا", "آ": "ا", "ى": "ي", "ة": "ه", "ؤ": "و", "ئ": "ي", "گ": "ك", "ڤ": "ف"}))


def off_scope(text, s=None):
    """المحتوى عن القهوة المختصة بس (قرار صاحب الحساب 2026-12-31). يرجع الكلمات اللي برّا المجال."""
    t = " " + " ".join(filter(None, (norm(w) for w in text.split()))) + " "
    return [b for b in (s or settings())["scope"]["blocked"] if any(f" {k}{' '.join(norm(w) for w in b.split())} " in t for k in ("", "و", "ب", "ل"))]


_CLOSE = ["تابعنا", "تابعني", "تابعونا", "لا تنسي", "لا تنس", "لا تنسون", "احفظ المقطع", "احفظها", "شاركنا", "اكتب لنا", "قل لنا", "بالتعليقات", "في التعليقات", "في النهايه", "بالنهايه", "الخلاصه", "واخيرا", "اخيرا", "بس كذا", "هذا كل شي", "نشوفكم"]


def closing(line):
    """آخر جملة ما تمهّد للنهاية (قرار صاحب الحساب). يرجع سبب الرفض أو None."""
    t = " " + " ".join(filter(None, (norm(w) for w in line.split()))) + " "
    if line.rstrip().endswith(("؟", "?")): return "آخر جملة سؤال، وهذا يبيّن إن المقطع خلص. السؤال مكانه الكابشن"
    for c in _CLOSE:
        if any(f" {k}{c} " in t for k in ("", "و", "ف")): return f"آخر جملة فيها كلام ختام («{c}»). خلها معلومة عادية"

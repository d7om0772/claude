#!/usr/bin/env python3
"""حارس Schedulin لمشروع تقطيرة (PreToolUse). يمنع أي نشر يخالف القواعد حتى لو غلط الموظف:
حساب غير تقطيرة · ملف PAUSE · مقطع ما اعتمده التحقق والفحص · كابشن بدون سطر الرعاية والمنشن · علامات الإفصاح ناقصة · أكثر من 3 باليوم · أي حذف."""
import json, sys
from datetime import datetime
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "scripts"))
READ_OK = ("get_", "list_")
DRAFT_OK = {"create_media_from_url", "create_media_upload_link"}


def out(decision, why):
    print(json.dumps({"hookSpecificOutput": {"hookEventName": "PreToolUse", "permissionDecision": decision, "permissionDecisionReason": why}}, ensure_ascii=False))
    sys.exit(0)


def check_create(i):
    from common import settings, TZ, all_batches
    from caption_check import caption_errors
    s = settings()
    plat = next((p for p, a in s["accounts"].items() if a["id"] == i.get("socialAccountId")), None)
    if not plat: return "هذا الحساب مو حساب تقطيرة. مسموح حسابي taqteera بس."
    action = i.get("action") or ("schedule" if i.get("scheduledAt") else "draft")
    if action not in ("draft", "schedule"): return f"action={action} ممنوع. جدولة بوقت محدد أو مسودة بس."
    if action == "schedule" and (ROOT / "PAUSE").exists(): return "ملف PAUSE موجود: النشر موقوف."
    media = i.get("media") or []
    if len(media) != 1: return "لازم فيديو واحد في media."
    hit = [(d, st, v) for d, st in all_batches() for v in st["videos"] if v.get("video_url") and v["video_url"] == media[0].get("url")]
    if not hit: return "رابط الفيديو مو مسجل في أي دفعة. سجله بـ batch.py media بعد الرفع، ولا تخترع رابط."
    d, st, v = hit[-1]
    done = [h["stage"] for h in v["history"]]
    if "approved" not in done: return f"{v['id']} ما اعتمده موظف التحقق."
    if v["stage"] not in ("qa_passed", "scheduled"): return f"{v['id']} ما نجح في الفحص (حالته {v['stage']})."
    if plat in v["posts"]: return f"{v['id']} انجدول على {plat} من قبل ({v['posts'][plat]['id']}). ممنوع التكرار."
    e = caption_errors(plat, i.get("caption") or "")
    if e: return "الكابشن: " + " | ".join(e)
    pc = i.get("platformConfiguration") or {}
    must = {k: x for k, x in s["platform_configuration"][plat].items() if k in ("is_ai_generated", "disclose_your_brand", "placement")}
    bad = [f"{k}={json.dumps(x)}" for k, x in must.items() if pc.get(k) != x]
    if bad: return "platformConfiguration ناقصها: " + ", ".join(bad)
    if st.get("trial") and action != "draft": return "دفعة تجريبية: مسودة بس."
    if action == "schedule":
        try: at = datetime.fromisoformat(i["scheduledAt"].replace("Z", "+00:00"))
        except Exception: return "scheduledAt لازم وقت كامل مع +03:00."
        if at.tzinfo is None: return "scheduledAt بدون منطقة زمنية. أضف +03:00."
        at = at.astimezone(TZ)
        if f"{at:%Y-%m-%d}" != d or f"{at:%H:%M}" != v["time"]: return f"موعد {v['id']} هو {d}T{v['time']}:00+03:00 مو {at.isoformat()}."
        if at <= datetime.now(TZ): return "الموعد فات."
        n = sum(plat in x["posts"] for x in st["videos"])
        if n >= min(3, s["max_per_day"]) or n >= st["required"]: return f"وصل الحد الأعلى لليوم على {plat} ({n})."
    return None


def check_update(i):
    from common import all_batches, settings
    ours = {p["id"]: (pl, v) for _, st in all_batches() for v in st["videos"] for pl, p in v["posts"].items()}
    if i.get("id") not in ours: return "هذا المنشور مو من منشورات تقطيرة المسجلة."
    if i.get("status") == "PROCESSING": return "النشر الفوري ممنوع."
    extra = set(i) - {"id", "status"}
    if i.get("status") == "DRAFT" and not extra: return None  # إيقاف منشور مجدول (مع PAUSE)
    if (ROOT / "PAUSE").exists(): return "ملف PAUSE موجود: المسموح تحويل المجدول لمسودة بس."
    if "caption" in i:
        from caption_check import caption_errors
        e = caption_errors(ours[i["id"]][0], i["caption"])
        if e: return "الكابشن: " + " | ".join(e)
    if extra - {"caption", "scheduledAt"}: return "المسموح تعديل الكابشن أو الموعد أو التحويل لمسودة بس."
    if i.get("scheduledAt"):
        t = i["scheduledAt"]; v = ours[i["id"]][1]
        if not t.startswith(f"{v['id'][:-2]}T{v['time']}"): return "الموعد لازم يطابق موعد المقطع في status.json."
    return None



def check_crew(op, i):
    """التصفير اليومي: مواعيد وجلسات تقطيرة بس. الحساب فيه أنظمة ثانية ممنوع نلمسها."""
    C = [json.loads(p.read_text(encoding="utf-8")) for p in (ROOT / "config/crew.json", ROOT / "config/crew.test.json") if p.exists()]
    if op == "create_trigger":
        if not any(i.get("name") == t["name"] and i.get("prompt") == t["prompt"] and (i.get("cron_expression") or None) == t["cron"] for c in C for t in c["triggers"].values()): return "الاسم والبرومبت والموعد لازم يطابقون config/crew.json."
        if i.get("create_new_session_on_fire") or i.get("persistent_session_id") or i.get("run_once_at"): return "الموعد يرتبط بهالجلسة نفسها بس."
    elif op in ("update_trigger", "delete_trigger", "fire_trigger"):
        old = {x for c in C for x in c["retired"]}; ours = old | {t["id"] for c in C for t in c["triggers"].values() if t["id"]}
        if i.get("trigger_id") not in ours: return "هذا الموعد مو لتقطيرة."
        if op == "delete_trigger" and i["trigger_id"] not in old: return "ما ينحذف إلا الموعد اللي انسجل بداله واحد جديد (crew.py trigger)."
    elif op == "create_session":
        if not any(i.get("source_url") == c["repo"] and i.get("source_revision") == c["branch"] == i.get("outcome_branch") for c in C): return "الجلسة لازم تكون على مستودع وفرع تقطيرة."
    elif op == "archive_session":
        if i.get("session_id") not in {c["previous_session_id"] for c in C if c["previous_session_id"] and c["previous_session_id"] != c["session_id"]}: return "ما تتأرشف إلا جلسة المشغّل السابقة."
    return None


CREW = {"create_trigger", "update_trigger", "delete_trigger", "fire_trigger", "create_session", "archive_session"}

try:
    ev = json.load(sys.stdin)
    op = ev.get("tool_name", "").rsplit("__", 1)[-1]; i = ev.get("tool_input") or {}
    if isinstance(i, str): i = json.loads(i)
    if op.startswith(READ_OK) or op in DRAFT_OK: out("allow", "قراءة/رفع")
    if op == "create_post": why = check_create(i)
    elif op == "update_post": why = check_update(i)
    elif op in CREW: why = check_crew(op, i)
    else: why = f"{op} ممنوع في مشروع تقطيرة (لا حذف ولا نشر فوري ولا تعديل حسابات أو تعليقات)."
    out("deny", "حارس تقطيرة: " + why) if why else out("allow", "حارس تقطيرة: مطابق للقواعد")
except SystemExit: raise
except Exception as e: out("deny", f"حارس تقطيرة: خطأ في الفحص ({type(e).__name__}: {e}). ما ننشر بدون فحص.")

#!/usr/bin/env python3
"""اختبار الحارس على نسخة مؤقتة من المشروع (ما يلمس الملفات الحقيقية ولا يتصل بشي)."""
import json, shutil, subprocess, sys, tempfile
from datetime import timedelta
from pathlib import Path
from common import ROOT, now, settings
tmp = Path(tempfile.mkdtemp()) / "t"; tmp.mkdir()
for d in ("scripts", "config", ".claude"): shutil.copytree(ROOT / d, tmp / d)
for d in ("content", "logs", "pipeline"): (tmp / d).mkdir()
shutil.copy(ROOT / "content/published.md", tmp / "content"); s = settings(); D = str(now().date() + timedelta(days=1)); ID = D + "-1"; url = "https://res.cloudinary.com/x/video/upload/v1/taqteera/a.mp4"
B = lambda *a, ok=True: (lambda r: (r.returncode == 0) == ok or sys.exit(f"batch {a}: {r.stdout}{r.stderr}"))(subprocess.run([sys.executable, str(tmp / "scripts/batch.py"), *a], capture_output=True, text=True))
cap = "ليش قهوتك مرّة؟\n\nهذا المقطع برعاية متجر كرزة @karaza.966\n\n#قهوة #قهوة_مختصة #تقطير"
def post(plat="tiktok", **k): return {"socialAccountId": s["accounts"][plat]["id"], "action": "schedule", "scheduledAt": f"{D}T20:00:00+03:00", "caption": cap, "media": [{"url": url}], "platformConfiguration": s["platform_configuration"][plat], **k}
bad = fail = 0
def t(name, want, inp, tool="mcp__Schedulin_MCP__create_post"):
    global fail
    r = subprocess.run([sys.executable, str(tmp / ".claude/hooks/guard.py")], input=json.dumps({"tool_name": tool, "tool_input": inp}), capture_output=True, text=True)
    o = json.loads(r.stdout)["hookSpecificOutput"]; ok = o["permissionDecision"] == want; fail += not ok; print("✓" if ok else "✗✗", name, "→", o["permissionDecision"], "|", o["permissionDecisionReason"][:110])
B("init", "--date", D); t("رابط غير مسجل", "deny", post())
B("media", ID, "--url", url, "--cover-ms", "900", "--seconds", "35"); t("بدون اعتماد التحقق", "deny", post())
B("set", ID, "produced", "--by", "taqteera-producer", ok=False); B("set", ID, "script", "--by", "taqteera-script-writer", "--title", "x"); B("set", ID, "approved", "--by", "taqteera-producer", ok=False)
B("set", ID, "approved", "--by", "taqteera-fact-checker"); t("بدون فحص", "deny", post()); B("set", ID, "produced", "--by", "taqteera-producer"); B("set", ID, "qa_passed", "--by", "taqteera-qa-publisher")
t("سليم تيك توك", "allow", post()); t("سليم إنستقرام", "allow", post("instagram"))
for n, i in {".torbo": "90b9cfda-a33e-41d9-ae57-60ca73a8f0db", "torbo_2026": "295b2580-150e-46cf-8931-ca5f754f06f8", "karaza IG": "8d5b03ca-7c75-4495-9ee9-21a2643642bb", "karaza TT": "7a7712e3-11c5-478a-9962-1246104cc85d"}.items(): t("حساب " + n, "deny", post(socialAccountId=i)); t("مسودة " + n, "deny", post(socialAccountId=i, action="draft", scheduledAt=None))
t("نشر فوري", "deny", post(action="now")); t("بدون منشن", "deny", post(caption=cap.replace(" @karaza.966", ""))); t("بدون سطر الرعاية", "deny", post(caption="قهوة @karaza.966 #a #b #c"))
t("بدون إفصاح الذكاء", "deny", post(platformConfiguration={**s["platform_configuration"]["tiktok"], "is_ai_generated": False})); t("بدون disclose_your_brand", "deny", post(platformConfiguration={**s["platform_configuration"]["tiktok"], "disclose_your_brand": False}))
t("موعد غلط", "deny", post(scheduledAt=f"{D}T21:00:00+03:00")); t("موعد UTC صحيح", "allow", post(scheduledAt=f"{D}T17:00:00Z")); t("ادعاء صحي", "deny", post(caption="القهوة علاج للصداع\n" + cap))
(tmp / "PAUSE").touch(); t("PAUSE يمنع الجدولة", "deny", post()); (tmp / "PAUSE").unlink()
B("posted", ID, "--platform", "tiktok", "--post-id", "p1"); t("تكرار", "deny", post()); assert json.loads((tmp / "config/settings.json").read_text())["launch_date"] == D; print("✓ launch_date انضبط لحاله")
U = "mcp__Schedulin_MCP__update_post"; (tmp / "PAUSE").touch(); t("تحويل لمسودة مع PAUSE", "allow", {"id": "p1", "status": "DRAFT"}, U); t("تعديل مع PAUSE", "deny", {"id": "p1", "caption": cap}, U); (tmp / "PAUSE").unlink()
t("تعديل منشور غريب", "deny", {"id": "zz", "status": "DRAFT"}, U)
for op in ("delete_post", "publish_post", "delete_comment", "reply_to_comment"): t(op, "deny", {"id": "p1"}, "mcp__3965ffd3__" + op)
t("قراءة", "allow", {}, "mcp__Schedulin_MCP__list_posts")
r = subprocess.run([sys.executable, str(tmp / "scripts/batch.py"), "plan", "--date", str(now().date() + timedelta(days=4))], capture_output=True, text=True); assert json.loads(r.stdout)["count"] == 2
r = subprocess.run([sys.executable, str(tmp / "scripts/batch.py"), "plan", "--date", str(now().date() + timedelta(days=7))], capture_output=True, text=True); p = json.loads(r.stdout); assert (p["day_number"], p["count"], p["times"]) == (7, 3, ["17:00", "20:00", "23:00"]); print("✓ التدرّج: يوم 4 = 2، يوم 7 = 3")
# التصفير اليومي: مواعيد وجلسات تقطيرة بس
R = "mcp__claude-code-remote__"; C = lambda: json.loads((tmp / "config/crew.json").read_text(encoding="utf-8")); (tmp / "config/crew.test.json").unlink(missing_ok=True)
def crew(*a, ok=True): r = subprocess.run([sys.executable, str(tmp / "scripts/crew.py"), *a], capture_output=True, text=True); assert (r.returncode == 0) == ok, (a, r.stdout, r.stderr); return r.stdout
c0 = {**C(), "active": True, "session_id": "session_OLD", "previous_session_id": None, "retired": [], "reset_at": None}
for k in c0["triggers"]: c0["triggers"][k]["id"] = "trig_old" + k
(tmp / "config/crew.json").write_text(json.dumps(c0, ensure_ascii=False)); e = c0["triggers"]["evening"]; new = {"name": e["name"], "prompt": e["prompt"], "cron_expression": e["cron"], "initiation": "human_schedule"}
t("موعد مطابق", "allow", new, R + "create_trigger"); t("موعد ببرومبت ثاني", "deny", {**new, "prompt": "x"}, R + "create_trigger"); t("موعد على جلسة ثانية", "deny", {**new, "persistent_session_id": "session_X"}, R + "create_trigger")
t("حذف موعد لنظام ثاني", "deny", {"trigger_id": "trig_other"}, R + "delete_trigger"); t("حذف موعد شغال ما له بديل", "deny", {"trigger_id": "trig_oldevening"}, R + "delete_trigger"); t("تعديل موعد لنظام ثاني", "deny", {"trigger_id": "trig_other", "enabled": False}, R + "update_trigger")
crew("trigger", "evening", "trig_new"); t("حذف القديم بعد البديل", "allow", {"trigger_id": "trig_oldevening"}, R + "delete_trigger"); t("حذف البديل نفسه", "deny", {"trigger_id": "trig_new"}, R + "delete_trigger"); crew("dropped", "trig_oldevening"); crew("dropped", "trig_new", ok=False)
g = {"source_url": c0["repo"], "source_revision": c0["branch"], "outcome_branch": c0["branch"], "prompt": "x"}; t("جلسة على فرع تقطيرة", "allow", g, R + "create_session"); t("جلسة على فرع ثاني", "deny", {**g, "source_revision": "main"}, R + "create_session")
t("أرشفة الحالية", "deny", {"session_id": "session_OLD"}, R + "archive_session"); assert crew("due", "evening").startswith("نعم"); crew("session", "session_NEW"); t("أرشفة السابقة", "allow", {"session_id": "session_OLD"}, R + "archive_session"); t("أرشفة جلسة نظام ثاني", "deny", {"session_id": "session_X"}, R + "archive_session"); t("أرشفة الجديدة", "deny", {"session_id": "session_NEW"}, R + "archive_session")
assert crew("due", "evening").startswith("لا") and crew("due", "night").startswith("نعم"); (tmp / "config/crew.json").write_text(json.dumps({**C(), "active": False})); assert crew("due", "night").startswith("لا"); print("✓ مواعيد التصفير")
shutil.rmtree(tmp.parent); print("كلها سليمة" if not fail else f"فشل {fail}"); sys.exit(bool(fail))

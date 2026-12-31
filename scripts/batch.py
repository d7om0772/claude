#!/usr/bin/env python3
"""دفعات تقطيرة وحالة كل مقطع. status.json ما ينعدل يدوياً، بس من هنا.

  batch.py plan   [--for evening|night] [--date D]      أي يوم نشر نشتغل عليه، ورقم اليوم، والعدد، والمواعيد
  batch.py init   --date D [--trial]                    ينشئ pipeline/D/ بالعدد المطلوب (ما يعيد الموجود)
  batch.py carry  --date D                              ينقل السكربتات المعتمدة اللي فات موعدها وما انتجت إلى الخانات الفاضية في D
  batch.py replace ID --by موظف --note السبب             يلغي مقطع ما نزل (بعد ما تحوّل منشوراته لمسودة) ويفتح خانة بديلة بنفس الموعد. بطلب صاحب الحساب بس
  batch.py show   [--date D]                            حالة الدفعة
  batch.py set    ID STAGE --by موظف [--note ..] [--title ..] [--slug ..]
  batch.py media  ID --url رابط --cover-ms N --seconds S   بعد الرفع
  batch.py posted ID --platform tiktok|instagram --post-id X [--at ISO] [--url رابط]
  batch.py link   ID --platform P --url رابط            يضيف رابط المنشور بعد نزوله
  batch.py topics                                       كل المواضيع اللي سبق شغلناها (للاستبعاد)
"""
import argparse, json, sys
from datetime import date, timedelta
from common import *

NEXT = {  # من وين مسموح توصل لكل مرحلة
    "script": {"idea", "script"}, "approved": {"script"}, "rejected": {"idea", "script"},
    "produced": {"approved", "qa_failed", "produced"}, "qa_failed": {"produced"}, "qa_passed": {"produced"},
    "scheduled": {"qa_passed", "scheduled"}, "blocked": set(STAGES)}
MAX_QA = 2  # فحص أول + فحص بعد إرجاع واحد


def target(a):
    if a.date:
        return a.date if str(a.date).startswith("trial-") else str(date.fromisoformat(a.date))
    t = now()
    which = a.which or ("evening" if t.hour >= 12 else "night")
    # المسا يجهز لبكرة، والفجر ينتج لنفس اليوم. تشغيلة مسا متأخرة بعد نص الليل = لنفس اليوم
    return str(t.date() + timedelta(days=1 if which == "evening" and t.hour >= 12 else 0))


def plan(d):
    s = settings()
    dd = date.fromisoformat(d.replace("trial-", ""))
    n = day_number(dd, s)
    c, times = (1, ["20:00"]) if d.startswith("trial-") else ramp_for(n, s)
    return {"publish_date": d, "day_number": n, "launched": bool(s["launch_date"]), "launch_date": s["launch_date"],
            "count": c, "times": times, "ids": [f"{d}-{i+1}" for i in range(c)], "paused": (ROOT / "PAUSE").exists(),
            "now_riyadh": now().isoformat(timespec="minutes"), "best_ideas_first": n <= 6}


def log(v, stage, by, note):
    v["history"].append({"stage": stage, "by": by, "at": now().isoformat(timespec="seconds"), **({"note": note} if note else {})})


ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
sub = ap.add_subparsers(dest="cmd", required=True)
p = sub.add_parser("plan"); p.add_argument("--for", dest="which", choices=["evening", "night"]); p.add_argument("--date")
p = sub.add_parser("init"); p.add_argument("--date"); p.add_argument("--trial", action="store_true"); p.set_defaults(which=None)
p = sub.add_parser("carry"); p.add_argument("--date", required=True)
p = sub.add_parser("replace"); p.add_argument("id"); p.add_argument("--by", required=True); p.add_argument("--note", required=True)
p = sub.add_parser("show"); p.add_argument("--date"); p.set_defaults(which=None)
p = sub.add_parser("set"); p.add_argument("id"); p.add_argument("stage", choices=STAGES); p.add_argument("--by", required=True)
for o in ("--note", "--title", "--slug"): p.add_argument(o)
p = sub.add_parser("media"); p.add_argument("id"); p.add_argument("--url", required=True); p.add_argument("--cover-ms", type=int, required=True); p.add_argument("--seconds", type=float, required=True)
for name in ("posted", "link"):
    p = sub.add_parser(name); p.add_argument("id"); p.add_argument("--platform", choices=["tiktok", "instagram"], required=True); p.add_argument("--url")
    if name == "posted": p.add_argument("--post-id", required=True); p.add_argument("--at")
sub.add_parser("topics")
a = ap.parse_args()

if a.cmd == "plan":
    print(json.dumps(plan(target(a)), ensure_ascii=False, indent=2))
elif a.cmd == "init":
    d = target(a)
    if a.trial and not d.startswith("trial-"): d = "trial-" + d
    pl = plan(d); f = batch_dir(d) / "status.json"
    if f.exists():
        print("الدفعة موجودة من قبل، ما تغيّر شي:", f.relative_to(ROOT))
    else:
        st = {"publish_date": d, "trial": d.startswith("trial-"), "day_number": pl["day_number"], "required": pl["count"],
              "videos": [{"id": i, "n": k + 1, "time": pl["times"][k], "stage": "idea", "title": None, "slug": None, "qa_rounds": 0,
                          "video_url": None, "cover_ms": None, "seconds": None, "posts": {}, "history": []} for k, i in enumerate(pl["ids"])]}
        for v in st["videos"]: (batch_dir(d) / str(v["n"])).mkdir(parents=True, exist_ok=True)
        save_status(d, st); print("انشأت", f.relative_to(ROOT), "بعدد", pl["count"])
elif a.cmd == "carry":
    d = str(date.fromisoformat(a.date)); st = load_status(d); free = [v for v in st["videos"] if v["stage"] == "idea" and not v["title"]]; moved = 0
    old = [(o, s) for o, s in sorted(all_batches(), key=lambda x: x[0]) if not o.startswith("trial-") and str(date.fromisoformat(d) - timedelta(days=14)) <= o < d]
    for o, src in old:
        for v in src["videos"]:
            if not free: break
            if v["stage"] != "approved" or v["posts"] or v.get("moved_to") or off_scope(v["title"] or ""): continue
            t = free.pop(0); A, B = batch_dir(o) / str(v["n"]), batch_dir(d) / str(t["n"]); B.mkdir(parents=True, exist_ok=True)
            for f in ("idea.md", "script.md", "sources.md", "voice.txt"):
                if (A / f).exists(): (B / f).write_text((A / f).read_text(encoding="utf-8").replace(v["id"], t["id"]), encoding="utf-8")
            t.update(title=v["title"], slug=v["slug"], stage="approved", moved_from=v["id"], history=list(v["history"])); log(t, "moved", "batch.py", "من " + v["id"])
            v["moved_to"] = t["id"]; v["stage"] = "blocked"; log(v, "moved", "batch.py", "إلى " + t["id"]); moved += 1; print(v["id"], "→", t["id"], v["title"])
        save_status(o, src)
    save_status(d, st); print(f"انتقل {moved}، والباقي يحتاج أفكار: {len(free)}" + (" (" + "، ".join(v["id"] for v in free) + ")" if free else ""))
elif a.cmd == "replace":
    st, v = get_video(a.id)
    if any(p.get("url") for p in v["posts"].values()): die(f"{a.id} نزل فعلاً، ما ينلغى")
    if st["publish_date"].startswith("trial-"): die("التجريبي ما يحتاج بديل")
    if v["posts"] and f"{now():%Y-%m-%dT%H:%M}" >= f"{st['publish_date']}T{v['time']}": die(f"{a.id} مر موعده وممكن نزل. تأكد من Schedulin، وما ينفتح له بديل بنفس اليوم")
    v["cancelled_posts"], v["posts"], v["stage"] = v["posts"], {}, "blocked"; log(v, "cancelled", a.by, a.note)
    k = max(x["n"] for x in st["videos"]) + 1; new = f"{st['publish_date']}-{k}"
    st["videos"].append({"id": new, "n": k, "time": v["time"], "stage": "idea", "title": None, "slug": None, "qa_rounds": 0, "video_url": None, "cover_ms": None, "seconds": None, "posts": {}, "replaces": a.id, "history": []})
    (batch_dir(st["publish_date"]) / str(k)).mkdir(parents=True, exist_ok=True); save_status(st["publish_date"], st)
    f = ROOT / "content/published.md"; L = f.read_text(encoding="utf-8").splitlines(); ids = [p["id"] for p in v["cancelled_posts"].values()]
    f.write_text("\n".join(l.rsplit("|", 2)[0] + "| ملغي، ما نزل |" if any(f"| {i} |" in l for i in ids) else l for l in L) + "\n", encoding="utf-8")
    print(f"انلغى {a.id}، والبديل {new} الساعة {v['time']}")
elif a.cmd == "show":
    st = load_status(target(a))
    print(f"نشر {st['publish_date']} | اليوم {st['day_number']} | المطلوب {st['required']}" + (" | تجريبي (مسودة)" if st.get("trial") else ""))
    for v in st["videos"]:
        print(f"- {v['id']} {v['time']} [{v['stage']}] {v['title'] or '—'} | فحص {v['qa_rounds']} | {', '.join(v['posts']) or 'ما انجدول'}" + (f" | {v['history'][-1].get('note','')}" if v["history"] else ""))
elif a.cmd == "set":
    st, v = get_video(a.id)
    if a.stage in NEXT and a.stage != v["stage"] and v["stage"] not in NEXT[a.stage]:
        die(f"{a.id}: ما يصير من {v['stage']} إلى {a.stage}")
    if a.stage in ("idea", "script", "approved"):
        vt = batch_dir(st["publish_date"]) / str(v["n"]) / "voice.txt"
        bad = off_scope(" ".join([a.title or v["title"] or "", vt.read_text(encoding="utf-8") if vt.exists() else ""]))
        if bad: die(f"{a.id}: برّا المجال ({'، '.join(bad)}). المحتوى عن القهوة المختصة بس، شف docs/strategy.md")
    if a.stage in ("script", "approved"):
        vt = batch_dir(st["publish_date"]) / str(v["n"]) / "voice.txt"; n = len(vt.read_text(encoding="utf-8").split()) if vt.exists() else 0; lo, hi = settings()["video"]["words"]
        if not lo <= n <= hi: die(f"{a.id}: voice.txt فيه {n} كلمة، والمسموح {lo} إلى {hi} (مدة 25 إلى 35 ثانية). اختصر الفكرة أو وضّحها، ولا تقطّع الكلام")
    if a.stage == "approved" and a.by != "taqteera-fact-checker": die("الاعتماد من موظف التحقق بس")
    if a.stage in ("qa_passed", "qa_failed"):
        if a.by != "taqteera-qa-publisher": die("نتيجة الفحص من موظف الفحص بس")
        v["qa_rounds"] += 1
        if a.stage == "qa_failed" and v["qa_rounds"] >= MAX_QA:
            a.stage = "blocked"; a.note = "رسب في الفحص مرتين: " + (a.note or "")
    if a.stage == "produced" and v["stage"] == "qa_failed" and v["qa_rounds"] >= MAX_QA: die("ما بقى له إعادة")
    if a.title: v["title"] = a.title
    if a.slug: v["slug"] = a.slug
    v["stage"] = a.stage; log(v, a.stage, a.by, a.note); save_status(st["publish_date"], st)
    if a.stage in ("blocked", "rejected"):
        with open(ROOT / "logs/issues.md", "a", encoding="utf-8") as f: f.write(f"- {now():%Y-%m-%d %H:%M} | {a.id} | {a.stage} | {a.by} | {a.note or ''}\n")
    print(f"{a.id} ← {a.stage}")
elif a.cmd == "media":
    st, v = get_video(a.id)
    if not a.url.startswith("https://res.cloudinary.com/"): die("الرابط لازم يكون اللي رجّعه Cloudinary")
    v.update(video_url=a.url, cover_ms=a.cover_ms, seconds=round(a.seconds, 2)); save_status(st["publish_date"], st); print("تم", a.id)
elif a.cmd == "posted":
    st, v = get_video(a.id)
    if v["stage"] not in ("qa_passed", "scheduled"): die(f"{a.id} ما نجح في الفحص، كيف انجدول؟")
    v["posts"][a.platform] = {"id": a.post_id, "at": a.at, "url": a.url}
    if len(v["posts"]) == 2: v["stage"] = "scheduled"
    log(v, "scheduled:" + a.platform, "taqteera-qa-publisher", a.post_id); save_status(st["publish_date"], st)
    s = settings()
    if not st.get("trial"):
        if not s["launch_date"]:
            t = SETTINGS.read_text(encoding="utf-8").replace('"launch_date": null', f'"launch_date": "{st["publish_date"]}"', 1)
            json.loads(t); SETTINGS.write_text(t, encoding="utf-8"); print("launch_date =", st["publish_date"], "(هذا اليوم 1)")
    with open(ROOT / "content/published.md", "a", encoding="utf-8") as f:
        f.write(f"| {st['publish_date']} {v['time']} | {a.id} | {v['title'] or ''} | {a.platform} | {a.post_id} | {a.url or ('مسودة' if st.get('trial') else '')} |\n")
    print("تسجّل في content/published.md")
elif a.cmd == "link":
    st, v = get_video(a.id); post = v["posts"].get(a.platform) or die("ما فيه منشور مسجل")
    post["url"] = a.url; save_status(st["publish_date"], st)
    f = ROOT / "content/published.md"; L = f.read_text(encoding="utf-8").splitlines()
    for i, l in enumerate(L):
        if f"| {post['id']} |" in l: L[i] = l.rsplit("|", 2)[0] + f"| {a.url} |"
    f.write_text("\n".join(L) + "\n", encoding="utf-8"); print("تم")
elif a.cmd == "topics":
    for d, st in all_batches():
        for v in st["videos"]:
            if v["title"] and not v.get("moved_to"): print(f"{d} | {v['stage']} | {v['title']}")

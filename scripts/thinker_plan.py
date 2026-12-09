#!/usr/bin/env python3
"""thinker_plan.py — خطة المفكر لليوم (من 2026-12-03: فكرة لكل موعد نشر بكرة، بدون سلاسل).

يطبع JSON: مواعيد بكرة وحالة صفوفها، هل البحث في تيك توك قديم (refresh_research)، مكالمات Apify الجاهزة
(كلمات بالتدوير، ثابتة لنفس التاريخ)، مسار ملف البحث، وآخر ملف بحث.

  python3 scripts/thinker_plan.py [--date YYYY-MM-DD]
"""
import argparse, datetime, glob, json, os, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, "scripts"))
import cal  # noqa: E402
CFG = json.load(open(os.path.join(ROOT, "config.json"), encoding="utf-8"))
TZ = datetime.timezone(datetime.timedelta(hours=3))


def pick(items, k, day):
    n = len(items); start = (day.toordinal() * k) % n
    return [items[(start + i) % n] for i in range(k)]


def main():
    ap = argparse.ArgumentParser(); ap.add_argument("--date"); a = ap.parse_args()
    day = datetime.date.fromisoformat(a.date) if a.date else datetime.datetime.now(TZ).date()
    t = CFG["thinker"]; tk = t["tiktok"]
    info = json.loads(subprocess.check_output([sys.executable, os.path.join(ROOT, "scripts", "day_info.py"), "--date", day.isoformat(), "--json"]))
    tom = info["tomorrow"]
    _, rows, _ = cal.load(); by_id = {r["id"]: r for r in rows}
    slots = []
    # من 2026-12-09: نافذة أيام (buffer_days) عشان التقويم يبين الفيديوهات الجاية، والفكرة الجاهزة احتياط لو تعطّل تشغيل
    for k in range(1, int(t.get("buffer_days", 1)) + 1):
        d = (day + datetime.timedelta(days=k)).isoformat()
        di = tom if k == 1 else json.loads(subprocess.check_output([sys.executable, os.path.join(ROOT, "scripts", "day_info.py"), "--date", d, "--json"]))["today"]
        for s in di["slots"]:
            r = by_id.get(s["id"])
            from_thinker = bool(r and "فكرة المفكر" in (r.get("notes") or ""))
            action = "add" if not r else ("rethink" if r["status"] == "فكرة" and not from_thinker else "keep")
            slots.append({"id": s["id"], "date": d, "time": s["time"], "slot": s["id"].rsplit("-", 1)[-1],
                          "row_status": r["status"] if r else None, "topic": r["topic"] if r else None,
                          "series": r["series"] if r else None, "action": action})
    research = sorted(glob.glob(os.path.join(ROOT, "content", "ideas", "research", "*.md")))
    last = research[-1] if research else None
    age = (day - datetime.date.fromisoformat(os.path.basename(last)[:10])).days if last else None
    refresh = t.get("use_apify", True) and (last is None or age is None or age >= t.get("refresh_days", 3))
    kws = pick(tk["keywords"], tk["keywords_per_day"], day)
    print(json.dumps({
        "date": day.isoformat(), "tomorrow": tom["date"], "slots": slots,
        "templates": t["templates"], "policy": "brand/policy.md",
        "refresh_research": refresh, "previous_research": os.path.relpath(last, ROOT) if last else None, "research_age_days": age,
        "tiktok_calls": [{"tool": "xtdata--tiktok-scraper", "input": {"type": "SEARCH", "keywords": [k], "region": tk["region"],
                          "publishTime": tk["publishTime"], "sortType": tk["sortType"], "maxItems": tk["maxItems"], "waitSecs": 45}} for k in kws] if refresh else [],
        "tiktok_fields": "desc,create_time,share_url,video.duration,author.unique_id,author.follower_count,statistics.play_count,statistics.digg_count,statistics.comment_count,statistics.share_count,statistics.collect_count",
        "research_file": f"content/ideas/research/{day}.md" if refresh else None,
    }, ensure_ascii=False, indent=1))


if __name__ == "__main__":
    main()

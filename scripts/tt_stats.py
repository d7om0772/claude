#!/usr/bin/env python3
"""يلخّص نتائج Apify TikTok scraper في جدول قصير بدل ما تنقرأ البيانات الخام (ملفات ضخمة).

  python3 -I scripts/tt_stats.py <رابط output.results أو ملف.json> [--top 30] [--sort views|saves|shares|saverate] [--days 30] [--by-author]

الأعمدة: مشاهدات | حفظ% | مشاركة% | لايك% | مدة(ث) | حساب | تاريخ | الوصف
"""
import argparse, datetime, json, statistics as st, subprocess, sys

ap = argparse.ArgumentParser()
ap.add_argument('src'); ap.add_argument('--top', type=int, default=30); ap.add_argument('--sort', default='views')
ap.add_argument('--days', type=int, default=0); ap.add_argument('--by-author', action='store_true'); ap.add_argument('--min-views', type=int, default=0)
a = ap.parse_args()
if a.src.startswith('http'):
    raw = subprocess.run(['curl', '-sS', '--retry', '3', a.src.replace('view=overview&', '')], capture_output=True, check=True).stdout
else:
    raw = open(a.src, 'rb').read()
d = json.loads(raw)
if not isinstance(d, list): sys.exit('خطأ: ' + str(d)[:300])
rows, seen, now = [], set(), datetime.datetime.now()
for v in d:
    i = v.get('aweme_id')
    if not i or i in seen: continue
    seen.add(i); s = v.get('statistics') or {}; au = v.get('author') or {}
    ts = datetime.datetime.fromtimestamp(v.get('create_time') or 0); pc = s.get('play_count') or 0
    if a.days and (now - ts).days > a.days: continue
    if pc < a.min_views: continue
    g = lambda k: 100 * (s.get(k) or 0) / pc if pc else 0
    rows.append(dict(views=pc, saverate=g('collect_count'), sharerate=g('share_count'), likerate=g('digg_count'), saves=s.get('collect_count') or 0,
        shares=s.get('share_count') or 0, dur=round(((v.get('video') or {}).get('duration') or 0) / 1000), who=au.get('unique_id'), fol=au.get('follower_count') or 0,
        date=ts.date().isoformat(), desc=(v.get('desc') or '').replace('\n', ' ')[:140], id=i))
if not rows: sys.exit('لا نتائج (الحساب فاضي أو التشغيل ما خلص).')
if a.by_author:
    by = {}
    for r in rows: by.setdefault(r['who'], []).append(r)
    for w, L in sorted(by.items(), key=lambda x: -st.median(r['views'] for r in x[1])):
        print(f"{w} | متابعين {L[0]['fol']:,} | مقاطع {len(L)} | وسيط مشاهدات {st.median(r['views'] for r in L):,.0f} | وسيط حفظ {st.median(r['saverate'] for r in L):.2f}% | وسيط مدة {st.median(r['dur'] for r in L):.0f}ث")
    sys.exit()
rows.sort(key=lambda r: -r[a.sort])
print(f'{len(rows)} مقطع')
for r in rows[:a.top]:
    print(f"{r['views']:,} | {r['saverate']:.2f}% | {r['sharerate']:.2f}% | {r['likerate']:.1f}% | {r['dur']} | {r['who']} | {r['date']} | {r['desc']}")

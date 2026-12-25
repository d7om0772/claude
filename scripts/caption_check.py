#!/usr/bin/env python3
"""قواعد الكابشن والمنشور. يستخدمه موظف النشر قبل الجدولة، ويستخدمه الحارس (guard.py) غصب.
  caption_check.py tiktok pipeline/D/N/caption-tiktok.txt"""
import re, sys
from common import settings

HEALTH = r"علاج|يعالج|يحرق|حرق الدهون|ضغط الدم|سكري|السرطان|تنحيف|للمعدة|للقولون|طبي|مفيد لصحت|يضر صحت"


def caption_errors(platform, text):
    s = settings(); sp = s["sponsor"]; e = []
    if sp["caption_line"] not in [l.strip() for l in text.splitlines()]: e.append(f"سطر الرعاية ناقص أو متغيّر. لازم سطر لحاله: {sp['caption_line']}")
    if not re.search(re.escape(sp["mention"]) + r"(?![\w.])", text): e.append(f"المنشن {sp['mention']} ناقص")
    if len(text) > 2200: e.append(f"الكابشن {len(text)} حرف، والحد 2200")
    tags = re.findall(r"#[\w\u0600-\u06FF]+", text)
    if not 3 <= len(tags) <= (5 if platform == "tiktok" else 10): e.append(f"الهاشتاقات {len(tags)} (تيك توك 3-5، إنستقرام 3-10)")
    others = [m for m in re.findall(r"(?<!\w)@[\w.]+", text) if m.rstrip(".") not in (sp["mention"], "@taqteera")]
    if others: e.append("منشن لحساب ثاني: " + " ".join(others))
    if re.search(HEALTH, text): e.append("فيه ادعاء صحي")
    if re.search(r"https?://|www\.", text): e.append("ممنوع روابط")
    return e


if __name__ == "__main__":
    if len(sys.argv) != 3 or sys.argv[1] not in ("tiktok", "instagram"): sys.exit(__doc__)
    e = caption_errors(sys.argv[1], open(sys.argv[2], encoding="utf-8").read().strip())
    print("سليم ✓" if not e else "\n".join("✗ " + x for x in e)); sys.exit(bool(e))

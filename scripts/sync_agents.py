#!/usr/bin/env python3
"""ينقل model و effort من config/settings.json → agents إلى ملفات الموظفين. شغّله بعد أي تعديل هناك.  --check للتأكد بس"""
import re, sys
from common import ROOT, settings
bad = 0
for n, a in settings()["agents"].items():
    f = ROOT / f".claude/agents/{n}.md"; t = f.read_text(encoding="utf-8"); u = t
    for k in ("model", "effort"): u = re.sub(rf"(?m)^{k}: .*$", f"{k}: {a[k]}", u, count=1)
    if u != t:
        bad += 1; print("مختلف:" if "--check" in sys.argv else "تحدّث:", n)
        if "--check" not in sys.argv: f.write_text(u, encoding="utf-8")
print("متطابق" if not bad else ""); sys.exit(bool(bad and "--check" in sys.argv))

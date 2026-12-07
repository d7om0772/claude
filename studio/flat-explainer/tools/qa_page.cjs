// فحص المناطق الآمنة لكل نص ظاهر كل 6 فريمات + ثبات النص أثناء الثبات
const { chromium } = require("playwright");
(async () => {
  const tl = require(process.argv[3]);
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await p.goto(process.argv[2]); await p.evaluate(() => window.__ready);
  const viol = [], textPos = {};
  for (let f = 0; f < tl.frames; f += 6) {
    await p.evaluate(t => window.renderFrame(t), f / 60);
    const boxes = await p.evaluate(() => {
      const out = [];
      document.querySelectorAll(".tx, #cap .line, .lbl, .lat").forEach(el => {
        let n = el, vis = true; while (n && n !== document.body) { const cs = getComputedStyle(n); if (cs.display === "none" || +cs.opacity < 0.5) { vis = false; break; } n = n.parentElement; }
        if (!vis || el.closest("#phone")) return;   // شارة الجوال جزء من الجهاز
        const r = document.createRange(); r.selectNodeContents(el); const bb = r.getBoundingClientRect();
        if (bb.width < 2) return;
        out.push({ t: (el.textContent || "").trim().slice(0, 24), x0: bb.left, x1: bb.right, y0: bb.top, y1: bb.bottom });
      });
      return out;
    });
    for (const q of boxes) {
      const bad = q.y0 < 180 || q.y1 > 1500 || q.x0 < 118 || q.x1 > 962 || (q.x1 > 960 && q.y1 > 800 && q.y0 < 1600);
      if (bad) viol.push({ f, ...q });
    }
    textPos[f] = boxes;
  }
  // ثبات النص: نقارن مواضع النصوص بين بداية الثبات (+3 فريمات) ونهايته (−1)
  const moving = [];
  for (const sc of tl.scenes) {
    const a = sc.settle + 3, z = sc.trans_out - 1;
    const get = async f => { await p.evaluate(t => window.renderFrame(t), f / 60); return p.evaluate(() => Array.from(document.querySelectorAll(".tx, .lbl")).filter(e => { let n = e; while (n && n !== document.body) { if (getComputedStyle(n).display === "none") return false; n = n.parentElement; } return true; }).map(e => { const r = e.getBoundingClientRect(); return [Math.round(r.left * 10) / 10, Math.round(r.top * 10) / 10, (e.textContent || "").trim().slice(0, 16)]; })); };
    const A = await get(a), Z = await get(z);
    // العنوان فقط (الكبسولة يتغير عرضها مع المقاطع)
    const key = L => { const c = {}; return L.map(q => { c[q[2]] = (c[q[2]] || 0) + 1; return [q[2] + "#" + c[q[2]], q]; }); };   // نصوص مكررة (مثل "ثانية" مرتين)
    const zm = new Map(key(Z)); key(A).forEach(([kk, q]) => { const w = zm.get(kk); if (w && (Math.abs(q[0] - w[0]) > 0.5 || Math.abs(q[1] - w[1]) > 0.5)) moving.push({ scene: sc.n, text: q[2], a: q, z: w }); });
  }
  console.log(JSON.stringify({ safe_zone_violations: viol.slice(0, 20), n_viol: viol.length, title_moving_in_hold: moving }, null, 1));
  await b.close();
})();

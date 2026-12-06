/* =============================================================================
 scene.js — رحلة القهوة المختصة (Doodle Motion · 1080×1920)
 الخريطة (إحداثيات العالم): A الشجرة · B الثمرة · C التجفيف · D التحميص · E الطحن · F التحضير
 كل مشهد يبقى مرسوم مكانه، وفي النهاية الكاميرا تبتعد وتكشف الرحلة كاملة كخريطة.
============================================================================= */
const DURATION = 48.5;
window.WS = 1.2;
(function () {
  const C = PALETTE;
  const rad = (d) => (d * Math.PI) / 180;
  const R = ([x, y], deg) => { const a = rad(deg), c = Math.cos(a), s = Math.sin(a); return [x * c - y * s, x * s + y * c]; };
  const add = (a, b) => [a[0] + b[0], a[1] + b[1]];
  const mixHex = (h1, h2, k) => {
    const a = parseInt(h1.slice(1), 16), b = parseInt(h2.slice(1), 16);
    const ch = (s) => Math.round(lerp((a >> s) & 255, (b >> s) & 255, clamp01(k)));
    return `rgb(${ch(16)},${ch(8)},${ch(0)})`;
  };
  const colorRamp = (t, stops) => { // stops: [[t,hex],...]
    if (t <= stops[0][0]) return stops[0][1];
    for (let i = 1; i < stops.length; i++) if (t <= stops[i][0]) return mixHex(stops[i - 1][1], stops[i][1], E.io2((t - stops[i - 1][0]) / (stops[i][0] - stops[i - 1][0])));
    return stops[stops.length - 1][1];
  };

  /* ---------------- أشكال ---------------- */
  function ellPts(cx, cy, rx, ry, o = {}) {
    const st = o.start ?? -90, sw = o.sweep ?? 372, n = o.n || 96, wob = o.wob ?? 0.025, seed = o.seed ?? 1, rot = o.rot || 0;
    const pts = [];
    for (let i = 0; i <= n; i++) {
      const a = rad(st + (sw * i) / n);
      const w = 1 + wob * noise1(seed * 13.1 + (i / n) * 5);
      let p = [Math.cos(a) * rx * w, Math.sin(a) * ry * w];
      if (o.asym) p[1] *= 1 + o.asym * Math.cos(a);
      p = R(p, rot);
      pts.push([cx + p[0], cy + p[1]]);
    }
    return pts;
  }
  const ell = (cx, cy, rx, ry, o) => polyD(ellPts(cx, cy, rx, ry, o));
  const beanOutline = (rx, ry, seed = 1) => ell(0, 0, rx, ry, { start: 180, sweep: 366, wob: 0.035, seed, asym: 0.07 });
  function beanCrease(rx, ry) {
    const p = [];
    for (let i = 0; i <= 40; i++) { const u = i / 40; p.push([(-0.82 + 1.64 * u) * rx, 0.2 * ry * Math.sin(2 * Math.PI * u) * Math.pow(Math.sin(Math.PI * u), 0.4)]); }
    return polyD(p);
  }
  function leafD(L, W, bend = 0) {
    const top = [], bot = [], N = 60;
    for (let i = 0; i <= N; i++) {
      const u = i / N;
      const f = Math.pow(Math.sin(Math.PI * u), 0.8) * (1 - 0.2 * u) + 0.035 * Math.sin(u * Math.PI * 7) * Math.sin(Math.PI * u);
      const x = -L / 2 + L * u, yc = -bend * Math.sin(Math.PI * u);
      top.push([x, yc - (W / 2) * f]); bot.push([x, yc + (W / 2) * f]);
    }
    return polyD([...top, ...bot.reverse(), [-L / 2 + 6, -3]]);
  }
  function leafRib(L, bend = 0) {
    const p = [];
    for (let i = 0; i <= 30; i++) { const u = -0.06 + (0.94 * i) / 30; p.push([-L / 2 + L * u, -bend * Math.sin(Math.PI * Math.max(0, u))]); }
    return polyD(p);
  }
  function cubPts(p0, p1, p2, p3, n = 60) {
    const o = [];
    for (let i = 0; i <= n; i++) {
      const u = i / n, v = 1 - u;
      o.push([v * v * v * p0[0] + 3 * v * v * u * p1[0] + 3 * v * u * u * p2[0] + u * u * u * p3[0], v * v * v * p0[1] + 3 * v * v * u * p1[1] + 3 * v * u * u * p2[1] + u * u * u * p3[1]]);
    }
    return o;
  }
  const cubD = (...a) => polyD(cubPts(...a));
  function waveD(x0, y0, x1, y1, amp, cycles, n = 80) {
    const p = [];
    const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L;
    for (let i = 0; i <= n; i++) { const u = i / n, w = Math.sin(u * Math.PI * 2 * cycles) * amp; p.push([x0 + dx * u + nx * w, y0 + dy * u + ny * w]); }
    return polyD(p);
  }
  function heartPts(cx, cy, s, sy = 1, n = 90) {
    const p = [];
    for (let i = 0; i <= n; i++) {
      const a = Math.PI + (i / n) * Math.PI * 2 * 1.02;
      const x = 16 * Math.pow(Math.sin(a), 3), y = -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a));
      p.push([cx + x * s, cy + y * s * sy]);
    }
    return p;
  }

  /* ---------------- مكوّنات ---------------- */
  const at = (x, y, r = 0, s = 1) => () => ({ x, y, r, s });
  const G = (parent, tf, life) => new Group(parent, { tf: tf || at(0, 0), life });
  const S = (parent, d, o) => new Stroke(parent, d, o);
  const popS = (t, t0, dur = 0.45) => (t < t0 ? 0.0001 : E.back(clamp01((t - t0) / dur)));
  const bump = (t, t0, dur = 0.4, amp = 0.12) => 1 + amp * Math.sin(Math.PI * clamp01((t - t0) / dur)) * (1 - clamp01((t - t0) / dur));

  function bean(parent, o) {
    const g = new Group(parent, { tf: o.tf || at(o.x, o.y, o.r || 0, o.s ?? 1), life: o.life });
    const d = o.dur ?? 0.5, w = o.w || 5;
    const out = S(g, beanOutline(o.rx, o.ry, o.seed || 1), { w, draw: [o.t0, d * 0.7], fill: o.fill || C.brown, fillIn: [o.t0 + d * 0.55, 0.25], fillOff: o.fillOff || [5, 4], fillColor: o.fillColor, n: 90, ...(o.outO || {}) });
    const cr = S(g, beanCrease(o.rx, o.ry), { w: w * 0.9, draw: [o.t0 + d * 0.6, d * 0.4], n: 40, ...(o.crO || {}) });
    return { g, out, cr };
  }
  function cherry(parent, x, y, r, t0, o = {}) {
    const g = new Group(parent, { tf: o.tf || ((t) => ({ x, y, r: o.r || 0, s: popS(t, t0, 0.5) })) });
    S(g, ell(0, 0, r, r, { start: -110, sweep: 368, wob: 0.03, seed: x * 0.01 + y }), { w: o.w || 5, draw: [t0, 0.3], fill: C.cherry, fillIn: [t0 + 0.15, 0.25], fillOff: [3, 3] });
    S(g, polyD(ellPts(0, 0, r * 0.58, r * 0.58, { start: 200, sweep: 55, wob: 0 })), { w: Math.max(3, r * 0.16), color: C.cream, draw: [t0 + 0.3, 0.2] });
    S(g, polyD([[-r * 0.25, r * 0.95], [0, r * 0.8], [r * 0.25, r * 0.95]]), { w: 3.5, draw: [t0 + 0.32, 0.15] });
    return g;
  }
  function spark(parent, x, y, s, t0, rot = 0) {
    const g = G(parent, at(x, y, rot, s));
    [-40, 0, 40].forEach((a, i) => {
      const p0 = R([0, -34], a), p1 = R([0, -70 + (i === 1 ? -14 : 0)], a);
      S(g, polyD([p0, p1]), { w: 5.5, draw: [t0 + i * 0.05, 0.18, "out"], erase: [t0 + 0.55 + i * 0.05, 0.2] });
    });
    return g;
  }
  function arrow(parent, pts, t0, dur = 0.4, o = {}) {
    const g = G(parent);
    const s = S(g, polyD(pts), { w: o.w || 4.5, draw: [t0, dur, "out"], color: o.color });
    const n = pts.length, e = pts[n - 1], pr = pts[n - 4] || pts[0];
    const ang = Math.atan2(e[1] - pr[1], e[0] - pr[0]) * 180 / Math.PI;
    const h1 = add(e, R([-26, -15], ang)), h2 = add(e, R([-26, 15], ang));
    S(g, polyD([h1, e, h2]), { w: o.w || 4.5, draw: [t0 + dur * 0.85, 0.18, "out"], color: o.color });
    return g;
  }
  function underline(parent, x0, x1, y, t0, dur = 0.45, o = {}) {
    const p = [];
    for (let i = 0; i <= 50; i++) { const u = i / 50; p.push([lerp(x1, x0, u), y + Math.sin(u * Math.PI * 3.2) * 6 + u * 8]); }
    return S(parent, polyD(p), { w: o.w || 6, color: o.color || C.brown, draw: [t0, dur, "out"], erase: o.erase });
  }

  const W = G(null); // جذر العالم

  // رسومات صغيرة تطلع على طريق الخط لحظة مروره (حبة، نقاط، شرارة، دوامة)
  function routeDoodles(pts, snake, seed = 0) {
    const [t0, dur, len, ez] = snake;
    const headU = (t) => Math.min(1, P(t, t0, dur, ez || "io2") * (1 + len));
    const tAt = (u) => { for (let k = 0; k <= 200; k++) { const t = t0 + (dur * k) / 200; if (headU(t) >= u) return t; } return t0 + dur; };
    [0.16, 0.32, 0.5, 0.68, 0.84].forEach((u, j) => {
      const i = Math.round(u * (pts.length - 1)), p = pts[i], q = pts[Math.min(pts.length - 1, i + 2)], o = pts[Math.max(0, i - 2)];
      const dx = q[0] - o[0], dy = q[1] - o[1], L = Math.hypot(dx, dy) || 1, side = j % 2 ? 1 : -1;
      const x = p[0] + (-dy / L) * 130 * side, y = p[1] + (dx / L) * 130 * side, ta = tAt(u) + 0.05, kind = (j + seed) % 4;
      if (kind === 0) bean(W, { rx: 42, ry: 28, t0: ta, dur: 0.3, w: 5, fill: C.light, seed: 60 + j + seed, tf: (t) => ({ x, y, r: 30 * side + Math.sin(t * 2 + j) * 8, s: popS(t, ta, 0.4) }) });
      else if (kind === 1) { const g = new Group(W, { tf: (t) => ({ x, y, r: 0, s: popS(t, ta, 0.35) }) }); [[-36, 6], [0, -16], [36, 10]].forEach(([a, b], m) => S(g, ell(a, b, 12, 12, { start: 0, sweep: 360, wob: 0 }), { w: 5, draw: [ta + m * 0.05, 0.15], fill: C.brown2, fillIn: [ta + 0.1, 0.15], fillOff: [0, 0] })); }
      else if (kind === 2) spark(W, x, y, 1.05, ta, side * 40 + 90);
      else { const sp = []; for (let k = 0; k <= 50; k++) { const a = (k / 50) * Math.PI * 4.2, r = 6 + 38 * (k / 50); sp.push([x + Math.cos(a) * r, y + Math.sin(a) * r]); } S(W, polyD(sp), { w: 5, color: C.brown2, draw: [ta, 0.35, "out"] }); }
    });
  }
  const HUD = new Group(null, { root: "hud" });

  /* ======================= A — الحبة ← الورقة ← شجرة البن ======================= */
  const bz = (u, p0, c, p2) => [(1 - u) ** 2 * p0[0] + 2 * u * (1 - u) * c[0] + u * u * p2[0], (1 - u) ** 2 * p0[1] + 2 * u * (1 - u) * c[1] + u * u * p2[1]];
  const BR = [[-840, 150], [-60, -120], [840, 60]];
  const nodeU = [0.17, 0.4, 0.62, 0.83];
  const nodes = nodeU.map((u) => bz(u, ...BR));
  const MAIN = { L: 380, W: 182, rot: -42, bend: 12 };
  const mainBase = nodes[1];
  const mainC = add(mainBase, R([MAIN.L / 2, 0], MAIN.rot));
  const bx = mainC[0], by = mainC[1];

  // جبال (خلف الشجرة)
  const mtn = G(W);
  S(mtn, polyD([[-980, -300], [-760, -470], [-610, -360], [-420, -600], [-210, -400], [-40, -520], [140, -380], [360, -640], [560, -420], [720, -520], [980, -330]]), { w: 5, color: C.brown2, draw: [6.7, 1.1, "io"], n: 220 });
  S(mtn, polyD([[-470, -540], [-420, -560], [-380, -520], [-350, -550]]), { w: 4, color: C.brown2, draw: [7.5, 0.25] });
  S(mtn, polyD([[310, -580], [360, -600], [400, -560], [430, -585]]), { w: 4, color: C.brown2, draw: [7.6, 0.25] });
  // غيمة صغيرة
  S(mtn, polyD([...ellPts(-640, -690, 60, 30, { start: 180, sweep: 180, wob: 0 }), ...ellPts(-560, -700, 50, 40, { start: 180, sweep: 180, wob: 0 }), [-505, -690], [-700, -690]]), { w: 4, color: C.brown2, draw: [7.7, 0.5] });

  // الغصن: ينمو من قاعدة الورقة للجهتين
  const branch = G(W);
  const brPts = []; for (let i = 0; i <= 120; i++) brPts.push(bz(i / 120, ...BR));
  const iMain = Math.round(nodeU[1] * 120);
  S(branch, polyD(brPts.slice(0, iMain + 1).reverse()), { w: 9, color: C.dark, draw: [5.35, 0.9, "out"] });
  S(branch, polyD(brPts.slice(iMain)), { w: 9, color: C.dark, draw: [5.35, 1.1, "out"] });

  // الأوراق
  const leaves = [];
  const leafSpecs = [
    [0, -55, 350, 165, 0.25], [0, 40, 330, 155, -0.15],
    [1, 50, 360, 168, -0.2],
    [2, -52, 372, 175, 0.3], [2, 38, 340, 158, -0.1],
    [3, -14, 360, 165, 0.2], [3, 26, 320, 150, -0.2],
  ];
  leafSpecs.forEach(([ni, rot, L, Wd, bd], k) => {
    const base = nodes[ni], c = add(base, R([L / 2, 0], rot));
    const t0 = 5.75 + k * 0.13;
    const g = new Group(W, { tf: (t) => ({ x: c[0], y: c[1], r: rot + Math.sin(t * 1.3 + k) * 1.5, s: 1 }) });
    S(g, leafD(L, Wd, bd * 30), { w: 5, draw: [t0, 0.5], fill: C.beige, fillIn: [t0 + 0.35, 0.3], fillOff: [6, 5], hatch: k % 3 === 0 ? "hatch" : null, hatchIn: [t0 + 0.5, 0.3] });
    S(g, leafRib(L, bd * 30), { w: 4, draw: [t0 + 0.3, 0.3] });
    leaves.push(g);
  });

  // الحبة ← الورقة الرئيسية
  const beanG = new Group(W, {
    tf: (t) => ({ x: bx, y: by, r: MAIN.rot + Math.sin(t * 2.1) * 2.2 * (1 - P(t, 4.6, 0.6)), s: (t < 1.45 ? 1 : bump(t, 1.45, 0.55, 0.14)) * (1 + 0.06 * P(t, 4.6, 0.4) - 0.06 * P(t, 5.0, 0.5)) }),
  });
  // خط الدخول: يجي من خارج الكادر ويتحول لحدود الحبة
  const beanStart = add([bx, by], R([-175, 0], MAIN.rot));
  S(W, polyD(cubPts([bx + 760, by + 980], [bx + 380, by + 700], [beanStart[0] - 420, beanStart[1] + 90], beanStart, 80)), { w: 6, snake: [0.0, 0.62, 0.55, "io2"] });
  const beanOut = S(beanG, beanOutline(175, 118, 3), {
    w: 7, n: 160, draw: [0.4, 0.75, "io2"], fill: C.brown, fillIn: [1.05, 0.35], fillOff: [9, 8],
    fillColor: (t) => colorRamp(t, [[4.7, C.brown], [5.5, C.beige]]),
    hatch: "hatch", hatchFn: (t) => P(t, 1.25, 0.3, "out2") * (1 - P(t, 4.6, 0.3)),
    morph: [{ t0: 4.65, dur: 0.95, d: leafD(MAIN.L, MAIN.W, MAIN.bend), ease: "io", bulge: 22 }],
  });
  S(beanG, beanCrease(175, 118), { w: 6.5, n: 100, draw: [1.0, 0.45, "io2"], morph: [{ t0: 4.65, dur: 0.95, d: leafRib(MAIN.L, MAIN.bend), ease: "io", bulge: 14 }] });

  spark(W, bx - 280, by - 80, 1.1, 1.55, -70);
  spark(W, bx + 275, by + 70, 1, 1.65, 110);

  // العنوان
  new Text(W, "title1", { x: bx, y: by - 470, size: 112, t0: 1.25, dur: 0.65, erase: [4.35, 0.5] });
  new Text(W, "title2", { x: bx, y: by - 318, size: 120, t0: 1.75, dur: 1.15, fill: C.brown, color: C.ink, erase: [4.4, 0.55] });
  underline(W, bx - 330, bx + 330, by - 262, 2.85, 0.5, { erase: [4.45, 0.4] });
  new Text(W, "sub", { x: bx, y: by + 370, size: 74, t0: 3.0, dur: 1.0, erase: [4.4, 0.5] });

  // عناقيد الكرز
  const clusters = [];
  const clusterSpec = [[0, [[-10, 55, 30], [30, 75, 27], [-35, 92, 26]]], [1, [[10, 60, 31], [-30, 80, 28], [25, 100, 27], [-2, 118, 25]]], [2, [[-5, 58, 30], [32, 82, 28], [-30, 92, 27]]], [3, [[-8, 52, 32], [30, 72, 29], [-32, 86, 28], [6, 108, 30]]]];
  let ci = 0;
  clusterSpec.forEach(([ni, list]) => {
    const n = nodes[ni];
    const arr = [];
    list.forEach(([dx, dy, r]) => { dx *= 1.3; dy *= 1.25; r *= 1.3; arr.push({ x: n[0] + dx, y: n[1] + dy, r, g: cherry(W, n[0] + dx, n[1] + dy, r, 6.35 + ci * 0.06) }); ci++; });
    clusters.push(arr);
  });
  // نصوص A
  new Text(W, "tree", { x: 0, y: -905, size: 92, t0: 6.45, dur: 1.15 });
  new Text(W, "high", { x: 0, y: -785, size: 62, t0: 7.55, dur: 0.8, fill: C.brown, shadow: false });
  // تقطف الناضجة فقط — عند العنقود الأخير
  const cl = nodes[3];
  new Text(W, "pick", { x: cl[0] - 20, y: cl[1] - 430, size: 50, t0: 9.75, dur: 1.15, fill: C.brown });
  underline(W, cl[0] - 290, cl[0] + 250, cl[1] - 392, 10.8, 0.4, { w: 5 });
  // دائرة حول الثمرة المختارة
  const chosen = clusters[3][3];
  S(W, ell(chosen.x, chosen.y, 68, 64, { start: -60, sweep: 395, wob: 0.06, seed: 5 }), { w: 4.5, color: C.brown, draw: [10.55, 0.45, "out"] });

  /* ======================= A → B: خط يخرج من الثمرة ويطلع من الكادر ======================= */
  const B = { x: 1700, y: 250, r: 270 };
  const connAB = cubPts([chosen.x + 10, chosen.y + 30], [chosen.x + 260, chosen.y + 420], [B.x - 640, B.y - 520], [B.x, B.y - B.r], 140);
  S(W, polyD(connAB), { w: 3, color: C.light, draw: [11.35, 1.35, "io2"], n: 200 }); // أثر خفيف يبقى للخريطة
  const snakeAB = S(W, polyD(connAB), { w: 7, snake: [11.35, 1.35, 0.3, "io2"], n: 200 });
  routeDoodles(connAB, [11.35, 1.35, 0.3, "io2"], 0);

  /* ======================= B — الثمرة من الداخل ======================= */
  const cherryB = new Group(W, { tf: (t) => ({ x: B.x, y: B.y, r: Math.sin(t * 1.7) * 1.5, s: bump(t, 13.85, 0.45, 0.07) }) });
  const bigOut = S(cherryB, ell(0, 0, B.r, B.r, { start: -90, sweep: 366, wob: 0.025, seed: 9 }), { w: 8, n: 180, draw: [12.25, 0.7, "io2"], fill: C.cherry, fillIn: [13.15, 0.3], fillOff: [10, 9] });
  // تظليل
  const shade = [...ellPts(0, 0, B.r - 10, B.r - 10, { start: -10, sweep: 150, wob: 0 }), ...ellPts(-40, -40, B.r - 10, B.r - 10, { start: 140, sweep: -150, wob: 0 }).slice(1)];
  S(cherryB, polyD(shade), { noStroke: true, hatch: "hatchL", hatchIn: [13.35, 0.3], fillOut: [14.0, 0.25] });
  S(cherryB, polyD(ellPts(0, 0, B.r * 0.72, B.r * 0.72, { start: 200, sweep: 50, wob: 0 })), { w: 12, color: C.cream, draw: [13.4, 0.25], erase: [14.0, 0.2] });
  // العنق والورقة الصغيرة
  S(cherryB, polyD(cubPts([0, -B.r + 4], [-6, -B.r - 60], [30, -B.r - 110], [70, -B.r - 140], 30)), { w: 8, color: C.dark, draw: [13.1, 0.35] });
  const lf = G(cherryB, at(150, -B.r - 150, -18));
  S(lf, leafD(170, 80, 6), { w: 5, draw: [13.3, 0.4], fill: C.beige, fillIn: [13.6, 0.3] });
  S(lf, leafRib(170, 6), { w: 3.5, draw: [13.5, 0.25] });
  // خط القطع: من خارج الكادر يسار → يمين
  S(W, polyD([[B.x - 760, B.y + 10], [B.x - 300, B.y - 4], [B.x + 300, B.y + 8], [B.x + 760, B.y - 6]]), { w: 6, snake: [13.6, 0.5, 0.45, "io"], n: 80 });
  // المقطع: اللب + البذرتين
  const pulp = S(cherryB, ell(0, 0, B.r - 42, B.r - 42, { start: -90, sweep: 364, wob: 0.03, seed: 4 }), { w: 5, draw: [14.0, 0.45], fill: C.beige2, fillIn: [14.15, 0.3], fillOff: [0, 0] });
  const halfD = (side) => {
    // نصف حبة (شكل D) جهة side: -1 يسار، 1 يمين — الجهة المسطحة للداخل
    const pts = [];
    const fx = side * 10;
    for (let i = 0; i <= 50; i++) { const a = rad(-90 - side * (180 * i) / 50); pts.push([fx + Math.cos(a) * 125 * (side < 0 ? 1 : 1), Math.sin(a) * 140]); }
    pts.push([fx, -140]);
    return polyD(pts.map(([x, y]) => [x, y]));
  };
  // البذرتين: مجموعة خاصة لأنها بتنط وتطيح للمشهد اللي بعده
  const C2 = { x: 1700, y: 2250 }; // سرير التجفيف
  const seedPath = (side) => (t) => {
    const x0 = B.x + side * 72, y0 = B.y;
    const up = P(t, 16.0, 0.35, "out");
    const fall = P(t, 16.35, 1.0, "in2");
    const land = [C2.x + side * 55, C2.y - 26];
    const y = y0 - 70 * up + (land[1] - (y0 - 70)) * fall;
    const x = x0 + side * 40 * up + (land[0] - (x0 + side * 40)) * fall;
    const settle = t > 17.35 ? bump(t, 17.35, 0.35, 0.18) : 1;
    return { x, y, r: side * (8 + 160 * fall) + (t > 17.35 ? side * 10 : 0), s: (1 - 0.55 * P(t, 16.1, 0.6)) * settle };
  };
  const seeds = [-1, 1].map((side) => {
    const g = new Group(W, { tf: (t) => (t < 16.0 ? { x: B.x + side * 72, y: B.y, r: 0, s: 1 } : seedPath(side)(t)) });
    const d0 = (() => { const pts = []; const fx = -side * 62; for (let i = 0; i <= 60; i++) { const a = rad(side < 0 ? 90 + (180 * i) / 60 : -90 + (180 * i) / 60); pts.push([fx + Math.cos(a) * 148, Math.sin(a) * 172]); } pts.push([fx, side < 0 ? 172 : -172]); return polyD(pts); })();
    // الهدف: حبة كاملة بيضاوية بالطول
    const target = polyD(ellPts(0, 0, 80, 115, { start: side < 0 ? 90 : -90, sweep: 362, wob: 0.03, seed: 7 }));
    S(g, d0, { w: 6, draw: [14.35, 0.45], fill: C.beige, fillIn: [14.65, 0.3], fillOff: [6, 5], n: 140, fillColor: (t) => colorRamp(t, [[16.0, C.beige], [16.6, "#C9AE88"]]), morph: [{ t0: 16.0, dur: 0.5, d: target, ease: "io", bulge: 10 }] });
    const curl = polyD(cubPts([-side * 20, -105], [side * 25, -50], [-side * 45, 50], [-side * 5, 110], 30));
    S(g, curl, { w: 5, draw: [14.7, 0.3], morph: [{ t0: 16.0, dur: 0.5, d: polyD(cubPts([0, -90], [-24, -35], [24, 35], [0, 90], 30)), ease: "io" }] });
    return g;
  });
  new Text(W, "two", { x: B.x, y: B.y - 520, size: 84, t0: 14.55, dur: 1.05 });
  new Text(W, "skin", { x: B.x - 300, y: B.y + 420, size: 54, t0: 15.25, dur: 0.6, fill: C.brown, shadow: false });
  arrow(W, cubPts([B.x - 300, B.y + 360], [B.x - 300, B.y + 320], [B.x - 280, B.y + 280], [B.x - 205, B.y + 205], 20), 15.15, 0.35);
  new Text(W, "pulp", { x: B.x + 310, y: B.y + 420, size: 54, t0: 15.45, dur: 0.5, fill: C.brown, shadow: false });
  arrow(W, cubPts([B.x + 310, B.y + 360], [B.x + 310, B.y + 300], [B.x + 260, B.y + 250], [B.x + 170, B.y + 175], 20), 15.35, 0.35);
  // خطوط حركة للسقوط
  [-1, 1].forEach((side) => {
    const pth = []; for (let i = 0; i <= 60; i++) { const tt = 16.0 + (i / 60) * 1.35; const p = seedPath(side)(tt); pth.push([p.x, p.y]); }
    S(W, polyD(pth), { w: 4, color: C.brown2, snake: [16.05, 1.35, 0.18, "lin"], n: 120 });
  });

  /* ======================= C — التجفيف تحت الشمس ======================= */
  const bed = G(W, at(C2.x, C2.y));
  S(bed, polyD([[-330, -45], [330, -45], [390, 45], [-390, 45], [-330, -45]]), { w: 6, draw: [16.65, 0.6], fill: C.beige2, fillIn: [17.0, 0.3], fillOff: [6, 6] });
  S(bed, polyD([[-390, 45], [-390, 70], [390, 70], [390, 45]]), { w: 5, draw: [16.95, 0.35] });
  [[-360, 70, -365, 260], [360, 70, 365, 260], [-300, -45, -300, 200], [300, -45, 300, 200]].forEach(([a, b, c, d], i) => S(bed, polyD([[a, b], [c, d]]), { w: 5.5, draw: [17.05 + i * 0.05, 0.3] }));
  // شبكة
  const mesh = []; for (let k = 0; k <= 12; k++) { const x = -330 + k * 55; mesh.push([x, -45], [x + (k % 2 ? 30 : -30) + 30, 45]); }
  S(bed, polyD(mesh.slice(0, 24)), { w: 2.5, color: C.light, draw: [17.1, 0.5] });
  // حبوب منثورة على السرير
  const bedBeans = [];
  for (let k = 0; k < 16; k++) {
    const u = hash(k * 3.3), v = hash(k * 7.7 + 1);
    const x = -300 + ((k * 41) % 600) + u * 25, y = -28 + v * 52;
    if (Math.abs(x) < 110 && Math.abs(y) < 60) continue;
    const t0 = 17.35 + k * 0.045;
    bedBeans.push(bean(bed, { rx: 28, ry: 19, x, y, r: hash(k) * 180, t0, dur: 0.35, w: 3.6, fill: k % 3 ? "#C9AE88" : C.light, seed: k, tf: ((xx, yy, rr) => (t) => ({ x: xx, y: yy, r: rr, s: popS(t, t0, 0.35) }))(x, y, hash(k) * 180) }));
  }
  // الشمس
  const SUN = { x: C2.x + 245, y: C2.y - 450, r: 118 };
  const sunG = new Group(W, { tf: (t) => ({ x: SUN.x, y: SUN.y, r: t * 14, s: bump(t, 17.95, 0.5, 0.1) }) });
  S(sunG, ell(0, 0, SUN.r, SUN.r, { start: 0, sweep: 368, seed: 2 }), { w: 7, draw: [17.5, 0.5], fill: C.light, fillIn: [17.85, 0.3], fillOff: [7, 6] });
  S(sunG, polyD(ellPts(0, 0, SUN.r * 0.62, SUN.r * 0.62, { start: 200, sweep: 60, wob: 0 })), { w: 8, color: C.cream, draw: [18.0, 0.25] });
  const RAYS = 12;
  for (let k = 0; k < RAYS; k++) {
    const a = (360 / RAYS) * k;
    const r0 = SUN.r + 32, r1 = 1500;
    const short = 55 / (r1 - r0);
    const p0 = R([r0, 0], a), p1 = R([r1, 0], a);
    S(sunG, polyD([p0, p1]), {
      w: 7, n: 30,
      vis: (t) => {
        const d = P(t, 17.8 + k * 0.03, 0.25, "out") * short;
        const ext = P(t, 20.1 + (k % 3) * 0.04, 0.55, "in2") * (1 - P(t, 21.6, 0.5, "io2"));
        const len = (k % 2 ? 0.75 : 1) * d + ext * (1 - short);
        return [0, len];
      },
    });
  }
  // موجات حرارة
  [-150, 0, 150].forEach((dx, i) => {
    S(W, waveD(C2.x + dx, C2.y - 90, C2.x + dx, C2.y - 300, 14, 2.2), {
      w: 4.5, color: C.brown2, n: 80,
      vis: (t) => { if (t < 18.0) return [0, 0]; const ph = ((t - 18.0) / 1.3 + i * 0.33) % 1; return [Math.max(0, ph * 1.5 - 0.5), Math.min(1, ph * 1.5)]; },
      pts: (t, p) => p.map(([x, y], j) => [x + Math.sin(j * 0.25 - t * 6 + i) * 6, y]),
      opacity: (t) => 1 - P(t, 20.2, 0.4),
    });
  });
  new Text(W, "dry", { x: C2.x - 40, y: C2.y - 695, size: 86, t0: 18.25, dur: 1.1 });

  /* ======================= C → D: شعاع يمتد ويمشي للمحمصة ======================= */
  const D = { x: 250, y: 2450, r: 230 };
  const connCD = cubPts([SUN.x - 40, SUN.y + 20], [SUN.x - 700, SUN.y + 120], [D.x + 900, D.y - 260], [D.x + D.r, D.y], 140);
  S(W, polyD(connCD), { w: 3, color: C.light, draw: [20.55, 1.4, "io2"], n: 200 });
  const snakeCD = S(W, polyD(connCD), { w: 7, snake: [20.55, 1.4, 0.3, "io2"], n: 200 });
  routeDoodles(connCD, [20.55, 1.4, 0.3, "io2"], 1);

  /* ======================= D — التحميص ======================= */
  const roast = new Group(W, { tf: (t) => ({ x: D.x, y: D.y, r: 0, s: 1 + (t > 23 && t < 26.4 ? Math.sin(t * 40) * 0.0025 : 0) }) });
  S(roast, ell(0, 0, D.r, D.r, { start: 0, sweep: 364, seed: 3 }), { w: 8, n: 180, draw: [21.5, 0.75], fill: C.light, fillIn: [22.3, 0.35], fillOff: [9, 8], hatch: "hatch", hatchIn: [22.6, 0.3] });
  // تظليل نصف القرص
  S(roast, polyD([...ellPts(0, 0, D.r - 6, D.r - 6, { start: 10, sweep: 150, wob: 0 }), ...ellPts(-30, -30, D.r - 6, D.r - 6, { start: 150, sweep: -140, wob: 0 })]), { noStroke: true, hatch: "hatch", hatchIn: [22.6, 0.3] });
  S(roast, ell(0, 10, 132, 132, { start: 0, sweep: 364, seed: 6 }), { w: 6, draw: [22.25, 0.45], fill: C.beige2, fillIn: [22.45, 0.25], fillOff: [0, 0] });
  S(roast, ell(0, 10, 116, 116, { start: 180, sweep: 362, seed: 8 }), { w: 4, draw: [22.4, 0.4], fill: C.cream, fillIn: [22.55, 0.25], fillOff: [0, 0] });
  S(roast, polyD([[-150, -390], [150, -390], [48, -262], [48, -226], [-48, -226], [-48, -262], [-150, -390]]), { w: 6, draw: [22.35, 0.55], fill: C.beige, fillIn: [22.7, 0.3], fillOff: [6, 5] });
  S(roast, polyD([[150, -175], [150, -400], [205, -400], [205, -140]]), { w: 6, draw: [22.5, 0.4] });
  S(roast, polyD([[130, -405], [225, -405]]), { w: 7, draw: [22.75, 0.2] });
  S(roast, polyD([[-150, 172], [-205, 345]]), { w: 6, draw: [22.6, 0.3] });
  S(roast, polyD([[150, 172], [205, 345]]), { w: 6, draw: [22.65, 0.3] });
  S(roast, polyD([[-250, 345], [250, 345]]), { w: 6, draw: [22.75, 0.35] });
  S(roast, polyD([[116, 20], [175, 52], [190, 46]]), { w: 6, draw: [22.8, 0.25] });
  S(roast, ell(195, 50, 13, 13, { start: 0, sweep: 360 }), { w: 5, draw: [22.95, 0.2], fill: C.dark, fillIn: [23.05, 0.2], fillOff: [0, 0] });
  // لهب يرفرف
  [-80, 0, 80].forEach((fx, i) => {
    const base = [];
    for (let k = 0; k <= 40; k++) { const a = rad(90 + (360 * k) / 40); const r = 1; base.push([fx + Math.cos(a) * 26 * (1 - 0.6 * Math.max(0, -Math.sin(a))), 310 + Math.sin(a) * 34 - (Math.sin(a) < 0 ? 30 * Math.pow(-Math.sin(a), 3) : 0)]); }
    S(roast, polyD(base), {
      w: 5, n: 60, draw: [22.85 + i * 0.07, 0.3], fill: C.brown2, fillIn: [23.0, 0.2], fillOff: [3, 2], closed: true,
      pts: (t, p) => p.map(([x, y], j) => { const k = (310 + 34 - y) / 100; return [x + noise1(t * 7 + i * 5 + j * 0.05) * 9 * k, 310 + 34 - (310 + 34 - y) * (1 + 0.28 * noise1(t * 9 + i * 3))]; }),
    });
  });
  // حبوب تدور داخل النافذة ولونها يتدرّج
  const clip = el("clipPath", { id: "drumClip" }, document.querySelector("defs"));
  el("circle", { cx: D.x, cy: D.y + 10, r: 112 }, clip);
  const tumble = new Group(W, { attrs: { "clip-path": "url(#drumClip)" } });
  const roastColor = (t) => colorRamp(t, [[23.4, "#D8C2A0"], [24.6, C.light], [25.4, C.brown2], [26.1, C.dark]]);
  for (let k = 0; k < 8; k++) {
    const rr = 45 + (k % 3) * 22, ph = (k / 8) * Math.PI * 2;
    bean(tumble, {
      rx: 24, ry: 16, t0: 23.0 + k * 0.05, dur: 0.3, w: 3.5, seed: k + 20,
      fillColor: roastColor,
      tf: (t) => { const a = ph - Math.max(0, t - 23) * 2.6 - (k % 2) * 0.3; return { x: D.x + Math.cos(a) * rr, y: D.y + 10 + Math.sin(a) * rr + Math.abs(Math.sin(a * 2)) * 10, r: (a * 180) / Math.PI * 1.3, s: popS(t, 23.0 + k * 0.05, 0.3) }; },
    });
  }
  // دخان
  [0, 1, 2].forEach((i) => {
    S(W, waveD(D.x + 178, D.y - 420, D.x + 200, D.y - 560, 12, 1.6), {
      w: 5, color: C.brown2, n: 60,
      vis: (t) => { if (t < 23.1) return [0, 0]; const ph = ((t - 23.1) / 1.2 + i / 3) % 1; return [Math.max(0, ph * 1.6 - 0.6), Math.min(1, ph * 1.6)]; },
      pts: (t, p) => p.map(([x, y], j) => [x + Math.sin(j * 0.2 - t * 5 + i * 2) * 8, y]),
    });
  });
  new Text(W, "roast", { x: D.x, y: D.y - 545, size: 82, t0: 23.2, dur: 1.2 });
  // مقياس التحميص
  const scaleY = D.y + 445;
  const rs = [["light", -260, "#C79A6B"], ["med", 0, C.brown2], ["dark", 260, C.dark]];
  rs.forEach(([id, dx, col], i) => {
    const t0 = 24.45 + i * 0.25;
    bean(W, { rx: 54, ry: 36, t0, dur: 0.45, w: 4.5, fill: col, seed: 30 + i, tf: (t) => ({ x: D.x + dx, y: scaleY, r: -20, s: popS(t, t0, 0.45) * (1 + 0.15 * Math.max(0, 1 - Math.abs(t - (24.9 + i * 0.55)) / 0.25)) }) });
    new Text(W, id, { x: D.x + dx, y: scaleY + 105, size: 52, t0: t0 + 0.25, dur: 0.45, fill: C.brown, shadow: false });
  });
  // مؤشر يتحرك مع لون الحبوب
  const ptr = new Group(W, { tf: (t) => ({ x: D.x + kf(t, [[24.9, -260], [25.45, 0, "io"], [26.0, 260, "io"]]), y: scaleY - 58, s: popS(t, 24.8, 0.3) }) });
  S(ptr, polyD([[-16, -26], [0, 0], [16, -26]]), { w: 5, draw: [24.8, 0.2] });

  /* ======================= D → E: حبة تنقذف وتطيح للمطحنة ======================= */
  const EE = { x: 250, y: 4350 };
  const ejectPts = cubPts([D.x + 40, D.y + 10], [D.x + 560, D.y - 260], [D.x + 700, EE.y - 1300], [EE.x, EE.y - 150 * 1.25 - 10], 140);
  const ejectSnake = S(W, polyD(ejectPts), { w: 5, color: C.brown2, snake: [26.35, 1.3, 0.16, "io2"], n: 200 });
  S(W, polyD(ejectPts), { w: 2.5, color: C.light, draw: [26.35, 1.3, "io2"], n: 200 });
  routeDoodles(ejectPts, [26.35, 1.3, 0.16, "io2"], 2);
  bean(W, {
    rx: 30, ry: 20, t0: 26.2, dur: 0.25, w: 4, fill: C.dark, seed: 44,
    tf: (t) => { const h = ejectSnake.head(t); return { x: h.x, y: h.y, r: t * 600, s: popS(t, 26.2, 0.3) * (1 - P(t, 27.62, 0.15, "in2")) }; },
    life: [26.1, 27.8],
  });

  /* ======================= E — الطحن ======================= */
  const GS = 1.25;
  const grinder = new Group(W, { tf: (t) => ({ x: EE.x, y: EE.y, r: t > 28 && t < 31 ? Math.sin(t * 30) * 0.4 : 0, s: GS * bump(t, 27.65, 0.4, 0.06) }) });
  const body = "M-105,-150 L105,-150 L105,170 Q105,190 85,190 L-85,190 Q-105,190 -105,170 Z";
  S(grinder, body, { w: 7, draw: [27.05, 0.6], fill: C.light, fillIn: [27.5, 0.3], fillOff: [8, 7], hatch: "hatch", hatchIn: [27.7, 0.3], n: 160 });
  S(grinder, polyD([[-105, -95], [105, -95]]), { w: 4.5, draw: [27.4, 0.25] });
  S(grinder, polyD([[-105, 130], [105, 130]]), { w: 4.5, draw: [27.45, 0.25] });
  S(grinder, ell(0, -150, 122, 26, { start: 180, sweep: 364, seed: 4 }), { w: 6, draw: [27.25, 0.45], fill: C.beige2, fillIn: [27.55, 0.25], fillOff: [0, 0] });
  S(grinder, polyD([[0, -152], [0, -238]]), { w: 7, draw: [27.55, 0.2] });
  const crankAng = (t) => -Math.PI / 2 * 0 + Math.max(0, t - 28.0) * (5.5 + 2 * Math.min(1, Math.max(0, t - 28.0)));
  const armEnd = (t) => { const a = crankAng(t); return [Math.cos(a) * 150, -238 + Math.sin(a) * 34]; };
  S(grinder, polyD([[0, -238], [150, -238]]), { w: 8, draw: [27.65, 0.25], n: 20, pts: (t, p) => { const e = armEnd(t); return p.map((_, j) => [lerp(0, e[0], j / (p.length - 1)), lerp(-238, e[1], j / (p.length - 1))]); } });
  S(grinder, polyD([[150, -238], [150, -290]]), { w: 18, color: C.dark, draw: [27.8, 0.2], n: 10, pts: (t, p) => { const e = armEnd(t); return p.map((_, j) => [e[0], e[1] - (52 * j) / (p.length - 1)]); } });
  S(grinder, polyD([[-38, 190], [-22, 236], [22, 236], [38, 190]]), { w: 6, draw: [27.85, 0.25] });
  new Text(W, "grind", { x: EE.x, y: EE.y - 560, size: 72, t0: 28.35, dur: 1.2 });
  // خطوط دوران حول الذراع
  S(W, polyD(ellPts(EE.x, EE.y - 238 * GS, 185 * GS, 52 * GS, { start: 200, sweep: 120, wob: 0 })), { w: 4, color: C.brown2, vis: (t) => (t < 28.2 || t > 30.8 ? [0, 0] : [Math.max(0, ((t * 1.6) % 1) * 1.4 - 0.4), Math.min(1, ((t * 1.6) % 1) * 1.4)]) });

  /* ======================= E → F: البن المطحون ينزل للـ V60 ======================= */
  const F = { x: 250, y: 5950 };
  const V60TOP = F.y - 215;
  const grounds = new Custom(W, (() => {
    const pool = [];
    const g = el("g", {}, W.g);
    for (let i = 0; i < 70; i++) pool.push(el("circle", { r: 4, fill: C.dark, display: "none" }, g));
    return (t) => {
      let used = 0;
      const N = 160;
      for (let k = 0; k < N; k++) {
        const tk = 28.5 + k * 0.026;
        const dt = t - tk;
        if (dt < 0 || used >= pool.length) continue;
        const y = EE.y + 236 * GS + 180 * dt + 0.5 * 1100 * dt * dt;
        if (y > V60TOP + 10) continue;
        const x = EE.x + (hash(k) - 0.5) * 26 + Math.sin(dt * 8 + k) * 3;
        const c = pool[used++];
        c.removeAttribute("display");
        c.setAttribute("cx", x.toFixed(1)); c.setAttribute("cy", y.toFixed(1));
        c.setAttribute("r", (2.5 + hash(k + 9) * 4).toFixed(1));
        c.setAttribute("fill", k % 4 ? C.dark : C.brown2);
      }
      for (let i = used; i < pool.length; i++) pool[i].setAttribute("display", "none");
    };
  })());

  /* ======================= F — التحضير + تحوّل الأدوات ======================= */
  const brewG = new Group(W, { tf: (t) => ({ x: F.x, y: F.y, r: 0, s: 1 + 0.035 * [35.8, 37.2, 38.6, 40.0].reduce((s, m) => s + Math.sin(Math.PI * P(t, m, 0.75, "lin")), 0) }) });
  const MT = [35.85, 37.25, 38.65, 40.05];
  const B5 = (d0, d1, d2, d3, d4) => MT.map((t0, i) => ({ t0, dur: 0.75, d: [d1, d2, d3, d4][i], ease: "io", bulge: 7 }));
  const shapes = {
    body: [
      "M-195,-232 L195,-232 L176,-212 L62,-22 L62,0 L-62,0 L-62,-22 L-176,-212 Z",
      "M-150,-262 L150,-262 C150,-200 60,-110 34,-40 C60,40 190,110 185,210 C182,270 150,305 110,305 L-110,305 C-150,305 -182,270 -185,210 C-190,110 -60,40 -34,-40 C-60,-110 -150,-200 -150,-262 Z",
      "M-150,-205 L150,-205 L150,265 C150,285 140,295 120,295 L-120,295 C-140,295 -150,285 -150,265 Z",
      "M-150,20 L150,20 C150,120 120,200 70,225 L-70,225 C-120,200 -150,120 -150,20 Z",
      "M-230,-70 L230,-70 C230,90 170,215 100,245 L-100,245 C-170,215 -230,90 -230,-70 Z",
    ],
    base: [
      "M-78,22 L78,22 C82,40 90,52 120,80 C170,120 182,200 168,250 C160,290 140,305 110,305 L-110,305 C-140,305 -160,290 -168,250 C-182,200 -170,120 -120,80 C-90,52 -82,40 -78,22 Z",
      "M-88,-150 L88,-150 L40,-40 L70,40 L-70,40 L-40,-40 Z",
      "M-175,-252 L175,-252 L175,-205 L-175,-205 Z",
      ell(0, 240, 250, 36, { start: 180, sweep: 362, wob: 0.01 }),
      ell(0, 262, 340, 46, { start: 180, sweep: 362, wob: 0.01 }),
    ],
    det: [
      "M-120,-200 L-45,-40 L-30,-200 L0,-40 L30,-200 L45,-40 L120,-200",
      "M8,-40 C30,0 20,40 34,80 C40,100 60,100 56,82 C52,66 36,72 34,80",
      "M0,-276 C-14,-276 -24,-288 -24,-300 C-24,-314 -12,-324 0,-324 C14,-324 24,-312 24,-300 C24,-288 13,-276 0,-276 L0,90 L-145,90 L145,90",
      ell(0, 20, 150, 26, { start: 180, sweep: 362, wob: 0.01 }),
      ell(0, -70, 230, 40, { start: 180, sweep: 362, wob: 0.01 }),
    ],
    han: [
      "M178,-200 C260,-215 285,-120 250,-90 C225,-68 170,-80 140,-110",
      "M-178,200 C-100,185 -40,215 0,200 C40,185 100,215 178,200",
      "M150,-160 C230,-160 250,-120 250,0 C250,140 230,200 150,215",
      "M138,80 C215,60 230,150 175,170 C150,180 125,175 112,160",
      "M215,-10 C320,-30 330,110 240,140 C215,150 190,145 175,130",
    ],
    ext: [
      "M-120,6 Q0,28 120,6",
      "M-150,-262 C-140,-235 -120,-215 -108,-208",
      "M-140,40 C-80,25 -30,55 20,40 C70,25 110,52 140,40",
      "M-10,-30 C-40,-80 30,-110 0,-160 C-25,-200 10,-230 5,-260",
      polyD(heartPts(0, -70, 5.2, 0.5)),
    ],
  };
  const mk = (key, o) => S(brewG, shapes[key][0], { n: 240, morph: B5(...shapes[key]), ...o });
  // ترتيب الطبقات: القاعدة (الإبريق) تحت القمع
  const sBase = mk("base", { w: 7, draw: [31.25, 0.6], fill: C.beige2, fillOff: [8, 7], fillFn: (t) => P(t, 31.6, 0.3), fillColor: (t) => colorRamp(t, [[35.85, C.beige2], [36.6, C.brown2], [37.25, C.brown2], [38.0, C.dark], [38.65, C.dark], [39.4, C.beige]]) });
  // سائل القهوة داخل الإبريق
  const carafeClip = el("clipPath", { id: "carafeClip" }, document.querySelector("defs"));
  el("path", { d: shapes.base[0], transform: `translate(${F.x},${F.y})` }, carafeClip);
  const liquid = el("rect", { x: F.x - 200, width: 400, y: F.y + 305, height: 10, fill: C.brown, "clip-path": "url(#carafeClip)", opacity: 0 }, brewG.g);
  new Custom(W, (t) => {
    const lv = F.y + 305 - 120 * P(t, 33.7, 2.0, "io2");
    liquid.setAttribute("y", lv.toFixed(1)); liquid.setAttribute("height", (F.y + 320 - lv).toFixed(1));
    liquid.setAttribute("x", F.x - 200);
    liquid.setAttribute("opacity", (0.9 * P(t, 33.7, 0.2) * (1 - P(t, 35.4, 0.3))).toFixed(3));
    liquid.setAttribute("transform", `translate(${-F.x},${-F.y})`);
  });
  const sBody = mk("body", { w: 7, draw: [30.95, 0.65], fill: C.beige, fillOff: [9, 8], fillFn: (t) => P(t, 31.4, 0.3), fillColor: (t) => colorRamp(t, [[35.85, C.beige], [36.6, C.cream], [37.25, C.cream], [38.0, C.beige2], [38.65, C.beige2], [39.4, C.cream], [40.05, C.cream], [40.8, C.beige]]) });
  // سرير البن داخل القمع
  const bedV = S(brewG, ell(0, -212, 165, 20, { start: 180, sweep: 362, wob: 0.02 }), { w: 4, draw: [31.55, 0.35], fill: C.dark, fillIn: [31.7, 0.3], fillOff: [0, 0], erase: [35.35, 0.3], fillOut: [35.35, 0.3] });
  // التفاصيل (الأضلاع، الرباط، المكبس، اليد...) تنسحب وتنرسم من جديد مع كل أداة — الحدود الكبيرة هي اللي تتحوّل
  const details = (key, first, w, delay, per) => shapes[key].forEach((d, i) => {
    const t0 = i === 0 ? first[0] : MT[i - 1] + 0.45 + delay;
    const er = i < 4 ? [MT[i] - 0.12 + delay * 0.5, 0.3] : null;
    S(brewG, d, { n: 160, w, draw: [t0, i === 0 ? first[1] : 0.4], erase: er, fillOut: er, ...(per ? per(i, t0) : {}) });
  });
  details("det", [31.5, 0.5], 4.5, 0, (i, t0) => (i === 3 ? { fill: C.light, fillIn: [t0 + 0.2, 0.3], fillOff: [0, 0] } : i === 4 ? { fill: C.brown2, fillIn: [t0 + 0.2, 0.3], fillOff: [0, 0] } : {}));
  details("han", [31.6, 0.35], 6.5, 0.08);
  details("ext", [31.7, 0.3], 5, 0.18, (i, t0) => (i === 4 ? { fill: C.cream, fillIn: [t0 + 0.25, 0.3], fillOff: [0, 0] } : {}));
  // الغلاية
  const KET = { x: F.x - 330, y: F.y - 380 };
  const ketRot = (t) => kf(t, [[32.5, 0], [33.0, -24, "io"], [35.0, -24], [35.4, 0, "io"]]);
  const ketX = (t) => kf(t, [[31.9, -260], [32.6, 0, "out"], [35.2, 0], [35.8, -700, "in2"]]);
  const ket = new Group(W, { tf: (t) => ({ x: KET.x + ketX(t), y: KET.y, r: ketRot(t), s: 1 }), life: [31.9, 35.9] });
  S(ket, "M-100,-60 L100,-60 L135,95 Q140,115 118,115 L-118,115 Q-140,115 -135,95 Z", { w: 7, draw: [32.0, 0.5], fill: C.light, fillIn: [32.3, 0.3], fillOff: [7, 6], n: 140 });
  S(ket, "M-60,-60 Q0,-110 60,-60", { w: 6, draw: [32.2, 0.25] });
  S(ket, ell(0, -96, 13, 13, { start: 90, sweep: 362 }), { w: 5, draw: [32.35, 0.2], fill: C.dark, fillIn: [32.45, 0.2], fillOff: [0, 0] });
  S(ket, "M-100,-40 C-190,-60 -210,60 -128,82", { w: 8, draw: [32.25, 0.3] });
  S(ket, "M118,80 C180,40 175,-60 205,-140 C220,-185 260,-205 300,-190", { w: 9, draw: [32.3, 0.4] });
  // تيار الماء من فوهة الغلاية
  const spout = (t) => { const r = ketRot(t); const p = R([300, -188], r); return [KET.x + ketX(t) + p[0], KET.y + p[1]]; };
  S(W, "M0,0 L1,1", {
    w: 5, color: C.brown2, n: 50,
    vis: (t) => [P(t, 34.9, 0.35, "in2"), P(t, 33.0, 0.3, "out")],
    pts: (t, p) => { const s = spout(t), e = [F.x - 10, V60TOP + 4]; const c = [s[0] + 90, s[1] - 20]; return p.map((_, j) => { const u = j / (p.length - 1); return [(1 - u) ** 2 * s[0] + 2 * u * (1 - u) * c[0] + u * u * e[0] + Math.sin(u * 18 - t * 30) * 1.5, (1 - u) ** 2 * s[1] + 2 * u * (1 - u) * c[1] + u * u * e[1]]; }); },
  });
  // صب حلزوني
  const spiral = []; for (let i = 0; i <= 160; i++) { const u = i / 160, a = u * Math.PI * 2 * 3.2, r = 12 + 135 * u; spiral.push([Math.cos(a) * r, -212 + Math.sin(a) * r * 0.16]); }
  S(brewG, polyD(spiral), { w: 4, color: C.light, draw: [33.25, 1.7, "io2"], erase: [35.3, 0.3], n: 200 });
  // قطرات
  new Custom(W, (() => {
    const g = el("g", {}, W.g);
    const drops = Array.from({ length: 5 }, () => el("path", { d: "M0,-9 C5,-2 6,3 0,6 C-6,3 -5,-2 0,-9 Z", fill: C.brown, display: "none" }, g));
    return (t) => {
      drops.forEach((d, i) => {
        const per = 0.32, tt = t - 33.7 - i * per / drops.length * 1.0;
        if (t < 33.7 || t > 35.4 || tt < 0) { d.setAttribute("display", "none"); return; }
        const ph = (tt % per) / per;
        const lv = F.y + 305 - 120 * P(t, 33.7, 2.0, "io2");
        const y = F.y + 8 + ph * (lv - F.y - 8);
        d.removeAttribute("display");
        d.setAttribute("transform", `translate(${F.x},${y.toFixed(1)}) scale(1.3)`);
      });
    };
  })());
  // اللابيلات
  new Text(W, "v60", { x: F.x, y: F.y + 445, size: 82, t0: 32.3, dur: 0.6, fill: C.brown, erase: [35.65, 0.35] });
  new Text(W, "brew", { x: F.x, y: F.y - 520, size: 80, t0: 35.45, dur: 1.1 });
  new Text(W, "chemex", { x: F.x, y: F.y + 445, size: 80, t0: 36.35, dur: 0.55, fill: C.brown, erase: [37.05, 0.3] });
  new Text(W, "press", { x: F.x, y: F.y + 445, size: 80, t0: 37.75, dur: 0.6, fill: C.brown, erase: [38.45, 0.3] });
  new Text(W, "esp", { x: F.x, y: F.y + 445, size: 80, t0: 39.15, dur: 0.55, fill: C.brown, erase: [39.85, 0.3] });
  new Text(W, "latte", { x: F.x, y: F.y + 445, size: 86, t0: 40.55, dur: 0.55, fill: C.brown });
  // بخار الكوب الأخير
  [-70, 10, 90].forEach((dx, i) => {
    S(W, waveD(F.x + dx, F.y - 140, F.x + dx + 20, F.y - 400, 16, 1.4), {
      w: 6, color: C.brown2, n: 70,
      vis: (t) => { if (t < 40.9) return [0, 0]; const ph = ((t - 40.9) / 1.5 + i * 0.3) % 1; return [Math.max(0, ph * 1.6 - 0.6), Math.min(1, ph * 1.6)]; },
      pts: (t, p) => p.map(([x, y], j) => [x + Math.sin(j * 0.18 - t * 4 + i * 2) * 10, y]),
    });
  });
  spark(W, F.x - 330, F.y - 40, 1, 40.75, -60);
  spark(W, F.x + 345, F.y + 40, 0.9, 40.85, 120);

  /* ======================= النهاية: الخريطة + الرسالة ======================= */
  const overlay = el("rect", { x: 0, y: 0, width: 1080, height: 1920, fill: C.cream, opacity: 0 }, HUD.g);
  new Custom(HUD, (t) => overlay.setAttribute("opacity", (0.8 * P(t, 44.3, 0.9, "io2")).toFixed(3)));
  const endG = new Group(HUD, { tf: (t) => ({ x: 0, y: 0, s: 1 }) });
  new Text(endG, "end1", { x: 540, y: 860, size: 150, t0: 44.75, dur: 0.85 });
  new Text(endG, "end2", { x: 540, y: 1050, size: 150, t0: 45.45, dur: 1.1, fill: C.brown });
  underline(endG, 290, 790, 1115, 46.5, 0.5, { w: 7 });
  new Text(endG, "end3", { x: 540, y: 1235, size: 64, t0: 46.75, dur: 0.8, shadow: false });
  bean(endG, { rx: 34, ry: 23, t0: 46.4, dur: 0.4, w: 4.5, fill: C.brown, seed: 50, tf: (t) => ({ x: 215, y: 1210, r: -30 + Math.sin(t * 3) * 6, s: popS(t, 46.4, 0.45) }) });
  bean(endG, { rx: 34, ry: 23, t0: 46.5, dur: 0.4, w: 4.5, fill: C.brown, seed: 51, tf: (t) => ({ x: 865, y: 1210, r: 30 + Math.sin(t * 3 + 1) * 6, s: popS(t, 46.5, 0.45) }) });

  /* ======================= الكاميرا ======================= */
  CAM.keys = [
    { t: 0.0, x: bx, y: by - 5, z: 1.6, r: -2 },
    { t: 2.3, x: bx, y: by - 40, z: 1.12, r: 0, e: "io" },
    { t: 4.4, x: bx + 10, y: by - 45, z: 1.18, r: 1, e: "io2" },
    { t: 5.25, x: bx, y: by, z: 1.9, r: -2, e: "io" },
    { t: 7.5, x: 0, y: -150, z: 0.86, r: 0, e: "io" },
    { t: 9.35, x: 110, y: -140, z: 0.89, r: 1, e: "io2" },
    { t: 10.25, x: cl[0] - 40, y: cl[1] - 170, z: 1.3, r: -1, e: "io" },
    { t: 11.35, x: cl[0] - 30, y: cl[1] - 160, z: 1.36, r: 0, e: "io2" },
    { t: 12.85, x: B.x, y: B.y - 60, z: 1.0, r: 0, e: "io" },
    { t: 16.0, x: B.x, y: B.y - 40, z: 1.08, r: 1, e: "io2" },
    { t: 17.5, x: C2.x, y: C2.y - 260, z: 1.0, r: 0, e: "io" },
    { t: 20.0, x: C2.x + 10, y: C2.y - 250, z: 1.05, r: -1, e: "io2" },
    { t: 20.55, x: C2.x, y: C2.y - 300, z: 0.88, r: 0, e: "io" },
    { t: 22.05, x: D.x, y: D.y + 60, z: 1.0, r: 0, e: "io" },
    { t: 26.25, x: D.x, y: D.y + 50, z: 1.05, r: 1, e: "io2" },
    { t: 27.8, x: EE.x, y: EE.y - 80, z: 1.0, r: 0, e: "io" },
    { t: 30.4, x: EE.x, y: EE.y - 90, z: 1.04, r: -1, e: "io2" },
    { t: 31.95, x: F.x, y: F.y - 20, z: 1.0, r: 0, e: "io" },
    { t: 35.3, x: F.x, y: F.y - 30, z: 1.04, r: 0.5, e: "io2" },
    { t: 35.8, x: F.x, y: F.y - 40, z: 1.0, r: 0, e: "io" },
    { t: 42.3, x: F.x, y: F.y - 50, z: 1.1, r: -1, e: "io2" },
    { t: 44.9, x: 720, y: 2760, z: 0.25, r: 0, e: "io5", ez: "io" },
    { t: 48.5, x: 720, y: 2740, z: 0.262, r: 0.6, e: "io2" },
  ];
  CAM.follow = [
    { t0: 11.4, t1: 12.95, ramp: 0.45, fn: (t) => snakeAB.head(t) },
    { t0: 16.15, t1: 17.6, ramp: 0.35, fn: (t) => { const p = seedPath(-1)(t); return { x: p.x + 55, y: p.y - 120 }; } },
    { t0: 20.6, t1: 22.15, ramp: 0.45, fn: (t) => snakeCD.head(t) },
    { t0: 26.3, t1: 27.9, ramp: 0.4, fn: (t) => { const h = ejectSnake.head(t); return { x: h.x, y: h.y + 60 }; } },
  ];
})();

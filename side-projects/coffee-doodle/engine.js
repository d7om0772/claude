/* =============================================================================
 engine.js — محرك Doodle Motion حتمي: renderFrame(t) يرسم حالة الفيديو عند الثانية t.
 - Stroke: خط يُرسم تدريجياً (pathLength=1 + dash)، يُمسح، يمشي كـ"ثعبان"، ويتحوّل (morph) لشكل ثاني.
 - Group: تحويلات (موقع/حجم/دوران/شفافية) كدالة في الزمن.
 - Text: نص عربي مشكّل بـ HarfBuzz يُرسم حرف حرف من اليمين لليسار ثم يتعبّى.
 - Camera: مفاتيح (x,y,zoom,rot) مع تنعيم + اهتزاز يد خفيف.
============================================================================= */
const NS = "http://www.w3.org/2000/svg";
function el(tag, attrs = {}, parent) {
  const e = document.createElementNS(NS, tag);
  for (const k in attrs) e.setAttribute(k, attrs[k]);
  if (parent) parent.appendChild(e);
  return e;
}
const clamp01 = (x) => (x < 0 ? 0 : x > 1 ? 1 : x);
const lerp = (a, b, k) => a + (b - a) * k;
const E = {
  lin: (x) => x,
  io: (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2),
  io2: (x) => (x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2),
  io5: (x) => (x < 0.5 ? 16 * x ** 5 : 1 - Math.pow(-2 * x + 2, 5) / 2),
  out: (x) => 1 - Math.pow(1 - x, 3),
  out2: (x) => 1 - (1 - x) * (1 - x),
  out5: (x) => 1 - Math.pow(1 - x, 5),
  in: (x) => x * x * x,
  in2: (x) => x * x,
  back: (x) => { const c1 = 1.9, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); },
  elastic: (x) => (x === 0 || x === 1 ? x : Math.pow(2, -9 * x) * Math.sin((x * 10 - 0.75) * ((2 * Math.PI) / 3.2)) + 1),
};
function P(t, t0, dur, e = "io") { return E[e](clamp01((t - t0) / dur)); }
// kf(t, [[t0, v0], [t1, v1, "ease"], ...]) — v رقم أو مصفوفة
function kf(t, keys) {
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) {
    const [t1, v1, e] = keys[i];
    if (t <= t1) {
      const [t0, v0] = keys[i - 1];
      const k = E[e || "io"]((t - t0) / (t1 - t0));
      return Array.isArray(v0) ? v0.map((a, j) => lerp(a, v1[j], k)) : lerp(v0, v1, k);
    }
  }
  return keys[keys.length - 1][1];
}
// ضوضاء حتمية ناعمة
function hash(n) { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); }
function noise1(x) { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); return lerp(hash(i), hash(i + 1), u) * 2 - 1; }

/* ---------- عيّنات المسارات ---------- */
let _measure;
function sampleD(d, n) {
  if (!_measure) {
    const svg = el("svg", { width: 1, height: 1, style: "position:absolute;left:-9px;top:-9px" }, document.body);
    _measure = el("path", {}, svg);
  }
  _measure.setAttribute("d", d);
  const L = _measure.getTotalLength();
  const pts = new Array(n);
  for (let i = 0; i < n; i++) {
    const p = _measure.getPointAtLength((L * i) / (n - 1));
    pts[i] = [p.x, p.y];
  }
  return { pts, L };
}
function polyLen(p) { let L = 0; for (let i = 1; i < p.length; i++) L += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); return L; }
function ptsToD(p, closed) {
  const f = (v) => v.toFixed(1);
  let d = `M${f(p[0][0])},${f(p[0][1])}`;
  if (p.length < 3) { for (let i = 1; i < p.length; i++) d += `L${f(p[i][0])},${f(p[i][1])}`; return d; }
  for (let i = 1; i < p.length - 1; i++) {
    const mx = (p[i][0] + p[i + 1][0]) / 2, my = (p[i][1] + p[i + 1][1]) / 2;
    d += `Q${f(p[i][0])},${f(p[i][1])} ${f(mx)},${f(my)}`;
  }
  const l = p[p.length - 1];
  d += `L${f(l[0])},${f(l[1])}`;
  if (closed) d += "Z";
  return d;
}
// من نقاط → d (خط متعدد بسيط؛ sampleD يعيد توزيعه)
function polyD(pts) { return "M" + pts.map((p) => p[0].toFixed(2) + "," + p[1].toFixed(2)).join("L"); }

/* ---------- المشهد ---------- */
const SCENE = { items: [], activity: 0, zoom: 1 };
const PALETTE = {
  ink: "#24170F", brown: "#6B4226", brown2: "#8A5A36", light: "#B88356", beige: "#D9C1A0",
  beige2: "#E8D7BC", cream: "#F4EBDC", dark: "#3B2416", cherry: "#5A2A1A",
};

class Node {
  constructor(parent) { this.children = []; if (parent && parent.children) parent.children.push(this); else if (!parent) SCENE.items.push(this); }
  update(t) { for (const c of this.children) c.update(t); }
}

class Group extends Node {
  // o.tf(t) → {x,y,s,sx,sy,r,o}; o.life=[t0,t1] (يختفي خارجها)
  constructor(parent, o = {}) {
    super(parent);
    this.o = o;
    this.g = el("g", o.attrs || {}, parent ? parent.g : document.getElementById(o.root || "cam"));
  }
  update(t) {
    const o = this.o;
    if (o.life && (t < o.life[0] || t > o.life[1])) { this.g.setAttribute("display", "none"); return; }
    this.g.removeAttribute("display");
    if (o.tf) {
      const s = o.tf(t);
      const sx = (s.sx ?? 1) * (s.s ?? 1), sy = (s.sy ?? 1) * (s.s ?? 1);
      this.g.setAttribute("transform", `translate(${(s.x || 0).toFixed(2)},${(s.y || 0).toFixed(2)}) rotate(${(s.r || 0).toFixed(3)}) scale(${sx.toFixed(4)},${sy.toFixed(4)})`);
      this.g.setAttribute("opacity", s.o ?? 1);
      this._scale = Math.abs(sx);
    }
    super.update(t);
  }
}

class Stroke extends Node {
  /* o: w, color, cap, n, closed,
        draw:[t0,dur,ease], erase:[t0,dur,ease], eraseFrom:"start"|"end", snake:[t0,dur,len,ease],
        fill, fillIn:[t0,dur], fillOut:[t0,dur], fillOff:[dx,dy], fillOpacity,
        hatch:"id", hatchIn:[t0,dur],
        morph:[{t0,dur,d,ease,bulge}], opacity:(t)=>v, sketch:true, pts:(t,pts)=>pts (تشويه حي) */
  constructor(parent, d, o = {}) {
    super(parent);
    this.o = o;
    const n = o.n || 140;
    this.base = sampleD(d, n);
    this.morphs = (o.morph || []).map((m) => ({ ...m, s: sampleD(m.d, n) }));
    const g = parent.g;
    this.closed = !!o.closed;
    if (o.fill) this.fillEl = el("path", { fill: o.fill, stroke: "none", opacity: 0 }, g);
    if (o.hatch) this.hatchEl = el("path", { fill: `url(#${o.hatch})`, stroke: "none", opacity: 0 }, g);
    const common = { fill: "none", "stroke-linecap": o.cap || "round", "stroke-linejoin": "round", pathLength: 1 };
    if (o.sketch) this.sk = el("path", { ...common, stroke: o.color || PALETTE.ink, "stroke-width": (o.w || 6) * 0.45 * (window.WS || 1), opacity: 0.55 }, g);
    this.p = el("path", { ...common, stroke: o.color || PALETTE.ink, "stroke-width": (o.w || 6) * (window.WS || 1) }, g);
    this.prevVis = 0;
    this.L = this.base.L;
    this.parentGroup = parent;
  }
  points(t) {
    let pts = this.base.pts;
    for (const m of this.morphs) {
      if (t < m.t0) break;
      const k = P(t, m.t0, m.dur, m.ease || "io");
      if (k >= 1) { pts = m.s.pts; continue; }
      const b = m.bulge || 0, n = pts.length;
      pts = pts.map((p, i) => {
        const q = m.s.pts[i];
        let x = lerp(p[0], q[0], k), y = lerp(p[1], q[1], k);
        if (b) { const w = Math.sin(Math.PI * k) * b; x += noise1(i * 0.08 + 3.1) * w; y += noise1(i * 0.08 + 17.7) * w; }
        return [x, y];
      });
      // الطول الحالي للحساب النشاط
    }
    if (this.o.pts) pts = this.o.pts(t, pts);
    return pts;
  }
  head(t) {
    const o = this.o;
    let b = 1;
    if (o.snake) { const [t0, dur, len, ez] = o.snake; b = Math.min(1, P(t, t0, dur, ez || "io2") * (1 + len)); }
    else if (o.draw) b = P(t, o.draw[0], o.draw[1], o.draw[2] || "io2");
    const pts = this.points(t), i = b * (pts.length - 1), i0 = Math.floor(i), i1 = Math.min(pts.length - 1, i0 + 1), f = i - i0;
    return { x: lerp(pts[i0][0], pts[i1][0], f), y: lerp(pts[i0][1], pts[i1][1], f) };
  }
  update(t) {
    const o = this.o;
    let a = 0, b = 1;
    if (o.draw) b = P(t, o.draw[0], o.draw[1], o.draw[2] || "io2");
    if (o.erase) {
      const e = P(t, o.erase[0], o.erase[1], o.erase[2] || "io2");
      if (o.eraseFrom === "end") b = Math.min(b, 1 - e); else a = Math.max(a, e);
    }
    if (o.vis) { const v = o.vis(t); a = v[0]; b = v[1]; }
    if (o.snake) {
      const [t0, dur, len, ez] = o.snake;
      const u = P(t, t0, dur, ez || "io2") * (1 + len);
      b = Math.min(1, u); a = Math.max(0, u - len);
      if (t < t0) { a = 0; b = 0; }
    }
    const op = o.opacity ? o.opacity(t) : 1;
    const vis = b - a;
    const pts = this.points(t);
    const d = ptsToD(pts, false);
    // نشاط الرسم (للصوت): الطول المرسوم في هذا الفريم بالبكسل
    const curL = this.morphs.length || o.pts ? polyLen(pts) : this.L;
    const drawnNow = vis * curL;
    if (this._lastDrawn !== undefined && op > 0.05) SCENE.activity += Math.max(0, Math.abs(drawnNow - this._lastDrawn)) * (this.parentGroup._worldScale || 1);
    this._lastDrawn = drawnNow;
    if (vis <= 0.0008 || op <= 0.001 || o.noStroke) {
      this.p.setAttribute("display", "none");
      if (this.sk) this.sk.setAttribute("display", "none");
    } else {
      for (const e of [this.p, this.sk]) {
        if (!e) continue;
        e.removeAttribute("display");
        e.setAttribute("d", d);
        e.setAttribute("stroke-dasharray", `${vis.toFixed(5)} 3`);
        e.setAttribute("stroke-dashoffset", (-a).toFixed(5));
        e.setAttribute("opacity", (e === this.sk ? 0.5 : 1) * op);
      }
      if (this.sk) {
        // الخط الثاني (سكتش) مزاح قليلاً
        const off = 3.2;
        this.sk.setAttribute("transform", `translate(${(noise1(t * 0.7 + 4) * off).toFixed(2)},${(noise1(t * 0.7 + 9) * off).toFixed(2)})`);
      }
    }
    if (this.fillEl || this.hatchEl) {
      const fd = ptsToD(pts, true);
      if (this.fillEl) {
        let fo = o.fillIn ? P(t, o.fillIn[0], o.fillIn[1], "out2") : 0;
        if (o.fillOut) fo *= 1 - P(t, o.fillOut[0], o.fillOut[1], "io2");
        if (o.fillFn) fo = o.fillFn(t);
        fo *= (o.fillOpacity ?? 1) * op;
        if (fo <= 0.002) this.fillEl.setAttribute("display", "none");
        else {
          this.fillEl.removeAttribute("display");
          this.fillEl.setAttribute("d", fd);
          this.fillEl.setAttribute("opacity", fo.toFixed(3));
          const off = o.fillOff || [7, 6];
          // دخول التعبئة بانزلاق بسيط (إحساس طباعة مزاحة)
          const sl = o.fillIn ? 1 - P(t, o.fillIn[0], o.fillIn[1], "out") : 0;
          this.fillEl.setAttribute("transform", `translate(${(off[0] + sl * 14).toFixed(2)},${(off[1] + sl * 10).toFixed(2)})`);
          if (o.fillColor) this.fillEl.setAttribute("fill", o.fillColor(t));
        }
      }
      if (this.hatchEl) {
        let ho = o.hatchIn ? P(t, o.hatchIn[0], o.hatchIn[1], "out2") : 0;
        if (o.fillOut) ho *= 1 - P(t, o.fillOut[0], o.fillOut[1], "io2");
        if (o.hatchFn) ho = o.hatchFn(t);
        ho *= op;
        if (ho <= 0.002) this.hatchEl.setAttribute("display", "none");
        else { this.hatchEl.removeAttribute("display"); this.hatchEl.setAttribute("d", fd); this.hatchEl.setAttribute("opacity", (ho * (o.hatchOp ?? 0.6)).toFixed(3)); }
      }
    }
  }
}

class Text extends Node {
  /* o: x,y,size,t0,dur,color,fill,w,align:"center"|"right"|"left", erase:[t0,dur], shadow:true */
  constructor(parent, id, o) {
    super(parent);
    const T = window.TEXT[id];
    if (!T) throw new Error("text " + id);
    this.o = o; this.T = T;
    const sc = o.size / T.upem;
    const w = T.width;
    let ox = -w / 2; if (o.align === "right") ox = -w; if (o.align === "left") ox = 0;
    this.g = el("g", { transform: `translate(${o.x},${o.y}) scale(${sc})` }, parent.g);
    const inner = el("g", { transform: `translate(${ox},0)` }, this.g);
    const sw = (o.w || 3.2) / sc;
    const n = T.glyphs.length;
    this.glyphs = T.glyphs.map((gl, i) => {
      const gg = el("g", {}, inner);
      const full = gl.contours.join("");
      const sh = o.shadow !== false ? el("path", { d: full, fill: o.shadowColor || PALETTE.beige, transform: `translate(${0.06 * T.upem},${0.05 * T.upem})`, opacity: 0 }, gg) : null;
      const fill = el("path", { d: full, fill: o.fill || PALETTE.ink, opacity: 0 }, gg);
      const outs = gl.contours.map((c) => el("path", { d: c, fill: "none", stroke: o.color || PALETTE.ink, "stroke-width": sw, "stroke-linecap": "round", "stroke-linejoin": "round", pathLength: 1, "stroke-dasharray": "0 3" }, gg));
      return { gg, sh, fill, outs, i };
    });
    this.n = n;
  }
  update(t) {
    const o = this.o, n = this.n;
    const per = Math.min(0.42, o.dur * 0.45);
    const step = n > 1 ? (o.dur - per) / (n - 1) : 0;
    let actPrev = this._act || 0, act = 0;
    const er = o.erase ? P(t, o.erase[0], o.erase[1], "io2") : 0;
    if (t < o.t0 - 0.01 || er >= 1) { this.g.setAttribute("display", "none"); this._act = 0; return; }
    this.g.removeAttribute("display");
    for (const G of this.glyphs) {
      const ts = o.t0 + G.i * step;
      const p = P(t, ts, per, "io2");
      // المسح: نفس الترتيب، يذوب الحرف وينسحب خطه
      const ei = o.erase ? P(t, o.erase[0] + (G.i / n) * o.erase[1] * 0.6, o.erase[1] * 0.4, "io2") : 0;
      const vis = Math.max(0, p - ei);
      act += vis;
      for (const c of G.outs) {
        if (vis <= 0.001) c.setAttribute("display", "none");
        else { c.removeAttribute("display"); c.setAttribute("stroke-dasharray", `${vis.toFixed(4)} 3`); c.setAttribute("stroke-dashoffset", (-ei).toFixed(4)); }
      }
      const f = P(t, ts + per * 0.75, 0.22, "out2") * (1 - P(t, o.erase ? o.erase[0] + (G.i / n) * o.erase[1] * 0.6 : 1e9, 0.12, "lin"));
      G.fill.setAttribute("opacity", f.toFixed(3));
      if (G.sh) G.sh.setAttribute("opacity", (f * 0.9).toFixed(3));
      // قفزة صغيرة لكل حرف لحظة اكتماله
      const pop = 1 + 0.12 * Math.sin(Math.PI * P(t, ts + per * 0.6, 0.3, "lin"));
      const cx = this.T.glyphs[G.i].cx;
      G.gg.setAttribute("transform", pop !== 1 ? `translate(${cx},${-300}) scale(${pop.toFixed(4)}) translate(${-cx},${300})` : "");
    }
    SCENE.activity += Math.abs(act - actPrev) * 220 * (o.size / 100) * (this._ws || 1);
    this._act = act;
    if (o.tf) {
      const s = o.tf(t);
      const sc = o.size / this.T.upem;
      this.g.setAttribute("transform", `translate(${o.x + (s.x || 0)},${o.y + (s.y || 0)}) rotate(${s.r || 0}) scale(${sc * (s.s ?? 1)})`);
    }
  }
}

class Custom extends Node {
  constructor(parent, fn) { super(parent); this.g = parent ? parent.g : null; this.fn = fn; }
  update(t) { this.fn(t); }
}

/* ---------- الكاميرا ---------- */
const CAM = { keys: [] };
function camAt(t) {
  const k = CAM.keys;
  let s = k[0];
  if (t <= k[0].t) s = k[0];
  else if (t >= k[k.length - 1].t) s = k[k.length - 1];
  else {
    for (let i = 1; i < k.length; i++) {
      if (t <= k[i].t) {
        const a = k[i - 1], b = k[i];
        const e = E[b.e || "io"]((t - a.t) / (b.t - a.t));
        // الزوم لوغاريتمي عشان يحس طبيعي
        const z = Math.exp(lerp(Math.log(a.z), Math.log(b.z), E[b.ez || b.e || "io"]((t - a.t) / (b.t - a.t))));
        s = { x: lerp(a.x, b.x, e), y: lerp(a.y, b.y, e), z, r: lerp(a.r || 0, b.r || 0, e) };
        break;
      }
    }
  }
  // تتبّع (الكاميرا تلحق رأس خط أو جسم متحرك)
  for (const f of CAM.follow || []) {
    if (t > f.t0 && t < f.t1) {
      const w = E.io2(clamp01(Math.min((t - f.t0) / f.ramp, (f.t1 - t) / f.ramp)));
      const p = f.fn(t);
      s = { ...s, x: lerp(s.x, p.x + (f.dx || 0), w), y: lerp(s.y, p.y + (f.dy || 0), w), z: f.z ? Math.exp(lerp(Math.log(s.z), Math.log(f.z), w)) : s.z };
    }
  }
  // اهتزاز يد خفيف
  const hx = noise1(t * 0.45 + 11) * 9, hy = noise1(t * 0.4 + 41) * 9, hr = noise1(t * 0.3 + 71) * 0.5;
  return { x: s.x + hx / s.z, y: s.y + hy / s.z, z: s.z, r: (s.r || 0) + hr };
}

/* ---------- الإطار ---------- */
let _lastCam = null;
window.renderFrame = function (t) {
  SCENE.activity = 0;
  const c = camAt(t);
  SCENE.zoom = c.z;
  document.getElementById("cam").setAttribute("transform", `translate(540,960) rotate(${c.r.toFixed(3)}) scale(${c.z.toFixed(5)}) translate(${(-c.x).toFixed(2)},${(-c.y).toFixed(2)})`);
  // "غليان" الخطوط: بذرة الضوضاء تتغير 10 مرات بالثانية
  const boil = Math.floor(t * 10);
  document.getElementById("turb").setAttribute("seed", String(boil % 97));
  for (const it of SCENE.items) it.update(t);
  if (window.afterFrame) window.afterFrame(t, c);
  let camSpeed = 0;
  if (_lastCam) camSpeed = Math.hypot((c.x - _lastCam.x) * c.z, (c.y - _lastCam.y) * c.z) + Math.abs(Math.log(c.z / _lastCam.z)) * 1500;
  _lastCam = c;
  return { act: SCENE.activity * c.z, cam: camSpeed };
};

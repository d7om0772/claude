// =============================================================================
// TechNews: قالب tech-news (حزمة 16_quick_explainer) مبني بـ Remotion، ويقرأ نفس scene.json حق خط الإنتاج.
// كل لقطة = <Sequence> باسم عنصرها (تبان في تايملاين Remotion Studio)، والحركات بـ spring/interpolate.
// الرسومات نفسها من studio/tech-news/icons.js، والستايل منقول من style.css (src/tn.css).
// العوالم: هوية فاتحة · جسر أزرق · أمثلة خشب (رف + كاميرا) · شرح غامق (مخطط) + كابشن علوي + وميض + حلقة (Freeze).
// =============================================================================
import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { AbsoluteFill, Freeze, Img, Sequence, staticFile, useCurrentFrame, useDelayRender, useVideoConfig } from "remotion";
import { Audio } from "@remotion/media";
import { C, hero, icon } from "../../tech-news/icons.js";
import { fontsReady } from "./fonts";
import {
  Acc, Bidi, bounce, clamp, Ev, inOutCubic, outBack, outBounce, outCubic, pop, popStyle, prog, Props, rng, Scene, splitWords, Svg, Word,
} from "./lib";
import "./tn.css";

const TEXT_CARDS = new Set(["E01", "E04", "E13", "E14"]);
const WORLD: Record<string, string> = { E01: "identity", E02: "identity", E04: "bridge", E05: "examples", E06: "examples", E07: "examples",
  E08: "examples", E09: "explain", E10: "explain", E11: "identity", E12: "identity", E13: "identity", E14: "identity", X01: "identity" };
const GROUP: Record<string, "shelf" | "hub"> = { E05: "shelf", E06: "shelf", E07: "shelf", E08: "shelf", E09: "hub", E10: "hub" };
const NAMES: Record<string, string> = { E01: "الهوك", E02: "البطل + الختم", E04: "الجسر", E05: "الرف", E06: "مثال", E07: "كاميرا", E08: "تفاصيل",
  E09: "المخطط", E10: "التكبير", E11: "وش يعني لك", E12: "الساعة الرملية", E13: "CTA", E14: "الختام", X01: "لقطة إضافية" };
const PIN = `<svg viewBox="0 0 74 96"><path d="M37 94C37 94 6 56 6 34a31 31 0 0 1 62 0c0 22-31 60-31 60z" fill="${C.brand}"/><circle cx="37" cy="34" r="12" fill="#fff"/></svg>`;
const fr = (s: number, fps: number) => Math.ceil(s * fps - 1e-6);   // أول فريم وقته ≥ s (نفس اختيار اللقطة في القالب الحالي)

// ============================================================================
// النموذج: نفس منطق main() في studio/tech-news/scene.js
type Model = ReturnType<typeof buildModel>;
function buildModel(data: Scene) {
  const D = data.duration || 34;
  const words: Word[] = (data.captions?.lines || []).flatMap((L) => L.words || []);
  const events: Ev[] = (data.events || []).map((ev, i) => ({ ...ev, _i: i, params: ev.params || {} })).sort((a, b) => a.start - b.start);
  const shots = events.filter((e) => e.el !== "E03");
  const flashes = events.filter((e) => e.el === "E03").map((e) => e.start);
  const wordTimesFrom = (start: number, n: number) => words.filter((w) => w.start >= start - 0.08).slice(0, n).map((w) => w.start);
  const curAt = (t: number) => { let c = shots[0]; for (const s of shots) if (s.start <= t) c = s; return c; };
  const span = (s: Ev) => Math.max(0.5, (shots[shots.indexOf(s) + 1]?.start ?? D) - s.start);
  return { data, D, words, events, shots, flashes, wordTimesFrom, curAt, span };
}

/** الوقت المطلق (ثواني) داخل Sequence تبدأ عند الفريم from */
const useT = (from: number) => { const f = useCurrentFrame(); const { fps } = useVideoConfig(); return (from + f) / fps; };

// ============================================================================
export const TechNews: React.FC<Props> = ({ scene, audio }) => {
  const { delayRender, continueRender } = useDelayRender();
  const [handle] = useState(() => delayRender("تحميل الخطوط"));
  const [ready, setReady] = useState(false);
  useEffect(() => { fontsReady.then(() => { setReady(true); continueRender(handle); }); }, [continueRender, handle]);
  const model = useMemo(() => buildModel(scene), [scene]);
  if (!ready) return null;
  return (
    <AbsoluteFill>
      <Visual m={model} />
      <LoopOverlay m={model} />
      {audio ? <Audio src={staticFile(audio)} name="الصوت (تعليق + مؤثرات)" /> : null}
    </AbsoluteFill>
  );
};

/** الحلقة (E15): آخر جزء من الفيديو يذوب في الفريم الأول بالضبط: Freeze على فريم 0 بدل صورة ملتقطة */
const LoopOverlay: React.FC<{ m: Model }> = ({ m }) => {
  const frame = useCurrentFrame(); const { fps, durationInFrames } = useVideoConfig();
  const L = m.data.loop; if (!L || !(+L.dur > 0)) return null;
  const start = +(L.start ?? m.D - L.dur), end = (durationInFrames - 1) / fps;
  const t = frame / fps; if (t < start) return null;
  const u = clamp((t - start) / Math.max(1 / fps, end - start)); const a = u * u * (3 - 2 * u);
  return <AbsoluteFill style={{ opacity: a >= 0.999 ? 1 : a }}><Freeze frame={0}><Visual m={m} /></Freeze></AbsoluteFill>;
};

const Visual: React.FC<{ m: Model }> = ({ m }) => {
  const frame = useCurrentFrame(); const { fps, durationInFrames } = useVideoConfig();
  const t = frame / fps; const cur = m.curAt(t); const world = WORLD[cur?.el] || "identity";
  // الوميض المعكوس (E03): مرتين × فريمين
  const inv = m.flashes.some((f) => (t >= f && t < f + 2 / fps) || (t >= f + 4 / fps && t < f + 6 / fps));
  const shelf = m.shots.filter((e) => GROUP[e.el] === "shelf"); const hubEv = m.shots.find((e) => e.el === "E09");
  const range = (evs: Ev[]) => { const a = fr(evs[0].start, fps); const last = evs[evs.length - 1]; const i = m.shots.indexOf(last);
    const b = m.shots[i + 1] ? fr(m.shots[i + 1].start, fps) : durationInFrames; return { from: a, durationInFrames: Math.max(1, b - a) }; };
  const hubEvs = m.shots.filter((e) => GROUP[e.el] === "hub");
  return (
    <AbsoluteFill className="tn" style={{ filter: inv ? "invert(1)" : undefined }}>
      <div className={`world ${world}`} style={{ display: "block" }} />
      <AbsoluteFill>
        {shelf.length ? <Sequence name="عالم الأمثلة: الرف والكاميرا" {...range(shelf)}><Shelf m={m} from={range(shelf).from} evs={shelf} /></Sequence> : null}
        {hubEv ? <Sequence name="عالم الشرح: المخطط" {...range(hubEvs)}><Hub m={m} from={range(hubEvs).from} ev={hubEv} /></Sequence> : null}
        {m.shots.map((s, i) => {
          const a = fr(s.start, fps), b = m.shots[i + 1] ? fr(m.shots[i + 1].start, fps) : durationInFrames;
          return (
            <Sequence key={s._i} name={`${s.el} ${NAMES[s.el] || ""}`} from={a} durationInFrames={Math.max(1, b - a)}>
              <Shot m={m} ev={s} from={a} />
            </Sequence>
          );
        })}
      </AbsoluteFill>
      <TopCaption m={m} />
      <Grain world={world} />
    </AbsoluteFill>
  );
};

/** حبيبات ثابتة (نفس القالب: المتحركة كل فريم تكبّر حجم الملف) */
const Grain: React.FC<{ world: string }> = ({ world }) => {
  const url = useMemo(() => {
    const cv = document.createElement("canvas"); cv.width = cv.height = 192; const g = cv.getContext("2d")!; const im = g.createImageData(192, 192); const r = rng(11);
    for (let i = 0; i < im.data.length; i += 4) { const v = 90 + r() * 165; im.data[i] = im.data[i + 1] = im.data[i + 2] = v; im.data[i + 3] = 255; }
    g.putImageData(im, 0, 0); return cv.toDataURL();
  }, []);
  return <div className="grain" style={{ backgroundImage: `url(${url})`, mixBlendMode: world === "explain" || world === "bridge" ? "overlay" : "multiply" }} />;
};

// ============================================================================
// اللقطة: push-in مستمر للقطات المستقلة + محتوى العنصر
const Shot: React.FC<{ m: Model; ev: Ev; from: number }> = ({ m, ev, from }) => {
  const t = useT(from);
  const push = GROUP[ev.el] ? undefined : String(1 + 0.06 * prog(t, ev.start, m.span(ev)));
  const Comp = H[ev.el] || H.X01;
  return <div className="shot" style={{ display: "block", scale: push }}><Comp m={m} ev={ev} t={t} /></div>;
};
type EP = { m: Model; ev: Ev; t: number };

// ---------- E01 كرت الهوك: كامل من أول فريم، وكل كلمة تنط مع نطقها ----------
const E01: React.FC<EP> = ({ m, ev, t }) => {
  const p = ev.params; const l1 = splitWords(p.text), big = splitWords(p.big);
  const wt: number[] = p.word_times || m.wordTimesFrom(ev.start, l1.length + big.length);
  const bigAt = p.big_at ?? wt[l1.length + big.length - 1] ?? ev.start + 0.6;
  const W = (ws: typeof l1, off: number) => ws.map((w, i) => (
    <React.Fragment key={i}>{i ? " " : ""}<span className={`wd${w.acc ? " acc" : ""}`} style={{ scale: String(bounce(t, wt[off + i] ?? 99)) }}><Bidi s={w.w} /></span></React.Fragment>));
  return (
    <div className="tcard" style={{ top: p.y ?? 700 }}>
      {l1.length ? <div className="l1">{W(l1, 0)}</div> : null}
      {big.length ? <><div className="big">{W(big, l1.length)}</div><div className="uline" style={{ width: Math.round(360 * outCubic(prog(t, bigAt + 0.1, 0.3))) }} /></> : null}
    </div>
  );
};

// ---------- E02 العنصر البطل + ختم الجواب ----------
const E02: React.FC<EP> = ({ m, ev, t }) => {
  const p = ev.params; const k = prog(t, ev.start, 0.35), e = outCubic(k); const sAt = p.stamp_at ?? ev.start + 0.9;
  return (
    <>
      <div className="hero-glow" style={{ left: 140, top: 330, width: 800, height: 640, opacity: 0.9 * outCubic(prog(t, sAt, 0.2)) }} />
      <Svg className="hero" html={hero(p.hero || m.data.hero || "gpu")}
        style={{ top: 420, height: 460, scale: String(1.75 - 0.75 * e), filter: k < 1 ? `blur(${(18 * (1 - e)).toFixed(1)}px)` : undefined, opacity: clamp(k * 4) }} />
      {p.tag ? <div className="tagchip" style={{ left: 760, top: 430, ...popStyle(t, p.tag_at ?? ev.start + 0.5) }}><Bidi s={p.tag} /></div> : null}
      {p.stamp ? <div className="stamp" style={{ top: 930, ...popStyle(t, sAt, "-50% 0", "-4deg") }}><Acc s={p.stamp} /></div> : null}
      {p.sub ? <div className="subline" style={{ top: 1100, ...popStyle(t, p.sub_at ?? sAt + 0.45, "-50% 0") }}><Acc s={p.sub} /></div> : null}
    </>
  );
};

// ---------- E04 كرت الجسر: أزرق كامل، كلمة كلمة ----------
const E04: React.FC<EP> = ({ m, ev, t }) => {
  const p = ev.params; const l1 = splitWords(p.text), big = splitWords(p.big);
  const wt: number[] = p.word_times || m.wordTimesFrom(ev.start, l1.length + big.length);
  const W = (ws: typeof l1, off: number) => ws.map((w, i) => (
    <React.Fragment key={i}>{i ? " " : ""}<span className={`wd${w.acc ? " acc" : ""}`} style={popStyle(t, (wt[off + i] ?? ev.start + 0.2 * (off + i)) - 0.03)}><Bidi s={w.w} /></span></React.Fragment>));
  return (
    <div className="tcard bridge-card" style={{ top: p.y ?? 720 }}>
      {l1.length ? <div className="l1">{W(l1, 0)}</div> : null}
      {big.length ? <div className="big">{W(big, l1.length)}</div> : null}
    </div>
  );
};

// ---------- عالم الأمثلة: رف خشب بثلاث أماكن، وكاميرا (نظرة عامة ← تكبير ← جانبي ← سريع مغبّش) ----------
const SLOT_X = (i: number) => 540 + i * 1100, BOX_TOP = 560, SHELF_Y = 900, FOCUS_Y = 700;
const Shelf: React.FC<{ m: Model; from: number; evs: Ev[] }> = ({ m, from, evs }) => {
  const t = useT(from); const cur = m.curAt(t); const on = GROUP[cur?.el] === "shelf";
  const ov = evs.find((e) => e.el === "E05");
  const slots: any[] = ov?.params.slots || [0, 1, 2].map((i) => ({ label: evs.filter((e) => e.el === "E06")[i]?.params.name || "", icon: "chip" }));
  const n = slots.length; const OVER = { x: SLOT_X((n - 1) / 2), z: 0.3 };
  const keys = useMemo(() => {
    const k: { t: number; cam: { x: number; z: number }; dur: number; type: string }[] = [];
    for (const e of evs) {
      if (e.el === "E05") k.push({ t: e.start, cam: OVER, dur: 0.01, type: "cut" });
      if (e.el === "E06" || e.el === "E07") {
        const type = e.params.enter || (k.length <= 1 ? "zoom" : "pan");
        const dur = type === "whip" ? 0.42 : type === "pan" ? 0.55 : type === "cut" ? 0.01 : 0.6;
        k.push({ t: e.start, cam: { x: SLOT_X(e.params.slot ?? 0), z: 1 }, dur, type });
      }
    }
    return k;
  }, [evs]);
  if (!on) return null;
  let c = { x: OVER.x, z: OVER.z, blur: 0 };
  if (keys.length) {
    let k = 0; while (k + 1 < keys.length && keys[k + 1].t <= t) k++;
    const K = keys[k], P = k > 0 ? keys[k - 1].cam : K.cam;
    if (t < K.t) c = { ...K.cam, blur: 0 };
    else {
      const p = prog(t, K.t, K.dur), e = inOutCubic(p);
      const z = Math.exp(Math.log(P.z) + (Math.log(K.cam.z) - Math.log(P.z)) * e);   // التكبير لوغاريتمي عشان يحس طبيعي
      const blur = K.type === "whip" ? 26 * Math.sin(Math.PI * p) : K.type === "pan" ? 8 * Math.sin(Math.PI * p) : 0;
      c = { x: P.x + (K.cam.x - P.x) * e, z, blur };
    }
  }
  const W = SLOT_X(n - 1) + 2800; const plateQ = pop(t, (ov?.start ?? 0) + 0.15);
  return (
    <AbsoluteFill>
      <div className="shelfworld" style={{ translate: `${540 - c.x * c.z}px ${FOCUS_Y - FOCUS_Y * c.z}px`, scale: String(c.z), filter: c.blur > 0.3 ? `blur(${c.blur.toFixed(1)}px)` : undefined }}>
        <div className="plank-top" style={{ left: -1400, width: W, top: SHELF_Y - 16 }} />
        <div className="plank" style={{ left: -1400, width: W, top: SHELF_Y }} />
        {slots.map((s, i) => {
          const kind = s.unknown ? "unknown" : s.light ? "light" : "dark"; const at = s.at ?? (ov?.start ?? 0) + 0.25 + i * 0.3;
          const q = pop(t, at); const pulse = s.unknown ? 1 + 0.035 * Math.sin((t - at) * 6) : 1;
          return (
            <div key={i} className={`pbox ${kind}`} style={{ left: SLOT_X(i) - 200, top: BOX_TOP, transformOrigin: "50% 100%", opacity: q.a, scale: String(q.s * pulse) }}>
              {s.unknown ? <div className="front"><div className="q">؟</div><div className="plabel">{s.label || ""}</div></div> : <>
                <div className="top" /><div className="side" />
                <div className="front"><Svg html={icon(s.icon || "chip", kind === "dark" ? "#1A4590" : C.brand)} style={{ display: "flex" }} /><div className="plabel">{s.label || ""}</div></div>
              </>}
            </div>
          );
        })}
      </div>
      {ov?.params.plate ? <div className="plate" style={{ opacity: c.z < 0.6 ? plateQ.a : 0, translate: "-50% 0", scale: String(plateQ.s) }}><Bidi s={ov.params.plate} /></div> : null}
    </AbsoluteFill>
  );
};

// ---------- E06 كرت المثال (+ E08 تفاصيل حية) ----------
const Badges: React.FC<{ t: number; list: { icon?: string; text: string; at?: number }[]; def: (i: number) => number; defIcon?: string }> = ({ t, list, def, defIcon = "check" }) => (
  <div className="badges">
    {list.map((b, i) => { const at = b.at ?? def(i); return t >= at - 0.01 ? (
      <div key={i} className="badge" style={popStyle(t, at)}><Svg html={icon(b.icon || defIcon)} style={{ display: "flex" }} /><span><Acc s={b.text} /></span></div>) : null; })}
  </div>
);
const E06: React.FC<EP> = ({ ev, t, m }) => {
  const p = ev.params; const arrive = ev.start + (p.enter === "whip" ? 0.42 : p.enter === "pan" ? 0.55 : 0.6);
  const dp = prog(t, arrive - 0.05, 0.32);
  return (
    <>
      {p.name ? <div className="exname" style={popStyle(t, p.name_at ?? arrive, "-50% 0")}><Acc s={p.name} /></div> : null}
      <Badges t={t} list={p.badges || []} def={(i) => arrive + 0.5 + 0.5 * i} />
      <Svg className="pin" html={PIN} style={{ left: 503, top: 380, opacity: dp > 0 ? 1 : 0, translate: `0 ${(-220 * (1 - outBounce(dp))).toFixed(1)}px` }} />
      <E08 m={m} ev={ev} t={t} />
    </>
  );
};
const E08: React.FC<EP> = ({ ev, t }) => {
  const d = ev.el === "E08" ? ev.params : ev.params.details; if (!d) return null;
  const pa = d.papers_at ?? ev.start + 0.8; const papers = d.papers === false ? [] : [0, 1, 2];
  const cal: string[] | undefined = d.calendar; const ts: number[] = d.cal_times || (cal || []).map((_, i) => ev.start + 1 + i * 0.7);
  const cq = pop(t, (ts[0] ?? ev.start + 1) - 0.25);
  return (
    <>
      {papers.map((i) => {
        const p = outCubic(prog(t, pa + i * 0.12, 0.6)); const tx = [-300, 300, -250][i], ty = [-260, -200, 120][i], rot = [-18, 14, -8][i];
        return <div key={i} className="paper" style={{ opacity: p > 0 ? 1 : 0, left: 488 + tx * p, top: 640 + ty * p - 140 * Math.sin(Math.PI * p),
          rotate: `${rot * p + 4 * Math.sin((t - pa) * 2 + i)}deg`, scale: String(0.5 + 0.5 * p) }}>؟</div>;
      })}
      {cal ? <div className="cal" style={{ left: 720, top: 760, opacity: cq.a, scale: String(cq.s) }}><div className="bar" />
        {cal.map((y, i) => {
          const tin = i === 0 ? -1 : ts[i], tout = ts[i + 1] ?? 1e9; const pin = i === 0 ? 1 : prog(t, tin, 0.22), pout = prog(t, tout, 0.22);
          const color = i === cal.length - 1 && /؟|\?/.test(y) ? C.brand : /\+/.test(y) ? C.accent : C.ink;
          return <div key={i} className="yr" style={{ opacity: pin > 0 && pout < 1 ? 1 : 0, transform: `rotateX(${(-90 * (1 - pin) + 90 * pout).toFixed(1)}deg)`, color }}><Bidi s={y} /></div>;
        })}</div> : null}
    </>
  );
};

// ---------- عالم الشرح: عقدة + خانات منقطة + خطوط مضيئة + عوامل (E09)، والتكبير (E10) يعتّمه ----------
const Hub: React.FC<{ m: Model; from: number; ev: Ev }> = ({ m, from, ev }) => {
  const t = useT(from); const cur = m.curAt(t); if (GROUP[cur?.el] !== "hub") return null;
  const p = ev.params; const fs: any[] = (p.factors || []).slice(0, 3); const n = Math.max(2, fs.length);
  const pos = n === 2 ? [750, 330] : [805, 540, 275]; const SY = n === 2 ? 900 : 940, SW = n === 2 ? 340 : 240, SH = 210; const L = 600;
  const slotsAt = p.slots_at ?? ev.start + 0.6;
  let rootStyle: React.CSSProperties;
  if (cur.el === "E10") {
    const z = outCubic(prog(t, cur.start, 0.3)); const fx = pos[cur.params.focus ?? 0] ?? 540;
    rootStyle = { opacity: 1 - 0.75 * z, filter: `blur(${(7 * z).toFixed(1)}px)`, translate: `${(540 - fx) * 0.15 * z}px ${-60 * z}px`, scale: String(1 + 0.15 * z) };
  } else rootStyle = { scale: String(1 + 0.05 * prog(t, ev.start, 6)) };
  return (
    <div className="hub on-dark" style={rootStyle}>
      <svg className="links">
        {fs.map((f, i) => {
          const x = pos[i], at = f.at ?? slotsAt + 0.5 + i * 0.6; const d = `M540 700 C540 ${(700 + SY) / 2}, ${x} ${(700 + SY) / 2 - 20}, ${x} ${SY}`;
          const off = L * (1 - outCubic(prog(t, at - 0.25, 0.22)));
          return <g key={i}>
            <path d={d} stroke="#ffb547" strokeWidth={10} fill="none" opacity={0.55} style={{ filter: "blur(9px)" }} strokeDasharray={L} strokeDashoffset={off} />
            <path d={d} stroke={C.glow} strokeWidth={5} fill="none" strokeLinecap="round" strokeDasharray={L} strokeDashoffset={off} />
          </g>;
        })}
      </svg>
      <div className="node" style={{ left: 290, width: 500, top: 520, padding: "18px 20px", ...popStyle(t, ev.start) }}>
        <div className="nt"><Acc s={p.center || "السبب"} /></div>{p.sub ? <div className="ns"><Acc s={p.sub} /></div> : null}
      </div>
      {fs.map((f, i) => {
        const x = pos[i], at = f.at ?? slotsAt + 0.5 + i * 0.6; const s = pop(t, slotsAt + i * 0.08); const box = { left: x - SW / 2, top: SY, width: SW, height: SH };
        return <React.Fragment key={i}>
          <div className="fslot" style={{ ...box, opacity: s.a * (t >= at ? 0 : 1), scale: String(s.s) }} />
          <div className="fcard" style={{ ...box, ...popStyle(t, at) }}><Svg html={icon(f.icon || "chip")} style={{ display: "flex" }} /><div><Acc s={f.text || ""} /></div></div>
        </React.Fragment>;
      })}
    </div>
  );
};

// ---------- E10 لوحة التكبير: bars أو flow ----------
const E10: React.FC<EP> = ({ ev, t }) => {
  const p = ev.params; const st = ev.start + 0.15; const mode = p.mode || (p.bars ? "bars" : "flow");
  if (mode === "bars") {
    const mx = Math.max(...p.bars.map((b: any) => +b.value || 0), 1);
    return (
      <div className="panel" style={popStyle(t, st)}>
        <div className="bars">{p.bars.map((b: any, i: number) => { const g = outCubic(prog(t, st + 0.35 + i * 0.3, 0.6));
          return <div key={i} className="b" style={{ background: b.accent ? C.accent : C.brand, height: (300 * (+b.value || 0) / mx) * g, opacity: g > 0 ? 1 : 0 }}>
            <div className="bl"><Acc s={b.label || ""} /></div><div className="bv"><Bidi s={b.text ?? String(b.value)} /></div></div>; })}</div>
      </div>
    );
  }
  const from = p.from || { icon: "ram", label: "" }, to = p.to || { icon: "server", label: "" };
  return (
    <div className="panel" style={popStyle(t, st)}>
      <div className="pi" style={{ right: 70, top: 120, ...popStyle(t, st + 0.2) }}><Svg html={icon(from.icon)} style={{ display: "flex" }} /><div><Acc s={from.label || ""} /></div></div>
      <div className="pi" style={{ left: 70, top: 120, ...popStyle(t, st + 0.45) }}><Svg html={icon(to.icon)} style={{ display: "flex" }} /><div><Acc s={to.label || ""} /></div></div>
      <Svg className="abs" html={icon("arrow", C.accent)} style={{ left: 390, top: 190, width: 120, height: 120, scale: "-1 1", opacity: outCubic(prog(t, st + 0.55, 0.3)) }} />
      {[0, 1, 2].map((i) => { const ph = (((t - st - 0.7) / 1.3 + i / 3) % 1 + 1) % 1; const onn = t > st + 0.7;
        return <Svg key={i} className="chipmini" html={icon(from.icon)} style={{ left: 640 - 540 * ph, top: 240 - 150 * Math.sin(Math.PI * ph), opacity: onn ? Math.min(1, Math.sin(Math.PI * ph) * 3) : 0 }} />; })}
    </div>
  );
};

// ---------- E11 وش يعني لك (و X01 لقطة إضافية بنفس الأسلوب) ----------
const E11: React.FC<EP & { corner?: boolean }> = ({ m, ev, t, corner = true }) => {
  const p = ev.params; const ib = pop(t, ev.start + 0.35);
  const list = p.badges || (p.badge ? [{ icon: p.badge_icon || "check", text: p.badge, at: p.badge_at }] : []);
  return (
    <>
      <Svg className="hero" html={hero(p.hero || m.data.hero || "gpu")} style={{ top: 470, height: 400, ...popStyle(t, ev.start) }} />
      {corner ? <div className="abs" style={{ left: 790, top: 460, opacity: ib.a, scale: String(ib.s), translate: `0 ${(-8 * Math.abs(Math.sin((t - ev.start) * 4))).toFixed(1)}px` }}>
        <div style={{ width: 96, height: 96, background: "#fff", borderRadius: "50%", boxShadow: "0 6px 16px rgba(20,40,75,.18)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Svg html={icon(p.corner_icon || "clock")} style={{ width: 62, height: 62, display: "flex" }} /></div></div> : null}
      {p.name ? <div className="exname" style={popStyle(t, p.name_at ?? ev.start + 0.3, "-50% 0")}><Acc s={p.name} /></div> : null}
      <Badges t={t} list={list} def={(i) => ev.start + 0.8 + 0.4 * i} />
    </>
  );
};

// ---------- E12 الساعة الرملية ----------
const E12: React.FC<EP> = ({ ev, t }) => {
  const p = ev.params; const end = ev.end ?? ev.start + 3; const flip = p.flip_at;
  const t0 = flip != null && t >= flip ? flip + 0.35 : ev.start; const lvl = clamp((t - t0) / Math.max(1, (flip != null && t < flip ? flip : end) - t0));
  const rot = flip != null ? 180 * inOutCubic(prog(t, flip, 0.35)) : 0; const stretch = p.stretch_at != null ? 1 + 0.18 * outBack(prog(t, p.stretch_at, 0.35)) : 1;
  const q = pop(t, ev.start);
  return (
    <>
      <div className="abs" style={{ left: 390, top: 440, width: 300, height: 440, transformOrigin: "50% 50%", opacity: q.a, transform: `scale(${q.s}) rotate(${rot}deg) scaleY(${stretch})` }}>
        <svg viewBox="0 0 300 440" style={{ width: "100%", height: "100%", overflow: "visible" }}>
          <defs><clipPath id="hgTop"><path d="M60 40 L240 40 C240 140 160 170 150 220 C140 170 60 140 60 40z" /></clipPath>
            <clipPath id="hgBot"><path d="M150 220 C160 270 240 300 240 400 L60 400 C60 300 140 270 150 220z" /></clipPath></defs>
          <path d="M60 40 L240 40 C240 140 160 170 150 220 C160 270 240 300 240 400 L60 400 C60 300 140 270 150 220 C140 170 60 140 60 40z" fill="#DCE8FA" stroke="#2F6BCF" strokeWidth={6} />
          <g clipPath="url(#hgTop)"><rect x={40} y={60 + 160 * lvl} width={220} height={200} fill={C.gold} /></g>
          <g clipPath="url(#hgBot)"><rect x={40} y={400 - 120 * lvl} width={220} height={200} fill={C.gold} /></g>
          <rect x={147} y={215} width={6} height={185} fill={C.gold} opacity={lvl < 0.98 ? 1 : 0} />
          <rect x={30} y={18} width={240} height={26} rx={8} fill={C.ink} /><rect x={30} y={396} width={240} height={26} rx={8} fill={C.ink} />
        </svg>
      </div>
      {p.label ? <div className="exname" style={popStyle(t, p.label_at ?? ev.start + 0.3, "-50% 0")}><Acc s={p.label} /></div> : null}
      <Badges t={t} list={p.badges || []} def={(i) => ev.start + 0.8 + 0.4 * i} defIcon="clock" />
    </>
  );
};

// ---------- E13 كرت الـ CTA: "اكتب بالتعليقات" ← خط ← «الكلمة» بالأكسنت ----------
const E13: React.FC<EP> = ({ m, ev, t }) => {
  const p = ev.params; const wds: string[] = p.words || (p.word ? [p.word] : []); const wt0 = m.wordTimesFrom(ev.start, 12);
  const wt: number[] = p.word_times || wds.map((wd, i) => m.words.find((w) => w.start >= ev.start && w.w.replace(/[«»"]/g, "").includes(wd))?.start ?? (wt0[2 + i * 2] ?? ev.start + 0.5 + i * 0.5));
  return (
    <div className="tcard" style={{ top: p.y ?? 640 }}>
      <div className="small"><Acc s={p.top || "اكتب بالتعليقات"} /></div>
      <div className="uline" style={{ height: 6, width: Math.round(320 * outCubic(prog(t, ev.start + 0.12, 0.25))) }} />
      {wds.map((w, i) => { const at = wt[i]; const q = pop(t, at); const sp = prog(t, at, 0.3); const shake = sp > 0 && sp < 1 ? 6 * Math.sin((t - at) * 60) : 0;
        return <React.Fragment key={i}>
          {i ? <div className="small" style={{ fontSize: 44 }}><Acc s={p.or || "أو"} /></div> : null}
          <div className="big" style={{ fontSize: 150, lineHeight: 1.15, opacity: q.a, translate: `${shake.toFixed(1)}px 0`, scale: String(q.s) }}>«<Bidi s={w} />»</div>
        </React.Fragment>; })}
      {p.sub ? <div className="small" style={{ fontSize: 44, marginTop: 8 }}><Acc s={p.sub} /></div> : null}
    </div>
  );
};

// ---------- E14 الختام: سطر ← رقم بالأكسنت ← سطر، والبطل يرجع بانزلاق، والشعار تحت ----------
const E14: React.FC<EP> = ({ m, ev, t }) => {
  const p = ev.params; const parts: React.ReactNode[] = [];
  if (p.top) parts.push(<div className="small"><Acc s={p.top} /></div>);
  if (p.big) parts.push(<div className="big" style={{ fontSize: 170 }}><Acc s={p.big} /></div>);
  if (p.bottom) parts.push(<div className="small" style={{ color: "#14284B" }}><Acc s={p.bottom} /></div>);
  const sp = outCubic(prog(t, ev.start + 0.1, 0.2)); const lq = pop(t, ev.start + 0.6);
  return (
    <>
      <div className="tcard" style={{ top: p.y ?? 470 }}>{parts.map((el, i) => <div key={i} style={popStyle(t, ev.start + 0.05 + 0.25 * i)}>{el}</div>)}</div>
      <Svg className="hero" html={hero(p.hero || m.data.hero || "gpu")} style={{ top: 880, height: 300, left: 230, width: 620, translate: `${(600 * (1 - sp)).toFixed(1)}px 0`, opacity: sp > 0 ? 1 : 0 }} />
      <Img className="logo" src={staticFile("logo.png")} style={{ top: 1240, opacity: lq.a, translate: "-50% 0", scale: String(lq.s) }} />
    </>
  );
};

const Empty: React.FC<EP> = () => null;
const H: Record<string, React.FC<EP>> = {
  E01, E02, E04, E05: Empty, E06, E07: Empty, E08, E09: Empty, E10, E11, E12, E13, E14,
  X01: (props) => <E11 {...props} corner={!!props.ev.params.corner_icon} />,
};

// ============================================================================
// الكابشن العلوي (E16): كبسولة يمين، سطر واحد 1–4 كلمات، كلمة كلمة، الحجم حسب عدد الكلمات
const SIZE = [0, 92, 92, 84, 76, 70, 66];
const LAT = /^[A-Za-z0-9][A-Za-z0-9.+\-:%/×]*$/;
const TopCaption: React.FC<{ m: Model }> = ({ m }) => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const t = frame / fps;
  const segs = useMemo(() => {
    const out: Word[][] = []; const maxW = m.data.caption_max_words || 4;
    const shotOf = (w: Word) => { let c = m.shots[0]; for (const s of m.shots) if (s.start <= w.start + 0.02) c = s; return c; };
    for (const L of m.data.captions?.lines || []) {
      const runs: Word[][] = []; let cur: Word[] | null = null, curShot: Ev | null = null;
      for (const w of L.words || []) {
        const sh = shotOf(w); if (sh && TEXT_CARDS.has(sh.el)) { cur = null; curShot = null; continue; }
        if (!cur || sh !== curShot) { cur = []; runs.push(cur); curShot = sh; }
        cur.push(w);
      }
      for (const ws of runs) { const n = Math.ceil(ws.length / maxW) || 0;
        for (let i = 0; i < n; i++) { const part = ws.slice(Math.round((i * ws.length) / n), Math.round(((i + 1) * ws.length) / n)); if (part.length) out.push(part); } }
    }
    return out;
  }, [m]);
  const keys = useMemo(() => new Set((m.data.keywords || []).map(String)), [m]);
  const shot = m.curAt(t);
  let si = -1;
  if (shot && !TEXT_CARDS.has(shot.el) && t < m.D - 0.02)
    for (let i = 0; i < segs.length; i++) { const s = segs[i], nx = segs[i + 1];
      const end = nx ? Math.min(nx[0].start - 0.02, s[s.length - 1].end + 0.7) : s[s.length - 1].end + 0.7;
      if (t >= s[0].start - 0.03 && t < end) { si = i; break; } }
  const seg = si >= 0 ? segs[si] : null;
  const groups = useMemo(() => {
    if (!seg) return [];
    const g: { lat: boolean; ws: Word[] }[] = [];
    for (const w of seg) { const lat = LAT.test(w.w), last = g[g.length - 1]; if (lat && last && last.lat) { last.ws.push(w); continue; } g.push({ lat, ws: [w] }); }
    return g.map((x) => { const txt = x.ws.map((w) => w.w).join(" ");
      return { ...x, txt, acc: /[0-9٠-٩]/.test(txt) || x.ws.some((w) => keys.has(w.w.replace(/[.,،؟?!]/g, ""))) }; });
  }, [seg, keys]);
  const base = seg ? SIZE[Math.min(6, seg.length)] || 66 : 66;
  // المقاس: نقيس نسخة مخفية فيها كل كلمات المقطع، ونصغّر لين ما تعدي 842px (نفس القالب)
  const meas = useRef<HTMLDivElement>(null); const [fit, setFit] = useState<{ si: number; fs: number } | null>(null);
  useLayoutEffect(() => {
    if (!seg || !meas.current) return; let fs = base; meas.current.style.fontSize = fs + "px";
    while (meas.current.scrollWidth > 842 && fs > 50) { fs -= 4; meas.current.style.fontSize = fs + "px"; }
    setFit({ si, fs });
  }, [si, base, seg]);
  if (!seg) return null;
  const fs = fit?.si === si ? fit.fs : base;
  const Words = (live: boolean) => groups.map((g, k) => {
    const w0 = g.ws[0]; const p = prog(t, w0.start - 0.02, 0.15); const hidden = live && t < w0.start - 0.02;
    return <span key={k} className={`cw${g.acc ? " acc" : ""}`} style={live ? { display: hidden ? "none" : "inline-block", opacity: p, translate: `0 ${(0.3 * (1 - outCubic(p))).toFixed(3)}em` } : { display: "inline-block" }}>
      {g.lat ? <bdi dir="ltr" className="ltr">{g.txt}</bdi> : <Bidi s={g.txt} />}</span>;
  });
  return (
    <>
      <div ref={meas} className="tcap" style={{ display: "block", visibility: "hidden", fontSize: base }} aria-hidden>{Words(false)}</div>
      <div className="tcap" style={{ display: "block", fontSize: fs }}>{Words(true)}</div>
    </>
  );
};

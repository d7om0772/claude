// أدوات مشتركة: الوقت، الحركة (spring من Remotion بدل الارتداد اليدوي)، النص العربي مع عزل اللاتيني.
import React from "react";
import { Easing, spring } from "remotion";

export const FPS = 30;

// ---------- أنواع scene.json (نفس اللي يطلّعه studio/tools/scene_build.py) ----------
export type Word = { w: string; start: number; end: number };
export type Ev = { el: string; start: number; end?: number; params: Record<string, any>; _i?: number };
export type Scene = {
  id?: string; series?: string; hero?: string; keywords?: string[]; duration: number; caption_max_words?: number;
  captions?: { lines: { start: number; end: number; words: Word[] }[] };
  loop?: { start?: number; dur: number }; events: Ev[];
};
export type Props = { scene: Scene; audio?: string | null };

// ---------- الوقت ----------
export const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const prog = (t: number, start: number, dur: number) => clamp((t - start) / Math.max(1e-6, dur));
export const outCubic = Easing.out(Easing.cubic);
export const inOutCubic = Easing.inOut(Easing.cubic);
export const outBack = Easing.out(Easing.back(1.70158));
export function outBounce(p: number) {
  const n = 7.5625, d = 2.75;
  if (p < 1 / d) return n * p * p;
  if (p < 2 / d) return n * (p -= 1.5 / d) * p + 0.75;
  if (p < 2.5 / d) return n * (p -= 2.25 / d) * p + 0.9375;
  return n * (p -= 2.625 / d) * p + 0.984375;
}

/** ظهور pop بزنبرك Remotion: 0 → ~1.1 → 1 خلال ~300ms (نفس وصف الحزمة) */
export function pop(t: number, at: number | undefined | null) {
  if (at == null || t < at) return { a: 0, s: 0.001, on: false };
  const s = spring({ frame: (t - at) * FPS, fps: FPS, config: { damping: 11, stiffness: 260, mass: 0.6 } });
  return { a: clamp((t - at) / 0.1), s: Math.max(0.001, s), on: true };
}
/** ستايل pop جاهز (opacity + scale)، مع إزاحة اختيارية */
export const popStyle = (t: number, at: number | undefined | null, translate?: string, rotate?: string): React.CSSProperties => {
  const q = pop(t, at);
  return { opacity: q.a, scale: String(q.s), translate, rotate };
};
/** نطّة خفيفة لكلمة لحظة نطقها */
export const bounce = (t: number, at: number) => { const p = prog(t, at, 0.24); return p > 0 && p < 1 ? 1 + 0.13 * Math.sin(Math.PI * p) : 1; };

export function rng(seed = 7) {
  let a = seed >>> 0;
  return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

// ---------- النص ----------
const LTR_RUN = /([A-Za-z0-9À-ɏ][A-Za-z0-9À-ɏ+.,%/:#×\-–_' ]*[A-Za-z0-9À-ɏ%#)]|[A-Za-z0-9À-ɏ])/g;

/** نص عربي، واللاتيني والأرقام معزولة LTR بخط Inter (نفس isolateLTR في core.js) */
export const Bidi: React.FC<{ s: string }> = ({ s }) => {
  const out: React.ReactNode[] = []; let last = 0; let k = 0;
  for (const m of String(s ?? "").matchAll(LTR_RUN)) {
    if (m.index! > last) out.push(s.slice(last, m.index));
    out.push(<bdi key={k++} dir="ltr" className="ltr">{m[0]}</bdi>);
    last = m.index! + m[0].length;
  }
  if (last < String(s ?? "").length) out.push(String(s).slice(last));
  return <>{out}</>;
};

/** **كلمة** = لون الأكسنت (الكلمة المفتاحية أو الرقم) */
export const Acc: React.FC<{ s?: string }> = ({ s }) => (
  <>{String(s ?? "").split(/(\*\*[^*]+\*\*)/g).filter(Boolean).map((p, i) =>
    p.startsWith("**") ? <span key={i} className="acc"><Bidi s={p.slice(2, -2)} /></span> : <Bidi key={i} s={p} />)}</>
);

/** يقسم النص لكلمات مع الحفاظ على الأكسنت */
export function splitWords(s?: string) {
  const out: { w: string; acc: boolean }[] = [];
  for (const part of String(s ?? "").split(/(\*\*[^*]+\*\*)/g)) {
    if (!part) continue;
    const isAcc = part.startsWith("**"), txt = isAcc ? part.slice(2, -2) : part;
    for (const w of txt.split(/\s+/).filter(Boolean)) out.push({ w, acc: isAcc });
  }
  return out;
}

/** SVG جاهز (من icons.js) داخل عنصر */
export const Svg: React.FC<{ html: string; className?: string; style?: React.CSSProperties }> = ({ html, className, style }) =>
  <div className={className} style={style} dangerouslySetInnerHTML={{ __html: html }} />;

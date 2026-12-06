// يشكّل النصوص العربية بـ HarfBuzz ويحوّل كل حرف لمسارات (للرسم خط بخط) → text.js
import * as hb from "harfbuzzjs";
import fs from "fs";

const FONTS = {
  ar7: "fonts/marhey-arabic-700.ttf",
  ar5: "fonts/marhey-arabic-500.ttf",
  la7: "fonts/marhey-latin-700.ttf",
};
const TEXTS = {
  title1: ["رحلة", "ar7"],
  title2: ["القهوة المختصة", "ar7"],
  sub: ["من الشجرة إلى الكوب", "ar5"],
  tree: ["تبدأ من شجرة البن", "ar7"],
  high: ["في المرتفعات", "ar5"],
  pick: ["تُقطف الثمار الناضجة فقط", "ar7"],
  two: ["بذرتان في كل ثمرة", "ar7"],
  skin: ["القشرة", "ar5"],
  pulp: ["اللب", "ar5"],
  dry: ["تُجفَّف تحت الشمس", "ar7"],
  roast: ["التحميص يُطلق النكهات", "ar7"],
  light: ["فاتح", "ar5"],
  med: ["متوسط", "ar5"],
  dark: ["غامق", "ar5"],
  grind: ["تُطحن قبل التحضير مباشرة", "ar7"],
  brew: ["وطرق التحضير كثيرة", "ar7"],
  v60: ["V60", "la7"],
  chemex: ["كيمكس", "ar7"],
  press: ["فرنش بريس", "ar7"],
  esp: ["إسبريسو", "ar7"],
  latte: ["لاتيه", "ar7"],
  end1: ["كل كوب", "ar7"],
  end2: ["يحكي رحلة", "ar7"],
  end3: ["القهوة المختصة", "ar5"],
};

const fonts = {};
for (const [k, p] of Object.entries(FONTS)) {
  const b = fs.readFileSync(p);
  const ab = b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength);
  const face = new hb.Face(new hb.Blob(ab));
  fonts[k] = { font: new hb.Font(face), upem: face.upem || 1000 };
}

// يحوّل مسار الحرف: إزاحة أفقية + قلب المحور الرأسي، ويقسمه لكونتورات
function transformPath(d, dx, dy) {
  const out = [];
  let cur = "";
  const re = /([MLQCZ])([^MLQCZ]*)/g;
  let m;
  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
  while ((m = re.exec(d))) {
    const cmd = m[1];
    const nums = (m[2].match(/-?\d*\.?\d+(?:e-?\d+)?/g) || []).map(Number);
    if (cmd === "M" && cur) { out.push(cur); cur = ""; }
    let s = cmd;
    for (let i = 0; i < nums.length; i += 2) {
      const x = nums[i] + dx, y = -(nums[i + 1] + dy);
      minX = Math.min(minX, x); maxX = Math.max(maxX, x); minY = Math.min(minY, y); maxY = Math.max(maxY, y);
      s += (i ? " " : "") + x.toFixed(1) + "," + y.toFixed(1);
    }
    cur += s;
  }
  if (cur) out.push(cur);
  return { contours: out, bbox: [minX, minY, maxX, maxY] };
}

const result = {};
for (const [id, [txt, fk]] of Object.entries(TEXTS)) {
  const { font, upem } = fonts[fk];
  const buf = new hb.Buffer();
  buf.addText(txt);
  buf.guessSegmentProperties();
  hb.shape(font, buf);
  const infos = buf.getGlyphInfos(), pos = buf.getGlyphPositions();
  let pen = 0;
  const glyphs = [];
  let bb = [Infinity, Infinity, -Infinity, -Infinity];
  infos.forEach((g, i) => {
    const p = pos[i];
    const d = font.glyphToPath(g.codepoint);
    if (d && d.length > 2) {
      const t = transformPath(d, pen + p.xOffset, p.yOffset);
      glyphs.push({ cl: g.cluster, contours: t.contours, cx: (t.bbox[0] + t.bbox[2]) / 2 });
      bb = [Math.min(bb[0], t.bbox[0]), Math.min(bb[1], t.bbox[1]), Math.max(bb[2], t.bbox[2]), Math.max(bb[3], t.bbox[3])];
    }
    pen += p.xAdvance;
  });
  // ترتيب الرسم: من اليمين لليسار (اتجاه الكتابة العربية) — للاتيني من اليسار
  const rtl = /[؀-ۿ]/.test(txt);
  glyphs.sort((a, b) => (rtl ? b.cx - a.cx : a.cx - b.cx));
  result[id] = { txt, upem, width: pen, bbox: bb, glyphs };
}
fs.writeFileSync("text.js", "window.TEXT=" + JSON.stringify(result) + ";\n");
for (const [id, r] of Object.entries(result)) console.log(id.padEnd(8), String(r.width).padStart(6), r.glyphs.length, r.bbox.map(Math.round).join(","));

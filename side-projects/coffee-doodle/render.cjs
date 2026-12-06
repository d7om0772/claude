// رندر حتمي: node render.cjs --workers 4 [--from 0 --to 48.5] → out/video_silent.mp4 + out/activity.json
const { chromium } = require("playwright");
const { spawn } = require("child_process");
const fs = require("fs"), path = require("path");
const A = {}; process.argv.slice(2).forEach((v, i, a) => { if (v.startsWith("--")) A[v.slice(2)] = a[i + 1]; });
const FPS = 30, workers = +(A.workers || 4);
const OUT = path.join(__dirname, "out"); fs.mkdirSync(OUT, { recursive: true });
(async () => {
  const b0 = await chromium.launch(); const p0 = await b0.newPage();
  await p0.goto("file://" + path.join(__dirname, "index.html"));
  const DUR = await p0.evaluate(() => DURATION); await b0.close();
  const from = +(A.from || 0), to = +(A.to || DUR);
  const F0 = Math.round(from * FPS), F1 = Math.round(to * FPS), N = F1 - F0;
  const chunk = Math.ceil(N / workers);
  const acts = new Array(N);
  const t0 = Date.now();
  async function work(k) {
    const f0 = F0 + k * chunk, f1 = Math.min(F1, f0 + chunk);
    if (f0 >= f1) return null;
    const seg = path.join(OUT, `seg_${k}.mp4`);
    const ff = spawn("ffmpeg", ["-y", "-loglevel", "error", "-f", "image2pipe", "-framerate", String(FPS), "-c:v", "png", "-i", "-",
      "-c:v", "libx264", "-preset", "medium", "-crf", "15", "-pix_fmt", "yuv420p", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", seg]);
    const done = new Promise((r) => ff.on("close", r));
    const br = await chromium.launch(); const pg = await br.newPage({ viewport: { width: 1080, height: 1920 } });
    pg.on("pageerror", (e) => console.log("pageerror", e.message));
    await pg.goto("file://" + path.join(__dirname, "index.html"));
    await pg.waitForTimeout(200);
    if (f0 > 0) await pg.evaluate((t) => renderFrame(t), (f0 - 1) / FPS); // تهيئة الحالة السابقة
    for (let f = f0; f < f1; f++) {
      const r = await pg.evaluate((t) => renderFrame(t), f / FPS);
      acts[f - F0] = r;
      const buf = await pg.screenshot({ type: "png" });
      if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once("drain", r));
      if (k === 0 && (f - f0) % 60 === 0) console.log(`w0 ${f - f0}/${f1 - f0}  ${((Date.now() - t0) / 1000).toFixed(0)}s`);
    }
    ff.stdin.end(); await done; await br.close();
    return seg;
  }
  const segs = (await Promise.all([...Array(workers).keys()].map(work))).filter(Boolean);
  fs.writeFileSync(path.join(OUT, "list.txt"), segs.map((s) => `file '${s}'`).join("\n"));
  await new Promise((r) => spawn("ffmpeg", ["-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", path.join(OUT, "list.txt"), "-c", "copy", path.join(OUT, "video_silent.mp4")]).on("close", r));
  fs.writeFileSync(path.join(OUT, "activity.json"), JSON.stringify({ fps: FPS, from, frames: acts }));
  console.log("done", N, "frames in", ((Date.now() - t0) / 1000).toFixed(0), "s");
})();

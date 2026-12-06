// node render.cjs out.mp4 [workers] [from] [to]  — deterministic frame capture → H.264
const { chromium } = require("playwright");
const { spawn, execFileSync } = require("child_process");
const fs = require("fs"), path = require("path");
const [out = "out/coffee.mp4", W = "3", FROM = "0", TO = "39"] = process.argv.slice(2);
const fps = 30, workers = +W, from = +FROM, to = +TO, total = Math.round((to - from) * fps), chunk = Math.ceil(total / workers);
const tmp = fs.mkdtempSync(path.join(path.dirname(path.resolve(out)), ".r-"));
async function worker(k) {
  const f0 = k * chunk, f1 = Math.min(total, f0 + chunk); if (f0 >= f1) return null;
  const seg = path.join(tmp, `s${k}.mp4`);
  const ff = spawn("ffmpeg", ["-nostdin", "-v", "error", "-y", "-f", "image2pipe", "-framerate", String(fps), "-c:v", "png", "-i", "-",
    "-c:v", "libx264", "-preset", "slow", "-crf", "15", "-pix_fmt", "yuv420p", "-profile:v", "high", "-level", "4.2", "-tune", "animation",
    "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-r", String(fps), seg], { stdio: ["pipe", "inherit", "inherit"] });
  const b = await chromium.launch({ args: ["--allow-file-access-from-files", "--font-render-hinting=none"] });
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  const errs = []; p.on("pageerror", (e) => errs.push(String(e)));
  await p.goto("file://" + path.join(__dirname, "index.html"));
  await p.waitForFunction("window.__ready===true", null, { timeout: 30000 });
  const t0 = Date.now();
  for (let f = f0; f < f1; f++) {
    await p.evaluate((tt) => window.renderFrame(tt), from + f / fps);
    const buf = await p.screenshot({ type: "png" });
    if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once("drain", r));
    if (k === 0 && (f - f0) % 100 === 0) console.log(`  w0 ${f - f0}/${f1 - f0}  ${Math.round((Date.now() - t0) / Math.max(1, f - f0))}ms/f`);
  }
  ff.stdin.end(); await new Promise((r, j) => ff.on("close", (c) => (c ? j(new Error("ffmpeg " + c)) : r())));
  await b.close(); if (errs.length) console.log("page errors:", errs.slice(0, 5));
  return seg;
}
(async () => {
  const t0 = Date.now();
  const segs = (await Promise.all([...Array(workers).keys()].map(worker))).filter(Boolean);
  const list = path.join(tmp, "l.txt"); fs.writeFileSync(list, segs.map((s) => `file '${s}'`).join("\n"));
  execFileSync("ffmpeg", ["-nostdin", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", list, "-c", "copy", "-movflags", "+faststart", path.resolve(out)]);
  fs.rmSync(tmp, { recursive: true, force: true });
  console.log(`✓ ${out}  ${total} frames in ${Math.round((Date.now() - t0) / 1000)}s`);
})().catch((e) => { console.error(e); process.exit(1); });

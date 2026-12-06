// معاينة: node preview.cjs out_dir t1 t2 ...  → PNG لكل وقت + أخطاء الكونسول
const { chromium } = require("playwright");
const path = require("path"), fs = require("fs");
(async () => {
  const [out, ...ts] = process.argv.slice(2);
  fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  p.on("console", (m) => { if (m.type() === "error" || m.type() === "warning") console.log("console:", m.text()); });
  p.on("pageerror", (e) => console.log("pageerror:", e.message));
  await p.goto("file://" + path.join(__dirname, "index.html"));
  await p.waitForTimeout(300);
  for (const t of ts) {
    const t0 = Date.now();
    const r = await p.evaluate((t) => window.renderFrame(+t), t);
    await p.screenshot({ path: path.join(out, `t${(+t).toFixed(2).padStart(6, "0")}.png`) });
    console.log(t, JSON.stringify(r), Date.now() - t0, "ms");
  }
  await b.close();
})();

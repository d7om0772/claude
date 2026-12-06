// node snap.cjs out_dir t1 t2 ...   → PNG per time + prints console errors
const { chromium } = require("playwright");
const path = require("path"), fs = require("fs");
(async () => {
  const [outDir, ...ts] = process.argv.slice(2);
  fs.mkdirSync(outDir, { recursive: true });
  const b = await chromium.launch({ args: ["--allow-file-access-from-files", "--font-render-hinting=none"] });
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  const errs = [];
  p.on("pageerror", (e) => errs.push(String(e)));
  p.on("console", (m) => { if (m.type() === "error") errs.push(m.text()); });
  await p.goto("file://" + path.join(__dirname, "index.html"));
  await p.waitForFunction("window.__ready===true", null, { timeout: 30000 });
  for (const t of ts) {
    await p.evaluate((tt) => window.renderFrame(tt), +t);
    await p.screenshot({ path: path.join(outDir, `t${(+t).toFixed(2).padStart(6, "0")}.png`) });
  }
  if (errs.length) console.log("ERRORS:\n" + errs.join("\n"));
  await b.close();
})();

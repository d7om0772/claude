// capture.cjs — يصوّر فريمات renderFrame(n/60) بـ Playwright (1080×1920، deviceScaleFactor 1)
// node capture.cjs <url> <outDir> <from> <to> [step]  أو  node capture.cjs <url> <outDir> --list 0,12,24
const { chromium } = require("playwright");
const fs = require("fs"), path = require("path");
(async () => {
  const [url, out, a, b, step] = process.argv.slice(2);
  fs.mkdirSync(out, { recursive: true });
  let frames = [];
  if (a === "--list") frames = b.split(",").map(Number);
  else for (let f = +a; f < +b; f += +(step || 1)) frames.push(f);
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  const errs = []; page.on("pageerror", e => errs.push(String(e))); page.on("console", m => { if (m.type() === "error") errs.push(m.text()); });
  await page.goto(url, { waitUntil: "load" });
  await page.evaluate(() => window.__ready);
  const t0 = Date.now();
  for (const f of frames) {
    await page.evaluate(t => window.renderFrame(t), f / 60);
    await page.screenshot({ path: path.join(out, String(f).padStart(5, "0") + ".png"), type: "png" });
  }
  await browser.close();
  if (errs.length) console.error("ERRORS:", errs.slice(0, 5).join("\n"));
  console.log(`${frames.length} frames in ${((Date.now() - t0) / 1000).toFixed(1)}s`);
})();

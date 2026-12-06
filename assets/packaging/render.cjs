// Renders every page written by build.py into print/<name>.pdf and preview/<name>.png
const { chromium } = require("playwright"); const fs = require("fs"); const path = require("path");
(async () => {
  const D = __dirname; fs.mkdirSync(D + "/print", { recursive: true }); fs.mkdirSync(D + "/preview", { recursive: true });
  const items = fs.readFileSync(D + "/html/items.txt", "utf8").trim().split("\n").map(l => l.split("|"));
  const b = await chromium.launch();
  for (const [name, w, h] of items) {
    const px = mm => Math.ceil(mm * 96 / 25.4);
    const p = await b.newPage({ viewport: { width: px(+w), height: px(+h) }, deviceScaleFactor: 3 });
    await p.goto("file://" + path.join(D, "html", name + ".html")); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(150);
    await p.pdf({ path: `${D}/print/${name}.pdf`, width: w + "mm", height: h + "mm", printBackground: true, pageRanges: "1" });
    await p.screenshot({ path: `${D}/preview/${name}.png` }); await p.close();
  }
  await b.close(); console.log("rendered", items.length);
})();

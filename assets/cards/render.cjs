// Renders html/back-*.html to print/*.pdf (69 x 94 mm incl. 3 mm bleed) and preview/*.png
const { chromium } = require("playwright"); const fs = require("fs"); const path = require("path");
(async () => {
  const D = __dirname; for (const d of ["print","preview"]) fs.mkdirSync(D+"/"+d,{recursive:true});
  const files = fs.readdirSync(D+"/html").filter(f=>f.endsWith(".html"));
  const b = await chromium.launch(); const px = mm => Math.ceil(mm*96/25.4);
  for (const f of files) { const n = f.replace(".html","");
    const p = await b.newPage({ viewport:{width:px(69),height:px(94)}, deviceScaleFactor:4 });
    await p.goto("file://"+path.join(D,"html",f)); await p.evaluate(()=>document.fonts.ready); await p.waitForTimeout(150);
    await p.pdf({ path:`${D}/print/${n}.pdf`, width:"69mm", height:"94mm", printBackground:true, pageRanges:"1" });
    await p.screenshot({ path:`${D}/preview/${n}.png` }); await p.close(); }
  await b.close(); console.log("rendered", files.length); })();

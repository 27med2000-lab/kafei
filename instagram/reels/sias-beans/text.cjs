// Renders transparent PNG text layers with the Kafei fonts.
const { chromium } = require('playwright'); const fs = require('fs');
const D = process.argv[2]; const R = '/home/user/kafei';
const fonts = fs.readFileSync(R + '/fonts/fonts.css', 'utf8').replaceAll('url(fonts/', `url(file://${R}/fonts/`);
const beans = JSON.parse(fs.readFileSync(D + '/beans.json', 'utf8'));
const css = `${fonts} *{margin:0} html,body{background:transparent} .w{display:inline-block;padding:0}
 .en{font:700 70px/1 'Bricolage Grotesque';letter-spacing:-.03em;color:#29221E;text-shadow:0 2px 18px rgba(255,255,255,.75)}
 .ar{font:600 46px/1.3 'IBM Plex Sans Arabic';direction:rtl;color:#29221E;text-shadow:0 2px 14px rgba(255,255,255,.75)}
 .chip{display:inline-block;padding:16px 34px 20px;border-radius:999px;font:700 50px/1 'Bricolage Grotesque';letter-spacing:-.01em;color:#fff;box-shadow:0 10px 30px rgba(41,34,30,.25)}
 .tag{display:inline-block;padding:22px 46px 26px;border-radius:34px;background:rgba(41,34,30,.92);text-align:center}
 .tag .n{font:800 78px/1 'Bricolage Grotesque';letter-spacing:-.02em;color:#F5F1E8}
 .tag .a{font:500 38px/1.4 'IBM Plex Sans Arabic';direction:rtl;color:#E9C9A0;margin-top:8px}
 .big{font:800 96px/1 'Bricolage Grotesque';letter-spacing:-.035em;color:#29221E;text-align:center}
 .mid{font:600 44px/1.25 'IBM Plex Sans Arabic';color:#29221E;text-align:center}
 .cta{display:inline-block;padding:20px 44px 24px;border-radius:999px;background:#29221E;color:#F5F1E8;font:700 46px/1 'Bricolage Grotesque'}`;
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 600 }, deviceScaleFactor: 1 });
  async function shot(html, out) {
    fs.writeFileSync(D + '/t.html', `<!doctype html><meta charset="utf-8"><style>${css}</style><div id="x" class="w">${html}</div>`);
    await p.goto('file://' + D + '/t.html');
    await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(120);
    await (await p.$('#x')).screenshot({ path: out, omitBackground: true });
  }
  await shot(`<div style="text-align:center"><div class="en">A little escape in every cup</div><div class="ar">لحظة هروب صغيرة في كل كوب</div></div>`, `${D}/txt/header.png`);
  for (const bean of beans) {
    for (let i = 0; i < bean.notes.length; i++) await shot(`<span class="chip" style="background:${bean.accent}">${bean.notes[i]}</span>`, `${D}/txt/chip_${bean.id}_${i}.png`);
    await shot(`<div class="tag"><div class="n">SIAS ${bean.name}</div><div class="a">${bean.ar}</div></div>`, `${D}/txt/name_${bean.id}.png`);
  }
  await shot(`<div class="big">Which one are you<br>trying first?</div>`, `${D}/txt/final_q.png`);
  await shot(`<div class="mid" style="direction:rtl">أي وحدة بتجربها أول؟</div>`, `${D}/txt/final_ar.png`);
  await shot(`<span class="cta">Comment the name · اكتب الاسم</span>`, `${D}/txt/final_cta.png`);
  await shot(`<div class="mid" style="font-size:34px;opacity:.8">7 SIAS beans · coming soon to Kafei · @kafei_kw</div>`, `${D}/txt/final_sub.png`);
  await b.close();
})();

// Text layers for the SIAS premium reel. Usage: node text.cjs OUTDIR
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const O = process.argv[2]; const R = '/home/user/kafei'; fs.mkdirSync(O, { recursive: true });
const fonts = fs.readFileSync(R + '/fonts/fonts.css', 'utf8').replaceAll('url(fonts/', `url(file://${R}/fonts/`);
const beans = JSON.parse(fs.readFileSync(path.join(__dirname, 'beans.json'), 'utf8'));
const css = `${fonts} *{margin:0} html,body{background:transparent} .w{display:inline-block;text-align:center;padding:10px 30px}
 .d{color:#29221E} .l{color:#F5F1E8}
 .eyebrow{font:600 30px/1 'Bricolage Grotesque';letter-spacing:.32em;text-transform:uppercase;opacity:.8;margin-bottom:22px}
 .name{font:800 116px/0.95 'Bricolage Grotesque';letter-spacing:-.04em}
 .notes{font:500 40px/1.2 'Bricolage Grotesque';letter-spacing:-.005em;margin-top:26px;opacity:.92}
 .ar{font:500 38px/1.5 'IBM Plex Sans Arabic';direction:rtl;margin-top:8px;opacity:.88}
 .hook{font:800 104px/1.0 'Bricolage Grotesque';letter-spacing:-.04em}
 .hookar{font:600 50px/1.4 'IBM Plex Sans Arabic';direction:rtl;margin-top:22px}
 .q{font:800 92px/1.02 'Bricolage Grotesque';letter-spacing:-.035em;color:#F5F1E8}
 .qa{font:600 46px/1.4 'IBM Plex Sans Arabic';direction:rtl;color:#E9C9A0;margin-top:14px}
 .cta{display:inline-block;padding:22px 48px 26px;border-radius:999px;background:#B9824B;color:#29221E;font:700 46px/1 'Bricolage Grotesque'}
 .sub{font:500 32px/1.3 'Bricolage Grotesque';color:#EAE3D6;opacity:.75}
 .sh{text-shadow:0 2px 24px rgba(0,0,0,.18)} .shl{text-shadow:0 2px 26px rgba(0,0,0,.45)}`;
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 800 } });
  async function shot(html, out) {
    const f = path.join(O, 't.html');
    fs.writeFileSync(f, `<!doctype html><meta charset="utf-8"><style>${css}</style><div id="x" class="w">${html}</div>`);
    await p.goto('file://' + f); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(150);
    await (await p.$('#x')).screenshot({ path: path.join(O, out), omitBackground: true });
  }
  await shot(`<div class="l shl"><div class="hook">A little escape<br>in every cup</div><div class="hookar">لحظة هروب صغيرة في كل كوب</div></div>`, 'hook.png');
  for (const x of beans) {
    const c = x.light ? 'l shl' : 'd sh';
    await shot(`<div class="${c}"><div class="eyebrow">SIAS · Coming soon</div><div class="name">${x.name}</div></div>`, `name_${x.id}.png`);
    await shot(`<div class="${c}"><div class="notes">${x.notes}</div><div class="ar">${x.ar}</div></div>`, `notes_${x.id}.png`);
  }
  await shot(`<div class="q">Which one are you<br>trying first?</div><div class="qa">أي وحدة بتجربها أول؟</div>`, 'end_q.png');
  await shot(`<span class="cta">Comment your emoji · علّق بإيموجي</span>`, 'end_cta.png');
  await shot(`<div class="sub">7 SIAS specialty beans · coming soon to Kafei<br>@kafei_kw</div>`, 'end_sub.png');
  await b.close();
})();

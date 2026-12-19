// xBloom accessory-set carousel, 1080x1350 slides. Usage: node render.cjs
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const D = __dirname, S = path.join(D, 'src'), R = '/home/user/kafei';
const fonts = fs.readFileSync(R + '/fonts/fonts.css', 'utf8').replaceAll('url(fonts/', `url(file://${R}/fonts/`);
const sets = [
  ['black', 'Black', 'أسود', '🖤'], ['white', 'White', 'أبيض', '🤍'], ['sage', 'Sage', 'زيتي', '💚'],
  ['sand', 'Sand', 'بيج', '🍪'], ['brown', 'Brown', 'بني', '🤎']];
const css = `${fonts} *{margin:0;box-sizing:border-box} body{width:1080px;height:1350px;overflow:hidden;font-family:'Bricolage Grotesque'}
 .ar{font-family:'IBM Plex Sans Arabic';direction:rtl}
 .cover{background:#29221E;color:#F5F1E8;position:relative;width:1080px;height:1350px}
 .cover .eb{position:absolute;top:86px;left:0;right:0;text-align:center;font:600 26px/1 'Bricolage Grotesque';letter-spacing:.3em;color:#B9824B}
 .cover h1{position:absolute;top:136px;left:60px;right:60px;text-align:center;font:800 86px/1 'Bricolage Grotesque';letter-spacing:-.04em}
 .cover .h1ar{position:absolute;top:322px;left:60px;right:60px;text-align:center;font:600 44px/1.3 'IBM Plex Sans Arabic';color:#E9C9A0}
 .cover .m{position:absolute;left:30px;top:430px;width:560px;height:820px;object-fit:cover;object-position:50% 60%;border-radius:36px}
 .cover .s{position:absolute;right:40px;top:520px;width:500px;height:625px;object-fit:cover;border-radius:30px;box-shadow:0 30px 60px rgba(0,0,0,.45);border:6px solid #F5F1E8}
 .cover .plus{position:absolute;left:540px;top:760px;width:80px;height:80px;border-radius:50%;background:#B9824B;color:#29221E;font:800 56px/80px 'Bricolage Grotesque';text-align:center;box-shadow:0 10px 30px rgba(0,0,0,.4)}
 .cover .on{position:absolute;left:50%;transform:translateX(-50%);top:408px;width:708px;height:885px;object-fit:cover;border-radius:34px;box-shadow:0 30px 70px rgba(0,0,0,.5)}
 .cover .tag{position:absolute;left:210px;top:1230px;background:rgba(41,34,30,.85);color:#F5F1E8;border-radius:999px;padding:12px 24px 14px;font:600 26px/1 'Bricolage Grotesque'}
 .cover .ft{position:absolute;bottom:22px;left:0;right:0;text-align:center;font:500 28px/1 'Bricolage Grotesque';color:#EAE3D6;opacity:.8}
 .photo{position:relative;width:1080px;height:1350px} .photo img{width:1080px;height:1350px;object-fit:cover}
 .chip{position:absolute;left:56px;top:56px;background:rgba(41,34,30,.88);color:#F5F1E8;border-radius:999px;padding:16px 30px 18px;font:700 34px/1 'Bricolage Grotesque';display:flex;gap:16px;align-items:center}
 .chip .ar{font:600 30px/1 'IBM Plex Sans Arabic';color:#E9C9A0}
 .num{position:absolute;right:56px;top:64px;font:600 26px/1 'Bricolage Grotesque';color:#29221E;opacity:.55}
 .soon{background:#29221E;color:#F5F1E8;width:1080px;height:1350px;position:relative;padding:0 96px}
 .soon .eb{position:absolute;top:96px;left:96px;font:600 26px/1 'Bricolage Grotesque';letter-spacing:.3em;color:#B9824B}
 .soon h2{position:absolute;top:330px;left:90px;font:800 210px/.9 'Bricolage Grotesque';letter-spacing:-.05em}
 .soon h2 em{font-style:normal;color:#B9824B}
 .soon .ar{position:absolute;top:770px;right:96px;font:700 120px/1 'IBM Plex Sans Arabic';direction:rtl;color:#E9C9A0}
 .soon .dots{position:absolute;top:960px;left:96px;display:flex;gap:18px}
 .soon .d{width:62px;height:62px;border-radius:50%;border:3px solid rgba(245,241,232,.35)}
 .d.black{background:#1d1b1a}.d.white{background:#efefec}.d.sage{background:#7e9473}.d.sand{background:#b8a58c}.d.brown{background:#5c4031}
 .soon .sub{position:absolute;top:1060px;left:96px;font:500 32px/1.5 'Bricolage Grotesque';color:#EAE3D6}
 .soon .hd{position:absolute;bottom:80px;right:96px;font:600 28px/1 'Bricolage Grotesque';color:#B9824B}
 .end{background:#F5F1E8;color:#29221E;width:1080px;height:1350px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:34px;text-align:center}
 .end h2{font:800 84px/1.02 'Bricolage Grotesque';letter-spacing:-.04em}
 .end .ar{font:600 46px/1.35 'IBM Plex Sans Arabic';color:#76513B}
 .end .row{display:flex;gap:20px;margin-top:20px}
 .end .c{width:150px;border-radius:24px;background:#EAE3D6;padding:20px 0 18px;font:700 26px/1.2 'Bricolage Grotesque'}
 .end .c i{display:block;font-style:normal;font-size:52px;margin-bottom:10px}
 .end .cta{margin-top:30px;background:#29221E;color:#F5F1E8;border-radius:999px;padding:24px 50px 28px;font:700 40px/1 'Bricolage Grotesque'}
 .end .sub{font:500 28px/1.3 'Bricolage Grotesque';opacity:.7}`;
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1350 } });
  async function shot(body, out) {
    const f = path.join(D, 'slide.html'); fs.writeFileSync(f, `<!doctype html><meta charset="utf-8"><style>${css}</style><body>${body}</body>`);
    await p.goto('file://' + f); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
    await p.screenshot({ path: path.join(D, out) });
  }
  await shot(`<div class="cover"><div class="eb">FOR XBLOOM STUDIO</div><h1>Complete your<br>xBloom setup</h1><div class="h1ar">كمّل ستيشن <bdi>xBloom</bdi> حقك</div>
    <img class="on" src="file://${S}/set-sage-on-xbloom.jpg"><div class="tag">Shown in Sage · زيتي</div>
    <div class="ft">5 colours · swipe →</div></div>`, '01-cover.png');
  for (let i = 0; i < sets.length; i++) {
    const [k, en, ar] = sets[i];
    await shot(`<div class="photo"><img src="file://${S}/set-${k}.jpg"><div class="chip">${en} <span class="ar">${ar}</span></div><div class="num">${i + 2}/7</div></div>`, `0${i + 2}-${k}.png`);
  }
  await shot(`<div class="soon"><div class="eb">KAFEI · كفي</div><h2>Coming<br><em>soon.</em></h2><div class="ar">قريباً</div>
    <div class="dots">${sets.map(s => `<span class="d ${s[0]}"></span>`).join('')}</div>
    <div class="sub">xBloom station sets · 5 colours<div dir="rtl" style="text-align:left;font-family:'IBM Plex Sans Arabic';unicode-bidi:isolate">ستيشن <bdi>xBloom</bdi> · ٥ ألوان</div></div><div class="hd">@kafei_kw</div></div>`, '07-coming-soon.png');
  await b.close(); fs.unlinkSync(path.join(D, 'slide.html'));
})();

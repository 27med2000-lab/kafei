// node render_covers.cjs <html dir> <out dir>
const { chromium } = require('playwright'); const fs=require('fs');
const [SP, OUT] = process.argv.slice(2); const names=['kafei','coming','beans','ask'];
const labels={kafei:'Kafei كفي',coming:'Coming',beans:'Beans',ask:'Ask us'};
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
for(const n of names){await p.goto('file://'+SP+'/cover-'+n+'.html');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(300);await p.screenshot({path:OUT+'/highlight-'+n+'.png'});}
const imgs=names.map(n=>`<div style="text-align:center;font:26px -apple-system,sans-serif;color:#262626"><div style="width:176px;height:176px;border-radius:50%;padding:5px;border:2px solid #dbdbdb"><img src="data:image/png;base64,${fs.readFileSync(OUT+'/highlight-'+n+'.png').toString('base64')}" style="width:100%;height:100%;object-fit:cover;border-radius:50%"></div><div style="margin-top:10px">${labels[n]}</div></div>`).join('');
await p.setViewportSize({width:960,height:300});await p.setContent(`<body style="margin:0;background:#fff;display:flex;gap:46px;padding:40px">${imgs}</body>`);await p.waitForTimeout(300);
await p.screenshot({path:OUT+'/preview.png'});await b.close();})();

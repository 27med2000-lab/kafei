// node render_posts.cjs <html dir> <out dir> <names...>
const { chromium } = require('playwright');
const [SP, OUT, ...names] = process.argv.slice(2);
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1350}});
for(const n of names){await p.goto('file://'+SP+'/'+n+'.html');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(300);
await (await p.$('.post')).screenshot({path:OUT+'/post-'+n+'.png'});}await b.close();})();

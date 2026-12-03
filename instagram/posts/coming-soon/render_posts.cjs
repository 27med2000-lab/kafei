const { chromium } = require('playwright');
const SP='/tmp/claude-0/-home-user-kafei/907cfd19-a696-599d-8b52-2d3aa93f31ec/scratchpad', OUT='/home/user/kafei/instagram/posts/coming-soon';
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1350}});
for(const n of ['1-name-story','2-at-home','3-coming-soon','3-coming-soon-slide2','3-coming-soon-slide3']){await p.goto('file://'+SP+'/'+n+'.html');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(300);
await (await p.$('.post')).screenshot({path:OUT+'/post-'+n+'.png'});}await b.close();})();

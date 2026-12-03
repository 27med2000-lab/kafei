// node render_reel.cjs <reel.html> <frames dir> ; 30 fps, 16.5 s
const { chromium } = require('playwright');
const [HTML, DIR] = process.argv.slice(2); const FPS=30, DUR=16.5;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
await p.goto('file://'+HTML);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(500);
for(let i=0;i<Math.round(FPS*DUR);i++){await p.evaluate(t=>window.render(t),i/FPS);
await p.screenshot({path:`${DIR}/f${String(i).padStart(4,'0')}.jpg`,type:'jpeg',quality:92});}
await b.close();})();

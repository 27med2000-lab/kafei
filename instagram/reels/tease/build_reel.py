# Builds reel.html: a deterministic animation driven by window.render(t) (seconds). render_reel.cjs captures frames.
import re, pathlib, sys
R='/home/user/kafei'; OUT=sys.argv[1]
src=open(R+'/parts/a.html').read()
lm=re.search(r'<svg class="lm".*?</svg>',src,re.S).group(0)
fonts=open(R+'/fonts/fonts.css').read().replace('url(fonts/','url(file://'+R+'/fonts/')
INK='#29221E'; CREAM='#F5F1E8'; CREMA='#B9824B'; IMG='file://'+R+'/deploy/img/'
mark=lm.replace('class="lm"','id="mark" style="width:420px;height:420px"').replace('#1D1209',CREAM)
arc=lambda i,d: f'<svg id="arc{i}" width="50" height="210" viewBox="0 0 40 160"><path fill="none" stroke="{CREMA}" stroke-width="10" stroke-linecap="round" d="{d}"/></svg>'
BEANS=['toffee-cake','milky-cat','barry-boo','peachy-pop','bubble-gum','kyoho-field','cattopia']
belt=''.join(f'<img id="bag{i}" src="{IMG}sias-{n}.webp" style="position:absolute;left:50%;top:0;width:660px;margin-left:-330px;filter:drop-shadow(0 24px 30px rgba(41,34,30,.25))">' for i,n in enumerate(BEANS))
html=(f'''<!doctype html><meta charset="utf-8"><style>{fonts}
*{{margin:0;box-sizing:border-box}} body{{width:1080px;height:1920px;overflow:hidden;background:{INK}}}
.s{{position:absolute;inset:0;padding:260px 90px 0;opacity:0;display:flex;flex-direction:column}}
.dark{{background:{INK};color:{CREAM}}} .light{{background:{CREAM};color:{INK}}}
h1{{font-family:'Bricolage Grotesque';font-weight:700;letter-spacing:-.035em;line-height:.95}}
.ar{{font-family:'IBM Plex Sans Arabic';direction:rtl;text-align:right;font-weight:500}}
.c{{color:{CREMA}}} .f{{opacity:0}}
</style>
<div class="s dark" id="s1"><h1 class="f" id="t1" style="font-size:130px;margin-top:380px">In the Gulf…</h1>
<p class="ar f" id="t1a" style="font-size:64px;margin-top:40px">بالخليج…</p></div>
<div class="s dark" id="s2"><div style="display:flex;align-items:center;justify-content:center;gap:30px;margin-top:120px">{arc(1,"M30 10 Q8 80 30 150")}{mark}{arc(2,"M10 10 Q32 80 10 150")}</div>
<h1 class="f" id="t2" style="font-size:96px;margin-top:90px">…you shake your finjan when you’ve had <span class="c">enough.</span></h1>
<p class="ar f" id="t2a" style="font-size:54px;margin-top:36px">…تهز الفنجان إذا كفاك.</p></div>
<div class="s dark" id="s3"><h1 class="f" id="t3" style="font-size:110px;margin-top:300px">That shake<br>is our name.</h1>
<p class="ar f c" id="t3a" style="font-size:330px;font-weight:700;line-height:1.2;margin-top:30px;text-align:center">كفي</p>
<p class="f" id="t3b" style="font:600 60px 'Bricolage Grotesque';margin-top:70px;text-align:center;letter-spacing:.02em">Kafei</p></div>
<div class="s light" id="s4"><h1 class="f" id="t4" style="font-size:110px;margin-top:20px">Coffee that<br>tastes like</h1>
<h1 class="f c" id="w4" style="font-size:150px;margin-top:6px;height:150px">caramel.</h1>
<p class="ar f" id="t4a" style="font-size:60px;margin-top:40px">قهوة طعمها <span class="c" id="w4a">كراميل</span>.</p>
<div id="belt" style="position:relative;height:700px;margin:90px -90px 0">{belt}</div>
<p class="f" id="n4" style="font:600 52px 'Bricolage Grotesque';text-align:center;margin-top:20px;letter-spacing:-.01em">SIAS Toffee Cake</p></div>
<div class="s dark" id="s5" style="padding-top:0"><div id="photo" style="margin-top:300px;height:620px;background:url({IMG}hero-pourover.jpg) 50% 45%/cover"></div>
<div style="padding:0 90px"><h1 class="f" id="t5" style="font-size:124px;margin-top:80px">Café coffee,<br>at <span class="c">home.</span></h1>
<p class="ar f" id="t5a" style="font-size:58px;margin-top:36px">قهوة الكوفي، في بيتك.</p></div></div>
<div class="s dark" id="s6"><h1 class="f" id="t6" style="font-size:230px;margin-top:240px">Coming<br><span class="c">soon.</span></h1>
<p class="ar f c" id="t6a" style="font-size:140px;font-weight:700;margin-top:40px">قريباً</p>
<p class="f" id="t6b" style="font:500 46px 'IBM Plex Sans Arabic';margin-top:60px;letter-spacing:.04em">@kafei_kw · kafeikw.com</p></div>
<script>
const S=[[0,2.4],[2.4,5.8],[5.8,8.2],[8.2,14.4],[14.4,16.8],[16.8,19.7]];
const ease=x=>x<=0?0:x>=1?1:1-Math.pow(1-x,3);
const $=id=>document.getElementById(id);
function fade(id,t0,t,dy=40){{const k=ease((t-t0)/0.5);const e=$(id);e.style.opacity=k;e.style.transform=`translateY(${{(1-k)*dy}}px)`;}}
window.render=function(t){{
  S.forEach(([a,b],i)=>{{const fi=i==0?1:ease((t-a)/0.3);const fo=t<b?1:0;$('s'+(i+1)).style.opacity=(t>=a&&t<b)?fi:0;}});
  fade('t1',0.2,t);fade('t1a',0.6,t);
  // shake: decaying wiggle, like a finjan being shaken
  const st=t-2.8, amp=st>0&&st<1.4?14*Math.exp(-st*2.2):0, ang=-10+amp*Math.sin(st*Math.PI*7);
  $('mark').style.transform=`rotate(${{ang}}deg)`;$('mark').style.transformOrigin='50% 78%';
  const ao=st>0&&st<1.6?Math.min(1,st*4)*(st<1.2?1:(1.6-st)/0.4):0; $('arc1').style.opacity=ao;$('arc2').style.opacity=ao;
  fade('t2',3.6,t);fade('t2a',4.0,t);
  fade('t3',6.0,t);fade('t3a',6.5,t,60);fade('t3b',6.9,t);
  fade('t4',8.35,t);fade('w4',8.6,t);fade('t4a',8.8,t);fade('n4',9.0,t);
  const W=['caramel.','chocolate.','plum.','peach.','strawberry.','grape.','blueberry.'];
  const WA=['كراميل','شوكولاتة','برقوق','خوخ','فراولة','عنب','توت أزرق'];
  const N=['Toffee Cake','Milky Cat','Barry Boo','Peachy Pop','Bubble Gum','Kyoho Field','Cattopia'];
  const step=0.75, t0=9.0; let q=Math.max(0,(t-t0)/step); let b=Math.min(6,Math.floor(q)); let fr=q-b;
  const io=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
  let pos=b>=6?6:b+io(Math.min(1,fr/0.45));
  for(let i=0;i<7;i++){{const d=i-pos, a=Math.min(1,Math.abs(d)); const e=$('bag'+i);
    e.style.transform=`translateX(${{d*480}}px) scale(${{1-0.38*a}}) rotate(${{d*4}}deg)`; e.style.opacity=(1-0.6*a)*ease((t-8.6)/0.5); e.style.zIndex=10-Math.round(Math.abs(d)*2);}}
  const k=Math.round(pos); const wo=1-Math.min(1,Math.abs(pos-k)*2.2);
  $('w4').textContent=W[k]; $('w4a').textContent=WA[k]; $('n4').textContent='SIAS '+N[k];
  if(t>8.9){{$('w4').style.opacity=wo; $('n4').style.opacity=wo; $('w4a').style.opacity=wo;}}
  $('photo').style.backgroundSize=`${{100+ (t-14.4)*3}}% auto`;
  fade('t5',14.7,t);fade('t5a',15.1,t);
  fade('t6',17.0,t,60);fade('t6a',17.5,t);fade('t6b',18.0,t);
}};
</script>''').replace('{belt}',belt)
pathlib.Path(OUT).write_text(html)

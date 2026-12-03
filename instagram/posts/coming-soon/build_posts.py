# Builds the 6 coming-soon posts (1080x1350) as HTML; render_posts.cjs screenshots them.
import pathlib, sys
R='/home/user/kafei'; SP=sys.argv[1] if len(sys.argv)>1 else '/tmp/kafei-posts'
pathlib.Path(SP).mkdir(parents=True, exist_ok=True)
import re
src=open(R+'/parts/a.html').read()
lm=re.search(r'<svg class="lm".*?</svg>',src,re.S).group(0); lw=re.search(r'<svg class="lw".*?</svg>',src,re.S).group(0)
fonts=open(R+'/fonts/fonts.css').read().replace('url(fonts/','url(file://'+R+'/fonts/')
INK='#29221E'; CREAM='#F5F1E8'; CREMA='#B9824B'; IMG='file://'+R+'/deploy/img/'
def logo(dark):
    m,w=lm,lw
    if dark: m=m.replace('#1D1209',CREAM); w=w.replace('#1D1209',CREAM).replace('#644A31',CREMA)
    return f'<div class="logo">{m}{w}</div>'
def finjan(dark):
    c=CREAM if dark else INK
    return f'''<svg class="fj" viewBox="300 800 480 360"><g transform="rotate(-14 540 975)">
<path fill="none" stroke="{c}" stroke-width="14" stroke-linecap="round" stroke-linejoin="round" d="M410 890 H670 L642 1030 Q636 1060 606 1060 H474 Q444 1060 438 1030 Z"/>
<path fill="none" stroke="{CREMA}" stroke-width="14" stroke-linecap="round" d="M445 930 H635"/></g>
<path fill="none" stroke="{CREMA}" stroke-width="14" stroke-linecap="round" d="M352 900 Q330 975 352 1050"/>
<path fill="none" stroke="{CREMA}" stroke-width="14" stroke-linecap="round" d="M728 900 Q750 975 728 1050"/></svg>'''
def mark(dark):
    # the real logo mark (finjan) at large size, with crema shake marks either side
    m=lm.replace('class="lm"','class="bigmark"')
    if dark: m=m.replace('#1D1209',CREAM)
    arc=lambda d: f'<svg class="arc" viewBox="0 0 40 160"><path fill="none" stroke="{CREMA}" stroke-width="12" stroke-linecap="round" d="{d}"/></svg>'
    return f'<div class="markrow">{arc("M30 10 Q8 80 30 150")}{m}{arc("M10 10 Q32 80 10 150")}</div>'
def bubble(dark):
    c=CREAM if dark else INK
    return f'''<svg class="fj" viewBox="330 780 420 370"><path fill="none" stroke="{c}" stroke-width="14" stroke-linecap="round" stroke-linejoin="round" d="M420 815 H660 Q710 815 710 865 V1005 Q710 1055 660 1055 H520 L450 1115 V1055 H420 Q370 1055 370 1005 V865 Q370 815 420 815 Z"/>
<circle cx="465" cy="935" r="16" fill="{CREMA}"/><circle cx="540" cy="935" r="16" fill="{CREMA}"/><circle cx="615" cy="935" r="16" fill="{CREMA}"/></svg>'''
def bag(n,w,x,y,rot=0,z=1):
    return f'<img src="{IMG}sias-{n}.webp" style="position:absolute;width:{w}px;left:{x}px;top:{y}px;transform:rotate({rot}deg);z-index:{z};filter:drop-shadow(0 24px 30px rgba(41,34,30,.28))">'
css=fonts+f'''
*{{box-sizing:border-box;margin:0}}
.post{{width:1080px;height:1350px;position:relative;overflow:hidden;padding:72px;display:flex;flex-direction:column;font-family:'IBM Plex Sans Arabic'}}
.dark{{background:{INK};color:{CREAM}}} .light{{background:{CREAM};color:{INK}}}
.logo{{display:flex;align-items:center;gap:14px;height:64px}} .logo .lm{{width:64px;height:64px}} .logo .lw{{height:44px;width:auto}}
.tag{{position:absolute;top:84px;right:72px;font:500 22px/1.35 'IBM Plex Sans Arabic';letter-spacing:.14em;text-transform:uppercase;text-align:right;opacity:.7}}
h1{{font-family:'Bricolage Grotesque';font-weight:700;letter-spacing:-.035em;line-height:.95}}
.ar{{direction:rtl;text-align:right;font-weight:500}}
.sub{{font:600 46px/1.15 'Bricolage Grotesque';letter-spacing:-.01em}}
.small{{font:500 26px 'IBM Plex Sans Arabic';letter-spacing:.12em;text-transform:uppercase;opacity:.7}}
.foot{{position:absolute;left:72px;right:72px;bottom:64px;display:flex;justify-content:space-between;align-items:center;font:500 24px 'IBM Plex Sans Arabic';letter-spacing:.06em;z-index:20}}
.foot .n{{display:flex;align-items:center;gap:18px}} .foot .n i{{display:block;width:70px;height:2px;background:currentColor;opacity:.5}}
.fj{{width:360px;height:auto}}
.markrow{{display:flex;align-items:center;gap:26px}} .bigmark{{width:300px;height:300px}} .arc{{width:30px;height:120px}}
'''
def post(dark,tag,num,right,body):
    return f'<div class="post {"dark" if dark else "light"}">{logo(dark)}<div class="tag">{tag}</div>{body}<div class="foot"><span class="n">{num} <i></i></span><span>{right}</span></div></div>'
# Posting order 01..06. Profile grid (newest first): top row 06 05 04, bottom row 03 02 01.
# Checkerboard: 01 light, 02 dark, 03 light, 04 dark, 05 light, 06 dark.
posts={
'01-name': post(False,'The name<br>الاسم','01','That shake is our name. كفي',f'''
<div style="margin-top:110px">{mark(False)}</div>
<h1 style="font-size:92px;margin-top:50px">In the Gulf, you shake your finjan when you’ve had&nbsp;<span style="color:{CREMA}">enough.</span></h1>
<p class="ar" style="font-size:44px;margin-top:40px">بالخليج، إذا كفاك تهز الفنجان.</p>'''),
'02-at-home': post(True,'Specialty coffee<br>قهوة مختصة','02','Gear &amp; beans · عدة وبن',f'''
<div style="margin:56px -72px 0;height:640px;background:url({IMG}hero-pourover.jpg) 50% 45%/cover"></div>
<h1 style="font-size:104px;margin-top:64px">Café coffee,<br>at&nbsp;<span style="color:{CREMA}">home.</span></h1>
<p class="ar" style="font-size:44px;margin-top:28px">قهوة الكوفي، في بيتك.</p>'''),
'03-grape': post(False,'The beans<br>البن','03','',f'''
<h1 style="font-size:112px;margin-top:110px">Coffee that<br>tastes like <span style="color:{CREMA}">grape.</span></h1>
<p class="sub" style="margin-top:30px">Peach. Bubble gum. Blueberry.</p>
<p class="ar" style="font-size:44px;margin-top:22px">قهوة طعمها عنب. خوخ. علكة. توت أزرق.</p>
<p class="small" style="margin-top:26px">No syrup · بدون سيرب</p>
{bag('peachy-pop',400,90,800,-12,1)}{bag('kyoho-field',430,325,775,0,3)}{bag('bubble-gum',400,590,800,12,2)}'''),
'04-seven-beans': post(True,'SIAS · Thailand<br>تايلند','04','',
f'''<h1 style="font-size:150px;margin-top:90px">7 beans.</h1>
<p class="sub" style="margin-top:24px;color:{CREMA}">From toffee to grape.<br>Coming to Kafei.</p>
<p class="ar" style="font-size:42px;margin-top:24px">7 أنواع بن من SIAS. قريباً على كفي.</p>'''+''.join(bag(n,290,x,y,r,z) for n,x,y,r,z in zip(
 ['toffee-cake','milky-cat','barry-boo','cattopia','kyoho-field','peachy-pop','bubble-gum'],
 [-10,125,260,395,530,665,800],[830,790,765,755,765,790,830],[-12,-8,-4,0,4,8,12],[1,2,3,4,3,2,1]))),
'05-ask-us': post(False,'Ask us<br>اسألنا','05','WhatsApp · DM',f'''
<div style="margin-top:150px">{bubble(False)}</div>
<h1 style="font-size:100px;margin-top:70px">Not sure what suits your coffee corner? <span style="color:{CREMA}">Ask us.</span></h1>
<p class="ar" style="font-size:44px;margin-top:36px">محتار شنو يناسب ركن القهوة عندك؟ اسألنا.</p>'''),
'06-coming-soon': post(True,'Kuwait<br>الكويت','06','kafeikw.com · @kafei_kw',f'''
<h1 style="font-size:210px;margin-top:230px">Coming<br><span style="color:{CREMA}">soon.</span></h1>
<p class="ar" style="font-size:120px;font-weight:700;margin-top:30px;color:{CREMA}">قريباً</p>
<p style="font-size:34px;margin-top:50px;opacity:.85">Coffee gear &amp; specialty beans, for home.</p>
<p class="ar" style="font-size:34px;margin-top:8px;opacity:.85;text-align:left">عدة قهوة وبن مختص، للبيت.</p>'''),
}
for name,body in posts.items():
    (pathlib.Path(SP)/f'{name}.html').write_text(f'<!doctype html><meta charset="utf-8"><style>{css}</style>{body}')
print(' '.join(posts))

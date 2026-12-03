import re, pathlib
R='/home/user/kafei'; SP='/tmp/claude-0/-home-user-kafei/907cfd19-a696-599d-8b52-2d3aa93f31ec/scratchpad'
lm=open(SP+'/lm.svg').read(); lw=open(SP+'/lw.svg').read()
fonts=open(R+'/fonts/fonts.css').read().replace('url(fonts/','url(file://'+R+'/fonts/')
def logo(dark):
    m,w=lm,lw
    if dark:
        m=m.replace('#1D1209','#F5F1E8'); w=w.replace('#1D1209','#F5F1E8').replace('#644A31','#B9824B')
    return f'<div class="logo">{m}{w}</div>'
INK='#29221E'; CREAM='#F5F1E8'; CREMA='#B9824B'
finjan=f'''<svg class="fj" viewBox="300 800 480 360"><g transform="rotate(-14 540 975)">
<path fill="none" stroke="{CREAM}" stroke-width="14" stroke-linecap="round" stroke-linejoin="round" d="M410 890 H670 L642 1030 Q636 1060 606 1060 H474 Q444 1060 438 1030 Z"/>
<path fill="none" stroke="{CREMA}" stroke-width="14" stroke-linecap="round" d="M445 930 H635"/></g>
<path fill="none" stroke="{CREMA}" stroke-width="14" stroke-linecap="round" d="M352 900 Q330 975 352 1050"/>
<path fill="none" stroke="{CREMA}" stroke-width="14" stroke-linecap="round" d="M728 900 Q750 975 728 1050"/></svg>'''
css=fonts+f'''
*{{box-sizing:border-box;margin:0}} body{{background:#999}}
.post{{width:1080px;height:1350px;position:relative;overflow:hidden;padding:72px;display:flex;flex-direction:column;font-family:'IBM Plex Sans Arabic'}}
.dark{{background:{INK};color:{CREAM}}} .light{{background:{CREAM};color:{INK}}}
.logo{{display:flex;align-items:center;gap:14px;height:64px}} .logo .lm{{width:64px;height:64px}} .logo .lw{{height:44px;width:auto}}
.tag{{position:absolute;top:84px;right:72px;font:500 22px/1.35 'IBM Plex Sans Arabic';letter-spacing:.14em;text-transform:uppercase;text-align:right;opacity:.7}}
h1{{font-family:'Bricolage Grotesque';font-weight:700;letter-spacing:-.035em;line-height:.95}}
.ar{{font-family:'IBM Plex Sans Arabic';direction:rtl;text-align:left}}
.foot{{position:absolute;left:72px;right:72px;bottom:64px;display:flex;justify-content:space-between;align-items:center;font:500 24px 'IBM Plex Sans Arabic';letter-spacing:.06em}}
.foot .n{{display:flex;align-items:center;gap:18px}} .foot .n i{{display:block;width:70px;height:2px;background:currentColor;opacity:.5}}
.fj{{width:360px;height:auto}}
'''
posts={
# posted 1st -> sits on the RIGHT of the row
'1-name-story':f'''<div class="post dark">{logo(True)}<div class="tag">The name<br>الاسم</div>
<div style="margin-top:150px">{finjan}</div>
<h1 style="font-size:92px;margin-top:70px">In the Gulf, you shake your finjan when you’ve had&nbsp;<span style="color:{CREMA}">enough.</span></h1>
<p class="ar" style="font-size:44px;font-weight:500;margin-top:40px;text-align:right">بالخليج، إذا كفاك تهز الفنجان.</p>
<div class="foot"><span class="n">01 <i></i></span><span>That shake is our name. كفي</span></div></div>''',
# posted 2nd -> MIDDLE
'2-at-home':f'''<div class="post light">{logo(False)}<div class="tag">Specialty coffee<br>قهوة مختصة</div>
<div style="margin:56px -72px 0;height:640px;background:url(file://{R}/deploy/img/hero-pourover.jpg) 50% 45%/cover"></div>
<h1 style="font-size:104px;margin-top:64px">Café coffee,<br>at&nbsp;home.</h1>
<p class="ar" style="font-size:44px;font-weight:500;margin-top:28px;text-align:right">قهوة الكوفي، في بيتك.</p>
<div class="foot"><span class="n">02 <i></i></span><span>Gear &amp; beans · عدة وبن</span></div></div>''',
# posted 3rd -> LEFT (newest)
'3-coming-soon':f'''<div class="post dark">{logo(True)}<div class="tag">Kuwait<br>الكويت</div>
<h1 style="font-size:210px;margin-top:230px">Coming<br><span style="color:{CREMA}">soon.</span></h1>
<p class="ar" style="font-size:120px;font-weight:700;margin-top:30px;text-align:right;color:{CREMA}">قريباً</p>
<p style="font-size:34px;margin-top:50px;opacity:.85">Coffee gear &amp; specialty beans, for home.<br><span class="ar" style="display:block;text-align:left">عدة قهوة وبن مختص، للبيت.</span></p>
<div class="foot"><span class="n">03 <i></i></span><span>kafeikw.com · @kafei_kw</span></div></div>''',
}
out=pathlib.Path(R+'/instagram/posts/coming-soon')
for name,body in posts.items():
    (pathlib.Path(SP)/f'{name}.html').write_text(f'<!doctype html><meta charset="utf-8"><style>{css}</style>{body}')
print('ok')

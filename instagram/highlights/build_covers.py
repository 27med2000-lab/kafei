# Highlight covers (1080x1920) in the post style: flat espresso/cream, crema accents, logo finjan.
import re, pathlib, sys
R='/home/user/kafei'; SP=sys.argv[1]; pathlib.Path(SP).mkdir(parents=True, exist_ok=True)
src=open(R+'/parts/a.html').read()
lm=re.search(r'<svg class="lm".*?</svg>',src,re.S).group(0)
fonts=open(R+'/fonts/fonts.css').read().replace('url(fonts/','url(file://'+R+'/fonts/')
INK='#29221E'; CREAM='#F5F1E8'; CREMA='#B9824B'; IMG='file://'+R+'/deploy/img/'
css=fonts+f'''*{{margin:0;box-sizing:border-box}}
.c{{width:1080px;height:1920px;display:flex;align-items:center;justify-content:center;position:relative}}
.dark{{background:{INK};color:{CREAM}}} .light{{background:{CREAM};color:{INK}}}
.ring{{position:absolute;left:50%;top:50%;width:860px;height:860px;margin:-430px 0 0 -430px;border-radius:50%;border:3px solid {CREMA};opacity:.6}}
.word{{font:700 250px 'Bricolage Grotesque';letter-spacing:-.04em}}'''
arc=lambda d,c=CREMA: f'<svg width="54" height="240" viewBox="0 0 40 160"><path fill="none" stroke="{c}" stroke-width="10" stroke-linecap="round" d="{d}"/></svg>'
mark=lm.replace('class="lm"','style="width:470px;height:470px"').replace('#1D1209',CREAM)
bubble=f'''<svg width="470" height="420" viewBox="360 805 360 320"><path fill="none" stroke="{INK}" stroke-width="14" stroke-linecap="round" stroke-linejoin="round" d="M420 815 H660 Q710 815 710 865 V1005 Q710 1055 660 1055 H520 L450 1115 V1055 H420 Q370 1055 370 1005 V865 Q370 815 420 815 Z"/>
<circle cx="465" cy="935" r="17" fill="{CREMA}"/><circle cx="540" cy="935" r="17" fill="{CREMA}"/><circle cx="615" cy="935" r="17" fill="{CREMA}"/></svg>'''
covers={
'kafei': f'<div class="c dark"><div class="ring"></div><div style="display:flex;align-items:center;gap:34px">{arc("M30 10 Q8 80 30 150")}{mark}{arc("M10 10 Q32 80 10 150")}</div></div>',
'coming': f'<div class="c light"><div class="ring"></div><div class="word">soon<span style="color:{CREMA}">.</span></div></div>',
'beans': f'<div class="c dark"><div class="ring"></div><img src="{IMG}sias-kyoho-field.webp" style="width:620px;transform:rotate(-6deg) translateY(16px);filter:drop-shadow(0 20px 26px rgba(0,0,0,.45))"></div>',
'ask': f'<div class="c light"><div class="ring"></div>{bubble}</div>',
}
for n,b in covers.items():
    (pathlib.Path(SP)/f'cover-{n}.html').write_text(f'<!doctype html><meta charset="utf-8"><style>{css}</style>{b}')

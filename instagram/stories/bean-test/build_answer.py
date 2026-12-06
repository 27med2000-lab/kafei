# Next-day answer frame for the bean-test story (1080x1920). Facts from the SIAS bag / shop data.
import re, sys
R='/home/user/kafei'; OUT=sys.argv[1]
src=open(R+'/parts/a.html').read()
lm=re.search(r'<svg class="lm".*?</svg>',src,re.S).group(0); lw=re.search(r'<svg class="lw".*?</svg>',src,re.S).group(0)
fonts=open(R+'/fonts/fonts.css').read().replace('url(fonts/','url(file://'+R+'/fonts/')
html=f'''<!doctype html><meta charset="utf-8"><style>{fonts}
*{{margin:0;box-sizing:border-box}} body{{width:1080px;height:1920px;background:#F5F1E8;color:#29221E;padding:250px 90px 0;font-family:'IBM Plex Sans Arabic';position:relative;overflow:hidden}}
.logo{{display:flex;align-items:center;gap:14px}} .logo .lm{{width:64px;height:64px}} .logo .lw{{height:44px;width:auto}}
.k{{font:500 26px 'IBM Plex Sans Arabic';letter-spacing:.14em;text-transform:uppercase;opacity:.65;margin-top:70px}}
h1{{font:700 132px/.95 'Bricolage Grotesque';letter-spacing:-.04em;margin-top:18px}} .c{{color:#B9824B}}
.notes{{font:600 50px/1.2 'Bricolage Grotesque';margin-top:34px;letter-spacing:-.01em}}
.ar{{direction:rtl;text-align:right;font-weight:500;font-size:48px;line-height:1.45;margin-top:22px}}
.meta{{display:flex;gap:16px;margin-top:30px;flex-wrap:wrap}} .meta span{{border:2px solid #D8CDBD;border-radius:999px;padding:10px 24px;font:500 28px 'IBM Plex Sans Arabic'}}
img{{position:absolute;width:640px;left:50%;margin-left:-320px;top:1000px;transform:rotate(-5deg);filter:drop-shadow(0 26px 32px rgba(41,34,30,.25))}}
</style>
<div class="logo">{lm}{lw}</div>
<p class="k">Yesterday's guess · تخمين أمس</p>
<h1>It was <span class="c">Barry&nbsp;Boo.</span></h1>
<p class="notes">Berry, grape and plum.</p>
<p class="ar">كانت باري بو: توت، عنب، برقوق.</p>
<div class="meta"><span>Medium-light · متوسطة إلى فاتحة</span><span>Chaptalization</span></div>
<img src="file://{R}/deploy/img/sias-barry-boo.webp">'''
open(OUT,'w').write(html)

# Builds print files for the card backs: html/back-<no>.html -> print/back-<no>.pdf + preview/back-<no>.png
# Size: 63 x 88 mm trim + 3 mm bleed each side = 69 x 94 mm. Keep text 3 mm inside the trim (safe zone).
import json, os, html, subprocess, sys
D = os.path.dirname(os.path.abspath(__file__)); F = "file:///home/user/kafei/deploy/fonts/"
data = json.load(open(os.path.join(D, "recipes.json")))
os.makedirs(D + "/html", exist_ok=True)
def e(s): return html.escape(str(s))
for c in data["cards"]:
    n = c["no"]
    specs = "".join(f'<div class="sp"><div class="k">{e(k)}</div><div class="v">{e(v)}</div></div>' for k, v in c["specs"])
    steps = "".join(f'<li><span class="t">{e(t)}</span><span>{e(s)}</span></li>' for t, s in c["steps"])
    dots = "".join(f'<i class="{"on" if i == n else ""}">{i}</i>' for i in range(1, 8))
    serial = c.get("serial", f"KF-{n:02d}-0000")
    out = f'''<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{{font-family:B;font-weight:500 800;src:url({F}bricolage-latin-500-800.woff2)}}
@font-face{{font-family:A;font-weight:500;src:url({F}ibm-arabic-500.woff2)}}
@font-face{{font-family:A;font-weight:700;src:url({F}ibm-arabic-700.woff2)}}
@font-face{{font-family:P;font-weight:400;src:url({F}ibm-latin-400.woff2)}}
@font-face{{font-family:P;font-weight:500;src:url({F}ibm-latin-500.woff2)}}
@font-face{{font-family:P;font-weight:700;src:url({F}ibm-latin-700.woff2)}}
@page{{size:69mm 94mm;margin:0}}
*{{box-sizing:border-box;margin:0;padding:0}}
html,body{{background:#1D1209}}
.page{{width:69mm;height:94mm;background:#1D1209;position:relative;overflow:hidden}}
.card{{position:absolute;left:3mm;top:3mm;width:63mm;height:88mm;border-radius:3mm}}
.in{{position:absolute;left:3mm;top:3mm;right:3mm;bottom:3mm;background:#F1E7D9;border-radius:2mm;border:.5mm solid #B9824B;padding:3mm 3.2mm;display:flex;flex-direction:column;color:#1D1209;font-family:P}}
.top{{display:flex;justify-content:space-between;align-items:baseline}}
.no{{font-family:B;font-weight:800;font-size:7pt;color:#B9824B;letter-spacing:.04em}}
.brand{{font-family:B;font-weight:700;font-size:7pt}} .brand span{{font-family:A;font-weight:700;color:#B9824B;margin-left:1mm}}
h1{{font-family:B;font-weight:800;font-size:13pt;line-height:1;margin-top:1.6mm;letter-spacing:-.01em}}
.m{{display:flex;justify-content:space-between;font-size:6.4pt;font-weight:500;color:#644A31;margin-top:.8mm;padding-bottom:1.6mm;border-bottom:.3mm solid #B9824B}}
.m .ar{{font-family:A;direction:rtl}}
.specs{{display:grid;grid-template-columns:1fr 1fr;gap:1mm;margin-top:1.8mm}}
.sp{{background:#E4DACD;border-radius:1mm;padding:.8mm 1.2mm}}
.k{{font-size:4.8pt;text-transform:uppercase;letter-spacing:.08em;color:#644A31;font-weight:500}}
.v{{font-size:6.6pt;font-weight:700;line-height:1.15}}
ol{{list-style:none;margin-top:2mm;font-size:6.3pt;line-height:1.25}}
li{{display:flex;gap:1.4mm;padding:.55mm 0;border-bottom:.2mm dotted #C9B9A4}}
.t{{font-family:B;font-weight:700;color:#B9824B;width:6.5mm;flex:none}}
.tip{{font-size:5.6pt;color:#644A31;margin-top:1.4mm;font-style:italic}}
.foot{{margin-top:auto;padding-top:1.6mm;border-top:.3mm solid #B9824B}}
.col{{display:flex;justify-content:space-between;align-items:center;font-size:5.6pt;font-weight:700}}
.col .ar{{font-family:A;font-weight:700;direction:rtl;color:#644A31}}
.dots{{display:flex;gap:1.1mm;margin-top:1mm}}
.dots i{{font-style:normal;width:4.6mm;height:4.6mm;border-radius:50%;border:.3mm solid #B9824B;font-family:B;font-weight:700;font-size:5pt;display:flex;align-items:center;justify-content:center;color:#B9824B}}
.dots i.on{{background:#B9824B;color:#F1E7D9}}
.ser{{display:flex;justify-content:space-between;font-size:5pt;margin-top:1mm;color:#644A31;letter-spacing:.04em}}
.ser b{{font-family:B;color:#1D1209;letter-spacing:.08em}}
</style></head><body><div class="page"><div class="card"><div class="in">
<div class="top"><div class="no">CARD {n}/8 · RECIPE</div><div class="brand">Kafei<span>كفي</span></div></div>
<h1>{e(c["name"])}</h1>
<div class="m"><span>{e(c["method"])}</span><span class="ar">{e(c["method_ar"])}</span></div>
<div class="specs">{specs}</div>
<ol>{steps}</ol>
<div class="tip">{e(c.get("tip",""))}</div>
<div class="foot">
<div class="col"><span>Collect all 7, unlock No. 8</span><span class="ar">اجمع السبع واكسب الثامنة</span></div>
<div class="dots">{dots}</div>
<div class="ser"><span>kafeikw.com · @kafei_kw</span><b>{e(serial)}</b></div>
</div></div></div></div></body></html>'''
    open(f"{D}/html/back-{n}.html", "w").write(out)
print("built", [c["no"] for c in data["cards"]])

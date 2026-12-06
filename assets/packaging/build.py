# Kafei packaging artwork: writes one HTML page per item (sized in mm, 3 mm bleed where printed edge-to-edge),
# then render.cjs turns each into a print PDF and a PNG preview.
# Concept: the smile under the cup in the Kafei logo becomes the main graphic, oversized and wrapping the edges.
import re, os, math, io, base64
import qrcode, qrcode.image.svg

ROOT = os.path.dirname(os.path.abspath(__file__)); REPO = os.path.abspath(os.path.join(ROOT, "..", ".."))
OUT = os.path.join(ROOT, "html"); os.makedirs(OUT, exist_ok=True)
INK, CREMA, GROUND, ROAST, KRAFT = "#1D1209", "#B9824B", "#F1E7D9", "#644A31", "#C8A47E"

src = open(os.path.join(REPO, "parts", "a.html"), encoding="utf-8").read()
LM = re.search(r'<svg class="lm".*?</svg>', src, re.S).group(0)
LW = re.search(r'<svg class="lw".*?</svg>', src, re.S).group(0)
SMILE_D = re.findall(r'<path d="([^"]+)"', LM)[-1]  # the smile is the last path of the mark

def mark(fg, crema=CREMA, w="100%"):  # logo mark; fg recolours the cup and smile
    s = LM.replace('class="lm"', f'width="{w}" height="{w}"').replace('aria-hidden="true"', "")
    return s.replace(INK, fg).replace(CREMA, crema).replace('id="hq"', 'id="hq%d"' % id(s)).replace("url(#hq)", "url(#hq%d)" % id(s))
def word(fg, ar=None):  # wordmark: Latin in fg, Arabic in ar
    s = LW.replace('class="lw"', 'height="100%"').replace('aria-hidden="true"', "")
    return s.replace(f'fill="{INK}"', f'fill="{fg}"').replace(f'fill="{ROAST}"', f'fill="{ar or fg}"')
def smile(fill, w, x=0, y=0, rot=0):  # the big smile, w mm wide, positioned in mm
    # smile path bbox in the 100-unit logo space: x 11.4-93.4, y 50.2-91
    s = w / 82.0
    return (f'<svg style="position:absolute;left:{x}mm;top:{y}mm;width:{w}mm;height:{40.8*s}mm;transform:rotate({rot}deg);overflow:visible" '
            f'viewBox="11.4 50.2 82 40.8"><path d="{SMILE_D}" fill="{fill}"/></svg>')

CSS = f"""
@font-face{{font-family:B;font-weight:500 800;src:url(file://{REPO}/deploy/fonts/bricolage-latin-500-800.woff2)}}
@font-face{{font-family:A;font-weight:400;src:url(file://{REPO}/deploy/fonts/ibm-arabic-400.woff2)}}
@font-face{{font-family:A;font-weight:500;src:url(file://{REPO}/deploy/fonts/ibm-arabic-500.woff2)}}
@font-face{{font-family:A;font-weight:700;src:url(file://{REPO}/deploy/fonts/ibm-arabic-700.woff2)}}
@font-face{{font-family:P;font-weight:400;src:url(file://{REPO}/deploy/fonts/ibm-latin-400.woff2)}}
@font-face{{font-family:P;font-weight:500;src:url(file://{REPO}/deploy/fonts/ibm-latin-500.woff2)}}
*{{box-sizing:border-box;margin:0;padding:0}}
html,body{{background:#fff}}
.page{{position:relative;overflow:hidden}}
.b{{font-family:B;font-weight:700;letter-spacing:-.01em}}
.a{{font-family:A;direction:rtl}}
.p{{font-family:P}}
.abs{{position:absolute}}
"""
items = {}
def page(name, w, h, body, bleed=3, bg=GROUND, note=""):
    W, H = w + 2 * bleed, h + 2 * bleed
    html = f"""<!doctype html><html><head><meta charset="utf-8"><style>{CSS}
@page{{size:{W}mm {H}mm;margin:0}} .page{{width:{W}mm;height:{H}mm;background:{bg}}}
.trim{{position:absolute;left:{bleed}mm;top:{bleed}mm;width:{w}mm;height:{h}mm}}</style></head>
<body><div class="page"><div class="trim">{body}</div></div></body></html>"""
    open(os.path.join(OUT, name + ".html"), "w", encoding="utf-8").write(html)
    items[name] = (W, H, note)

# 1. Mailer box lid (top), 250 x 180 mm: ink, oversized crema smile running off the bottom-right edge
page("1-box-lid", 250, 180, f"""
{smile(CREMA, 320, -40, 70, -6)}
<div class="abs" style="left:16mm;top:16mm;width:34mm;height:34mm">{mark(GROUND)}</div>
<div class="abs" style="left:17mm;top:56mm;height:15mm">{word(GROUND, CREMA)}</div>
<div class="abs p" style="right:14mm;top:17mm;color:{GROUND};font-size:9pt;letter-spacing:.06em;opacity:.85">kafeikw.com</div>
""", bg=INK, note="Mailer box lid, 250 × 180 mm, 3 mm bleed")

# 2. Box front panel, 250 x 80 mm (the smile continues from the lid over the edge)
page("2-box-front", 250, 80, f"""
{smile(CREMA, 320, -40, -110, -6)}
<div class="abs b" style="left:16mm;bottom:15mm;color:{GROUND};font-size:15pt">Specialty coffee, delivered across Kuwait</div>
<div class="abs a" style="right:16mm;bottom:14mm;color:{CREMA};font-size:15pt;font-weight:500">قهوة مختصة توصلك لين بابك</div>
<div class="abs p" style="left:16mm;bottom:8mm;color:{GROUND};opacity:.7;font-size:8pt;letter-spacing:.04em">@kafei_kw</div>
""", bg=INK, note="Mailer box front panel, 250 × 80 mm, 3 mm bleed")

# 3. Inside lid, 250 x 180 mm: the first thing they read when they open it
notes = [("Best within 30 days of roasting", "الأفضل خلال ٣٠ يوماً من التحميص"),
         ("Keep it sealed, away from sun and heat", "احفظها مغلقة بعيداً عن الشمس والحرارة"),
         ("Tag your first cup @kafei_kw", "شاركنا أول كوب ‎@kafei_kw")]
rows = "".join(f'<div style="display:flex;justify-content:space-between;gap:10mm;padding:3.2mm 0;border-top:.3mm solid {ROAST}33">'
               f'<span class="p" style="font-size:10pt;color:{INK}">{e}</span><span class="a" style="font-size:10.5pt;color:{ROAST}">{a}</span></div>' for e, a in notes)
page("3-box-inside-lid", 250, 180, f"""
<div class="abs b" style="left:20mm;top:22mm;color:{INK};font-size:44pt;line-height:1">Hello, coffee.</div>
<div class="abs a" style="right:20mm;top:42mm;color:{CREMA};font-size:34pt;font-weight:700;line-height:1.2">هلا بالقهوة.</div>
<div class="abs" style="left:20mm;right:20mm;top:84mm">{rows}</div>
<div class="abs" style="left:20mm;bottom:16mm;width:13mm;height:13mm">{mark(INK)}</div>
<div class="abs p" style="right:20mm;bottom:19mm;color:{ROAST};font-size:8.5pt">Packed by hand in Kuwait · kafeikw.com</div>
""", bg=GROUND, note="Inside of the lid, 250 × 180 mm, 3 mm bleed")

# 4. Paper cup, 8 oz (80 mm top, 56 mm bottom, 92 mm tall): flat wrap arc for the printer
R1, R2, HGT = 40.0, 28.0, 92.0
slant = math.hypot(HGT, R1 - R2); Ro = slant * R1 / (R1 - R2); Ri = Ro - slant
ang = 2 * math.pi * R1 / Ro + 6 / Ro  # + 6 mm glue overlap
pad = 6; cx = Ro * math.sin(ang / 2) + pad; cy = pad + Ro  # arc centre below: the wide top of the cup is the outer edge, at the top
Wd = 2 * cx; Hd = cy - Ri * math.cos(ang / 2) + pad
def P(r, a): return (cx + r * math.sin(a), cy - r * math.cos(a))
a0, a1 = -ang / 2, ang / 2
(x1, y1), (x2, y2), (x3, y3), (x4, y4) = P(Ri, a0), P(Ro, a0), P(Ro, a1), P(Ri, a1)
arc = f"M{x1:.2f} {y1:.2f} L{x2:.2f} {y2:.2f} A{Ro:.2f} {Ro:.2f} 0 0 1 {x3:.2f} {y3:.2f} L{x4:.2f} {y4:.2f} A{Ri:.2f} {Ri:.2f} 0 0 0 {x1:.2f} {y1:.2f}Z"
# repeat the logo + a smile band around the cup, each placed on the arc and rotated to stay upright on the cup
deco = ""
n = 3
for k in range(n):
    a = a0 + (k + .5) * ang / n
    mx, my = P(Ri + slant * .52, a); deg = math.degrees(a)
    deco += (f'<g transform="translate({mx:.2f} {my:.2f}) rotate({deg:.2f})">'
             f'<g transform="translate(-11 -14) scale(.22)">{re.sub(r"</?svg[^>]*>", "", mark(INK)).replace("hq", "c%d" % k)}</g></g>')
band = f'<path d="M{P(Ri+slant*.13,a0)[0]:.2f} {P(Ri+slant*.13,a0)[1]:.2f} A{Ri+slant*.13:.2f} {Ri+slant*.13:.2f} 0 0 1 {P(Ri+slant*.13,a1)[0]:.2f} {P(Ri+slant*.13,a1)[1]:.2f}" stroke="{CREMA}" stroke-width="9" fill="none"/>'
cupsvg = f"""<svg width="{Wd:.1f}mm" height="{Hd:.1f}mm" viewBox="0 0 {Wd:.2f} {Hd:.2f}">
<defs><clipPath id="cup"><path d="{arc}"/></clipPath></defs>
<g clip-path="url(#cup)"><rect width="{Wd}" height="{Hd}" fill="{GROUND}"/>{band}{deco}</g>
<path d="{arc}" fill="none" stroke="#E6007E" stroke-width=".25" stroke-dasharray="1.5 1"/></svg>"""
open(os.path.join(OUT, "4-cup-wrap.html"), "w", encoding="utf-8").write(f"""<!doctype html><html><head><meta charset="utf-8">
<style>{CSS}@page{{size:{Wd:.1f}mm {Hd:.1f}mm;margin:0}}body{{width:{Wd:.1f}mm;height:{Hd:.1f}mm}}</style></head><body>{cupsvg}</body></html>""")
items["4-cup-wrap"] = (Wd, Hd, f"8 oz paper cup wrap (80/56 × 92 mm). Pink dashed line = cut. Confirm the template with your cup printer.")

# Cup front view (how the cup looks on the counter)
page("5-cup-front", 90, 110, f"""
<svg class="abs" style="left:0;top:0" width="90mm" height="110mm" viewBox="0 0 90 110">
<defs><clipPath id="cf"><path d="M5 10 L85 10 L73 102 L17 102 Z"/></clipPath>
<linearGradient id="sh" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".18"/><stop offset=".35" stop-color="#fff" stop-opacity=".12"/><stop offset=".7" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".22"/></linearGradient></defs>
<g clip-path="url(#cf)"><rect width="90" height="110" fill="{GROUND}"/>
<path d="M-5 96 Q45 84 95 96" stroke="{CREMA}" stroke-width="9" fill="none"/>
<g transform="translate(29 30) scale(.32)">{re.sub(r"</?svg[^>]*>", "", mark(INK)).replace("hq", "cf")}</g>
<rect width="90" height="110" fill="url(#sh)"/></g>
<rect x="3.5" y="6.5" width="83" height="5" rx="2.5" fill="#fff" stroke="#ddd" stroke-width=".3"/></svg>
""", bleed=0, bg="#fff", note="Cup preview (front view)")

# 6. Sticker sheet, A5: die-cut stickers (pink dashed = cut line)
CUT = "outline:.3mm dashed #E6007E;outline-offset:1.5mm"
qr = qrcode.make("https://kafeikw.com", image_factory=qrcode.image.svg.SvgPathImage, border=0, box_size=10)
qsvg = qr.to_string(encoding="unicode"); qsvg = re.sub(r'<\?xml[^>]*>', "", qsvg)
qsvg = re.sub(r'width="[^"]*" height="[^"]*"', 'width="100%" height="100%"', qsvg, count=1).replace('fill="#000000"', f'fill="{INK}"')
page("6-sticker-sheet", 148, 210, f"""
<div class="abs" style="left:12mm;top:12mm;width:56mm;height:56mm;border-radius:50%;background:{INK};{CUT};border-radius:50%">
  <div class="abs" style="left:13mm;top:9mm;width:30mm;height:30mm">{mark(GROUND)}</div>
  <div class="abs" style="left:0;right:0;top:40mm;height:8mm;display:flex;justify-content:center">{word(GROUND, CREMA)}</div></div>
<div class="abs" style="left:78mm;top:12mm;width:58mm;height:26mm;border-radius:13mm;background:{CREMA};{CUT};display:flex;flex-direction:column;justify-content:center;align-items:center">
  <div class="b" style="color:{INK};font-size:12pt">Open for a smile</div>
  <div class="a" style="color:{INK};font-size:12pt;font-weight:700">افتحها وابتسم</div></div>
<div class="abs" style="left:78mm;top:44mm;width:58mm;height:24mm;border-radius:3mm;background:{GROUND};border:.5mm solid {INK};{CUT};padding:3mm 4mm">
  <div class="b" style="color:{INK};font-size:9pt">Packed fresh for you</div>
  <div class="a" style="color:{ROAST};font-size:9pt;text-align:right">عُبّئت طازجة لك</div>
  <div class="p" style="color:{INK};font-size:8pt;margin-top:1.5mm;border-bottom:.3mm solid {INK};padding-bottom:.5mm">Date / التاريخ</div></div>
<div class="abs" style="left:12mm;top:80mm;width:124mm;height:30mm;border-radius:15mm;background:{GROUND};border:.6mm solid {INK};{CUT};overflow:hidden">
  <div class="abs" style="left:10mm;top:7mm;height:16mm">{word(INK, ROAST)}</div>
  {smile(CREMA, 30, 86, 9)}</div>
<div class="abs" style="left:12mm;top:122mm;width:36mm;height:36mm;border-radius:50%;background:{CREMA};{CUT};display:flex;flex-direction:column;align-items:center;justify-content:center">
  <div class="b" style="color:{INK};font-size:13pt">Thank you</div><div class="a" style="color:{INK};font-size:14pt;font-weight:700">شكراً</div></div>
<div class="abs" style="left:56mm;top:122mm;width:36mm;height:36mm;border-radius:50%;background:{INK};{CUT};display:flex;align-items:center;justify-content:center">
  <div class="a" style="color:{GROUND};font-size:24pt;font-weight:700;margin-top:-2mm">كفي</div></div>
<div class="abs" style="left:100mm;top:122mm;width:36mm;height:36mm;border-radius:4mm;background:{GROUND};border:.5mm solid {INK};{CUT};padding:3mm">
  <div style="width:22mm;height:22mm;margin:0 auto">{qsvg}</div>
  <div class="p" style="text-align:center;color:{INK};font-size:6.5pt;margin-top:1.5mm">Reorder · اطلب من جديد</div></div>
<div class="abs" style="left:12mm;top:170mm;width:60mm;height:26mm;border-radius:3mm;background:{INK};{CUT};display:flex;flex-direction:column;justify-content:center;padding:0 5mm">
  <div class="b" style="color:{GROUND};font-size:10pt">Handle with care, coffee inside</div>
  <div class="a" style="color:{CREMA};font-size:10pt;font-weight:500">انتبه عليها، فيها قهوة</div></div>
<div class="abs" style="left:80mm;top:170mm;width:56mm;height:26mm;{CUT};outline-offset:1mm;border-radius:3mm">{smile(INK, 56, 0, 1)}</div>
""", bleed=0, bg="#fff", note="Sticker sheet, A5 (148 × 210 mm). Pink dashed lines = die-cut.")

# 7. Packing tape, 50 mm wide, 300 mm repeat
unit = f"""<div style="display:flex;align-items:center;gap:6mm;flex:none;padding:0 6mm">
<div style="width:13mm;height:13mm">{mark(GROUND)}</div><div style="height:9mm">{word(GROUND, CREMA)}</div>
<div class="p" style="color:{GROUND};font-size:8pt;opacity:.8;white-space:nowrap">Handle with care</div>
<div class="a" style="color:{CREMA};font-size:9pt;white-space:nowrap">انتبه عليها</div></div>"""
page("7-tape", 300, 50, f'<div class="abs" style="inset:0;display:flex;align-items:center">{unit*2}</div>', bleed=0, bg=INK,
     note="Packing tape, 50 mm wide, 300 mm repeat")

# 8/9. Thank-you card, A6 (105 x 148 mm), front and back
page("8-card-front", 105, 148, f"""
{smile(CREMA, 150, -22, 92, -8)}
<div class="abs" style="left:32mm;top:30mm;width:41mm;height:41mm">{mark(GROUND)}</div>
""", bg=INK, note="Thank-you card front, A6, 3 mm bleed")
page("9-card-back", 105, 148, f"""
<div class="abs b" style="left:10mm;top:14mm;color:{INK};font-size:20pt;line-height:1.1">Thank you for<br>choosing Kafei.</div>
<div class="abs a" style="right:10mm;top:44mm;color:{CREMA};font-size:17pt;font-weight:700">شكراً لاختيارك كفي.</div>
<div class="abs p" style="left:10mm;right:10mm;top:62mm;color:{INK};font-size:9pt;line-height:1.5">These beans were packed by hand for you.<br>Brew them, share them, tell us how they tasted.</div>
<div class="abs a" style="left:10mm;right:10mm;top:80mm;color:{ROAST};font-size:9.5pt;line-height:1.6">عبّيناها لك بإيدنا. حضّرها، شاركها، وقول لنا شرايك.</div>
<div class="abs" style="left:10mm;bottom:12mm;width:24mm;height:24mm">{qsvg}</div>
<div class="abs p" style="left:38mm;bottom:20mm;color:{INK};font-size:8.5pt">Reorder at kafeikw.com</div>
<div class="abs p" style="left:38mm;bottom:14mm;color:{ROAST};font-size:8.5pt">@kafei_kw</div>
""", bg=GROUND, note="Thank-you card back, A6, 3 mm bleed")

open(os.path.join(OUT, "items.txt"), "w").write("\n".join(f"{k}|{v[0]:.2f}|{v[1]:.2f}|{v[2]}" for k, v in items.items()))
print("\n".join(items))

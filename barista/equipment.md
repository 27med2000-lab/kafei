# Kafei brewing equipment (owner's kit)

Researched 8 December 2026. Facts from sources are linked at the end; anything marked (estimate) is a starting point to test.

| Item | What it is | Used for |
|---|---|---|
| Al Rawdatain Brew Water | Bottled water made for coffee | All recipes |
| Hario V60 02 | Cone dripper, one big hole, fast and adjustable | All main iced and hot V60 recipes |
| Timemore Crystal Eye B75 | Flat-bed dripper with wave (basket) filters, drains fast | Sweet beans, one-cup brews up to about 15 g |
| Electric kettle with temperature control | Gooseneck kettle with set temperature | All pour-over |
| 1Zpresso Q Air | Hand grinder | Pour-over, travel (see grinders.md) |
| Starseeker E55 Pro | Electric grinder, 55 mm cone burrs | Cold brew, pour-over, iKape espresso |
| iKape portable espresso | Portable espresso maker (model [check the box]) | Espresso on the go |
| Sage Barista Touch | Espresso machine with a built-in grinder and auto milk | Espresso, lattes, iced lattes |

## Al Rawdatain Brew Water (label read 8 December 2026, from bottle photo)
Average composition printed on the label (mg/L):

| TDS | Calcium | Magnesium | Sodium | Potassium | Sulfate | Chloride | Bicarbonate | pH |
|---|---|---|---|---|---|---|---|---|
| 270 | 17 | 34 | 1.3 | 9 | 102 | 22.2 | 24.4 | 7.77 |

Worked out from the label (our arithmetic):
- General hardness ≈ 182 mg/L as CaCO3 (calcium ≈ 42 + magnesium ≈ 140). Most of it is magnesium.
- Alkalinity (buffer) ≈ 20 mg/L as CaCO3 (from bicarbonate 24.4). This is low.
- Magnesium is double the calcium, and sulfate is the main mineral.

What this means for coffee:
- Strong extractor: lots of magnesium pulls out fruit and sweetness quickly. Brews can go bitter or dry sooner than with softer water, so if a recipe tastes harsh, go 2 clicks coarser or 2 °C cooler first.
- Low buffer: very little bicarbonate, so acidity is NOT flattened. Light, fruity beans (Kyoho Field, Cattopia, Bubble Gum) stay bright. This corrects our earlier guess that it might flatten acidity.
- TDS 270 is high: the SCA target is 150 mg/L (acceptable 75–250), and the Gulf guide gives 100–140 for filter and 120–160 for espresso. So it is on the strong side for pour-over.
- Sodium is very low (1.3), which is good.

What to do:
- Pour-over (V60, B75): brew with it straight first. If cups taste dry, bitter or "chalky", try 2 parts Brew Water + 1 part distilled water (≈ TDS 180, hardness ≈ 121, alkalinity ≈ 13, estimate). Do not go to 1:1: the buffer would drop to about 10 and cups can turn sharp and sour.
- Cold brew: use it straight; the long steep is gentle, and the magnesium helps sweetness.
- Espresso machines (Barista Touch, iKape): use it straight. With alkalinity this low, limescale risk is low (estimate). Keep the Sage water filter in, set the machine's water-hardness setting with the test strip that came with the machine, and descale when the machine asks. Never use distilled water alone in a machine.
- Make ice from the same water.

## Hario V60 02
All recipes in `recipes.md` are written for it. Use Hario 02 paper filters; rinse with hot water first (this also heats the server).

## Timemore Crystal Eye B75
- Flat bed with ribs; takes wave (basket) filters: Timemore B75 wave filters or Kalita Wave 155. Taller Kalita 185 filters fit for bigger doses.
- Best around 15 g of coffee (Timemore says up to about 15 g; a reviewer brewed up to 22–23 g with 185 filters).
- It drains fast, so it needs a finer grind than the V60 (a reviewer used about 22 Comandante clicks for a hot brew).
- Why use it: the flat bed extracts very evenly, which brings out sweetness. Best for Cattopia and Bubble Gum. Same idea Martin Wölfl used with a fast flat dripper in 2024: grind finer without over-extracting.
- Recipe: see "B75 iced recipe" in `recipes.md`.

## Electric kettle with temperature control
- Set the exact temperature on each recipe card.
- Two-temperature recipe (A, Peng idea) with one kettle: start at 96 °C; right after pour 2, add a splash of cold water to the kettle and swirl until the display reads 80 °C, then pour. Or just use recipe C (Easy clock).
- Before brewing, pour a little hot water through the spout into the sink. A cold spout cools the first pour (Peng preheated his spout for this reason).

## iKape portable espresso
- Photo 12 Dec 2026 (owner calls it the Kafei portable espresso): black cylinder, one power button under a coffee-bean logo, 4 small indicator lights, metal base. Model (owner, 12 Dec 2026): TK03 Max (sold as Cera+ TK03-Max). Seller listings only, no official spec sheet: 58 mm basket for 18–20 g, 20 bar, about 80 ml stainless water tank, self-heating with a listed brew temperature of 96 °C (about 4 minutes to heat), USB-C charging, battery 7,500–7,800 mAh (listings differ), about 3–5 cups per charge. What the 4 lights mean: [not stated].
- Model: [check the box]: send a photo. Reviews give different numbers per model: K1 about 51 mm basket, 14–18 g, up to 18 bar; K2 Pro 58 mm basket, 18–20 g, 20 bar, recipe 1:2 in 25–30 s.
- It has no grinder: grind on the E55 Pro (start about 30) or the Q Air (start about 0.8.0) (estimates, see grinders.md).
- Preheat it with one shot of hot water before the real shot; small machines lose heat fast.

## Sage Barista Touch
- Built-in grinder with 30 grind levels. Sage suggests starting at level 14 (estimate for our beans).
- 54 mm portafilter. Use the single-wall (not double-wall) double basket for fresh beans: about 16 g of coffee (estimate).
- Target shot: 1:2, so 16 g in → about 32 g out in 25–30 seconds.
- Use its own grinder for its espresso; use the E55 Pro or Q Air for pour-over.
- Recipes: see "Espresso and milk drinks" in `recipes.md`.

Sources: [48e – Rawdatain Brew Water](https://48e.co/products/rawdatain-berw-water-1-5l) · [Authority Coffee – Gulf water guide](https://www.authority.coffee/water-quality-specialty-coffee-gulf) · [Timemore B75](https://www.timemore.com/products/timemore-crystal-eye-b75-dripper-pctg) · [Coffee Chronicler – B75 review](https://coffeechronicler.com/timemore-b75-review/) · [Sigma Coffee – B75](https://sigmacoffee.co.uk/products/timemore-b75) · [Barista Magazine – iKape K2 Pro](https://www.baristamagazine.com/test-drive-ikape-kapo-k2-pro/) · [iKape user guide](https://ikapestore.com/blogs/guides/ikape-portable-coffee-maker-using-guides) · [Breville – Barista Touch grind size](https://www.breville.com/inspiration/en-au/tutorials/the-barista-touch/first-time-setup/how-to-adjust-grind-size) · [Seattle Coffee Gear – dose](https://www.seattlecoffeegear.com/blogs/scg-blog/how-to-dial-in-your-espresso-shot-dose) · [Whole Latte Love – cheat sheet](https://www.wholelattelove.com/blogs/support-articles/barista-cheat-sheet)

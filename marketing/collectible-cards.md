# SIAS collectible cards ("Collect all 7")

Status (2026-12-14): owner decisions settled (below). Lean plan recosted, SIAS and printer messages drafted, card back v2 ready (QR, no serial). Nothing printed, sent or launched yet.


## Owner decisions (grill-me session, 2026-12-14) — these override older drafts below
1. Goal: repeat orders, social buzz and unboxing delight, equally.
2. Card in each order: the card of the bean they bought (recipe on the back always matches the bag).
3. Rarity: dropped. All 7 bean cards are equal; only the gold No. 8 is special (earned by completing the set). Remove rarity symbols and "Rarity" from the art prompt.
4. Stock: all 7 SIAS beans in stock at launch; full "Collect all 7" from day one.
5. Duplicates: one card per bean per customer, ever (repeat buys of the same bean get no second card).
6. Rewards (lean): 3 different cards = free delivery code; all 7 = gold No. 8 card + a free 200 g bag of choice + a feature on @kafei_kw. About KWD 5–6 per completed set (~15%). No 5-card step, no mug/tote.
7. Claiming: automatic on the website (account panel shows cards; free-delivery code at 3; "claim your gold card" at 7) with WhatsApp as a backup for edge cases.
8. Tracking: by phone number OR account, merged (orders with the same phone or the same account count together).
9. A card counts only when the order is delivered (paid online or cash collected). Cancelled or refused orders never count.
10. Duration: Season 1, about 6 months (to around June 2027); Season 2 can bring new beans and art.
11. Prize draw: left out for now; revisit for Season 2 after checking the MOCI permit.
12. Card back: short English recipe + QR code to a bilingual (EN/AR) recipe page per bean on kafeikw.com.
13. First print run: 50 per bean, digital (350 bean cards + 25 gold No. 8 cards).
14. Serial numbers: none (the website tracks collections; WhatsApp claims are checked against order history by phone).
15. Art: made by the kafei-content agent with nano-banana on Open Generative AI from the bag photos, about $0.09 per card (~$0.72 for 8 plus redos); owner approves the cost and each card.
16. SIAS permission: ask SIAS first, with the idea and one sample card, before printing; ask if they can share original mascot art.

Build list (each needs its own go-ahead): kafei-web — collection tracking (phone/account merged, delivered orders only, one per bean), account panel, free-delivery code at 3, gold-card claim at 7, 8 bilingual recipe pages with QR targets. kafei-content — 8 card fronts. kafei-barista — confirm flavour pips and the short recipe for each card back. Marketing — SIAS permission message, print quote (350 + 25, digital), launch content.

## Lean plan: cost check (marketing, 2026-12-14)
Prices and landed costs are from `supabase/008_sias_order.sql`. Labels: [Fact] from the repo, [Estimate] planning number.
- **Card per bag sold:** digital print, about KWD 0.05–0.15 a card [Estimate, needs quote]. The first run of 375 cards is about KWD 20–55.
- **3 different cards, free-delivery code:** at most KWD 1.500, and KWD 0 if the next order is KWD 20+ (already free).
- **All 7, free 200 g bag + gold card + feature:** bag at landed cost KWD 3.137–5.176 [Fact] (about 4.3 on average), gold card about 0.1–0.3, feature free. Send the bag with their next order so there's no extra delivery.
- **Cost per completed set:** typically KWD 5.5–6, worst case about KWD 7 (if they choose Barry Boo and the free delivery is used).
- **What a completed set brings in:** 7 different single bags = KWD 61.250 revenue, 31.291 gross profit [Fact]. Rewards are about **10% of revenue, or 18–22% of profit**. That's within the owner's ~15% aim on a revenue basis.
- **Art:** about $0.72 (about KWD 0.22) for 8 cards plus redos.
- **Season 1 worst case** [Estimate]: 375 cards (up to KWD 55) + 30 free-delivery codes (45) + 10 completed sets (70) = about **KWD 170** over 6 months, which comes from about 20 extra orders of profit. It's only worth it if it brings repeat orders. Measure: the share of customers who place a 2nd and 3rd order.

## Next steps (each needs the owner's own go-ahead)
| # | Step | Who | Cost | Gate |
|---|---|---|---|---|
| 1 | Ask SIAS for permission (draft below). Send a sample card once one exists | Owner sends | Free | Must happen before printing |
| 2 | Make the 8 card fronts with nano-banana (no rarity, prompts in `marketing/card-prompts.md`) | kafei-content | about $0.72 | Owner approves the spend, then each card |
| 3 | Confirm flavour pips and write the short card recipe for each bean (5 steps, under 50 words) | kafei-barista | Free | — |
| 4 | Build card backs for all 7 from step 3 (template ready: `assets/cards/`, Barry Boo sample) | Marketing | Free | After step 3 |
| 5 | Website: collection tracking (phone or account merged, delivered orders only, one per bean), account panel, free-delivery code at 3, gold claim at 7, 8 bilingual recipe pages at kafeikw.com/recipes/<bean> (the QR targets) | kafei-web | Free (code) | Owner OK, then deploy |
| 6 | Print quotes for 350 bean + 25 gold cards, digital (draft below) | Owner sends | Free to ask | After SIAS says yes |
| 7 | Launch content: one card reveal a day for 7 days, then the gold No. 8; "Collect all 7" story highlight | kafei-instagram + kafei-content | Free | After the cards are printed |

### Draft message to SIAS (owner sends, English)
> Hello SIAS team, this is Ahmed from Kafei in Kuwait (kafeikw.com). We now carry all seven of your beans, and our customers love the cat characters on the bags.
> We'd like to make a small "Collect all 7" card set for Kuwait: one card per bean, packed in each order, showing your cat from that bag, the tasting notes and one of our brewing recipes, marked "Kafei × SIAS". It's free for customers. A customer who collects all seven gets a free bag.
> Could we have your permission to use the cat characters this way? We'll send you a sample card before printing. If you have the original artwork files of the cats, they would help the cards look true to your designs.
> Thank you, Ahmed, Kafei

### Draft quote request to printers (owner sends; Quality Printing Press, Printsouq)
> Hello, please quote digital printing of trading cards: size 63 × 88 mm with rounded corners, double-sided full colour, thick card (350–400 gsm) with a gloss or soft-touch finish. Quantity: 7 designs × 50 = 350 cards, plus 25 cards of one gold design (gold foil if possible, or metallic print). We'll supply PDFs with 3 mm bleed. Please include price, proof, and lead time to Kuwait City.

## The cards
- 7 bean cards + 1 Legendary gold card No. 8 (Drip Box / collector card, only for completing the set).
- Standard trading-card size 63 × 88 mm, trading-card-game style: SIAS mascot in the art window, flavour bars (sweet, acidity, body, 5 pips each), rarity symbol, card number, "Kafei × SIAS".
- Art made by the owner in Gemini Nano Banana with the bag photo attached (one chat for all cards so the style matches). Prompt below.
- Card back (owner decision 2026-12-11): each card's back carries that bean's Kafei Barista recipe. Layout proposal for 63 × 88 mm: recipe title + method icon; one short line each for dose · water · temp · grind (Timemore/1Zpresso clicks); 3–4 numbered steps of no more than 8 words each; a strip at the bottom with "Collect all 7 · اجمع السبع", 7 small circles and the serial (e.g. KF-03-0142). Too little room for both languages in full, so: English on the card plus a QR code to a bilingual recipe page (kafei-web, needs owner OK), or one language per card side. Full rules go on the thank-you card or insert, not the card.
- After the art: fix any garbled text, build the print file (63 × 88 mm + bleed) and a matching card back: Kafei logo, "Collect all 7 beans, unlock the Legendary 8th · اجمع السبع واكسب الثامنة الأسطورية", 7 empty circles, short rules EN/AR, unique serial per card (e.g. KF-03-0142).
- Printers: Quality Printing Press (Shuwaikh) or Printsouq Kuwait, thick card, gloss or holo.

| No. | Bean | Rarity | Type | Notes (bag panel) | Varietal · Altitude | Process · Roast | Sweet/Acid/Body (estimate) | Art scene |
|---|---|---|---|---|---|---|---|---|
| 1 | Milky Cat | Common | Milk Lover | Chocolate · Nutty · Caramel | Bourbon, Mundo Nova, Catuai · 1,100–1,800 m | Blend · Medium to dark | 4/1/5 | cat curled in a cosy café, milk foam clouds, caramel drizzle |
| 2 | Kyoho Field | Rare | Fruity · Floral | Grape · Floral · Lime · Fruity · White chocolate | Castillo, Caturra · 1,700–2,200 m | Anaerobic, washed (bag label; panel says "Blend") · Medium light | 4/4/2 | mascot among purple Kyoho grape vines on misty hills |
| 3 | Bubble Gum | Common | Candy Fruit | Raspberry · Strawberry · Gummy · Chocolate | Castillo, Caturra, Catimor · 1,400–2,200 m | Blend · Medium light | 5/3/3 | mascot blowing a giant pink bubble, floating berries |
| 4 | Cattopia Blend | Legendary | Signature | Blueberry · Cheesecake · Candy · Chocolate | Castillo, Bourbon, Catimor, Caturra · 1,200–1,900 m | Washed, carbonic maceration · Medium light | 5/3/4 | dreamy cat kingdom, blueberry hills, mascot crowned |
| 5 | Toffee Cake | Common (proposed) | Dessert (proposed) | Vanilla · Caramel · Nutty · Chocolate | Mundo Nova, Bourbon · 900–1,500 m | Natural (panel; bag label says "Blend") · Medium to dark | 4/1/5 | baker cat with a toffee layer cake, dripping caramel |
| 6 | Barry Boo | Rare (proposed) | Berry Ferment (proposed) | Berry · Grape · Plum · Kyoho | Typica, Catimor · 1,250–1,800 m | Chaptalization · Medium light | 4/3/3 | two cats in a berry patch at dusk, heart frame |
| 7 | Peachy Pop | Rare (proposed) | Fruity · Floral (proposed) | Jasmine · Citrus · Fruity · Berry (panel); bag label says Peach · Floral · Cherry · Citrus | Caturra, Catimor, Castillo · 1,250–2,200 m | Blend · Medium light | 4/4/2 | two cats with ripe peaches, blossoms and popping fizz |
| 8 | Drip Box (gold, collector reward) | Legendary | Bonus | — | — | — | "BONUS CARD" | all mascots around a gift box |

Facts for cards 1–7 come from the SIAS bag/panel images the owner sent on 2026-12-11. Origin countries aren't printed on them, so leave origin off the cards (use varietal or altitude instead) unless SIAS confirms it. The flavour pips, and the rarity and type for cards 5–7, are marketing's estimates; Kafei Barista should confirm the pips after tasting.
Fix before printing: the Barry Boo label says "BERRY BOO" but the art says "BARRY BOO" (use Barry Boo, as on the bag art and the website); Peachy Pop and Toffee Cake have notes or process that differ between the panel and the bag label (ask SIAS which is right); fix the spelling "Cartimor"/"Carturra" to Catimor/Caturra.
Supplier's Thai retail prices per 200 g (not Kafei's cost): Milky Cat 200, Toffee Cake 280, Bubble Gum 320, Cattopia 320, Peachy Pop 320, Kyoho Field 330, Barry Boo 340 baht (about KWD 1.9–3.2, estimate).

## (Superseded by the owner decisions above) Old reward plan draft
| Cards collected | Reward | Rough cost |
|---|---|---|
| 3 different | Free delivery on next order | ~KWD 1.5 |
| 5 different | Free Drip Box sampler or 20% off one bag | ~KWD 1.5–2 |
| All 7 | "Kafei Collector" box: free bag of choice, gold Legendary card No. 8, Kafei mug or tote, feature on @kafei_kw | ~KWD 6–8 |
Optional later: completing the set enters a monthly draw for the portable espresso maker.
Logic: 7 cards = at least 7 orders (~KWD 35–45 revenue); reward ~15–20% of that.

## (Superseded: no serials, website tracking instead) Old anti-cheat draft
- Unique serial on each card back; one card per bag ordered; customer picks which bean card.
- Claim by WhatsApp photo with serials visible; check against orders; record redeemed serials so a set can't be used twice.

## Possible builds (ask owner first)
- Website: "Collect all 7" panel on the customer's account page, cards earned per order, greyed slots for missing (hand to kafei-web).
- Card back design + rules EN/AR.
- Instagram launch post / reel; ads angle "Collect all 7".

## Gemini Nano Banana art prompt (attach the bean's bag photo)
```
Design a collectible trading card for a specialty coffee, portrait 5:7 (63 × 88 mm card), print quality.

STYLE (keep identical for every card in this chat):
- Layout like a classic fantasy trading card game: rounded corners, a thick frame, a large art window in the top 55%, a name bar above the art, an info panel below.
- Frame colours from the Kafei brand: deep coffee brown #1D1209 frame, cream #F1E7D9 info panel, crema #B9824B accents and borders. Subtle paper grain, soft foil shine on the frame edge only.
- Art window: recreate the mascot from the attached bag in the same character design and colours, now in a lively full scene that matches the coffee's flavour (described below). Keep the character recognisable as the one on the bag. Warm, playful, hand-drawn picture-book style, NOT 3D, NOT photorealistic.
- Top-right corner: a small circle with the card number.
- Bottom of the info panel: three flavour bars labelled SWEET, ACIDITY, BODY, each with 5 small coffee-bean pips; fill the number of pips given below in crema, the rest outlined only.
- Bottom-left: a tiny rarity symbol (Common = 1 bean, Rare = 2 beans, Legendary = 3 beans in gold foil). Bottom-right, very small: "Kafei × SIAS".

TEXT ON THE CARD — print exactly this, spelled letter for letter, nothing else:
- Name bar: [BEAN NAME]
- Type line under the art: [TYPE]
- Notes line: [NOTES]
- Small line: [ORIGIN · ALTITUDE]
- Card number: [NO.]/8
No other words, no fake text, no watermark.

THIS CARD:
Bean name: [BEAN NAME] · Card no.: [NO.] · Rarity: [RARITY]
Type: [TYPE] · Notes: [NOTES] · Origin: [ORIGIN · ALTITUDE]
Flavour pips: SWEET [x]/5 · ACIDITY [x]/5 · BODY [x]/5
Art scene: [SCENE]
```
For later cards in the same chat: attach the new bag and say "Same card design and style, new card:" + that row.

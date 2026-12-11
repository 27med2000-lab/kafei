# Kafei marketing audit: launch week
Date: 2026-12-07 · Prepared by the kafei-marketing agent · Nothing was launched, changed or spent.

Labels: **[Fact]** = I checked it myself today. **[Assumption]** = I think it is true but you need to confirm. **[Estimate]** = a planning number, not data.

---

## The short version

1. **The shop has nothing to buy right now.** [Fact] Every category on kafeikw.com says "Coming soon" and the live product list is empty. Ads today would pay for visits that cannot turn into orders. **No ad spend until the SIAS beans are listed with prices.**
2. **The shop can't take any payment yet.** [Fact] Cash on delivery is **off** on the live site. The site tells visitors "Pay with KNET, card or Apple Pay", but MyFatoorah is still waiting for approval [Assumption, from memory.md]. Please confirm whether MyFatoorah is live or in test mode.
3. **The pixel works, but only partly.** [Fact] Over the last 28 days the pixel received PageView 19, InitiateCheckout 2, AddToCart 1, ViewContent 1, Purchase 0, and no server events. The code never sends ViewContent (the one we saw was probably a test). It sends Purchase only for online card/KNET payments, so a cash-on-delivery order would not be recorded at all.
4. **The pixel isn't connected to your ad account.** [Fact] The pixel belongs to a Business portfolio (ID 3090277684648787), but ad account 1023989306651459 is a personal account outside any business, so the ad account can't use the pixel. The steps to connect them are below.
5. **My recommendation:** switch **cash on delivery ON now** and launch beans with it. Don't wait for MyFatoorah. Run a small, capped test (**KWD 90 maximum for 30 days**) that only starts after the beans are listed and the tracking fixes are live.

---

## 1. Connections and permissions

| What | Status | What I can do |
|---|---|---|
| Meta Ads connector | Working [Fact] | Read the ad account, pixel, Instagram media and Ad Library. It can also create and change ads, but I won't do that without your approval. |
| Ad account 1023989306651459 | Active, currency **USD**, **no payment method**, no owning Business portfolio [Fact] | Read-only for now |
| Pixel "Kafei Website" 924273450680201 | Active, owned by Business 3090277684648787, created 26 Nov, last fired 3 Dec, **automatic advanced matching OFF**, Conversions API **not set up** [Fact] | Read stats |
| Instagram @kafei_kw | Linked for ads, with Facebook Page 1537068089479397 [Fact] | Read posts |
| GA4 G-HXR99YQW73 | Fires after cookie consent [Fact] | No connector, so I can't read GA4 reports |
| TikTok Ads | Not set up | n/a |

Missing connector: **GA4 reporting.** It would show visits, sources and the checkout funnel. It's free to connect (Google Analytics connector in claude.ai Settings → Connectors). It's useful but not urgent; Meta's pixel data is enough to start.

## 2. Business, site and products

- **Stock** [Fact]: 0 products for sale. All 8 categories (Espresso, Pour-over, Beans, Brewing tools, Barista tools, Cups, Tumblers, Grinders) show "Coming soon". SIAS Cattopia (200 g) is written up but unpriced in `parts/later-products.txt`.
- **Delivery** [Fact]: KWD 1.500 anywhere in Kuwait, free from KWD 20.000, same day in Capital and Hawalli for orders before 2 pm.
- **Offer** [Fact]: launch code KAFEI10 gives 10% off the first order (not on delivery).
- **Payments** [Fact]: the live settings return online payment only, with cash on delivery off.
- **Mobile** [Fact]: tested as an iPhone 13. The page loaded fully in about 4 seconds, and the cookie bar shows correctly in both languages.
- **Why visitors won't buy today:** there's nothing to buy, and they can't pay on delivery. This is a shop problem, not an ad problem.
- **Bean price** [Assumption]: the test files use KWD 4.500 for 200 g. I don't know the real price or your cost per bag yet, and I need both for the profit maths.

## 3. Instagram (@kafei_kw)

[Fact] There are 7 feed posts and reels since 3 Dec, plus 1 story. Each post gets 10–15 likes, there is 1 comment in total, and all posts say "coming soon".
- The best performer is "Coffee that tastes like grape. Or peach. Or bubble gum." with 15 likes and the only comment. The "fruity beans with no syrup" message is the strongest hook we have, and the ads below use it.
- The finjan-shake story behind the name is good brand content, but it is not a reason to buy.
- With so few likes, there is no engaged audience yet to retarget. Follower count wasn't available from the connector.

## 4. Past and current campaigns

[Fact] There are none. The account has no campaigns, ad sets or ads, and has never spent money. There is no history to learn from, so the first 30 days are about learning.

## 5. Pixel, Events Manager and Conversions API

| Event | Received in last 28 days [Fact] | Does the site code send it? [Fact] | Problem |
|---|---|---|---|
| PageView | 19 | Yes, on every page and hash change | OK |
| ViewContent | 1 | **No** | Product pages never send it, so we can't build a "viewed beans" audience |
| AddToCart | 1 | Yes, with value in KWD and product id | OK |
| InitiateCheckout | 2 | Yes, when the checkout page opens | Can fire twice if the page re-opens (minor) |
| AddPaymentInfo | 0 | No | Nice to have |
| Purchase | 0 | **Only after a confirmed online payment** | Cash-on-delivery orders send **nothing** |
| Contact (WhatsApp) | 0 | **No** | WhatsApp clicks aren't counted, though many Kuwait buyers order this way |

- Currency is KWD and values are in dinars (not fils) [Fact]. That's correct.
- Server events (Conversions API): none [Fact]. Without them, visitors who decline cookies or use iPhone privacy settings are lost.
- Automatic advanced matching is off [Fact]. Turning it on helps Meta match buyers (it uses hashed email and phone, and only after consent). Because this changes the dataset, it needs your OK.
- Event volume is very low because there is almost no traffic yet. That's expected before launch.

## 6. Tracking fixes (for the kafei-web agent, after your OK)

| # | Fix | Why | Effort / risk |
|---|---|---|---|
| T1 | Send **ViewContent** (with product id, value, KWD) when a product page opens | Retargeting "viewed beans" and a better ad signal | Small, low risk |
| T2 | For cash-on-delivery orders, send **Lead** (or a custom "OrderPlaced") with value when the order is placed. **Don't** send Purchase at that moment. | We count COD orders without pretending they're paid | Small |
| T3 | Send **Purchase** for COD orders from the server (Conversions API) only when you mark the order **delivered/paid** in the dashboard. Use one shared event id so browser and server events aren't counted twice. | Purchase stays honest ("only on a real paid or confirmed order") | Medium. Needs a Meta access token stored as a Hostinger secret (you create it, we never see it) |
| T4 | Send **Contact** when someone taps any WhatsApp button | Measures WhatsApp orders | Small |
| T5 | Fire InitiateCheckout once per checkout session | Removes duplicates | Small |
| T6 | Turn on automatic advanced matching in Events Manager | Better matching | You click it, or approve me doing it |

## 7. Competitors (Meta Ad Library, active ads, Kuwait and the Gulf)

[Fact] There are 59 active Kuwait ads for "قهوة مختصة". The advertisers that matter:

| Advertiser | What they push | Price / offer seen |
|---|---|---|
| V60 Labs (KW roastery) | Many ads at once, simple product + price | Brazil Alfa 1 kg **KWD 9.9**; Yemen Haraz 1 kg **KWD 15**; **buy 2, get the 3rd free** |
| Airroastery (KW) | Price-led | "Specialty coffee from **KWD 0.800**" (Air Brew); Mesisa espresso 250 g **KWD 4** |
| Oromo roastery (KW) | Price-led | "Your favourite coffee for just **KWD 3.750**" |
| Horizon coffee (KW) | Product + price in the headline | Item at KWD 7.750 |
| History Roastery (KW) | Catalogue ads mixing beans and gear, including a **portable espresso machine + free coffee bag** | Watch this for the espresso-maker launch |
| Tahnah roastery (KW) | "Fresh specialty coffee in Kuwait" | — |
| Also active in KW | Jebla Coffee (beans + Hario/Cafflano gear), Shot, Ole Coffee, untoldkw, Ro-Roast lab, turacoffee | — |
| Saudi Arabia / UAE | Microlot (1 kg "classic mood" bundle of 4 beans), Drum roastery (bundles), BeanBurds | Bundles |

**What we learn** (to learn from, not to copy):
- The market is crowded and fights on **price per kg** and **multi-buy offers**. Kafei can't win that with 200 g bags.
- Almost nobody sells on **flavour**. Kafei's opening is "fruit notes from the bean itself, SIAS from Thailand, only at Kafei in Kuwait". Our best Instagram post already shows that hook works.
- The winners run many ads at once, each showing one clear product and its price in the headline. We should copy the format (product + price + clear call to action) but not their content.
- Bundles are normal here, so a **"Try 2 flavours" set** makes a natural first offer.

## 8. Audiences

Kuwait is small, so we keep audiences few and broad.
- **Cold:** Kuwait, ages 22–50, Advantage+ audience with coffee hints (specialty coffee, V60, home barista). Two languages: Arabic first, English second, in the same ad set using multi-language ads.
- **Warm** (once there is data): people who engaged with Instagram (365 days) and video viewers (50%+). We can build these as soon as the account has a payment method, and they're free.
- **Hot:** site visitors in the last 14 days who didn't buy, plus product viewers (needs T1) and people who added to cart or started checkout.
- **Customers:** excluded from cold ads, then shown "reorder / try another flavour" after 3–4 weeks.
- **Lookalikes:** not yet. They need about 100 buyers first.

## 9. Should we sell with cash on delivery or wait for MyFatoorah?

**Recommendation: switch cash on delivery ON now. Add MyFatoorah when it's approved.**

- Waiting means no sales, no buyer data and wasted launch momentum. MyFatoorah approval date is unknown.
- In Kuwait, cash on delivery is normal and trusted for small first orders from a new shop. KNET plus COD covers most buyers.
- Risks: some COD orders get refused or the customer doesn't answer [Estimate: 5–15%]. Lower this with a WhatsApp confirmation before dispatch (the site already sends the order to WhatsApp).
- Tracking: we count COD orders as Lead when placed, and as Purchase (server side) only when delivered (fixes T2/T3). Until T3 is live, we judge the ads on real orders in your dashboard, not on Meta's numbers.
- What to do: dashboard → payments → tick cash on delivery. You can do this yourself; it isn't an ad change. When MyFatoorah goes live, keep both options.

## 10. 30-day plan, beans first

There are three things to do before any money is spent (week 0, now):
1. List the SIAS beans with prices and stock (dashboard). Start with 2–4 flavours and add a "Try 2 flavours" set.
2. Switch on cash on delivery, and confirm whether MyFatoorah is live.
3. Ship tracking fixes T1, T2 and T4 (kafei-web, about a day), then make a test order and check Events Manager shows ViewContent → AddToCart → InitiateCheckout → Lead.

Plus the account setup only you can do:
- Add a payment card to ad account 1023989306651459.
- Connect the pixel (steps below).

**How to connect pixel 924273450680201 to the ad account** (you do this; it changes account ownership and pixel links, so I won't):
1. Open business.facebook.com and switch to the business that owns the pixel (ID 3090277684648787).
2. Go to Settings → Accounts → Ad accounts → **Add** → "Add an ad account" and enter **1023989306651459**. The personal ad account joins your business. You stay the owner; it now sits inside the business.
3. Go to Settings → Data sources → **Datasets** → "Kafei Website" → **Connected assets** → **Add assets** → tick the ad account → Save.
4. Assign yourself full control of both (Settings → People → your name → Assign assets).
5. Tell me when it's done. I'll check the pixel shows on the ad account (read-only).

Note: the ad account currency is USD and can't be changed. That's fine. 1 KWD ≈ USD 3.25 [Estimate], and I report everything in KWD.

### Campaigns (all drafted, nothing goes live without your yes)

**A. Beans launch, website sales** (main test)
- Objective: Sales. Optimise for AddToCart in week 1, while there are too few purchases for Meta to learn from. Switch to Purchase or Lead once there are at least 15–20 a week.
- Audience: Kuwait cold (broad Advantage+), excluding buyers.
- Ads: 3 ads, each in Arabic and English.
  1. Reel: "Coffee that tastes like grape. No syrup." (fruity-notes hook)
  2. Carousel of the bean flavours with prices
  3. Packaging and unboxing photo, with "Only at Kafei in Kuwait" and the KAFEI10 code
- Landing page: the beans category page, not the homepage.

**B. Retargeting** (from day 8, only if site visitors reach about 300+)
- Visitors and product viewers from the last 14 days, plus add-to-cart and checkout starters. Excludes buyers.
- Ad: "Still deciding? Message us your brew method and we'll pick the beans" (WhatsApp), or the bundle offer.

**C. (Optional) Click-to-WhatsApp test**
- Only if WhatsApp is where people really order. It replaces part of A in week 2, it doesn't add to the spend.

### Budget, with a hard cap

| Period | Daily | Split | Cap for the period |
|---|---|---|---|
| Week 0 (no products / no payment) | **KWD 0** | — | 0 |
| Days 1–7 after beans go live | KWD 3 (≈ $10) | All on A | KWD 21 |
| Days 8–30 | KWD 3 (≈ $10) | A KWD 2 + B KWD 1 (B only if the audience is big enough) | KWD 69 |
| **Total for 30 days** | | | **KWD 90 maximum (≈ $290)** |

Spending stays at KWD 3 a day. We don't raise it after one good day.

### Tests (one change at a time)

| Test | Hypothesis | Variable | Budget | Duration | Win if | Decision |
|---|---|---|---|---|---|---|
| 1 | The flavour hook beats the "only in Kuwait" hook | Ad message | Inside A | 7 days, about 1,500+ link clicks or KWD 21 spent | Lower cost per add-to-cart by 20%+ | Keep the winner, write 2 new variations of it |
| 2 | The "Try 2 flavours" set raises order value | Offer on the landing page | Inside A | Days 8–21 | Average order ≥ KWD 9 with similar conversion | Make the set the main ad |
| 3 | Arabic-first copy beats English-first | Language | Inside A | Days 15–30 | Lower cost per order | Use the winner as the default |

### What success looks like after 30 days [Estimate — first-month targets, not promises]
- Cost per link click under KWD 0.150. Add-to-cart rate from ad visitors at least 5%.
- 10–25 real bean orders traced to ads, using the dashboard plus the "how did you find us" note.
- Break-even: maximum cost per order = profit per order before ads. **Example only**: a KWD 9 order at a 40% margin gives KWD 3.600 profit, so we must pay less than KWD 3.600 per order. Send me the real bean cost and I'll fix this number.

### Stop rules (proposed; they only apply once you approve them)
- Pause any ad that has spent KWD 6 with zero add-to-carts.
- Pause the whole campaign if spend reaches KWD 30 with zero orders, and review together.
- Never go over KWD 3 a day or KWD 90 for the month without asking.

## 11. Decisions that need your approval

1. **Cash on delivery:** switch it ON now? (Recommended: yes.) Also tell me: is MyFatoorah live, in test mode, or still pending?
2. **Bean list:** which SIAS flavours, at what prices, and what does each bag cost you? I need this for the profit maths.
3. **Tracking fixes T1–T5:** may I ask the kafei-web agent to build them? (Code change; it costs nothing but needs your OK.) T3 also needs you to create a Meta Conversions API token later.
4. **Account setup (you do it):** add a payment card, then connect the pixel using the 5 steps above.
5. **Automatic advanced matching:** turn it on? (Recommended: yes.)
6. **Budget:** approve **KWD 3 a day, KWD 90 maximum for 30 days**, starting only after items 1–4 are done?
7. **Stop rules:** approve the three rules above, so I can pause losing ads inside those limits without asking each time?
8. **Drafts:** may I prepare campaign A as a paused draft once the payment card and pixel are connected? (Drafts cost nothing and don't run.)

---

## Addendum 2026-12-11: SIAS collectible cards ("Collect all 7, unlock the Legendary 8th")

This project was handed to marketing from the main Kafei session. The brief is in `marketing/collectible-cards.md`. Nothing has been printed or announced.

**Reward cost check** [Estimate: real bag price and cost are still unknown]
- If a bag sells for KWD 4.500 (the test price), 7 orders bring in about KWD 31.500, not the KWD 35–45 the brief assumes.
- Rewards for a customer who completes the set: free delivery about 1.500 + Drip Box about 1.750 + Collector box about 7.000 = **about KWD 10.250, roughly 33% of their spending.** The brief aimed for 15–20%.
- That's fine if bean margins are above about 50%. If not, make the 7-card reward smaller: drop the free bag and keep the gold card, a mug and the Instagram feature (about KWD 3–4).
- The 3-card free delivery costs nothing extra on orders over KWD 20, where delivery is already free.
- Printing: I don't have a quote yet. Ask Quality Printing Press and Printsouq for 500 cards with serial numbers.

**Problems to settle before launch**
1. **The set can't be completed while fewer than 7 beans are in stock.** The launch plan starts with 2–4 flavours. Either launch the cards when all 7 are listed, or start with "collect 3" and add the bigger rewards as new beans arrive.
2. **Any monthly draw for the espresso maker probably needs a permit** from Kuwait's Ministry of Commerce [Assumption, not checked]. Leave the draw out until that's confirmed.
3. **Cards 5–7 are missing bean facts.** `barista/beans.md` is still empty. The recipes spell the name "Toffy Cake" while the brief says "Toffee Cake", so check the bag for the correct spelling before printing.

**How it fits the 30-day plan**
- It's a repeat-order tool for days 15–30. It isn't a cold-ad hook, because new customers don't know the beans yet.
- After the first order, the card in the box and a reminder ad to customers say "you have 1 of 7, try the next flavour".
- It doesn't add to the KWD 90 budget. The reminder ad comes out of the retargeting money.
- Instagram reveal (hand to kafei-instagram): one card a day for 7 days, then the gold No. 8 card, posted once the beans are on sale.

**Decisions for the owner**
- C1: Approve the reward levels, or the smaller version if margins are thin?
- C2: Launch the cards with all 7 beans, or start with "collect 3"?
- C3: Leave out the espresso-maker draw for now?
- C4: Can the kafei-web agent build the "Collect all 7" panel on the account page? This is a code change.

# Kafei marketing memory

The marketing agent reads this first in every session and keeps it current. No passwords, tokens or customer personal data here.

## Business
- Kafei (كفي), specialty coffee shop in Kuwait, bilingual EN/AR. kafeikw.com, Instagram and TikTok @kafei_kw, WhatsApp +965 6690 8822.
- Launch order: SIAS specialty beans first (unique to Kafei in Kuwait), xBloom accessories next, portable espresso maker later.
- Delivery (live, 2026-12-07): KWD 1.500 anywhere in Kuwait, free from KWD 20.000; same day Capital/Hawalli before 2 pm. Launch code KAFEI10 = 10% off first order (not delivery).
- Payment (live, 2026-12-07): cash on delivery is OFF on the live site; site says KNET/card/Apple Pay but MyFatoorah approval still pending (owner to confirm). Agent recommends COD ON now.
- Stock (2026-12-07): ZERO products listed live; every category "Coming soon". No ad spend until beans are listed with prices.
- Bean prices and landed costs are known (supabase/008_sias_order.sql, price = cost x 2): Milky Cat 6.500/3.137, Toffee Cake 8.000/3.921, Cattopia, Bubble Gum and Peachy Pop 9.000/4.392, Kyoho Field 9.250/4.549, Barry Boo 10.500/5.176, Drip Box 5.250/2.588. Stock: 20 each of Milky Cat, Toffee Cake, Kyoho Field and Barry Boo; 10 each of Cattopia, Bubble Gum and Peachy Pop; 50 Drip Box. (Earlier notes saying the price was unknown were wrong: these were in the repo.)
- Bundles proposed 2026-12-13 (marketing/bundles.md): Starter 18.750, Espresso 21.250, Filter 25.750, Full Collection 52.000. Margins 42-46%. Built 12-13 by kafei-web (saved on main, hidden, not live): owner approved 3 sets only (Starter, Espresso, Filter; ids sias-starter-set, sias-espresso-set, sias-filter-set), launch limit 4 each, codes blocked on sets. Full Collection NOT approved. Bundle photos needed (content agent). AddToCart, InitiateCheckout and Purchase send the set id, value and KWD. Test fixture uses KWD 4.500 for SIAS Cattopia 200 g (assumption only).

## Tracking
- GA4: G-HXR99YQW73 (consent-gated).
- Meta pixel: 924273450680201 "Kafei Website" (consent-gated), owned by Business 3090277684648787, created 2026-11-26. Automatic advanced matching OFF.
- Events received 2026-11-09..12-06: PageView 19, InitiateCheckout 2, AddToCart 1, ViewContent 1, Purchase 0. Server events 0.
- Code (parts/views.js track()): sends PageView, AddToCart, InitiateCheckout, Purchase (online paid only), KWD values. Does NOT send ViewContent, Contact (WhatsApp) or anything for COD orders. Fixes T1-T5 proposed in reports/2026-12-07-launch-audit.md.
- Conversions API: not set up.

## Ad accounts and connectors (checked 2026-12-07)
- Meta Ads connector: connected and working (custom connector https://mcp.facebook.com/ads).
- Ad account 1023989306651459: ACTIVE, currency USD, no owning Business Manager (personal ad account), NO payment method yet.
- Instagram @kafei_kw (IG id 17841460547579036) is linked for ads, with Facebook Page 1537068089479397.
- Datasets/pixels linked to this ad account: NONE. Cause: pixel sits in Business 3090277684648787, ad account is personal (no business). Fix (owner): add ad account to that business, then Datasets > Kafei Website > Connected assets > add ad account.
- Ad account min daily budget USD 1; currency USD cannot change (1 KWD ≈ USD 3.25, estimate). Never spent; no campaigns ever (checked 2026-12-07).
- TikTok ads: not set up.

## Audiences
(none yet) Plan: cold = Kuwait broad Advantage+ 22-50 AR+EN; warm = IG engagers 365d, video viewers; hot = site visitors 14d, product viewers (needs ViewContent), ATC/IC; exclude buyers. No lookalikes before ~100 buyers.

## Campaigns
(none yet) Proposed 2026-12-07 (awaiting approval): A beans launch Sales (opt. AddToCart wk1), B retargeting from day 8, C optional click-to-WhatsApp. Budget proposal KWD 3/day, KWD 90 cap for 30 days, starting only after beans listed + payment on + pixel connected.

## Competitors (Ad Library, 2026-12-07)
- KW: V60 Labs (1 kg Brazil KWD 9.9, Yemen 1 kg KWD 15, buy 2 get 3rd free), Airroastery (from KWD 0.800; 250 g KWD 4), Oromo (KWD 3.750), Horizon, Tahnah, History Roastery (portable espresso + free bag - watch for espresso launch), Jebla, Shot, Ole, untoldkw, Ro-Roast lab, turacoffee.
- Gulf: Microlot, Drum roastery (SA bundles), BeanBurds (AE).
- Market fights on price/kg and multi-buy; few sell on flavour -> Kafei angle = fruit notes from the bean, SIAS only at Kafei.

## Instagram signals (2026-12-07)
- 7 posts since 12-03, 10-15 likes each, 1 comment. Best: "Coffee that tastes like grape. Or peach. Or bubble gum." (15 likes, only comment).

## Tests
| Date | Hypothesis | Variable | Budget | Result | Decision |
|---|---|---|---|---|---|

## Approved rules and budgets
(none yet: every launch, edit, pause or budget change needs the owner's approval)
Proposed, not approved: pause ad at KWD 6 spend with 0 ATC; pause campaign at KWD 30 spend with 0 orders; never exceed KWD 3/day or KWD 90/month.

## SIAS collectible cards (owned by marketing since 2026-12-11)
- Brief: marketing/collectible-cards.md. 7 bean cards + gold Legendary No. 8 (Drip Box). Nothing printed or announced.
- Draft rewards: 3 cards = free delivery, 5 = Drip Box or 20% off a bag, 7 = Collector box. Reward cost about KWD 10.25 per full set. With real prices, 7 bags = KWD 61.25 revenue and 30.6 profit, so rewards are about 17% of revenue but a third of profit.
- Blockers: needs all 7 beans in stock; bean facts for all 7 filled in 12-11 from the bag images (spelling: Toffee Cake; Barry Boo label says "Berry Boo"; Peachy Pop and Toffee Cake panel vs label differ, ask SIAS); a draw may need a Ministry of Commerce permit (unchecked).
- Card back = that bean's Kafei Barista recipe (owner, 2026-12-11), plus a small collect strip and serial; rules move to the insert.
- Plan role: repeat-order tool for days 15-30 plus Instagram reveal. Not a cold-ad hook. Owner decisions C1-C4 in the audit report addendum.

## Follower goal (asked 2026-12-13)
- Owner wants 1,000-2,000 new Instagram followers in 30 days. Agent's view: about 1,000 is reachable with paid follower ads plus a giveaway; 2,000 is a stretch. Estimates: organic alone 100-300; ads at about KWD 0.06-0.12 per follower gives 750-1,500 for KWD 90; giveaway with 2-3 Kuwait coffee micro-influencers adds 300-800. Never buy fake followers. Follower count isn't readable through the connector, so ask the owner for the starting number. Still blocked: no payment method on the ad account. Budget for this is separate from the KWD 90 sales test and not approved yet.

## Open questions for the owner (2026-12-07)
- COD on? MyFatoorah live/test/pending? Bean list, prices and cost per bag? Approve tracking fixes T1-T5, advanced matching, budget, stop rules, paused draft of campaign A?

## Owner's preferences and corrections
- Explain things simply. Ask before spending any money and say the cost first.
- Don't reuse competitors' content (for example the @aldaman.bh clip).

## Assets ready for ads
- Teaser videos: assets/espresso-teaser/ (Kling version, no-reveal 16 s version, AI-sound version).
- Packaging mockups: assets/packaging/mockups/.

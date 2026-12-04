# Sponsored ads setup: @kafei_kw

Decided 4 Dec 2026: followers now, sales at launch · KWD 2 a day · first ad = the tease reel.
You do every step in Meta's apps; I don't log in or spend anything.
Already done: Facebook Page linked to @kafei_kw. Meta pixel live on kafeikw.com (ID …0201: PageView, AddToCart, InitiateCheckout, Purchase, after cookie consent).

---

## Part A: one-time setup (about 20 minutes)

1. **Business portfolio:** go to business.facebook.com and create a portfolio named "Kafei". Add the Facebook Page and the Instagram account @kafei_kw to it (Settings → Accounts).
2. **Ad account:** Settings → Accounts → Ad accounts → Add → Create new.
   - Name: Kafei Ads
   - **Time zone: Kuwait (Asia/Kuwait)**
   - **Currency: KWD if it's offered, otherwise USD** [check]
   - Time zone and currency **can't be changed later**, so double-check before you save.
3. **Payment:** Ad account → Payment settings → add your card. Set an **account spending limit** (for example KWD 30) as a safety cap.
4. **Pixel:** in Events Manager, open the dataset/pixel …0201 and connect it to the "Kafei Ads" ad account (Settings → Connected assets).
5. **Domain verification (kafeikw.com):** Business settings → Brand safety → Domains → Add. Meta gives you a meta tag or a DNS TXT record. **Send it to me and I'll add the meta tag to the site** (that's a website change, so I'll wait for your OK).

---

## Part B: phase 1, now until launch (followers)

Boost the tease reel from the Instagram app. It's simpler than Ads Manager for this goal.

1. Post the tease reel first (grid off is fine). **Music:** pick a track that's allowed for ads. Reels using regular copyrighted songs usually **can't be boosted**, so choose from Meta's royalty-free Sound Collection, or use original audio.
2. On the reel, tap **Boost**.
3. **Goal: More profile visits.**
4. **Audience: Create your own**
   - Location: **Kuwait** (whole country)
   - Age: **20-45**
   - Gender: all
   - Interests: Coffee, Specialty coffee, Espresso, Coffeehouse, Barista, Home brewing (pick the ones Meta suggests)
   - Name: "Kuwait coffee 20-45"
5. **Budget and duration: KWD 2 a day for 7 days** (about KWD 14 total).
6. Review and boost. Meta reviews the ad first, usually within a day.

**After 3-4 days**, paste me the boost's results (reach, profile visits, follows, cost per profile visit). If one interest or age group is doing much better, we narrow to it.

### Ad text (if the boost asks for it, it uses the reel's caption)
The caption from reels/tease/caption.md works as is. A shorter version for the ad:
```
In the Gulf, you shake your finjan when you've had enough. That shake is our name.
Coffee gear and specialty beans for home. Coming soon to Kuwait.

بالخليج، إذا كفاك تهز الفنجان. هالهزة هي اسمنا.
عدة قهوة وبن مختص للبيت. قريباً بالكويت ☕
```

---

## Part C: phase 2, launch day (sales)

Use **Ads Manager** (adsmanager.facebook.com). Boosting can't optimise for purchases.

| Setting | Value |
|---|---|
| Objective | **Sales** |
| Conversion location | Website · Pixel …0201 · Event: **Purchase** |
| Budget | KWD 2 a day (raise once we see sales) [your call] |
| Audience | Advantage+ audience, location **Kuwait**, age 20-45 as a suggestion |
| Placements | Advantage+ placements, or Instagram only if you prefer |
| Ads | The launch post and the grape reel (one ad each, so we see which sells) |
| Website URL | `https://kafeikw.com/?utm_source=instagram&utm_medium=paid&utm_campaign=launch` |
| Call to action | Shop now / تسوق الآن |

Launch ad text (draft; confirm prices and KAFEI10 first):
```
Kafei is open. Coffee gear and specialty beans for home, delivered in Kuwait.
Delivery KWD 1.500 anywhere in Kuwait. Same day in the Capital and Hawalli if you order before 2 pm.

كفي فتح. عدة قهوة وبن مختص للبيت، توصيل داخل الكويت.
التوصيل 1.500 د.ك لكل مناطق الكويت، ونفس اليوم للعاصمة وحولي إذا طلبت قبل الساعة 2 الظهر.
```
[check] Add "10% off with KAFEI10" only once you've tested the code at checkout.

---

## Good to know
- **Pause any time:** the ad, or the whole ad account, from the Ads Manager or the boost screen.
- **Measured sales will be lower than real sales**, because the pixel only fires after a visitor accepts cookies. Meta's Conversions API would fill the gap; it's a website change, so it's for later and only with your OK.
- **Ad rules:** no health claims about coffee, no "only 2 left" unless it's true, and no before/after claims. Our copy follows this.
- Nothing in these ads names xBloom or Kuvani.

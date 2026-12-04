# WhatsApp setup for Kafei كفي

Two parts:
- **A.** Get a phone alert for every new order (using the order emails, which already work).
- **B.** Set up the shop number **+965 6690 8822** in WhatsApp Business for customers.

Written 4 December 2026. Facts come from the website, the returns policy and the dashboard settings: delivery KWD 1.500, same day in the Capital and Hawalli before 2 pm, KNET / card / Apple Pay, KAFEI10. Anything marked **[fill in]** is yours to decide. If you change the delivery price or the offer, update the quick replies too.

---

## A. Order alerts on your phone

The website already emails you when an order is paid, or when a cash order comes in. Every one of these emails has a subject like:
`New Kafei order K-1234: KWD 25.500`

The steps below make those emails stand out and ring on your phone. No new service, and no customer details go anywhere new.

### 1. Make a filter in Gmail (on a computer, once)
1. Open Gmail for the inbox that gets the alerts (normally **info@kafeikw.com**).
2. In the search bar, type `subject:"New Kafei order"` and click the sliders icon at the right of the search bar.
3. Click **Create filter**.
4. Tick these four:
   - **Never send it to Spam**
   - **Always mark it as important**
   - **Star it**
   - **Apply the label**, then **New label**, and name it `Orders`
5. Click **Create filter**.

### 2a. Android: ring for orders only
1. Open the **Gmail** app → ☰ menu → **Settings** → tap **info@kafeikw.com**.
2. **Manage labels** → tap **Orders**.
3. Turn on **Label notifications** and **Notify for every message**.
4. Tap **Sound** and pick a sound you'll notice.
5. Optional: to get only order alerts, go back to the account settings → **Notifications** → **High priority only**.

### 2b. iPhone: ring for important mail
The Gmail app on iPhone can't ring for one label. It can ring for "important" mail, which the filter above sets on every order email.
1. Open the **Gmail** app → ☰ menu → **Settings** → tap **info@kafeikw.com**.
2. **Notifications** → **High priority only**.
3. iPhone **Settings → Notifications → Gmail**: turn on **Allow Notifications**, **Sounds** and **Banners**, with Banner Style set to **Persistent**.

### 3. Test it
1. Open **kafeikw.com/admin** and sign in.
2. Tap **Send test alert**. It sends a sample order email right away.
3. Your phone should ring within a minute. If not, check the Spam folder and step 1.

---

## B. WhatsApp Business for +965 6690 8822

### 1. Use the WhatsApp Business app
- If the shop number is in normal WhatsApp: install **WhatsApp Business** (free), open it, and choose **Use this number**. It moves the number and keeps your chats. Back up your chats first: WhatsApp → Settings → Chats → Chat backup.
- If it's already in WhatsApp Business, skip to step 2.

### 2. Business profile
Open WhatsApp Business → **Settings** (on iPhone) or **⋮ → Settings** (on Android) → **Business tools** → **Business profile**.

| Field | What to enter |
|---|---|
| Photo | The Kafei logo (the finjan mark) on cream |
| Name | `Kafei كفي` |
| Category | Shopping & retail |
| Description | see below |
| Address | Leave it empty: we're online only |
| Business hours | **[fill in]**, for example Sat–Thu 9 am–9 pm |
| Email | info@kafeikw.com |
| Website | `https://kafeikw.com/?utm_source=whatsapp&utm_medium=profile` |

**Description** (512 characters max):
```
Coffee gear and specialty beans, delivered in Kuwait. Order at kafeikw.com or ask us here: we'll help you choose. ☕
عدة قهوة وبن مختص، توصيل داخل الكويت. اطلب من kafeikw.com أو اسألنا هني، وبنساعدك تختار.
```

The link has a tag at the end, so Google Analytics shows how many visitors came from WhatsApp.

### 3. Greeting message
Sent automatically the first time someone messages you, or after 14 days of no chat.
**Business tools → Greeting message** → on → Recipients: **Everyone**.
```
Hi, welcome to Kafei كفي ☕
Tell us what you're looking for and we'll reply shortly.
Shop online: kafeikw.com
Launch offer: KAFEI10 for 10% off your first order.

هلا فيك في كفي ☕
قول لنا شنو تدوّر عليه وبنرد عليك بأقرب وقت.
تقدر تطلب من: kafeikw.com
عرض الافتتاح: KAFEI10 خصم 10% على أول طلب.
```

### 4. Away message
For when you're closed or can't reply.
**Business tools → Away message** → on → Schedule: **Outside of business hours** (once your hours are set). Recipients: **Everyone**.
```
Thanks for your message. We're away right now and will reply as soon as we're back.
You can order any time at kafeikw.com.

شكرًا على رسالتك. إحنا مو متواجدين الحين وبنرد عليك أول ما نرجع.
تقدر تطلب بأي وقت من kafeikw.com.
```

### 5. Quick replies
**Business tools → Quick replies → +**. In a chat, type `/` plus the shortcut and tap the reply. Each one is in English and Arabic, so send whichever matches the customer. If WhatsApp won't accept an Arabic shortcut, use the English one with `ar` added, e.g. `/deliveryar`.

| Shortcut | Message |
|---|---|
| `/delivery` | `Delivery is KWD 1.500 anywhere in Kuwait. Order before 2 pm and it reaches the Capital and Hawalli the same day. For other areas, tell us yours and we'll give you the day.` |
| `/توصيل` | `التوصيل 1.500 د.ك لجميع مناطق الكويت. اطلب قبل 2 الظهر ويوصلك بنفس اليوم في العاصمة وحولي. لباقي المناطق قول لنا منطقتك ونقولك يوم التوصيل.` |
| `/pay` | `You can pay by KNET, Visa or Mastercard, or Apple Pay at kafeikw.com. The payment page is MyFatoorah's secure page.` |
| `/دفع` | `تقدر تدفع بالكي نت، فيزا أو ماستركارد، أو Apple Pay من kafeikw.com. صفحة الدفع آمنة من ماي فاتورة.` |
| `/code` | `Use KAFEI10 at checkout for 10% off the items in your first order (not delivery, once per customer).` |
| `/كود` | `استخدم KAFEI10 عند إتمام الطلب وتحصل خصم 10% على المنتجات في أول طلب (ما يشمل التوصيل، مرة وحدة لكل عميل).` |
| `/order` | `Thanks for your order! We've got it and will message you here with the delivery time.` |
| `/طلب` | `شكرًا على طلبك! وصلنا وبنرسل لك هني موعد التوصيل.` |
| `/onway` | `Your Kafei order is on its way today. We'll call when we're near.` |
| `/بالطريق` | `طلبك من كفي بالطريق اليوم. بنتصل عليك إذا قربنا.` |
| `/returns` | `You can return or exchange within 14 days of delivery if the item is unused and in its original packaging. Coffee can't be returned once delivered unless it's the wrong item or damaged. Full policy: kafeikw.com/returns` |
| `/ارجاع` | `تقدر ترجع أو تبدّل خلال 14 يوم من التوصيل إذا المنتج غير مستخدم وبتغليفه الأصلي. القهوة ما تنرجع بعد التوصيل إلا إذا كانت غلط أو تالفة. السياسة كاملة: kafeikw.com/returns` |
| `/help` | `Tell us what you drink and how much space you have, and we'll tell you honestly what suits you, even if it's the cheaper one.` |
| `/مساعدة` | `قول لنا شنو تشرب وكم المساحة عندك، وبنقولك بصراحة شنو يناسبك، حتى لو الأرخص.` |

`/onway` says "we'll call when we're near". Change it if your driver doesn't call ahead. **[check]**

### 6. Labels (to keep track of orders)
**Business tools → Labels**. Make these and tag each chat as it moves along:
`New order` · `Paid` · `Out for delivery` · `Delivered` · `Question` · `Return`

### 7. Catalogue: wait for real photos
Add products to the WhatsApp catalogue (**Business tools → Catalog**) only when they are live on the website, with **real photos** of what you sell and the same price as the site. Don't use the AI-edited mock-ups (the portable espresso maker and kit) for the catalogue until the real units arrive and match them.

### 8. Link it to Instagram
Instagram → Edit profile → **Add WhatsApp** (or Contact options → WhatsApp) → choose +965 6690 8822. This adds a WhatsApp button to the profile.

---

## What not to do
- Don't use a WhatsApp "mod" app or an unofficial bulk-messaging tool on the shop number. WhatsApp bans numbers for it.
- Don't send customers marketing messages they didn't ask for. Broadcast lists only reach people who saved your number, so keep them for customers who asked to hear about new stock.
- Only quote prices and stock that are current on kafeikw.com.

(function(){
"use strict";
/* ===== settings: change these ===== */
const CONFIG = {
  phoneDisplay: "+965 6690 8822",
  whatsapp: "96566908822",
  phoneVerified: true,
  freeOver: null, fee: 1500,     // fils
  pay: { online: true, cod: false },
  promo: "KAFEI10",   // the launch-offer bar at the top of every page; "" hides it   // how customers can pay; /api/settings brings the owner's choice
  // Visitor tracking. Paste the IDs to switch it on: Google Analytics "G-..." and the Meta pixel number.
  // Nothing loads until a visitor presses "Accept" on the cookie bar. Empty = no bar and no tracking.
  analytics: { ga4: "G-HXR99YQW73", metaPixel: "924273450680201" },
  // Online payment (MyFatoorah). Works where the /api functions are deployed; the claude.ai demo falls back to WhatsApp.
  // Customer accounts (Supabase). Paste your project URL and anon (public) key from Supabase > Project Settings > API.
  // The anon key is safe in the page: the row-level security in supabase/schema.sql decides what each customer can see.
  // Customer accounts (Supabase). The publishable key is public by design; the database rules decide what each customer can see.
  // Off on the claude.ai preview (it can't reach Supabase); on everywhere else.
  accounts: (/^https?:$/.test(location.protocol) && !/claude|anthropic/i.test(location.hostname)) ? { url: "https://gupwztbbazuusnimjkvt.supabase.co", anonKey: "sb_publishable_TqNf6lA2qlFbYbVpsDcxjg_r8Gbf70p", googleClientId: "735250984104-g1kjolr1tvsmbgk1ajqhg276rdj7o9dc.apps.googleusercontent.com" } : null,
  payments: (/^https?:$/.test(location.protocol) && !/claude|anthropic/i.test(location.hostname)) ? { checkout: "/api/checkout", status: "/api/status", cod: "/api/order-cod", products: "/api/products", settings: "/api/settings" } : null
};

/* ===== real stock only. Set price in fils (e.g. 389000 = KWD 389.000) once known. ===== */
const P = [
];
const byId = Object.fromEntries(P.map(p=>[p.id,p]));
/* colours: a product may list colours; each cart line then carries one */
const colorOf=(p,c)=>p&&p.colors&&p.colors.length?p.colors.find(x=>x.id===c)||null:null;
const firstColor=p=>p&&p.colors&&p.colors.length?(p.colors.find(x=>!x.out)||null):null;
const lineKey=l=>l.id+(l.color?":"+l.color:"");
const lineImg=l=>{const p=byId[l.id],c=colorOf(p,l.color);return c&&c.img||p.img;};
const CATS = [
 {id:"espresso-machines", short:{en:"Espresso",ar:"إسبريسو"}, motif:"tree", band:"caramel", name:{en:"Espresso machines",ar:"مكائن الإسبريسو"}},
 {id:"pourover-machines", short:{en:"Pour-over",ar:"تقطير"}, motif:"eyes", band:"espresso", name:{en:"Pour-over machines",ar:"مكائن التقطير"}},
 {id:"beans", short:{en:"Beans",ar:"بن"}, motif:"grain", band:"cream", name:{en:"Coffee beans",ar:"حبوب القهوة"}, subs:[{id:"filter",name:{en:"Filter beans",ar:"بن للتقطير"}},{id:"espresso",name:{en:"Espresso beans",ar:"بن للإسبريسو"}}]},
 {id:"pourover-accessories", short:{en:"Brewing tools",ar:"أدوات التحضير"}, motif:"tri", band:"coffee", name:{en:"Pour-over tools",ar:"أدوات التقطير"}},
 {id:"espresso-accessories", short:{en:"Barista tools",ar:"أدوات الباريستا"}, motif:"zig", band:"caramel", name:{en:"Espresso tools",ar:"أدوات الإسبريسو"}},
 {id:"cups", short:{en:"Cups",ar:"أكواب"}, motif:"comb", band:"espresso", name:{en:"Cups",ar:"الأكواب"}},
 {id:"tumblers", short:{en:"Tumblers",ar:"أكواب حافظة"}, motif:"cross", band:"coffee", name:{en:"Tumblers",ar:"الأكواب الحافظة"}},
 {id:"grinders", short:{en:"Grinders",ar:"مطاحن"}, motif:"zig", band:"cream", name:{en:"Grinders",ar:"المطاحن"}, subs:[{id:"manual",name:{en:"Manual grinders",ar:"مطاحن يدوية"}},{id:"electric",name:{en:"Electric grinders",ar:"مطاحن كهربائية"}}]},
 {id:"ice-makers", short:{en:"Ice makers",ar:"مكائن الثلج"}, motif:"comb", band:"caramel", name:{en:"Ice makers",ar:"مكائن الثلج"}},
];
const catById = Object.fromEntries(CATS.map(c=>[c.id,c]));
const CATS_ALL = CATS.slice();   // every category; CATS itself loses the ones the owner hides (see js5)
const BANDS = {espresso:["#1D1209","#F1E7D9"],caramel:["#B9824B","#1D1209"],coffee:["#644A31","#F1E7D9"],cream:["#E4DACD","#1D1209"]};

/* ===== copy ===== */
const T = {
en:{menu:"Menu",skip:"Skip to content",nav_home:"Home",nav_shop:"Shop",nav_delivery:"Delivery",nav_about:"About us",nav_ask:"Ask us",stock_h:"In stock now",
  shop_lead:"Everything we sell, by category. We only list what is in stock.", cats_h:"Shop by category", cats_label:"Categories", all_products:"Every product",
  n_products:n=>n===1?"1 product":`${n} products`, n_none:"Not in stock yet", all:"All", other_cats:"Other categories",
  soon_h:"Not in stock yet", soon_p:n=>`We don't carry ${n.toLowerCase()} yet. Tell us what you're looking for and we'll let you know when it arrives.`,
  soon_wa:n=>`Hello Kafei, I'm looking for ${n.toLowerCase()}. Do you have any coming?`, ask_wa:"Ask on WhatsApp",
  film_h:"Watch it brew", film_p:"Two ways to a good cup: a shot pulled through a bottomless portafilter, and a pour-over blooming in its filter.",
  film_esp:"An espresso shot through a bottomless portafilter", film_po:"Coffee blooming in a pour-over filter", film_po2:"Pouring water from a kettle into a dripper",
  shop_esp:"Espresso machines", shop_po:"Pour-over machines",
  deliv_more:"Delivery details", deliv_page_h:"Delivery",
  fx_same:"Same day", fx_fee:"Delivery fee", fx_pay:"Payment", fx_fee_v:()=>delWhere()+".", fx_pay_v:"KNET, card or Apple Pay.", fx_same_v:"Order before 2 pm and it reaches the Capital and Hawalli the same day.",
  how_h:"How ordering works", st1:"Add what you want to your cart.", st2:()=>`At checkout, enter your address and ${[CONFIG.pay.online!==false&&"pay by KNET, card or Apple Pay",CONFIG.pay.cod&&"pay cash on delivery"].filter(Boolean).join(", or ")||"pay by KNET, card or Apple Pay"}.`, st3:"We send delivery updates by WhatsApp and bring it to your door.",
  far_h:"Outside the Capital and Hawalli?", far_p:"Message us and we'll tell you the delivery day for your area.", far_wa:"Hello Kafei, when can you deliver to my area?",
  about_h:"About us", about_lead:"Kafei sells a short list of coffee machines and beans in Kuwait, in Arabic and English.",
  name_h:"The name", name_p1:"كفي means enough. Say it with a shadda, كفّي, and it means my palm.", name_p2:"We liked both: a cup that is exactly enough, held in your hand.",
  carry_h:"What we carry", carry_p:"We list only what is in stock. More products and categories open as stock arrives.",
  weave_h:"The weave", weave_p1:"The bands and patterns on this site come from Al Sadu, the Bedouin weaving of Kuwait: horizontal bands in natural colours, divided by rows of teeth and eyes.", weave_p2:"Each product has its own motif, the way each Sadu band carries its own pattern.",cart:"Cart",lang:"العربية",
  cart_n:n=>n===1?"1 item in cart":`${n} items in cart`,
  lead:"A short list of coffee gear, chosen and delivered in Kuwait.",
  t1:"Same day in the Capital and Hawalli when you order before 2 pm",
  t2:()=>delLine(),
  t3:"KNET, card or Apple Pay",
  see_all:"See all four", loom_label:"Kafei's four products",
  ask_price:"Ask for price", details:"Details", color_h:"Colour", choose_color:"Choose a colour", view_colors:"View colours", d_close:"close-up of the brewing head", d_side:"side view", details_h:"Closer look", sold_out:"sold out", all_sold:"Every colour is sold out right now. Ask us when the next ones arrive.", one_sold:"Sold out right now. Ask us when the next ones arrive.", out_ask:"Sold out. Ask us", wa_back:n=>`Hello Kafei, when will the ${n} be back in stock?`, add:"Add to cart", added:n=>`Added ${n} to your cart`,
  price_soon:"Price on request. Message us and we'll reply with today's price and delivery time.",
  wa_item:(n)=>`Hello Kafei, what is the price of the ${n}, and when can you deliver it?`,
  deliv_big:"Order before 2 pm and it reaches the Capital and Hawalli the same day.",
  d2:()=>delLine(), d3:"Pay with KNET, card or Apple Pay",
  ask_h:"Ask us first", ask_p:"Not sure which machine suits your counter or your coffee? Send us a message and we'll help you choose.",
  
  nav_faq:"Questions", faq_h:"Questions", faq_lead:"What people ask us most. Anything else, ask us on WhatsApp.",
  fq_del:"How much is delivery, and when will it arrive?", fa_del:d=>`${d}. Order before 2 pm and it reaches the Capital and Hawalli the same day. Somewhere else in Kuwait? Message us and we'll tell you the day for your area.`,
  fq_pay:"How can I pay?", fa_pay:()=>[CONFIG.pay.online!==false&&"KNET, Visa or Mastercard, or Apple Pay. You pay on MyFatoorah's secure page, so we never see your card details.",CONFIG.pay.cod&&"You can also pay cash on delivery."].filter(Boolean).join(" ")||"KNET, Visa or Mastercard, or Apple Pay.",
  fq_code:"Is there a discount code?", fa_code:(c,x)=>`Yes. Use ${c} at checkout for 10% off the items in your first order. It doesn't cover delivery, and works once per customer.${x?" A few products are left out, and their page says so.":""}`,
  fq_track:"How will I know my order is on its way?", fa_track:"We send delivery updates by WhatsApp to the mobile number you give at checkout.",
  fq_return:"Can I return or exchange something?", fa_return:"Yes, within 14 days of delivery, if it's unused, in its original packaging and has all its parts. Coffee beans and drip bags can't be returned once delivered, unless we sent the wrong item or it arrived damaged. If you return something because you changed your mind, the delivery fee isn't refunded.",
  fq_damaged:"What if my order arrives damaged or wrong?", fa_damaged:"Tell us within 48 hours of delivery and send a photo. We collect it at no cost and send a replacement, or refund you in full, delivery included. This covers coffee too.",
  fq_which:"I'm not sure which one to buy.", fa_which:"Tell us what you drink and how much space you have on your counter. We'll tell you honestly, even if it's the cheaper one.",
  fq_contact:"How do I reach you?", fa_contact:p=>`WhatsApp <bdi dir="ltr" class="num">${p}</bdi>, or email <a href="mailto:info@kafeikw.com">info@kafeikw.com</a>.`,
  faq_returns_link:"Read the full returns policy",
  bundle_in:"In this set", bundle_sep:"Bought separately", bundle_save:s=>`You save ${s}`, no_code:"Discount codes don't apply to this product.", code_none:"Discount codes don't apply to the items in your cart.", code_skip:n=>`It doesn't apply to ${n}.`, promo_t:"Launch offer: 10% off your first order with code", promo_copied:c=>`Code ${c} copied. Paste it at checkout.`, promo_copy:c=>`Copy code ${c}`, wa_open:"Message on WhatsApp", copy:"Copy number", copied:"Number copied", copy_fail:"Select the number to copy it",
  shop_h:"Shop", home:"Home",
  f_about:"كفي means enough. With a shadda, كفّي, it means my palm: a cup that is exactly enough, held in your hand.",
  f_shop:"Shop", f_help:"Help", f_imprint:"Kafei, Kuwait. Prices in Kuwaiti dinar.", f_credits:"Brewing footage:",
  qty:"Quantity", dec:"Fewer", inc:"More", remove:"Remove", close:"Close cart",
  cart_h:"Your cart", empty:"Nothing poured yet. Everything we have in stock is in the shop.",
  subtotal:"Subtotal", delivery:"Delivery", code_l:"Discount code", code_apply:"Apply", code_remove:"Remove", code_on:(c,d)=>`${c} applied: ${d} off`, code_line:c=>`Discount (${c})`, code_need:"Type a discount code first.", code_fail:"The code could not be checked. Try again.", free:"Free", total:"Total", checkout:"Checkout", shop_all:"See all four",
  co_h:"Checkout", co_contact:"Contact", co_addr:"Delivery address", co_pay:"Payment", co_empty:"Your cup is empty, so there's nothing to check out yet.",
  f_name:"Full name", f_phone:"Mobile number", f_phone_help:"We send delivery updates by WhatsApp.", f_gov:"Governorate", f_choose:"Choose a governorate",
  f_area:"Area", f_block:"Block", f_street:"Street", f_avenue:"Avenue (optional)", f_house:"House or building", f_notes:"Notes for the driver (optional)",
  pay_knet:"KNET", pay_card:"Credit or debit card", pay_apple:"Apple Pay", pay_cod:"Cash on delivery",
  place:"Place order", demo:"Payments are not connected yet. Placing an order sends it to us on WhatsApp.",
  e_name:"Enter your full name.", e_phone:"Enter an 8-digit Kuwaiti mobile number, for example 6690 8820.", e_gov:"Choose your governorate.",
  e_area:"Enter your area, for example Salmiya.", e_block:"Enter your block number.", e_street:"Enter your street.", e_house:"Enter your house or building number.",
  e_sum:n=>n===1?"Fix 1 field to place your order":`Fix ${n} fields to place your order`,
  ok_h:id=>`Order ${id} ready to send`, ok_p:"Send it on WhatsApp and we'll confirm the delivery time.", ok_send:"Send order on WhatsApp", ok_back:"Back to the shop",
  wa_order:"Hello Kafei, I'd like to order:", wa_hello:"Hello Kafei, could you send me today's prices?", notfound:"We couldn't find that product."},
ar:{menu:"القائمة",skip:"انتقل إلى المحتوى",nav_home:"الرئيسية",nav_shop:"المتجر",nav_delivery:"التوصيل",nav_about:"من نحن",nav_ask:"اسألنا",stock_h:"المتوفر الآن",
  shop_lead:"كل ما نبيعه، حسب القسم. نعرض فقط ما هو متوفر.", cats_h:"تسوّق حسب القسم", cats_label:"الأقسام", all_products:"كل المنتجات",
  n_products:n=>n===1?"منتج واحد":(n===2?"منتجان":`${n} منتجات`), n_none:"غير متوفر بعد", all:"الكل", other_cats:"أقسام أخرى",
  soon_h:"غير متوفر بعد", soon_p:n=>`لا نوفر ${n} بعد. أخبرنا بما تبحث عنه ونخبرك عند توفره.`,
  soon_wa:n=>`مرحبًا كفي، أبحث عن ${n}. هل سيتوفر لديكم قريبًا؟`, ask_wa:"اسألنا عبر واتساب",
  film_h:"شاهدها تُحضَّر", film_p:"طريقتان لكوب جيد: شوت إسبريسو من حامل فلتر مفتوح، وقهوة مقطرة تتفتح في فلترها.",
  film_esp:"شوت إسبريسو من حامل فلتر مفتوح", film_po:"قهوة تتفتح في فلتر التقطير", film_po2:"صب الماء من الغلاية في القمع",
  shop_esp:"مكائن الإسبريسو", shop_po:"مكائن التقطير",
  deliv_more:"تفاصيل التوصيل", deliv_page_h:"التوصيل",
  fx_same:"في نفس اليوم", fx_fee:"رسوم التوصيل", fx_pay:"الدفع", fx_fee_v:()=>delWhere()+".", fx_pay_v:"كي نت، بطاقة أو Apple Pay.", fx_same_v:"اطلب قبل الساعة 2 ظهرًا ويصلك في العاصمة وحولي في اليوم نفسه.",
  how_h:"كيف تطلب", st1:"أضف اللي تبيه إلى السلة.", st2:()=>`عند إتمام الطلب، اكتب عنوانك و${[CONFIG.pay.online!==false&&"ادفع بالكي نت أو البطاقة أو Apple Pay",CONFIG.pay.cod&&"ادفع كاش عند الاستلام"].filter(Boolean).join("، أو ")||"ادفع بالكي نت أو البطاقة أو Apple Pay"}.`, st3:"نرسل لك تحديثات التوصيل عبر واتساب ونوصله لين باب بيتك.",
  far_h:"خارج العاصمة وحولي؟", far_p:"راسلنا ونخبرك بيوم التوصيل لمنطقتك.", far_wa:"مرحبًا كفي، متى يمكن التوصيل لمنطقتي؟",
  about_h:"من نحن", about_lead:"كفي متجر يبيع قائمة قصيرة من مكائن القهوة والبن في الكويت، بالعربية والإنجليزية.",
  name_h:"الاسم", name_p1:"كفي تعني: يكفي. وبالشدّة، كفّي، تعني راحة يدي.", name_p2:"أحببنا المعنيين: كوب يكفي تمامًا، تحمله في يدك.",
  carry_h:"ما نوفّره", carry_p:"نعرض فقط ما هو متوفر. تُضاف منتجات وأقسام جديدة مع وصول المخزون.",
  weave_h:"السدو", weave_p1:"الأشرطة والنقوش في هذا الموقع مستوحاة من السدو، النسيج البدوي في الكويت: أشرطة أفقية بألوان طبيعية تفصلها صفوف من الأسنان والعيون.", weave_p2:"لكل منتج نقشه الخاص، كما يحمل كل شريط في السدو نقشه.",cart:"السلة",lang:"English",
  cart_n:n=>n===1?"منتج واحد في السلة":`${n} منتجات في السلة`,
  lead:"قائمة قصيرة من أدوات القهوة، نختارها ونوصّلها في الكويت.",
  t1:"في نفس اليوم للعاصمة وحولي للطلبات قبل الساعة 2 ظهرًا",
  t2:()=>delLine(),
  t3:"كي نت، بطاقة أو Apple Pay",
  see_all:"اعرض المنتجات الأربعة", loom_label:"منتجات كفي الأربعة",
  ask_price:"اسأل عن السعر", details:"التفاصيل", color_h:"اللون", choose_color:"اختر لونًا", view_colors:"عرض الألوان", d_close:"لقطة قريبة لرأس التحضير", d_side:"منظر جانبي", details_h:"نظرة أقرب", sold_out:"نفد", all_sold:"نفدت كل الألوان حاليًا. اسألنا عن موعد وصول الدفعة القادمة.", one_sold:"نفد حاليًا. اسألنا عن موعد وصول الدفعة القادمة.", out_ask:"نفد. اسألنا", wa_back:n=>`مرحبًا كفي، متى يتوفر ${n} من جديد؟`, add:"أضف إلى السلة", added:n=>`أُضيف ${n} إلى سلتك`,
  price_soon:"السعر عند الطلب. راسلنا ونرد عليك بسعر اليوم وموعد التوصيل.",
  wa_item:(n)=>`مرحبًا كفي، كم سعر ${n}، ومتى يمكن توصيله؟`,
  deliv_big:"اطلب قبل الساعة 2 ظهرًا ويصلك في العاصمة وحولي في اليوم نفسه.",
  d2:()=>delLine(), d3:"ادفع بالكي نت أو البطاقة أو Apple Pay",
  ask_h:"اسألنا أولًا", ask_p:"محتار أي ماكينة تناسب مطبخك أو قهوتك؟ راسلنا ونساعدك في الاختيار.",
  
  nav_faq:"الأسئلة", faq_h:"أسئلة شائعة", faq_lead:"أكثر الأسئلة اللي توصلنا. عندك سؤال ثاني؟ اسألنا على واتساب.",
  fq_del:"كم التوصيل، ومتى يوصل طلبي؟", fa_del:d=>`${d}. اطلب قبل 2 الظهر ويوصلك بنفس اليوم في العاصمة وحولي. في منطقة ثانية بالكويت؟ راسلنا ونقولك يوم التوصيل لمنطقتك.`,
  fq_pay:"شلون أدفع؟", fa_pay:()=>[CONFIG.pay.online!==false&&"كي نت، فيزا أو ماستركارد، أو Apple Pay. الدفع يكون على صفحة ماي فاتورة الآمنة، فإحنا ما نشوف بيانات بطاقتك.",CONFIG.pay.cod&&"وتقدر بعد تدفع كاش عند الاستلام."].filter(Boolean).join(" ")||"كي نت، فيزا أو ماستركارد، أو Apple Pay.",
  fq_code:"فيه كود خصم؟", fa_code:(c,x)=>`إي. استخدم <bdi dir="ltr">${c}</bdi> عند إتمام الطلب وتحصل خصم 10% على المنتجات في أول طلب. ما يشمل التوصيل، ويُستخدم مرة وحدة لكل عميل.${x?" وفيه منتجات قليلة مستثناة، ومكتوب هذا في صفحتها.":""}`,
  fq_track:"شلون أعرف إن طلبي بالطريق؟", fa_track:"نرسل لك تحديثات التوصيل عبر واتساب على الرقم اللي تكتبه عند الطلب.",
  fq_return:"أقدر أرجّع أو أبدّل؟", fa_return:"إي، خلال 14 يوم من التوصيل، إذا المنتج غير مستخدم وبتغليفه الأصلي ومعه كل قطعه. البن وأكياس القهوة المقطرة ما تنرجع بعد التوصيل، إلا إذا أرسلنا لك منتج غلط أو وصلك تالف. وإذا رجّعت شي لأنك غيّرت رايك، رسوم التوصيل ما تنرد.",
  fq_damaged:"وإذا وصلني الطلب تالف أو غلط؟", fa_damaged:"بلّغنا خلال 48 ساعة من التوصيل مع صورة. نستلمه منك مجانًا ونرسل لك بديل، أو نرجع لك المبلغ كامل مع التوصيل. ويشمل هذا القهوة بعد.",
  fq_which:"محتار شنو أشتري.", fa_which:"قول لنا شنو تشرب وكم المساحة عندك في المطبخ، وبنقولك بصراحة، حتى لو الأرخص.",
  fq_contact:"شلون أتواصل معاكم؟", fa_contact:p=>`واتساب <bdi dir="ltr" class="num">${p}</bdi>، أو إيميل <a href="mailto:info@kafeikw.com">info@kafeikw.com</a>.`,
  faq_returns_link:"اقرأ سياسة الإرجاع كاملة",
  bundle_in:"في هذا الطقم", bundle_sep:"إذا اشتريتها منفصلة", bundle_save:s=>`توفّر ${s}`, no_code:"أكواد الخصم ما تنطبق على هذا المنتج.", code_none:"أكواد الخصم ما تنطبق على المنتجات اللي في سلتك.", code_skip:n=>`ما ينطبق على ${n}.`, promo_t:"عرض الافتتاح: خصم 10% على أول طلب بالكود", promo_copied:c=>`تم نسخ الكود ${c}. الصقه عند إتمام الطلب.`, promo_copy:c=>`انسخ الكود ${c}`, wa_open:"راسلنا عبر واتساب", copy:"انسخ الرقم", copied:"تم نسخ الرقم", copy_fail:"حدّد الرقم لنسخه",
  shop_h:"المتجر", home:"الرئيسية",
  f_about:"كفي تعني: يكفي. وبالشدّة، كفّي، تعني راحة يدي: كوب يكفي تمامًا، تحمله في يدك.",
  f_shop:"المتجر", f_help:"المساعدة", f_imprint:"كفي، الكويت. الأسعار بالدينار الكويتي.", f_credits:"لقطات التحضير:",
  qty:"الكمية", dec:"أقل", inc:"أكثر", remove:"إزالة", close:"أغلق السلة",
  cart_h:"سلتك", empty:"لم نصبّ شيئًا بعد. كل ما لدينا في المتجر.",
  subtotal:"المجموع الفرعي", delivery:"التوصيل", code_l:"كود الخصم", code_apply:"تطبيق", code_remove:"إزالة", code_on:(c,d)=>`تم تطبيق ${c}: خصم ${d}`, code_line:c=>`الخصم (${c})`, code_need:"اكتب كود الخصم أولًا.", code_fail:"تعذّر التحقق من الكود. حاول مرة أخرى.", free:"مجاني", total:"الإجمالي", checkout:"إتمام الطلب", shop_all:"اعرض المنتجات الأربعة",
  co_h:"إتمام الطلب", co_contact:"بيانات التواصل", co_addr:"عنوان التوصيل", co_pay:"الدفع", co_empty:"فنجالك فارغ، فلا يوجد ما تطلبه بعد.",
  f_name:"الاسم الكامل", f_phone:"رقم الهاتف", f_phone_help:"نرسل تحديثات التوصيل عبر واتساب.", f_gov:"المحافظة", f_choose:"اختر المحافظة",
  f_area:"المنطقة", f_block:"القطعة", f_street:"الشارع", f_avenue:"الجادة (اختياري)", f_house:"المنزل أو المبنى", f_notes:"ملاحظات للسائق (اختياري)",
  pay_knet:"كي نت", pay_card:"بطاقة ائتمان أو خصم", pay_apple:"Apple Pay", pay_cod:"الدفع عند الاستلام",
  place:"أكّد الطلب", demo:"الدفع الإلكتروني غير مفعّل بعد. عند تأكيد الطلب يُرسل إلينا عبر واتساب.",
  e_name:"اكتب اسمك الكامل.", e_phone:"اكتب رقم هاتف كويتي من 8 أرقام، مثل 6690 8820.", e_gov:"اختر محافظتك.",
  e_area:"اكتب منطقتك، مثل السالمية.", e_block:"اكتب رقم القطعة.", e_street:"اكتب الشارع.", e_house:"اكتب رقم المنزل أو المبنى.",
  e_sum:n=>n===1?"صحّح حقلًا واحدًا لإتمام طلبك":`صحّح ${n} حقول لإتمام طلبك`,
  ok_h:id=>`الطلب ${id} جاهز للإرسال`, ok_p:"أرسله عبر واتساب ونؤكد لك موعد التوصيل.", ok_send:"أرسل الطلب عبر واتساب", ok_back:"العودة إلى المتجر",
  wa_order:"مرحبًا كفي، أرغب بطلب:", wa_hello:"مرحبًا كفي، هل يمكن إرسال أسعار اليوم؟", notfound:"لم نجد هذا المنتج."}
};
const GOVS=[["capital","Capital","العاصمة"],["hawalli","Hawalli","حولي"],["farwaniya","Farwaniya","الفروانية"],["mubarak","Mubarak Al-Kabeer","مبارك الكبير"],["ahmadi","Ahmadi","الأحمدي"],["jahra","Jahra","الجهراء"]];

/* ===== helpers ===== */
const store={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
let lang=store.get("kafei-lang",(navigator.language||"en").toLowerCase().startsWith("ar")?"ar":"en");
const cartSaved=store.get("kafei-cart2",[]);
const okLine=l=>{const p=byId[l.id]; if(!p||p.price==null||p.out) return false; const c=colorOf(p,l.color); return p.colors&&p.colors.length?!!(c&&!c.out):!l.color;};
let cart=cartSaved.filter(okLine);
let lastOrder=null, openId=P[0]?P[0].id:null, pendingFocus=false;
const reduce=matchMedia("(prefers-reduced-motion: reduce)");
const t=(k,...a)=>{const v=T[lang][k]??T.en[k];return typeof v==="function"?v(...a):v??k};
const L=o=>o==null?"":(typeof o==="string"?o:o[lang]??o.en);
const other=o=>lang==="ar"?o.en:o.ar;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
/* the delivery price in words, from CONFIG (which /api/settings updates with the owner's dashboard price) */
const delFree=()=>CONFIG.freeOver?(lang==="ar"?`، ومجاني من ${money(CONFIG.freeOver)}`:`, free from ${money(CONFIG.freeOver)}`):"";
const delWhere=()=>(CONFIG.fee?(lang==="ar"?`${money(CONFIG.fee)} لجميع مناطق الكويت`:`${money(CONFIG.fee)} anywhere in Kuwait`):(lang==="ar"?"مجاني لجميع مناطق الكويت":"Free anywhere in Kuwait"))+delFree();
const delLine=()=>(CONFIG.fee?(lang==="ar"?`التوصيل ${money(CONFIG.fee)} لجميع مناطق الكويت`:`Delivery ${money(CONFIG.fee)} anywhere in Kuwait`):(lang==="ar"?"توصيل مجاني لجميع مناطق الكويت":"Free delivery anywhere in Kuwait"))+delFree();
const money=f=>{const v=(f/1000).toFixed(3);return lang==="ar"?`${v} د.ك`:`KWD ${v}`};
const wa=text=>`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`;
const ICON={
  wa:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20l1.3-4A8 8 0 1 1 8.6 19z"/><path d="M9.2 8.6c.2 2.9 2.4 5.3 5.4 5.9l1-1.2-1.8-.9-.8.7a4.8 4.8 0 0 1-2.4-2.4l.7-.8-.9-1.8z"/></svg>`,
  truck:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="square" aria-hidden="true"><path d="M3 6h11v10H3zM14 9h4l3 3v4h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/></svg>`,
  tag:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="square" aria-hidden="true"><path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.4"/></svg>`,
  card:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="square" aria-hidden="true"><rect x="3" y="5.5" width="18" height="13"/><path d="M3 10h18M7 15h4"/></svg>`,
  close:`<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="square" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>`
};


/* ===== v3 copy ===== */
Object.assign(T.en,{restock_h:"New stock is on its way",restock_p:"We're filling the counter again. Message us and we'll tell you what's arriving and when.",restock_btn:"Ask what's coming",restock_wa:"Hello Kafei, what's arriving next?",brew_l:"Choose your brew",brew_filter:"Filter",brew_espresso:"Espresso",hero_cta:"See what's in stock",pour_p:"What we have on the counter today, poured for you one at a time.",meter:"Products in stock",
  deliv_h:"Same day in the Capital and Hawalli",deliv_sub:"Order before 2 pm.",back:"Back to",
  custom:"In the Gulf, you shake your finjan when you've had enough. That little shake is our name.",
  brand:"Not sure which one suits your counter? Ask us on WhatsApp before you buy.",
  nf_h:"Nothing poured here",nf_p:"This page doesn't exist. The shop is one tap away.",nf_btn:"Go to the shop",acct_signin:"Sign in",sending:"Sending code…",verifying:"Checking the code…",saving:"Saving…",e_link:"That sign-in didn't finish. Try again, or sign in with your email and password.",e_wait:n=>`We just sent you a code. Check your email (and spam folder), or wait ${n} seconds to ask for a new one.`,acct_mine:"Your account",acct_h_in:"Sign in to Kafei",acct_p_in:"We email you a sign-in code. No password needed, and checkout works without an account.",f_email:"Email",send_code:"Send code",code_sent:e=>`We sent a code to ${e}. Use the newest email: each new code replaces the last one.`,f_code:"Code from the email",sign_in:"Sign in",other_email:"Use another email",acct_h:"Your account",saved_h:"Saved details",saved_p:"Checkout fills these in for you.",save:"Save details",saved:"Details saved",orders_h:"Your orders",no_orders:"No orders yet. Orders you pay online appear here.",sign_out:"Sign out",e_email:"Enter an email address, for example name@gmail.com.",e_code:"That code didn't work. Use the code from the newest email, or request a new one.",e_send:"We couldn't send the code. Wait a minute and try again.",e_save:"Your details weren't saved. Check the phone number and try again.",save_addr:"Save these details to my account",st_pending:"Waiting for payment",st_paid:"Paid",st_failed:"Not paid",st_sent:"Sent on WhatsApp",demo_code:"Demo: no email is sent. Your code is",loading:"Loading",paying:"Opening the secure payment page",pay_fail:"The payment page could not open. Try again, or choose another payment method.",cod_instead:"Pay cash on delivery instead",demo_live:"KNET, card and Apple Pay open MyFatoorah's secure page.",checking:"Checking your payment",paid_h:id=>`Paid. Order ${id} is ours to deliver`,paid_p:"We have your payment. Send the order on WhatsApp so we can confirm the delivery time.",paid_send:"Send order on WhatsApp",unpaid_h:"Payment not completed",unpaid_p:"Nothing was charged, and your cart is still here. Try again, or choose another payment method.",back_co:"Back to checkout",check_fail:"We couldn't confirm the payment yet. Message us on WhatsApp with your order number and we'll check.",soon_line:"Not in stock yet:",wa_hello_soon:"Hello Kafei, I'm looking for something you don't list yet.",ask_wa_short:"WhatsApp"});
Object.assign(T.ar,{restock_h:"بضاعة جديدة في الطريق",restock_p:"نجهّز الرفوف من جديد. راسلنا ونخبرك بما سيصل ومتى.",restock_btn:"اسأل عن الجديد",restock_wa:"مرحبًا كفي، ما الذي سيصل قريبًا؟",brew_l:"اختر طريقة التحضير",brew_filter:"تقطير",brew_espresso:"إسبريسو",hero_cta:"شاهد المتوفر",pour_p:"ما لدينا اليوم، نصبّه لك واحدًا تلو الآخر.",meter:"المنتجات المتوفرة",
  deliv_h:"في نفس اليوم للعاصمة وحولي",deliv_sub:"اطلب قبل الساعة 2 ظهرًا.",back:"العودة إلى",
  custom:"في الخليج، تهزّ فنجالك حين تكتفي. ومن هذه الهزّة جاء اسمنا.",
  brand:"محتار أيها يناسب مطبخك؟ اسألنا عبر واتساب قبل الشراء.",
  nf_h:"لم نصبّ شيئًا هنا",nf_p:"هذه الصفحة غير موجودة. المتجر على بعد نقرة.",nf_btn:"اذهب إلى المتجر",acct_signin:"تسجيل الدخول",sending:"جارٍ إرسال الرمز…",verifying:"جارٍ التحقق من الرمز…",saving:"جارٍ الحفظ…",e_link:"لم يكتمل تسجيل الدخول. حاول مرة أخرى، أو ادخل ببريدك وكلمة المرور.",e_wait:n=>`أرسلنا لك رمزًا للتو. تحقق من بريدك (ومجلد الرسائل غير المرغوب فيها)، أو انتظر ${n} ثانية لطلب رمز جديد.`,acct_mine:"حسابك",acct_h_in:"سجّل الدخول إلى كفي",acct_p_in:"نرسل لك رمز دخول بالبريد. لا حاجة لكلمة مرور، ويمكنك الطلب دون حساب.",f_email:"البريد الإلكتروني",send_code:"أرسل الرمز",code_sent:e=>`أرسلنا رمزًا إلى ${e}. استخدم أحدث رسالة: كل رمز جديد يلغي الرمز السابق.`,f_code:"الرمز من البريد",sign_in:"دخول",other_email:"استخدم بريدًا آخر",acct_h:"حسابك",saved_h:"بياناتك المحفوظة",saved_p:"نملؤها لك عند إتمام الطلب.",save:"احفظ البيانات",saved:"تم حفظ البيانات",orders_h:"طلباتك",no_orders:"لا توجد طلبات بعد. تظهر هنا الطلبات المدفوعة إلكترونيًا.",sign_out:"تسجيل الخروج",e_email:"اكتب بريدًا إلكترونيًا، مثل name@gmail.com.",e_code:"لم يعمل هذا الرمز. استخدم الرمز من أحدث رسالة، أو اطلب رمزًا جديدًا.",e_send:"تعذّر إرسال الرمز. انتظر دقيقة وحاول مرة أخرى.",e_save:"لم تُحفظ بياناتك. تحقق من رقم الهاتف وحاول مرة أخرى.",save_addr:"احفظ هذه البيانات في حسابي",st_pending:"بانتظار الدفع",st_paid:"مدفوع",st_failed:"لم يُدفع",st_sent:"أُرسل عبر واتساب",demo_code:"تجربة: لا يُرسل بريد. رمزك هو",loading:"جارٍ التحميل",paying:"جارٍ فتح صفحة الدفع الآمنة",pay_fail:"تعذّر فتح صفحة الدفع. حاول مرة أخرى، أو اختر طريقة دفع أخرى.",cod_instead:"ادفع نقدًا عند الاستلام بدلًا من ذلك",demo_live:"الكي نت والبطاقة وApple Pay تفتح صفحة ماي فاتورة الآمنة.",checking:"نتحقق من الدفع",paid_h:id=>`تم الدفع. الطلب ${id} جاهز للتوصيل`,paid_p:"وصلنا الدفع. أرسل الطلب عبر واتساب لنؤكد لك موعد التوصيل.",paid_send:"أرسل الطلب عبر واتساب",unpaid_h:"لم يكتمل الدفع",unpaid_p:"لم يُخصم أي مبلغ، وسلتك كما هي. حاول مرة أخرى أو اختر طريقة دفع أخرى.",back_co:"العودة إلى إتمام الطلب",check_fail:"لم نتمكن من تأكيد الدفع بعد. راسلنا عبر واتساب برقم الطلب وسنتحقق.",soon_line:"غير متوفر بعد:",wa_hello_soon:"مرحبًا كفي، أبحث عن منتج غير معروض لديكم بعد.",ask_wa_short:"واتساب"});

/* ===== shared parts ===== */
const arName=o=>`<p class="ar2"><bdi lang="${lang==="ar"?"en":"ar"}" dir="${lang==="ar"?"ltr":"rtl"}">${esc(other(o))}</bdi></p>`;
const cName=(p,c)=>L(p.name)+(c?` (${L(c.name)})`:"");
function askLink(p,cls="btn",c=null,id=""){
  if(p.out) return `<a class="${cls}" ${id?`id="${id}"`:""} href="${wa(t("wa_back",cName(p,c)))}" target="_blank" rel="noopener">${cls==="btn"?ICON.wa:""}<span>${t("out_ask")}</span></a>`;
  if(p.price==null) return `<a class="${cls}" ${id?`id="${id}"`:""} href="${wa(t("wa_item",cName(p,c)))}" target="_blank" rel="noopener">${cls==="btn"?ICON.wa:""}<span>${t("ask_price")}</span></a>`;
  if(p.colors&&p.colors.length) return `<a class="${cls}" href="#p-${p.id}"><span>${t("view_colors")}</span></a><span class="price-note num">${money(p.price)}</span>`;
  return `<button class="${cls}" type="button" data-add="${p.id}"><span>${t("add")}, <span class="num">${money(p.price)}</span></span></button>`;
}
function photo(p,eager){ return `<img src="${p.img}" alt="${esc(L(p.name))}" ${p.fit==="contain"?'class="contain"':""} ${eager?'fetchpriority="high"':'loading="lazy"'} decoding="async" width="800" height="1000">`; }
const vessel=(p,eager,attrs="")=>`<div class="vessel" ${attrs}>${p?photo(p,eager):""}</div>`;
const inCat=(c,sb)=>P.filter(p=>p.cat===c.id&&(!sb||p.sub===sb));
const crumbs=items=>`<ol class="crumbs">${items.map(([h,l],i)=>i===items.length-1?`<li aria-current="page">${esc(l)}</li>`:`<li><a href="#${h}">${esc(l)}</a></li>`).join("")}</ol>`;
const WAVE=`<svg viewBox="0 0 240 28" preserveAspectRatio="none" aria-hidden="true"><path fill="currentColor" d="M0 14C20 6 40 6 60 14S100 22 120 14S160 6 180 14S220 22 240 14V28H0Z"/></svg>`;
const FINJAN=(cls="")=>`<svg class="${cls}" viewBox="0 0 100 100" aria-hidden="true"><defs><clipPath id="fj-${cls||"x"}"><path d="M22 16H78C77 38 71 60 61 69Q58 72 54 72H46Q42 72 39 69C29 60 23 38 22 16Z"/></clipPath></defs><g transform="translate(0 4) rotate(-9 50 72)"><g clip-path="url(#fj-${cls||"x"})"><rect class="fj-level" x="0" y="${cls==="finjan"?40:76}" width="100" height="100" fill="#B9824B"/></g><path d="M22 16H78C77 38 71 60 61 69Q58 72 54 72H46Q42 72 39 69C29 60 23 38 22 16Z" fill="none" stroke="currentColor" stroke-width="6" stroke-linejoin="round"/></g><path d="M11.5 58.5C12.5 82 37 95 60 90C76.5 86.4 87.5 73 92.5 53.5Q93.4 50.2 91.2 52.4C84.4 68.6 74.4 78.2 60.2 81.2C41.6 85 24.2 78.2 20.6 61.6Q19.8 56.4 15.4 56.2Q11.4 56.2 11.5 58.5Z" fill="currentColor"/></svg>`;
function soonLine(){ const e=CATS.filter(c=>!inCat(c).length); return e.length?`<p class="soonline"><span>${t("soon_line")}</span> ${e.map(c=>`<a href="#shop-${c.id}">${esc(L(c.name))}</a>`).join(lang==="ar"?"، ":", ")}. <a class="textlink" href="${wa(t("wa_hello_soon"))}" target="_blank" rel="noopener">${t("ask_wa")}</a></p>`:""; }
function catList(skip,stockedOnly){
  return `<ul class="catlist">${CATS.filter(c=>c.id!==skip&&(!stockedOnly||inCat(c).length)).map(c=>{const n=inCat(c).length;
    return `<li><a href="#shop-${c.id}"><b>${esc(L(c.name))}</b><span class="ar2" lang="${lang==="ar"?"en":"ar"}">${esc(other(c.name))}</span><span class="ct${n?" has":""}">${n?t("n_products",n):t("n_none")}</span></a></li>`}).join("")}</ul>`;
}

/* ===== views ===== */
function viewHome(){
  const cups=P.map((p,i)=>`<li class="cup${i===0?" on":""}" data-i="${i}">
      <div class="vessel">${photo(p,i===0)}<div class="surface" aria-hidden="true">${WAVE}</div></div>
      <div class="cup-copy"><h3><a href="#p-${p.id}">${esc(L(p.name))}</a></h3>${arName(p.name)}<p class="kind">${esc(L(p.kind))}</p><p class="what">${esc(L(p.what))}</p>
      <p class="acts">${askLink(p)}${p.colors&&p.colors.length&&p.price!=null?"":`<a class="textlink" href="#p-${p.id}">${t("details")}</a>`}</p></div></li>`).join("");
  const meter=P.length<2?"":`<div class="meter">${FINJAN("meter-cup")}<ol aria-label="${t("meter")}">${P.map((p,i)=>`<li><button type="button" data-pour="${i}" ${i===0?'aria-current="true"':""}><span class="dot" aria-hidden="true"></span><span class="nm">${esc(L(p.name))}</span><span class="sr">${esc(L(p.name))}</span></button></li>`).join("")}</ol></div>`;
  return `<section class="hero" aria-labelledby="heroH"><img class="poster" ${brew==="espresso"?'src="img/hero-espresso.jpg"':'src="img/hero-1280.webp" srcset="img/hero-760.webp 760w, img/hero-1280.webp 1280w"'} sizes="100vw" alt="" fetchpriority="high" width="1280" height="720"><video muted loop playsinline preload="none" aria-hidden="true" data-src="img/hero-pourover.mp4"></video><video class="alt" muted loop playsinline preload="none" aria-hidden="true" data-src="img/hero-espresso.mp4"></video>
    <div class="wrap hero-in"><div class="hero-copy"><h1 id="heroH" aria-label="Kafei, كفي"><span class="w" aria-hidden="true">${[..."Kafei"].map(c=>`<span class="ch">${c}</span>`).join("")}</span><span class="ar" lang="ar" aria-hidden="true"><span>كفي</span></span></h1>
    <p class="lead" data-intro>${t("custom")}</p><a class="btn" href="#stock" data-intro><span>${t("hero_cta")}</span></a></div></div>${brewSwitch()}</section>
  ${P.length?`<section class="pour sec" id="stock" style="--n:${P.length}" aria-labelledby="stockH"><div class="stage wrap">
    <div class="pour-head"><h2 id="stockH">${t("stock_h")}</h2><p>${t("pour_p")}</p></div>
    <ol class="serve">${cups}</ol>${meter}</div></section>`:`<section class="sec restock" id="stock" aria-labelledby="stockH"><div class="wrap">
    <h2 id="stockH">${t("restock_h")}</h2><p>${t("restock_p")}</p><a class="btn" href="${wa(t("restock_wa"))}" target="_blank" rel="noopener">${ICON.wa}<span>${t("restock_btn")}</span></a></div></section>`}
  ${catRail()}${brandRail()}
  <section class="strip" aria-labelledby="delH"><div class="wrap"><h2 id="delH" class="sr">${t("nav_delivery")}</h2>
    <ul><li>${ICON.truck}<span><b>${t("deliv_h")}</b> ${t("deliv_sub")}</span></li><li>${ICON.tag}<span>${t("d2")}</span></li><li>${ICON.card}<span>${t("d3")}</span></li></ul>
    <a class="textlink" href="#delivery">${t("deliv_more")}</a></div></section>`;
}
/* product lists: the visitor picks a grid of cards or rows; the choice is remembered on this browser */
const VIEW_GRID='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="4" y="4" width="6.5" height="6.5" rx="1.2"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.2"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.2"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.2"/></svg>';
const VIEW_ROWS='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><rect x="4" y="4.5" width="5" height="5" rx="1"/><rect x="4" y="14.5" width="5" height="5" rx="1"/><path d="M12 6h8M12 8.5h5M12 16h8M12 18.5h5"/></svg>';
const listView=()=>store.get("kafei-view","rows")==="grid"?"grid":"rows";
function plist(items){
  const v=listView();
  return `<div class="view-bar" role="group" aria-label="${t("view_h")}"><button type="button" class="view-btn" data-view="grid" aria-pressed="${v==="grid"}" aria-label="${t("view_grid")}" title="${t("view_grid")}">${VIEW_GRID}</button><button type="button" class="view-btn" data-view="rows" aria-pressed="${v==="rows"}" aria-label="${t("view_rows")}" title="${t("view_rows")}">${VIEW_ROWS}</button></div>
  <ul class="plist${v==="grid"?" grid":""}">${items.map(prow).join("")}</ul>`;
}
document.addEventListener("click",e=>{
  const b=e.target.closest("[data-view]"); if(!b) return;
  const v=b.dataset.view; store.set("kafei-view",v);
  $$(".plist").forEach(l=>l.classList.toggle("grid",v==="grid"));
  $$("[data-view]").forEach(x=>x.setAttribute("aria-pressed",String(x.dataset.view===v)));
});
function prow(p){
  return `<li class="prow">${vessel(p)}<div><h2><a href="#p-${p.id}">${esc(L(p.name))}</a></h2>${arName(p.name)}<p class="kind">${esc(L(p.kind))}</p></div><div class="acts-r">${askLink(p,"textlink")}</div></li>`;
}
function viewShop(){
  return `<div class="wrap page-head">${crumbs([["home",t("home")],["shop",t("shop_h")]])}<h1 data-rise>${t("shop_h")}</h1><p class="lead">${t("shop_lead")}</p>
    <nav class="chips" aria-label="${t("cats_label")}"><a href="#shop" aria-current="page">${t("all")}</a>${CATS.filter(c=>inCat(c).length).map(c=>`<a href="#shop-${c.id}">${esc(L(c.name))}</a>`).join("")}</nav></div>
  <div class="wrap">${plist(P)}</div>`;
}
function viewCategory(c,sb){
  const s=sb&&c.subs?c.subs.find(x=>x.id===sb):null, list=inCat(c,s&&s.id), nm=s?s.name:c.name;
  const chips=c.subs?`<nav class="chips" aria-label="${esc(L(c.name))}"><a href="#shop-${c.id}" ${s?"":'aria-current="page"'}>${t("all")}</a>${c.subs.map(x=>`<a href="#shop-${c.id}-${x.id}" ${s&&s.id===x.id?'aria-current="page"':""}>${esc(L(x.name))}</a>`).join("")}</nav>`:"";
  const tr=[["home",t("home")],["shop",t("shop_h")],["shop-"+c.id,L(c.name)]]; if(s) tr.push(["",L(s.name)]);
  const body=list.length?plist(list)
    :`<div class="soon">${vessel(null)}<div><h2>${t("soon_h")}</h2><p>${esc(t("soon_p",L(nm)))}</p><a class="textlink" href="${wa(t("soon_wa",L(nm)))}" target="_blank" rel="noopener">${t("ask_wa")}</a></div></div>`;
  return `<div class="wrap page-head">${crumbs(tr)}<h1 data-rise>${esc(L(nm))}</h1>${arName(nm)}${chips}</div>
  <div class="wrap">${body}</div>
  <section class="sec wrap" aria-labelledby="otherH"><div class="cats-head"><h2 id="otherH" data-rise>${t("other_cats")}</h2></div>${catList(c.id)}</section>`;
}
function swatches(p,sel){
  if(!p.colors||!p.colors.length) return "";
  return `<fieldset class="swatches"><legend>${t("color_h")}: <b id="swName">${sel?esc(L(sel.name)):t("sold_out")}</b></legend><div class="sw-row">${p.colors.map(c=>`<label class="sw${c.out?" out":""}" title="${esc(L(c.name))}${c.out?", "+t("sold_out"):""}"><input type="radio" name="pcolor" value="${esc(c.id)}" ${c===sel?"checked":""} ${c.out?"disabled":""}><span class="dot" style="--c:${esc(c.hex||"#ccc")};--t:${esc(c.trim||c.hex||"#ccc")}" aria-hidden="true"></span><span class="sr">${esc(L(c.name))}${c.out?", "+t("sold_out"):""}</span></label>`).join("")}</div></fieldset>`;
}
/* two close views of the chosen colour, on their own black studio background */
function detailTiles(p,sel){
  const d=sel&&sel.details; if(!d||d.length<2) return "";
  return `<ul class="details" aria-label="${t("details_h")}">${["d_close","d_side"].map((k,i)=>`<li><img src="${d[i]}" alt="${esc(cName(p,sel))}, ${t(k)}" loading="lazy" decoding="async" width="880" height="1100" data-detail="${i}"></li>`).join("")}</ul>`;
}
function viewProduct(p){
  const c=catById[p.cat], hasC=!!(p.colors&&p.colors.length), sel=firstColor(p), allOut=(hasC&&!sel)||!!p.out;
  const shown=sel?{...p,img:sel.img||p.img,name:{en:`${p.name.en} (${sel.name.en})`,ar:`${p.name.ar} (${sel.name.ar})`}}:p;
  const facts=p.facts?`<dl class="facts">${p.facts.map(f=>`<dt>${lang==="ar"?f[1]:f[0]}</dt><dd>${lang==="ar"?f[3]:f[2]}</dd>`).join("")}</dl>`:"";
  const acts=p.price==null||allOut?`<div class="acts sticky">${askLink(allOut?{...p,out:true}:{...p,price:null},"btn",sel,"pdpAsk")}</div>`
    :`<div class="acts sticky"><div class="stepper" role="group" aria-label="${t("qty")}"><button type="button" data-pq="-1" aria-label="${t("dec")}">−</button><output id="pq">1</output><button type="button" data-pq="1" aria-label="${t("inc")}">+</button></div><button class="btn" type="button" id="pdpAdd" data-pid="${p.id}"><span>${t("add")}</span></button></div>`;
  return `<div class="wrap page-head slim">${crumbs([["home",t("home")],["shop-"+c.id,L(c.name)],["",L(p.name)]])}</div>
  <div class="wrap pdp"><div class="stage-col">${vessel(shown,true,'data-pourin')}${detailTiles(p,sel)}</div>
    <div class="copy"><h1>${esc(L(p.name))}</h1>${arName(p.name)}<p class="kind">${esc(L(p.kind))}</p><p class="what">${esc(L(p.what))}</p>
    ${swatches(p,sel)}${allOut?`<p class="desc">${t(hasC?"all_sold":"one_sold")}</p>`:p.price==null?`<p class="desc">${t("price_soon")}</p>`:`<p class="price num">${money(p.price)}</p>`}${acts}${bundleBox(p)}${p.noCode&&CONFIG.promo?`<p class="desc nocode">${t("no_code")}</p>`:""}<p class="desc">${esc(L(p.desc))}</p>${facts}<p><a class="textlink" href="#shop-${c.id}">${t("back")} ${esc(L(c.name))}</a></p></div></div>`;
}
/* a bundle's page: the bags inside, and what they'd cost one by one */
function bundleBox(p){ const b=p.bundle; if(!b||!b.items) return "";
  const save=b.separate!=null&&p.price!=null&&b.separate>p.price?b.separate-p.price:0;
  return `<div class="bundle"><h2>${t("bundle_in")}</h2><ul>${b.items.map(x=>`<li>${x.img?`<img src="${esc(x.img)}" alt="" width="56" height="56" loading="lazy">`:`<span class="ph" aria-hidden="true"></span>`}<span>${x.qty>1?`${x.qty} × `:""}${byId[x.id]?`<a href="#p-${esc(x.id)}">${esc(L(x.name))}</a>`:esc(L(x.name))}</span></li>`).join("")}</ul>
  ${save?`<p class="bundle-save"><span>${t("bundle_sep")} <s class="num">${money(b.separate)}</s></span> <b>${t("bundle_save",money(save))}</b></p>`:""}</div>`; }
function viewDelivery(){
  return `<div class="wrap page-head">${crumbs([["home",t("home")],["",t("deliv_page_h")]])}<h1 data-rise>${t("deliv_page_h")}</h1><p class="lead">${t("deliv_big")}</p></div>
  <div class="wrap"><dl class="dl">${[["fx_same","fx_same_v"],["fx_fee","fx_fee_v"],["fx_pay","fx_pay_v"]].map(([a,b])=>`<div><dt>${t(a)}</dt><dd>${t(b)}</dd></div>`).join("")}</dl></div>
  <section class="sec wrap split" aria-labelledby="howH"><h2 id="howH" data-rise>${t("how_h")}</h2><ol class="steps"><li>${t("st1")}</li><li>${t("st2")}</li><li>${t("st3")}</li></ol></section>
  <section class="wrap split" aria-labelledby="farH"><h2 id="farH" data-rise>${t("far_h")}</h2><div><p>${t("far_p")}</p><p style="margin-top:24px"><a class="btn" href="${wa(t("far_wa"))}" target="_blank" rel="noopener">${ICON.wa}<span>${t("wa_open")}</span></a></p></div></section>`;
}
/* questions people ask before buying: facts only, from the delivery settings, payment choice and returns policy */
function viewFaq(){
  const qa=[
    ["fq_del",()=>t("fa_del",delLine())],["fq_pay",()=>t("fa_pay")],
    ...(CONFIG.promo?[["fq_code",()=>t("fa_code",CONFIG.promo,P.some(p=>p.noCode))]]:[]),
    ["fq_track",()=>t("fa_track")],["fq_return",()=>t("fa_return")],["fq_damaged",()=>t("fa_damaged")],
    ["fq_which",()=>t("fa_which")],["fq_contact",()=>t("fa_contact",CONFIG.phoneDisplay)]];
  return `<div class="wrap page-head">${crumbs([["home",t("home")],["",t("faq_h")]])}<h1 data-rise>${t("faq_h")}</h1><p class="lead">${t("faq_lead")}</p></div>
  <div class="wrap faq">${qa.map(([q,a],i)=>`<details${i===0?" open":""}><summary>${t(q)}</summary><p>${a()}</p></details>`).join("")}
  <p class="faq-more"><a class="textlink" href="/returns">${t("faq_returns_link")}</a></p>
  <p style="margin-top:24px"><a class="btn" href="${wa(t("wa_hello"))}" target="_blank" rel="noopener">${ICON.wa}<span>${t("wa_open")}</span></a></p></div>`;
}
function viewAbout(){
  return `<div class="wrap page-head">${crumbs([["home",t("home")],["",t("about_h")]])}<h1 data-rise>${t("about_h")}</h1><p class="lead">${t("about_lead")}</p></div>
  <section class="wrap split" aria-labelledby="nameH"><div><h2 id="nameH" data-rise>${t("name_h")}</h2><p class="big-ar" lang="ar">كفي</p></div><div style="padding-top:12px"><p>${t("name_p1")}</p><p>${t("name_p2")}</p></div></section>
  <section class="sec wrap split" aria-labelledby="carryH"><div><h2 id="carryH" data-rise>${t("carry_h")}</h2><p style="margin-top:16px;color:var(--muted)">${t("carry_p")}</p></div>
    <ul class="brands">${P.map(p=>`<li><a href="#p-${p.id}"><b>${esc(L(p.name))}</b><span>${esc(L(p.kind))}</span></a></li>`).join("")}</ul></section>
  <section class="wrap split" aria-labelledby="askH"><h2 id="askH" data-rise>${t("ask_h")}</h2><div><p>${t("ask_p")}</p><p style="margin-top:24px"><a class="btn" href="${wa(t("wa_hello"))}" target="_blank" rel="noopener">${ICON.wa}<span>${t("wa_open")}</span></a></p></div></section>`;
}
/* ===== addresses: every page has a real one (/shop, /shop/grinders/manual, /p/sias-milky-cat, /account).
   Inside the code a page is still named by a short key ("shop", "shop-grinders-manual", "p-sias-milky-cat"); these turn one into the other.
   Old links with #keys (kafeikw.com/#shop) are moved to the real address on arrival. */
const ROUTE_KEY=/^(home|shop|shop-[a-z0-9-]+|p-[a-z0-9-]+|brand-[a-z0-9-]+|delivery|about|faq|checkout|order|paid|account)$/;
function keyToPath(k){
  if(!k||k==="home") return "/";
  if(k.startsWith("shop-")){ const rest=k.slice(5), c=CATS.find(x=>rest===x.id||rest.startsWith(x.id+"-")); return "/shop/"+(c?c.id+(rest.length>c.id.length?"/"+rest.slice(c.id.length+1):""):rest); }
  if(k.startsWith("p-")) return "/p/"+k.slice(2);
  if(k.startsWith("brand-")) return "/brand/"+k.slice(6);
  return "/"+k;
}
function pathToKey(p){
  let s; try{ s=p.split("/").filter(Boolean).map(decodeURIComponent); }catch(e){ return "?"; }
  if(!s.length) return "home";
  if(s[0]==="shop") return s.length>1?"shop-"+s.slice(1).join("-"):"shop";
  if((s[0]==="p"||s[0]==="brand")&&s.length===2) return s[0]+"-"+s[1];
  return s.length===1?s[0]:"?";
}
const curKey=()=>pathToKey(location.pathname);
(function(){ const h=location.hash.slice(1); if(location.pathname==="/"&&ROUTE_KEY.test(h)&&h!=="home") history.replaceState(null,"",keyToPath(h)); })();
function go(k,replace){ const u=keyToPath(k); if(replace) history.replaceState(null,"",u); else history.pushState(null,"",u); closeDrawer(); render(); }
/* every #key link becomes its real address as soon as it is drawn, so it can be opened in a new tab, shared and found by search engines */
function realLinks(n){ if(!n||n.nodeType!==1) return; const list=n.matches('a[href^="#"]')?[n]:[]; list.push(...n.querySelectorAll('a[href^="#"]'));
  for(const a of list){ const k=a.getAttribute("href").slice(1); if(ROUTE_KEY.test(k)) a.setAttribute("href",keyToPath(k)); } }
new MutationObserver(ms=>{ for(const m of ms) m.addedNodes.forEach(realLinks); }).observe(document.documentElement,{childList:true,subtree:true});
realLinks(document.body);
/* clicks on the shop's own pages switch in place; #anchors scroll within the page */
document.addEventListener("click",e=>{
  if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey) return;
  const a=e.target.closest("a[href]"); if(!a||a.target||a.hasAttribute("download")) return;
  const raw=a.getAttribute("href");
  if(raw.startsWith("#")){ const k=raw.slice(1); if(ROUTE_KEY.test(k)){ e.preventDefault(); go(k); return; }
    const el=k&&document.getElementById(k); if(!el) return; e.preventDefault(); scrollToY(el.getBoundingClientRect().top+scrollY-(k==="main"?0:8),false); if(k==="main") el.focus({preventScroll:true}); return; }
  let u; try{ u=new URL(a.href); }catch(err){ return; }
  if(u.origin!==location.origin) return;
  const k=pathToKey(u.pathname); if(!ROUTE_KEY.test(k)) return;
  e.preventDefault();
  if(u.pathname===location.pathname&&u.hash){ const el=document.getElementById(u.hash.slice(1)); if(el) scrollToY(el.getBoundingClientRect().top+scrollY-8,false); return; }
  history.pushState(null,"",u.pathname+u.search+u.hash); closeDrawer(); render();
},true);
addEventListener("popstate",()=>{ closeDrawer(); render(); });
/* sign-in links in emails come back as kafeikw.com/#access_token=...&refresh_token=... (or #error_description=... when expired).
   Keep the tokens for Supabase, take them out of the address bar, and show the account page. */
let authReturn=null;
(function(){ const h=location.hash.slice(1); if(!/(^|&)(access_token|error_description|error_code)=/.test(h)) return;
  authReturn=Object.fromEntries(new URLSearchParams(h)); history.replaceState(null,"","/account"+location.search); })();
/* return from MyFatoorah: confirm with the server, never with the redirect alone */
let payReturn=null;
(function(){ const q=new URLSearchParams(location.search.slice(1).replace(/\?/g,"&")); if(!q.get("pay")) return;
  payReturn={kind:q.get("pay"),order:q.get("order")||"",track:q.get("paymentId")||q.get("paymentid")||q.get("PaymentId")||"",state:"checking"};
  history.replaceState(null,"","/paid"); })();
function viewPaid(){
  const p=payReturn, pend=store.get("kafei-pending",null);
  if(!p) return view404();
  if(p.state==="checking"){
    if(!(p.kind==="return"&&p.track&&CONFIG.payments)){ p.state=p.kind==="return"?"unknown":"unpaid"; }
    else { fetch(CONFIG.payments.status+"?payment_id="+encodeURIComponent(p.track)).then(r=>r.json()).then(d=>{ p.state=d.paid?"paid":(d.final===false?"unknown":"unpaid"); p.method=d.method; },()=>{ p.state="unknown"; }).then(()=>{ if(curKey()==="paid") swap(); });
      return `<div class="wrap page-head"><h1>${t("checking")}</h1></div>`; }
  }
  if(p.state==="paid"){
    if(cart.length){ cart=[]; saveCart(); }
    const text=(pend&&pend.wa?pend.wa+"\n":"")+`${lang==="ar"?"مدفوع":"Paid"}: ${p.method||"MyFatoorah"}, ${lang==="ar"?"رقم الدفع":"payment"} ${p.track}`;
    if(pend&&pend.id) track("purchase",{value:pend.total,id:pend.id,items:pend.items||[]});
    store.set("kafei-pending",null);
    return `<div class="wrap page-head"><h1>${esc(t("paid_h",p.order||(pend&&pend.id)||""))}</h1><p class="lead">${t("paid_p")}</p><p style="display:flex;flex-wrap:wrap;gap:10px;margin-top:28px"><a class="btn" href="${wa(text)}" target="_blank" rel="noopener">${ICON.wa}<span>${t("paid_send")}</span></a><a class="btn ghost" href="#shop"><span>${t("ok_back")}</span></a></p></div>`;
  }
  if(p.state==="unknown") return `<div class="wrap page-head"><h1>${t("checking")}</h1><p class="lead">${t("check_fail")}</p><p style="display:flex;flex-wrap:wrap;gap:10px;margin-top:28px"><a class="btn" href="${wa((p.order||"")+" "+p.track)}" target="_blank" rel="noopener">${ICON.wa}<span>${t("wa_open")}</span></a></p></div>`;
  return `<div class="wrap page-head"><h1>${t("unpaid_h")}</h1><p class="lead">${t("unpaid_p")}</p><p style="display:flex;flex-wrap:wrap;gap:10px;margin-top:28px"><a class="btn" href="#checkout"><span>${t("back_co")}</span></a><a class="btn ghost" href="#shop"><span>${t("ok_back")}</span></a></p></div>`;
}
/* ===== customer accounts (Supabase): email code sign-in, saved details, order history ===== */
let sb=null, sbUser=null, sbProfile=null, sbReady=null, acctStep="signin", acctEmail="", acctMsg="";
const accountsDemo=()=>!!(CONFIG.accounts&&CONFIG.accounts.demo);
const accountsOn=()=>!!(CONFIG.accounts&&(accountsDemo()||(/^https?:$/.test(location.protocol)&&!/claude|anthropic/i.test(location.hostname))));
/* demo stand-in for Supabase: same calls, kept in this browser. Used only when CONFIG.accounts.demo is true. */
let demoCode="";
function demoClient(){
  const K="kafei-demo-accounts", load=()=>store.get(K,{users:{},session:null,profiles:{},orders:[]}), save=d=>store.set(K,d), subs=[];
  const q=table=>{ let filt=null; const o={select(){return o},eq(c,val){filt=[c,val];return o},order(){return o},
    limit(){ const d=load(); const uid=d.session&&d.session.user.id; return Promise.resolve({data:table==="orders"&&uid?d.orders.filter(x=>x.user_id===uid).sort((a,b)=>b.created_at.localeCompare(a.created_at)):[]}); },
    maybeSingle(){ const d=load(); return Promise.resolve({data:filt?d.profiles[filt[1]]||null:null}); },
    upsert(row){ const d=load(); d.profiles[row.id]=row; save(d); return Promise.resolve({error:null}); } }; return o; };
  return {auth:{
    getSession:async()=>({data:{session:load().session}}),
    onAuthStateChange:f=>subs.push(f),
    signInWithOtp:async({email})=>{ demoCode=String(Math.floor(100000+Math.random()*900000)); const d=load(); d.pending={email:email.toLowerCase(),code:demoCode,at:Date.now()}; save(d); return {error:null}; },
    verifyOtp:async({email,token})=>{ const d=load(); const p=d.pending;
      if(!p||p.email!==email.toLowerCase()||p.code!==token||Date.now()-p.at>3600e3) return {data:{},error:{message:"invalid"}};
      const id=d.users[p.email]||(d.users[p.email]="demo-"+Math.random().toString(36).slice(2,10));
      d.session={user:{id,email:p.email},access_token:null}; delete d.pending; save(d); subs.forEach(f=>f("SIGNED_IN",d.session)); return {data:{session:d.session},error:null}; },
    signOut:async()=>{ const d=load(); d.session=null; save(d); subs.forEach(f=>f("SIGNED_OUT",null)); return {error:null}; }},
    from:q, _record(order){ const d=load(); d.orders.push(order); save(d); }};
}
function demoRecordOrder(o){ if(accountsDemo()&&sb&&sb._record&&sbUser) sb._record({...o,user_id:sbUser.id,created_at:new Date().toISOString()}); }
function sbLoad(){
  if(!accountsOn()) return Promise.resolve(null);
  if(sbReady) return sbReady;
  if(accountsDemo()&&!window.supabase) window.supabase={createClient:demoClient};
  sbReady=new Promise((ok,fail)=>{ if(window.supabase) return ok(); const s=document.createElement("script"); s.src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.js"; s.onload=ok; s.onerror=fail; document.head.appendChild(s); })
    .then(async()=>{ sb=window.supabase.createClient(CONFIG.accounts.url,CONFIG.accounts.anonKey,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:false}});
      if(authReturn){ const a=authReturn; authReturn=null;
        if(a.access_token&&a.refresh_token){ const {error}=await sb.auth.setSession({access_token:a.access_token,refresh_token:a.refresh_token}); if(error) setTimeout(()=>toast(t("e_link")),400); }
        else setTimeout(()=>toast(t("e_link")),400); }
      const {data}=await sb.auth.getSession(); sbUser=data&&data.session?data.session.user:null; if(sbUser) await loadProfile();
      sb.auth.onAuthStateChange((_e,s)=>{ const was=!!sbUser; sbUser=s?s.user:null; if(!sbUser) sbProfile=null; updateAcct(); if(was!==!!sbUser&&curKey()==="account") renderAccount(); });
      updateAcct(); return sb; })
    .catch(e=>{ console.warn("accounts unavailable",e); sbReady=null; return null; });
  return sbReady;
}
async function sbToken(){ if(!sb) return null; try{ const {data}=await sb.auth.getSession(); return data&&data.session?data.session.access_token:null; }catch(e){ return null; } }
async function loadProfile(){ try{ const {data}=await sb.from("profiles").select("*").eq("id",sbUser.id).maybeSingle(); sbProfile=data||null; }catch(e){ sbProfile=null; } }
async function saveProfile(p,quiet){ if(!sb||!sbUser) return false;
  const row={id:sbUser.id,updated_at:new Date().toISOString()}; for(const k of ["name","phone","gov","area","block","street","avenue","house","notes"]) row[k]=(p[k]||"").trim()||null;
  if(p.username!==undefined) row.username=(p.username||"").trim()||null;
  const {error}=await sb.from("profiles").upsert(row); if(!error){ sbProfile={...(sbProfile||{}),...row}; if(!quiet) toast(t("saved")); return true; } if(!quiet) toast(error.code==="23505"?t("e_user_taken"):t("e_save")); return false; }
function updateAcct(){ const b=$("#acctBtn"); if(!b) return; b.hidden=!accountsOn(); b.classList.toggle("in",!!sbUser); b.setAttribute("aria-label",sbUser?t("acct_mine"):t("acct_signin")); if(curKey()==="account") b.setAttribute("aria-current","page"); else b.removeAttribute("aria-current"); }
function viewAccount(){
  if(!accountsOn()) return view404();
  setTimeout(renderAccount,0);
  // nobody signed in on this browser: draw the sign-in form at once instead of waiting for the sign-in service to load
  let saved=false; try{ saved=Object.keys(localStorage).some(k=>/^sb-.*-auth-token$/.test(k)); }catch(e){}
  if(!sbUser&&!saved&&!acctMsg){ if(googleOn===null) googleOn=store.get("kafei-google",true);
    return `<div id="acctView" data-fast="${acctStep}|${googleOn}">${authCard(crumbs([["home",t("home")],["",t("acct_signin")]]),"")}</div>`; }
  return `<div id="acctView"><div class="wrap page-head">${crumbs([["home",t("home")],["",t("acct_mine")]])}<h1>${t("loading")}</h1></div></div>`;
}
async function renderAccount(){ await renderAccountInner(); gsiMount(); startLoop($("#acctView .acct-art video")); const h1=$("#acctView h1"); if(h1&&curKey()==="account") document.title=`${h1.textContent.trim()} · ${lang==="ar"?"كفي Kafei":"Kafei كفي"}`; }
async function renderAccountInner(){
  await sbLoad(); const box=$("#acctView"); if(!box) return;
  const head=crumbs([["home",t("home")],["",sbUser?t("acct_h"):t("acct_signin")]]);
  const err=acctMsg?`<div class="err-summary" role="alert"><h2>${esc(acctMsg)}</h2></div>`:""; acctMsg="";
  if(!sb){ box.innerHTML=`<div class="wrap page-head">${head}<h1>${t("acct_signin")}</h1><p class="lead">${t("e_send")}</p></div>`; return; }
  if(!sbUser){ const fast=box.dataset.fast; delete box.dataset.fast; const was=googleOn; googleOn=null; await checkGoogle(); if($("#acctView")!==box) return;
    if(fast&&fast===`${acctStep}|${was}`&&was===googleOn&&!err) return; // the form drawn at once is already right: keep what the visitor has typed
    box.innerHTML=authCard(head,err); const f=box.querySelector("form input"); if(f&&acctStep!=="signin") f.focus(); return; }
  let orders=[]; try{ const {data}=await sb.from("orders").select("id,created_at,status,method,total_fils,items").order("created_at",{ascending:false}).limit(20); orders=data||[]; }catch(e){}
  const p=sbProfile||{}, val=k=>esc(p[k]||"");
  const df=new Intl.DateTimeFormat(lang==="ar"?"ar-KW":"en-GB",{day:"numeric",month:"short",year:"numeric"});
  box.innerHTML=`<div class="wrap page-head">${head}<h1>${t("acct_h")}</h1><p class="lead" dir="ltr" style="text-align:start">${p.username?`<b>@${esc(p.username)}</b><br>`:""}${esc(sbUser.email||"")}</p></div>
  <div class="wrap acct-grid">
    <form id="acctProfile" novalidate><h2>${t("saved_h")}</h2><p class="muted" style="margin:-6px 0 18px">${t("saved_p")}</p>${err}
      <div class="fgrid">
        <div class="f full"><label for="puser">${t("f_user")}</label><input id="puser" autocomplete="username" autocapitalize="none" spellcheck="false" maxlength="20" dir="ltr" value="${val("username")}"><p class="help">${t("f_user_h")}</p></div>
        <div class="f full"><label for="pname">${t("f_name")}</label><input id="pname" autocomplete="name" value="${val("name")}"></div>
        <div class="f full"><label for="pphone">${t("f_phone")}</label><div class="tel"><span>+965</span><input id="pphone" type="tel" inputmode="tel" maxlength="9" value="${val("phone")}"></div></div>
        <div class="f"><label for="pgov">${t("f_gov")}</label><select id="pgov"><option value="">${t("f_choose")}</option>${GOVS.map(g=>`<option value="${g[0]}" ${p.gov===g[0]?"selected":""}>${lang==="ar"?g[2]:g[1]}</option>`).join("")}</select></div>
        <div class="f"><label for="parea">${t("f_area")}</label><input id="parea" value="${val("area")}"></div>
        <div class="f"><label for="pblock">${t("f_block")}</label><input id="pblock" inputmode="numeric" value="${val("block")}"></div>
        <div class="f"><label for="pstreet">${t("f_street")}</label><input id="pstreet" value="${val("street")}"></div>
        <div class="f"><label for="pavenue">${t("f_avenue")}</label><input id="pavenue" value="${val("avenue")}"></div>
        <div class="f"><label for="phouse">${t("f_house")}</label><input id="phouse" value="${val("house")}"></div>
      </div>
      <p style="display:flex;flex-wrap:wrap;gap:12px;align-items:center;margin-top:20px"><button class="btn" type="submit"><span>${t("save")}</span></button><button class="btn ghost" type="button" id="acctOut"><span>${t("sign_out")}</span></button></p>
    </form>
    <section aria-labelledby="ordH"><h2 id="ordH">${t("orders_h")}</h2>${orders.length?`<ol class="olist">${orders.map(o=>`<li><b class="num">${esc(o.id)}</b><span class="st ${esc(o.status)}">${t("st_"+o.status)}</span><span class="meta">${df.format(new Date(o.created_at))}, <span class="num">${money(o.total_fils)}</span>${(o.items||[]).length?", "+esc(o.items.map(i=>i.qty+" × "+i.name).join(lang==="ar"?"، ":", ")):""}</span></li>`).join("")}</ol>`:`<p class="muted">${t("no_orders")}</p>`}</section>
  </div>`;
}
Object.assign(T.en,{acct_p_in:"Sign in with your email or username. Checkout works without an account too.",f_login:"Email or username",f_pass:"Password",f_pass_new:"New password",f_user:"Username",
  f_user_h:"3 to 20 letters or numbers. Dots and underscores are fine.",f_pass_h:"At least 8 characters.",show_pass:"Show",hide_pass:"Hide",
  to_signup:"Create an account",to_signin:"I already have an account",forgot:"Forgot your password?",google:"Continue with Google",or:"or",
  su_h:"Create your Kafei account",su_p:"We email you a code once to check the address. After that you sign in with your password.",su_btn:"Create account",
  vf_h:"Check your email",vf_p:e=>`We sent a 6-digit code to ${e}. Enter it to finish. You only do this once.`,vf_btn:"Confirm email",resend:"Send a new code",resent:"New code sent",
  fg_h:"Reset your password",fg_p:"Enter the email on your account. We'll send a code to set a new password.",fg_btn:"Send code",
  rs_h:"Set a new password",rs_p:e=>`Enter the code we sent to ${e} and choose a new password.`,rs_btn:"Save new password",rs_done:"Password changed. You're signed in.",
  e_login:"That email, username or password is wrong.",e_pass:"Use at least 8 characters for the password.",e_user:"Usernames are 3 to 20 letters or numbers, and may use dots and underscores.",
  e_user_taken:"That username is taken. Try another.",e_exists:"There's already an account with this email. Sign in, or reset your password.",
  e_unconfirmed:"Confirm your email first. We sent you a new code.",e_signup:"We couldn't create the account. Wait a minute and try again.",
  e_many:n=>`Too many tries. Wait ${Math.ceil(n/60)} minutes and try again.`,signing:"Signing in…",creating:"Creating account…",acct_user:"Username",
  e_google:"Google sign-in didn't finish. Try again, or use your email and password."});
Object.assign(T.ar,{acct_p_in:"سجّل الدخول ببريدك أو اسم المستخدم. ويمكنك الطلب دون حساب أيضًا.",f_login:"البريد أو اسم المستخدم",f_pass:"كلمة المرور",f_pass_new:"كلمة المرور الجديدة",f_user:"اسم المستخدم",
  f_user_h:"من 3 إلى 20 حرفًا إنجليزيًا أو رقمًا، ويمكن استخدام النقطة والشرطة السفلية.",f_pass_h:"8 أحرف على الأقل.",show_pass:"إظهار",hide_pass:"إخفاء",
  to_signup:"أنشئ حسابًا",to_signin:"لدي حساب بالفعل",forgot:"نسيت كلمة المرور؟",google:"المتابعة عبر Google",or:"أو",
  su_h:"أنشئ حسابك في كفي",su_p:"نرسل لك رمزًا مرة واحدة للتأكد من بريدك، وبعدها تدخل بكلمة المرور.",su_btn:"إنشاء الحساب",
  vf_h:"تحقق من بريدك",vf_p:e=>`أرسلنا رمزًا من 6 أرقام إلى ${e}. أدخله لإكمال التسجيل. هذه الخطوة مرة واحدة فقط.`,vf_btn:"تأكيد البريد",resend:"أرسل رمزًا جديدًا",resent:"أُرسل رمز جديد",
  fg_h:"إعادة تعيين كلمة المرور",fg_p:"اكتب البريد المسجّل في حسابك، وسنرسل لك رمزًا لتعيين كلمة مرور جديدة.",fg_btn:"أرسل الرمز",
  rs_h:"عيّن كلمة مرور جديدة",rs_p:e=>`أدخل الرمز الذي أرسلناه إلى ${e} واختر كلمة مرور جديدة.`,rs_btn:"احفظ كلمة المرور",rs_done:"تم تغيير كلمة المرور، وأنت الآن مسجّل الدخول.",
  e_login:"البريد أو اسم المستخدم أو كلمة المرور غير صحيحة.",e_pass:"استخدم 8 أحرف على الأقل لكلمة المرور.",e_user:"اسم المستخدم من 3 إلى 20 حرفًا إنجليزيًا أو رقمًا، ويمكن أن يحتوي على نقطة أو شرطة سفلية.",
  e_user_taken:"اسم المستخدم مأخوذ. جرّب اسمًا آخر.",e_exists:"يوجد حساب بهذا البريد. سجّل الدخول، أو أعد تعيين كلمة المرور.",
  e_unconfirmed:"أكّد بريدك أولًا. أرسلنا لك رمزًا جديدًا.",e_signup:"تعذّر إنشاء الحساب. انتظر دقيقة وحاول مرة أخرى.",
  e_many:n=>`محاولات كثيرة. انتظر ${Math.ceil(n/60)} دقائق وحاول مرة أخرى.`,signing:"جارٍ الدخول…",creating:"جارٍ إنشاء الحساب…",acct_user:"اسم المستخدم",
  e_google:"لم يكتمل الدخول عبر Google. حاول مرة أخرى، أو استخدم البريد وكلمة المرور."});
let acctLogin="", googleOn=null;
const USER_RE=/^[A-Za-z0-9._]{3,20}$/, EMAIL_RE=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
async function checkGoogle(){ if(googleOn!==null) return googleOn;
  try{ const r=await fetch(CONFIG.accounts.url+"/auth/v1/settings",{headers:{apikey:CONFIG.accounts.anonKey}}); const d=await r.json(); googleOn=!!(d&&d.external&&d.external.google); store.set("kafei-google",googleOn); }catch(e){ googleOn=false; }
  return googleOn; }
const GLOGO=`<svg viewBox="0 0 48 48" width="20" height="20" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 13 4 4 13 4 24s9 20 20 20 20-9 20-20c0-1.3-.1-2.6-.4-3.9z"/><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.6-.4-3.9z"/></svg>`;
const passField=(id,lab,ac,help)=>`<div class="f"><label for="${id}">${t(lab)}</label><div class="pw"><input id="${id}" type="password" autocomplete="${ac}" required minlength="8" maxlength="200" dir="ltr"><button type="button" class="pw-eye" data-eye="${id}" aria-controls="${id}" aria-pressed="false">${t("show_pass")}</button></div>${help?`<p class="help">${t(help)}</p>`:""}</div>`;
function authCard(head,err){
  const page=(h,p,form)=>`<div class="wrap page-head acct-split"><div>${head}<h1>${h}</h1><p class="lead">${p}</p>${form}</div><figure class="acct-art" aria-hidden="true"><img src="img/hero-760.webp" alt="" loading="lazy" decoding="async" width="760" height="428"><video muted loop playsinline preload="none" data-src="img/hero-pourover.mp4"></video><video class="alt" muted loop playsinline preload="none" aria-hidden="true" data-src="img/hero-espresso.mp4"></video></figure></div>`;
  const g=googleOn?`<div class="or"><span>${t("or")}</span></div><button class="btn ghost gbtn" type="button" id="acctGoogle">${GLOGO}<span>${t("google")}</span></button>`:"";
  const emailF=`<div class="f"><label for="email">${t("f_email")}</label><input id="email" type="email" inputmode="email" autocomplete="email" required value="${esc(acctEmail)}" dir="ltr"></div>`;
  const codeF=`<div class="f"><label for="otp">${t("f_code")}</label><input id="otp" class="code" inputmode="numeric" autocomplete="one-time-code" maxlength="12" required dir="ltr"></div>`;
  if(acctStep==="signup") return page(t("su_h"),t("su_p"),`<form class="acct-card" id="acctSignup" novalidate>${err}${emailF}
    <div class="f"><label for="uname">${t("f_user")}</label><input id="uname" autocomplete="username" autocapitalize="none" spellcheck="false" maxlength="20" required dir="ltr"><p class="help">${t("f_user_h")}</p></div>
    ${passField("pass","f_pass","new-password","f_pass_h")}<button class="btn" type="submit"><span>${t("su_btn")}</span></button>${g}
    <button class="linkbtn" type="button" data-step="signin">${t("to_signin")}</button></form>`);
  if(acctStep==="verify") return page(t("vf_h"),esc(t("vf_p",acctEmail)),`<form class="acct-card" id="acctVerify" novalidate>${err}${codeF}
    <button class="btn" type="submit"><span>${t("vf_btn")}</span></button><button class="linkbtn" type="button" id="acctResend">${t("resend")}</button></form>`);
  if(acctStep==="forgot") return page(t("fg_h"),t("fg_p"),`<form class="acct-card" id="acctForgot" novalidate>${err}${emailF}
    <button class="btn" type="submit"><span>${t("fg_btn")}</span></button><button class="linkbtn" type="button" data-step="signin">${t("to_signin")}</button></form>`);
  if(acctStep==="reset") return page(t("rs_h"),esc(t("rs_p",acctEmail)),`<form class="acct-card" id="acctReset" novalidate>${err}${codeF}${passField("pass","f_pass_new","new-password","f_pass_h")}
    <button class="btn" type="submit"><span>${t("rs_btn")}</span></button><button class="linkbtn" type="button" data-step="forgot">${t("resend")}</button></form>`);
  return page(t("acct_h_in"),t("acct_p_in"),`<form class="acct-card" id="acctSignin" novalidate>${err}
    <div class="f"><label for="login">${t("f_login")}</label><input id="login" autocomplete="username" autocapitalize="none" spellcheck="false" required value="${esc(acctLogin)}" dir="ltr"></div>
    ${passField("pass","f_pass","current-password")}<button class="btn" type="submit"><span>${t("sign_in")}</span></button>
    <button class="linkbtn" type="button" data-step="forgot">${t("forgot")}</button>${g}
    <div class="or"><span>${t("or")}</span></div><button class="btn ghost" type="button" data-step="signup"><span>${t("to_signup")}</span></button></form>`);
}
const busy=(btn,label)=>{ if(!btn) return ()=>{}; btn.disabled=true; const old=btn.innerHTML; btn.innerHTML=`<span class="spin" aria-hidden="true"></span><span>${label}</span>`; btn.setAttribute("aria-busy","true");
  return ()=>{ if(btn.isConnected){ btn.disabled=false; btn.innerHTML=old; btn.removeAttribute("aria-busy"); } }; };
const waitSecs=error=>{ const m=/(\d+)\s*seconds?/i.exec(error&&error.message||""); return m?+m[1]:60; };
const isLimit=error=>!!error&&(error.status===429||/rate|seconds/i.test(error.message||""));
// Google's own button on kafeikw.com, so Google says "Sign in to kafeikw.com" instead of the Supabase address.
// If Google's script can't load, the plain button stays and uses the old redirect sign-in.
let gsiP=null, gsiNonce="";
function gsiLoad(){ if(!gsiP){ gsiP=new Promise((ok,no)=>{ const s=document.createElement("script"); s.src="https://accounts.google.com/gsi/client"; s.async=true; s.onload=ok; s.onerror=no; document.head.appendChild(s); }); gsiP.catch(()=>{ gsiP=null; }); } return gsiP; }
const hex=b=>[...new Uint8Array(b)].map(v=>v.toString(16).padStart(2,"0")).join("");
async function gsiMount(){ const cid=CONFIG.accounts&&CONFIG.accounts.googleClientId;
  if(!cid||sbUser||!$("#acctGoogle")||!(window.crypto&&crypto.subtle)) return;
  try{ await gsiLoad(); }catch(e){ return; }
  const b=$("#acctGoogle"); if(!b||sbUser||!(window.google&&google.accounts&&google.accounts.id)) return;
  gsiNonce=hex(crypto.getRandomValues(new Uint8Array(16)));
  const hashed=hex(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(gsiNonce)));
  google.accounts.id.initialize({client_id:cid,nonce:hashed,callback:gsiDone,ux_mode:"popup",context:"signin",use_fedcm_for_button:true,itp_support:true});
  const w=Math.max(200,Math.min(400,Math.round(b.getBoundingClientRect().width)||320));
  const host=document.createElement("div"); host.className="gsi"; host.id="acctGsi"; b.replaceWith(host);
  google.accounts.id.renderButton(host,{type:"standard",theme:"outline",size:"large",text:"continue_with",shape:"pill",logo_alignment:"center",width:w,locale:lang==="ar"?"ar":"en"}); }
async function gsiDone(r){ const {error}=await sb.auth.signInWithIdToken({provider:"google",token:r.credential,nonce:gsiNonce});
  if(error){ acctMsg=t("e_google"); return renderAccount(); }
  return signedIn(); }
async function signedIn(session){ if(session) await sb.auth.setSession({access_token:session.access_token,refresh_token:session.refresh_token});
  const {data}=await sb.auth.getSession(); sbUser=data&&data.session?data.session.user:null; acctStep="signin"; if(sbUser) await loadProfile(); updateAcct(); return renderAccount(); }
document.addEventListener("submit",async e=>{
  const id=e.target.id; if(!["acctSignin","acctSignup","acctVerify","acctForgot","acctReset","acctProfile"].includes(id)) return; e.preventDefault();
  const label={acctSignin:t("signing"),acctSignup:t("creating"),acctVerify:t("verifying"),acctForgot:t("sending"),acctReset:t("saving"),acctProfile:t("saving")}[id];
  const done=busy(e.target.querySelector("button[type=submit]"),label), v=k=>{ const el=document.getElementById(k); return el?el.value.trim():""; };
  const fail=m=>{ acctMsg=m; return renderAccount(); };
  try{
    if(id==="acctSignin"){ const login=v("login"), password=$("#pass").value; acctLogin=login;
      if(!login||!password) return fail(t("e_login"));
      if(login.includes("@")){
        const {data,error}=await sb.auth.signInWithPassword({email:login,password});
        if(!error&&data&&data.session) return signedIn();
        if(error&&error.code==="email_not_confirmed"){ acctEmail=login; await sb.auth.resend({type:"signup",email:login}); acctStep="verify"; return fail(t("e_unconfirmed")); }
        return fail(isLimit(error)?t("e_wait",waitSecs(error)):t("e_login")); }
      const r=await fetch("/api/login",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({login,password})}); const d=await r.json().catch(()=>({}));
      if(r.ok&&d.access_token) return signedIn(d);
      if(d.error==="email_not_confirmed"&&d.email){ acctEmail=d.email; await sb.auth.resend({type:"signup",email:d.email}); acctStep="verify"; return fail(t("e_unconfirmed")); }
      if(d.error==="too_many") return fail(t("e_many",d.wait||600));
      return fail(t("e_login")); }
    if(id==="acctSignup"){ const email=v("email"), username=v("uname"), password=$("#pass").value; acctEmail=email;
      if(!EMAIL_RE.test(email)) return fail(t("e_email"));
      if(!USER_RE.test(username)) return fail(t("e_user"));
      if(password.length<8) return fail(t("e_pass"));
      const {data:free,error:fe}=await sb.rpc("username_available",{u:username}); if(!fe&&free===false) return fail(t("e_user_taken"));
      const {data,error}=await sb.auth.signUp({email,password,options:{data:{username}}});
      if(error){ console.warn("sign-up failed",error.status,error.message);
        if(/already registered|exists/i.test(error.message||"")) return fail(t("e_exists"));
        if(/database error/i.test(error.message||"")) return fail(t("e_user_taken"));
        if(/password/i.test(error.message||"")) return fail(t("e_pass"));
        return fail(isLimit(error)?t("e_wait",waitSecs(error)):t("e_signup")); }
      if(data&&data.user&&Array.isArray(data.user.identities)&&!data.user.identities.length) return fail(t("e_exists"));
      if(data&&data.session) return signedIn();
      acctStep="verify"; return renderAccount(); }
    if(id==="acctVerify"){ const code=v("otp").replace(/\D/g,""); if(code.length<6) return fail(t("e_code"));
      let {data,error}=await sb.auth.verifyOtp({email:acctEmail,token:code,type:"signup"});
      if(error||!data||!data.session) ({data,error}=await sb.auth.verifyOtp({email:acctEmail,token:code,type:"email"}));
      if(error||!data||!data.session) return fail(t("e_code"));
      return signedIn(); }
    if(id==="acctForgot"){ const email=v("email"); acctEmail=email; if(!EMAIL_RE.test(email)) return fail(t("e_email"));
      const {error}=await sb.auth.resetPasswordForEmail(email);
      if(error){ console.warn("reset failed",error.status,error.message); return fail(isLimit(error)?t("e_wait",waitSecs(error)):t("e_send")); }
      acctStep="reset"; return renderAccount(); }
    if(id==="acctReset"){ const code=v("otp").replace(/\D/g,""), password=$("#pass").value;
      if(code.length<6) return fail(t("e_code")); if(password.length<8) return fail(t("e_pass"));
      const {data,error}=await sb.auth.verifyOtp({email:acctEmail,token:code,type:"recovery"});
      if(error||!data||!data.session) return fail(t("e_code"));
      const {error:ue}=await sb.auth.updateUser({password}); if(ue){ console.warn("password update failed",ue.message); return fail(/password/i.test(ue.message||"")?t("e_pass"):t("e_save")); }
      toast(t("rs_done")); return signedIn(); }
    if(id==="acctProfile"){ const val=k=>$("#p"+k).value; const phone=val("phone").replace(/\D/g,""), uEl=$("#puser"), username=uEl?uEl.value.trim():undefined;
      if(phone&&!/^[4569]\d{7}$/.test(phone)) return fail(t("e_phone"));
      if(username&&!USER_RE.test(username)) return fail(t("e_user"));
      if(username&&username.toLowerCase()!==String((sbProfile||{}).username||"").toLowerCase()){ const {data:free}=await sb.rpc("username_available",{u:username}); if(free===false) return fail(t("e_user_taken")); }
      await saveProfile({name:val("name"),phone,gov:val("gov"),area:val("area"),block:val("block"),street:val("street"),avenue:val("avenue"),house:val("house"),username}); }
  } finally { done(); }
});
document.addEventListener("click",async e=>{
  if(e.target.closest("#acctOut")){ await sb.auth.signOut(); sbUser=null; sbProfile=null; acctStep="signin"; updateAcct(); renderAccount(); return; }
  const st=e.target.closest("[data-step]"); if(st){ acctStep=st.dataset.step; renderAccount(); return; }
  const eye=e.target.closest("[data-eye]"); if(eye){ const i=document.getElementById(eye.dataset.eye), show=i.type==="password"; i.type=show?"text":"password"; eye.textContent=show?t("hide_pass"):t("show_pass"); eye.setAttribute("aria-pressed",String(show)); return; }
  if(e.target.closest("#acctResend")){ const b=e.target.closest("#acctResend"); b.disabled=true; const {error}=await sb.auth.resend({type:"signup",email:acctEmail});
    toast(error?(isLimit(error)?t("e_wait",waitSecs(error)):t("e_send")):t("resent")); setTimeout(()=>{ if(b.isConnected) b.disabled=false; },30000); return; }
  if(e.target.closest("#acctGoogle")){ const {error}=await sb.auth.signInWithOAuth({provider:"google",options:{redirectTo:location.origin+"/"}}); if(error){ acctMsg=t("e_google"); renderAccount(); } }
});
function prefillCheckout(){
  if(!sbUser||!$("#coForm")) return;
  const p=sbProfile||{}; const set=(id,v)=>{ const el=document.getElementById(id); if(el&&!el.value&&v) el.value=v; };
  set("name",p.name); set("phone",p.phone); set("gov",p.gov); set("area",p.area); set("block",p.block); set("street",p.street); set("avenue",p.avenue); set("house",p.house); set("notes",p.notes);
  const btn=$("#coForm button[type=submit]");
  if(btn&&!$("#saveAddr")) btn.insertAdjacentHTML("beforebegin",`<label class="check"><input type="checkbox" id="saveAddr" checked><span>${t("save_addr")}</span></label>`);
}
function view404(){
  return `<div class="wrap nf"><div class="vessel" aria-hidden="true"></div><div><h1>${t("nf_h")}</h1><p>${t("nf_p")}</p><a class="btn" href="#shop"><span>${t("nf_btn")}</span></a></div></div>`;
}
/* ===== social accounts ===== */
const SOCIAL=[["Instagram","https://www.instagram.com/kafei_kw/","M7.03.084c-1.277.06-2.149.264-2.91.563a5.9 5.9 0 0 0-2.124 1.388a5.9 5.9 0 0 0-1.38 2.127C.321 4.926.12 5.8.064 7.076s-.069 1.688-.063 4.947s.021 3.667.083 4.947c.061 1.277.264 2.149.563 2.911c.308.789.72 1.457 1.388 2.123a5.9 5.9 0 0 0 2.129 1.38c.763.295 1.636.496 2.913.552c1.278.056 1.689.069 4.947.063s3.668-.021 4.947-.082c1.28-.06 2.147-.265 2.91-.563a5.9 5.9 0 0 0 2.123-1.388a5.9 5.9 0 0 0 1.38-2.129c.295-.763.496-1.636.551-2.912c.056-1.28.07-1.69.063-4.948c-.006-3.258-.02-3.667-.081-4.947c-.06-1.28-.264-2.148-.564-2.911a5.9 5.9 0 0 0-1.387-2.123a5.9 5.9 0 0 0-2.128-1.38c-.764-.294-1.636-.496-2.914-.55C15.647.009 15.236-.006 11.977 0S8.31.021 7.03.084m.14 21.693c-1.17-.05-1.805-.245-2.228-.408a3.7 3.7 0 0 1-1.382-.895a3.7 3.7 0 0 1-.9-1.378c-.165-.423-.363-1.058-.417-2.228c-.06-1.264-.072-1.644-.08-4.848c-.006-3.204.006-3.583.061-4.848c.05-1.169.246-1.805.408-2.228c.216-.561.477-.96.895-1.382a3.7 3.7 0 0 1 1.379-.9c.423-.165 1.057-.361 2.227-.417c1.265-.06 1.644-.072 4.848-.08c3.203-.006 3.583.006 4.85.062c1.168.05 1.804.244 2.227.408c.56.216.96.475 1.382.895s.681.817.9 1.378c.165.422.362 1.056.417 2.227c.06 1.265.074 1.645.08 4.848c.005 3.203-.006 3.583-.061 4.848c-.051 1.17-.245 1.805-.408 2.23c-.216.56-.477.96-.896 1.38a3.7 3.7 0 0 1-1.378.9c-.422.165-1.058.362-2.226.418c-1.266.06-1.645.072-4.85.079s-3.582-.006-4.848-.06m9.783-16.192a1.44 1.44 0 1 0 1.437-1.442a1.44 1.44 0 0 0-1.437 1.442M5.839 12.012a6.161 6.161 0 1 0 12.323-.024a6.162 6.162 0 0 0-12.323.024M8 12.008A4 4 0 1 1 12.008 16A4 4 0 0 1 8 12.008"],["TikTok","https://www.tiktok.com/@kafei_kw","M12.525.02c1.31-.02 2.61-.01 3.91-.02c.08 1.53.63 3.09 1.75 4.17c1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97c-.57-.26-1.1-.59-1.62-.93c-.01 2.92.01 5.84-.02 8.75c-.08 1.4-.54 2.79-1.35 3.94c-1.31 1.92-3.58 3.17-5.91 3.21c-1.43.08-2.86-.31-4.08-1.03c-2.02-1.19-3.44-3.37-3.65-5.71c-.02-.5-.03-1-.01-1.49c.18-1.9 1.12-3.72 2.58-4.96c1.66-1.44 3.98-2.13 6.15-1.72c.02 1.48-.04 2.96-.04 4.44c-.99-.32-2.15-.23-3.02.37c-.63.41-1.11 1.04-1.36 1.75c-.21.51-.15 1.07-.14 1.61c.24 1.64 1.82 3.02 3.5 2.87c1.12-.01 2.19-.66 2.77-1.61c.19-.33.4-.67.41-1.06c.1-1.79.06-3.57.07-5.36c.01-4.03-.01-8.05.02-12.07"]];
const socialLinks=cls=>SOCIAL.map(([name,url,d])=>`<li><a class="${cls}" href="${url}" target="_blank" rel="noopener me"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="${d}"/></svg><span>${name}</span> <span class="handle" dir="ltr">@kafei_kw</span></a></li>`).join("");
/* ===== visitor tracking: only after "Accept" on the cookie bar ===== */
const TRK=CONFIG.analytics||{}, trkOn=!!(TRK.ga4||TRK.metaPixel)&&/^https?:$/.test(location.protocol)&&!/claude|anthropic/i.test(location.hostname);
let trkLoaded=false;
function trkLoad(){ if(trkLoaded||!trkOn) return; trkLoaded=true;
  if(TRK.ga4){ window.dataLayer=window.dataLayer||[]; window.gtag=function(){ dataLayer.push(arguments); }; gtag("js",new Date()); gtag("config",TRK.ga4,{send_page_view:false});
    const s=document.createElement("script"); s.async=true; s.src="https://www.googletagmanager.com/gtag/js?id="+encodeURIComponent(TRK.ga4); document.head.appendChild(s); }
  if(TRK.metaPixel){ const f=window.fbq=function(){ f.callMethod?f.callMethod.apply(f,arguments):f.queue.push(arguments); }; if(!window._fbq) window._fbq=f; f.push=f; f.loaded=true; f.version="2.0"; f.queue=[];
    const s=document.createElement("script"); s.async=true; s.src="https://connect.facebook.net/en_US/fbevents.js"; document.head.appendChild(s); fbq("init",TRK.metaPixel); }
  track("page_view"); }
// one call for both: page_view, add_to_cart, begin_checkout, purchase
function track(ev,o={}){ if(!trkLoaded) return;
  const money=o.value!=null?{value:Number(o.value),currency:"KWD"}:{};
  if(window.gtag) gtag("event",ev,ev==="page_view"?{page_location:location.href,page_title:document.title}:{...money,...(o.id?{transaction_id:o.id}:{}),...(o.item?{items:[{item_id:o.item}]}:o.items&&o.items.length?{items:o.items.map(i=>({item_id:i}))}:{})});
  if(window.fbq){ const m={page_view:"PageView",add_to_cart:"AddToCart",begin_checkout:"InitiateCheckout",purchase:"Purchase"}[ev]; if(m) fbq("track",m,{...money,...(o.item?{content_ids:[o.item],content_type:"product"}:o.items&&o.items.length?{content_ids:o.items,content_type:"product"}:{})}); } }
function consentBar(force){
  if(!trkOn) return; const c=store.get("kafei-consent",null);
  if(c==="yes"&&!force){ trkLoad(); return; } if(c&&!force) return;
  let bar=$("#consent"); if(bar) bar.remove();
  document.body.insertAdjacentHTML("beforeend",`<div class="consent" id="consent" role="region" aria-label="${lang==="ar"?"ملفات تعريف الارتباط":"Cookies"}"><p>${lang==="ar"?`نستخدم ملفات تعريف الارتباط لنعرف كيف تصل إلينا وما الذي يعجبك، ولنقيس إعلاناتنا. <a href="/privacy">التفاصيل</a>`:`We use cookies to see how people find us and what they like, and to measure our ads. <a href="/privacy">Details</a>`}</p><div class="consent-b"><button class="btn small" type="button" data-consent="yes">${lang==="ar"?"موافق":"Accept"}</button><button class="btn ghost small" type="button" data-consent="no">${lang==="ar"?"رفض":"Decline"}</button></div></div>`);
}
document.addEventListener("click",e=>{ const b=e.target.closest("[data-consent]"); if(b){ store.set("kafei-consent",b.dataset.consent); $("#consent").remove(); if(b.dataset.consent==="yes") trkLoad(); else if(trkLoaded) location.reload(); }
  if(e.target.closest("[data-cookies]")){ e.preventDefault(); consentBar(true); } });
function renderFooter(){
  $("#footer").innerHTML=`<div class="wrap"><div class="name"><p class="word" lang="ar">كفي</p>${FINJAN("finjan")}<p class="custom">${t("lead")}</p></div>
  <p class="brand">${t("brand")}</p>
  <nav aria-labelledby="fShop"><h2 id="fShop">${t("f_shop")}</h2><ul><li><a href="#shop">${t("all_products")}</a></li>${CATS.filter(c=>inCat(c).length).map(c=>`<li><a href="#shop-${c.id}">${esc(L(c.name))}</a></li>`).join("")}</ul></nav>
  <nav aria-labelledby="fHelp"><h2 id="fHelp">${t("f_help")}</h2><ul><li><a href="#delivery">${t("nav_delivery")}</a></li><li><a href="#about">${t("nav_about")}</a></li><li><a href="#faq">${t("nav_faq")}</a></li><li><a href="/returns">${lang==="ar"?"الإرجاع والاستبدال":"Returns and exchanges"}</a></li><li><a href="/terms">${lang==="ar"?"شروط البيع":"Terms of sale"}</a></li><li><a href="/privacy">${lang==="ar"?"سياسة الخصوصية":"Privacy policy"}</a></li>${trkOn?`<li><a href="/privacy" data-cookies>${lang==="ar"?"إعدادات ملفات تعريف الارتباط":"Cookie settings"}</a></li>`:""}<li><a href="${wa(t("wa_hello"))}" target="_blank" rel="noopener">${t("ask_wa_short")} <bdi dir="ltr" class="num">${CONFIG.phoneDisplay}</bdi></a></li></ul></nav>
  <nav aria-labelledby="fSocial"><h2 id="fSocial">${lang==="ar"?"تابعنا":"Follow us"}</h2><ul>${socialLinks("soc")}</ul></nav>
  <p class="imprint">${t("f_imprint")}</p></div>`;
}

/* ===== motion: one clock (gsap.ticker drives Lenis, ScrollTrigger and the idle ripple) ===== */
const G=window.gsap, ST=window.ScrollTrigger;
const motionOn=()=>!!(G&&ST&&!reduce.matches);
let lenis=null, pageCtx=null, idleEls=[], firstIntro=true, heroTok=null;
if(motionOn()){
  G.registerPlugin(ST);
  if(window.Lenis){ lenis=new Lenis({lerp:.12,wheelMultiplier:1}); lenis.on("scroll",ST.update);
    G.ticker.add(t=>lenis.raf(t*1000)); G.ticker.lagSmoothing(0);
    let last=0; lenis.on("scroll",({scroll})=>{ if(Math.abs(scroll-last)<4) return; document.documentElement.classList.toggle("frame-away",scroll>200&&scroll>last&&!document.querySelector("#menu.open")); last=scroll; }); }
  G.ticker.add(time=>{ for(const e of idleEls){ e.style.transform=`translateX(${-((time*14)%50)}%)`; } });
} else document.documentElement.classList.remove("motion","intro");
function scrollToY(y,instant){ if(lenis) lenis.scrollTo(y,{immediate:!!instant,duration:1.1}); else scrollTo({top:y,behavior:instant||reduce.matches?"auto":"smooth"}); }

let introShaken=false;
function setupPage(){
  if(!motionOn()||!$(".hero")) document.documentElement.classList.remove("intro");
  if(!motionOn()) return;
  pageCtx=G.context(()=>{
    // hero intro: the name fills up from below. The stylesheet already holds the text in its start position
    // on first load (html.intro), so the pre-built page never shows it, hides it, then replays it.
    // On a slow phone the safety timer in the page head may already have shown the text: then it stays put, no replay.
    // Otherwise the text is held hidden until the display font has arrived (at most 1.2 s), so letters don't swap shape mid-rise.
    const root=document.documentElement, held=root.classList.contains("intro");
    if($(".hero")&&(held||(!firstIntro&&!quietSwap))){
      G.set(".hero .ch, .hero .ar span",{y:0,yPercent:110}); G.set(".hero [data-intro]",{y:26,opacity:0});
      clearTimeout(window.__introSafe); root.classList.remove("intro");
      const tok=heroTok={}, play=()=>{ if(heroTok!==tok||!pageCtx||!$(".hero")) return; pageCtx.add(()=>{ const tl=G.timeline({defaults:{ease:"expo.out"}});
        tl.to(".hero .ch",{yPercent:0,duration:1.1,stagger:.05})
          .to(".hero .ar span",{yPercent:0,duration:1},"-=.85")
          .to(".hero [data-intro]",{y:0,opacity:1,duration:.9,stagger:.08},"-=.75");
        // once per visit, the finjan in the logo gives the shake that names the shop: enough
        if(!introShaken){ introShaken=true; tl.to(".logo .lm",{keyframes:{rotation:[0,-14,10,-7,4,0]},duration:.85,ease:"power1.inOut",transformOrigin:"50% 78%"},"-=.5"); } }); };
      const fonts=document.fonts&&document.fonts.status!=="loaded"?Promise.race([document.fonts.ready,new Promise(r=>setTimeout(r,700))]):null;
      if(fonts) fonts.then(()=>requestAnimationFrame(play)); else requestAnimationFrame(play); }
    if($(".hero")) firstIntro=false;
    // headings rise into place once
    $$("[data-rise]").forEach(h=>G.from(h,{clipPath:"inset(0 0 100% 0)",y:24,duration:1,ease:"expo.out",scrollTrigger:{trigger:h,start:"top 88%",once:true}}));
    // product page: the photo pours into its vessel
    const pin=$("[data-pourin] img"); if(pin) G.fromTo(pin,{clipPath:"inset(100% 0 0 0)"},{clipPath:"inset(0% 0 0 0)",duration:1.2,ease:"expo.out",delay:.1});
    // footer: the finjan shakes once, the way you say enough
    const fj=$(".ftr .finjan"); if(fj) G.to(fj,{keyframes:{rotation:[0,-10,8,-6,4,0]},duration:.9,ease:"power1.inOut",scrollTrigger:{trigger:fj,start:"top 92%",once:true}});
    setupPour();
  });
  idleEls=$$(".surface svg, .meter-cup .fj-wave");
  ST.refresh();
}
/* the pour: one variable q (0..n-1) drives every vessel, the copy, the surface and the meter */
function setupPour(){
  const sec=$(".pour"); if(!sec) return;
  if($$(".cup",sec).length<2) return; // one product: no scroll sequence, it simply sits on the counter
  sec.classList.add("staged");
  const cups=$$(".cup",sec), n=cups.length, level=$(".meter-cup .fj-level"), btns=$$("[data-pour]");
  let active=0;
  const sm=x=>x<=0?0:x>=1?1:x*x*(3-2*x);
  const show=i=>{ if(i===active) return; const prev=cups[active], next=cups[i]; active=i;
    cups.forEach((c,j)=>{ c.classList.toggle("on",j===i); const cp=c.querySelector(".cup-copy"); if(j===i) cp.removeAttribute("inert"); else cp.setAttribute("inert",""); });
    btns.forEach((b,j)=>{ if(j===i) b.setAttribute("aria-current","true"); else b.removeAttribute("aria-current"); });
    G.fromTo(next.querySelectorAll(".cup-copy > *"),{y:34,opacity:0},{y:0,opacity:1,duration:.7,stagger:.05,ease:"expo.out",overwrite:true});
    if(i===n-1){ const mc=$(".meter-cup"); if(mc) G.fromTo(mc,{rotation:0},{keyframes:{rotation:[0,-14,10,-7,4,0]},duration:.8,ease:"power1.inOut",transformOrigin:"50% 90%"}); } };
  cups.forEach((c,j)=>{ if(j) c.querySelector(".cup-copy").setAttribute("inert",""); });
  const apply=q=>{
    cups.forEach((c,i)=>{ if(!i) return; const f=sm((q-(i-1)-.2)/.6), img=c.querySelector("img"), s=c.querySelector(".surface"), h=c.querySelector(".vessel").clientHeight;
      img.style.clipPath=`inset(${(1-f)*100}% 0 0 0)`; s.style.top=`${(1-f)*h-14}px`; s.style.opacity=f>0&&f<1?1:0;
      const prev=cups[i-1].querySelector("img"); prev.style.opacity=String(1-.85*f); });
    if(level) level.setAttribute("y",String(76-50*((q+1)/n)));
    const i=Math.min(n-1,Math.max(0,Math.round(q-.05))); show(i);
  };
  const st=ST.create({trigger:sec,start:"top top",end:"bottom bottom",onUpdate:s=>apply(s.progress*(n-1)),invalidateOnRefresh:true});
  apply(0);
  btns.forEach((b,i)=>b.addEventListener("click",()=>scrollToY(st.start+(st.end-st.start)*(i/(n-1))+2)));
}
function teardownPage(){ heroTok=null; if(pageCtx){ pageCtx.revert(); pageCtx=null; } idleEls=[]; }

/* curtain: a pour in, a drain out */
function curtain(dir){ return new Promise(res=>{ const c=$("#curtain"), f=$("#curtain .fill");
  if(dir==="in"){ c.style.visibility="visible"; G.fromTo(f,{yPercent:105},{yPercent:0,duration:.5,ease:"power2.in",onComplete:res}); }
  else G.to(f,{yPercent:105,duration:.6,ease:"power2.out",onComplete:()=>{ c.style.visibility="hidden"; res(); }}); }); }

/* ===== router ===== */
let firstRender=true, rendering=false, queued=false, quietSwap=false;
const ROUTES=["home","shop","delivery","about","faq","checkout","order"];
function route(){
  const h=curKey(), anchor=location.hash.slice(1);
  if(h==="home") return {html:viewHome(),nav:"",target:anchor==="stock"?"stock":null};
  if(h==="shop") return {html:viewShop(),nav:"shop"};
  if(h.startsWith("shop-")){ const rest=h.slice(5), c=CATS.find(x=>rest===x.id||rest.startsWith(x.id+"-"));
    if(c) return {html:viewCategory(c,rest.length>c.id.length?rest.slice(c.id.length+1):null),nav:"shop"}; }
  if(h.startsWith("p-")&&byId[h.slice(2)]) return {html:viewProduct(byId[h.slice(2)]),nav:"shop"};
  if(h.startsWith("brand-")){ const b=brandById(h.slice(6)); if(b) return {html:viewBrand(b),nav:"shop"}; }
  if(h==="delivery") return {html:viewDelivery(),nav:"delivery"};
  if(h==="about") return {html:viewAbout(),nav:"about"};
  if(h==="faq") return {html:viewFaq(),nav:"faq"};
  if(h==="checkout") return {html:viewCheckout(),nav:""};
  if(h==="order") return {html:viewOrder(),nav:"shop"};
  if(h==="paid") return {html:viewPaid(),nav:""};
  if(h==="account") return {html:viewAccount(),nav:""};
  return {html:view404(),nav:"",nf:true};
}
/* the pour video (home hero, sign-in page): starts once the page has loaded, fades in when it plays,
   and on phones that block autoplay (battery or data saver) starts on the first touch or scroll */
/* the hero shows the brew the visitor picks: filter (pour-over) or espresso. The choice is remembered on this device. */
let brew=store.get("kafei-brew","filter")==="espresso"?"espresso":"filter";
const brewSwitch=()=>`<div class="brew" role="group" aria-label="${t("brew_l")}">${["filter","espresso"].map(k=>`<button type="button" data-brew="${k}" aria-pressed="${brew===k}">${t("brew_"+k)}</button>`).join("")}</div>`;
function heroCycle(){ const [a,b]=$$(".hero video"); if(a) startLoop(brew==="espresso"&&b?b:a); }
function setBrew(k){
  if(k===brew) return; brew=k; store.set("kafei-brew",k);
  $$(".hero .brew button").forEach(x=>x.setAttribute("aria-pressed",String(x.dataset.brew===k)));
  const [a,b]=$$(".hero video"), next=k==="espresso"?b:a, prev=k==="espresso"?a:b, poster=$(".hero .poster");
  if(poster){ poster.removeAttribute("srcset"); poster.src=k==="espresso"?"img/hero-espresso.jpg":"img/hero-1280.webp"; }
  if(!next||!prev||reduce.matches) return;           // reduced motion: the still photo changes, no film
  const fadeOut=()=>setTimeout(()=>{ prev.classList.toggle("on",false); setTimeout(()=>{ if(brew!==(prev===a?"filter":"espresso")) prev.pause(); },700); },500);
  if(!next.dataset.started){ next.addEventListener("playing",fadeOut,{once:true}); next.dataset.started="1";
    next.muted=true; next.defaultMuted=true; next.playsInline=true; next.setAttribute("playsinline",""); next.src=next.dataset.src;
    next.addEventListener("playing",()=>next.classList.add("on"),{once:true}); next.play().catch(()=>{}); }
  else { next.currentTime=0; next.play().then(()=>{ next.classList.add("on"); fadeOut(); }).catch(()=>{}); }
}
document.addEventListener("click",e=>{ const b=e.target.closest(".hero .brew button"); if(b) setBrew(b.dataset.brew); });
function startLoop(vid){
  if(!vid||reduce.matches||vid.dataset.started) return; vid.dataset.started="1";
  const go=()=>{ if(!vid.isConnected||!vid.offsetParent) return; vid.muted=true; vid.defaultMuted=true; vid.playsInline=true; vid.setAttribute("playsinline",""); vid.src=vid.dataset.src;
    vid.addEventListener("playing",()=>vid.classList.add("on"),{once:true});
    const retry=()=>{ off(); if(vid.isConnected&&vid.paused) vid.play().catch(()=>{}); }, ev=["touchstart","pointerdown","scroll","keydown"], off=()=>ev.forEach(e=>removeEventListener(e,retry,true));
    vid.play().catch(()=>{ ev.forEach(e=>addEventListener(e,retry,{capture:true,passive:true})); }); };
  if(document.readyState==="complete") setTimeout(go,300); else addEventListener("load",()=>setTimeout(go,300),{once:true});
}
function swap(){
  teardownPage();
  const r=route();
  $("#main").innerHTML=r.html; if(!firstRender) $("#main").style.minHeight="";
  const h1=$("#main h1"), base=lang==="ar"?"كفي Kafei: مكائن وأدوات قهوة في الكويت":"Kafei كفي: coffee machines and gear in Kuwait";
  document.title=$(".hero")||!h1?base:`${h1.textContent.trim()} · ${lang==="ar"?"كفي Kafei":"Kafei كفي"}`;
  $$("#nav a").forEach(a=>{ if(a.dataset.nav===r.nav) a.setAttribute("aria-current","page"); else a.removeAttribute("aria-current"); });
  closeMenu(false);
  document.documentElement.classList.remove("frame-away");
  heroCycle();
  if(!quietSwap) scrollToY(0,true);
  setupPage(); requestAnimationFrame(railState);
  updateAcct(); if(r.html.includes('id="coForm"')){ sbLoad().then(prefillCheckout); track("begin_checkout",{value:(sub()-disc(sub())+fee(sub()))/1000,items:[...new Set(cart.map(l=>l.id))]}); }
  track("page_view");
  const el=r.target&&document.getElementById(r.target);
  if(el&&r.target!=="main") requestAnimationFrame(()=>scrollToY(el.getBoundingClientRect().top+scrollY-8,true));
  if(!firstRender&&!quietSwap&&pendingFocus!==false) $("#main").focus({preventScroll:true});
  pendingFocus=true; quietSwap=false;
}
/* redraw the page in place after fresh data (products from the server): no curtain, no scroll jump, no replayed intro */
function refreshInPlace(){ if(rendering){ queued=true; return; } quietSwap=true; swap(); }
async function render(){
  if(rendering){ queued=true; return; }
  if(firstRender||!motionOn()){ swap(); firstRender=false; return; }
  rendering=true;
  await curtain("in"); swap(); await curtain("out");
  rendering=false; if(queued){ queued=false; render(); }
}
if(accountsOn()) setTimeout(sbLoad,0);
function applyLang(){
  const r=document.documentElement; r.lang=lang; r.dir=lang==="ar"?"rtl":"ltr";
  $("#langBtn").innerHTML=`<span class="full">${t("lang")}</span><span class="short" aria-hidden="true">${lang==="ar"?"EN":"ع"}</span>`; $("#langBtn").setAttribute("lang",lang==="ar"?"en":"ar"); $("#langBtn").setAttribute("aria-label",t("lang"));
  $$("[data-t]").forEach(e=>e.textContent=t(e.dataset.t)); $("#skip").textContent=t("skip");
  const pr=$("#promo"); if(pr){ pr.hidden=!CONFIG.promo; const pb=$("#promoCode"); if(CONFIG.promo){ pb.textContent=CONFIG.promo; pb.setAttribute("aria-label",t("promo_copy",CONFIG.promo)); } }
  renderFooter(); updateCount(); consentBar();
}

/* ===== brands, slide-out menu and home carousels ===== */
Object.assign(T.en,{menu_h:"Menu",menu_close:"Close the menu",m_shop:"Shop",m_cats:"Categories",view_h:"Show products as",view_grid:"Grid",view_rows:"Rows",m_brands:"Brands",m_more:"More",m_wa:"Message us on WhatsApp",
  brands_h:"Shop by brand",brand_lead:n=>`Everything we stock from ${n}.`,soon_h2:"Coming soon",soon_ask_short:"Arriving soon. Ask us on WhatsApp",soon_ask:"Ask us what's arriving",rail_prev:"Previous",rail_next:"Next",soon_short:"Coming soon"});
Object.assign(T.ar,{menu_h:"القائمة",menu_close:"أغلق القائمة",m_shop:"المتجر",m_cats:"الأقسام",view_h:"طريقة العرض",view_grid:"شبكة",view_rows:"صفوف",m_brands:"الماركات",m_more:"المزيد",m_wa:"راسلنا على واتساب",
  brands_h:"تسوّق حسب الماركة",brand_lead:n=>`كل ما نوفّره من ${n}.`,soon_h2:"قريبًا",soon_ask_short:"يصل قريبًا. اسألنا على واتساب",soon_ask:"اسألنا عمّا سيصل",rail_prev:"السابق",rail_next:"التالي",soon_short:"قريبًا"});

const brandSlug=b=>String(b||"").toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
/* brands come from the products themselves (the "Brand" box in the dashboard), most products first */
function brands(){
  const m=new Map();
  for(const p of P){ const b=(p.brand||"").trim(), s=brandSlug(b); if(!s) continue; if(!m.has(s)) m.set(s,{id:s,name:b,items:[]}); m.get(s).items.push(p); }
  return [...m.values()].sort((a,b)=>b.items.length-a.items.length||a.name.localeCompare(b.name));
}
const brandById=id=>brands().find(b=>b.id===id)||null;

function viewBrand(b){
  return `<div class="wrap page-head">${crumbs([["home",t("home")],["shop",t("shop_h")],["",b.name]])}<h1 data-rise>${esc(b.name)}</h1><p class="lead">${esc(t("brand_lead",b.name))}</p></div>
  <div class="wrap">${plist(b.items)}</div>`;
}

/* ---- carousels ---- */
function rail(id,title,cards,n){
  return `<section class="rail-sec" aria-labelledby="${id}H"><div class="wrap rail-head"><h2 id="${id}H" data-rise>${title}</h2>
    <div class="rail-btns"><button type="button" class="rail-btn" data-rail="${id}" data-dir="-1" aria-label="${t("rail_prev")}" aria-controls="${id}">${ARROW}</button><button type="button" class="rail-btn" data-rail="${id}" data-dir="1" aria-label="${t("rail_next")}" aria-controls="${id}">${ARROW}</button></div></div>
    <ul class="rail" id="${id}" tabindex="0" aria-label="${title}">${cards}</ul></section>`;
}
const ARROW=`<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`;
/* category icons: one geometric set drawn for Kafei on a 24-unit grid, round caps and joins,
   and clear space between parts. The line weight is set in CSS (finer on the cards, firmer in the menu). */
const CAT_ICON={"ice-makers":["0 0 24 24","<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"4\" y=\"3\" width=\"16\" height=\"18\" rx=\"2.5\"/><path d=\"M4 9h16\"/><circle cx=\"10\" cy=\"15\" r=\"2.2\"/><circle cx=\"15\" cy=\"14.5\" r=\"1.6\"/><path d=\"M8 6h3\"/></g>"],"espresso-machines":["0 0 24 24","<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"5\" rx=\"2\"/><path d=\"M13 5.5h4\"/><path d=\"M5 8v13M19 8v13M3 21h18\"/><path d=\"M10 8v1.5h4V8\"/><path d=\"M9.5 14h5v1a2.5 2.5 0 0 1-5 0z\"/></g>"],"pourover-machines":["0 0 24 24","<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"4\" y=\"3\" width=\"5\" height=\"18\" rx=\"1.5\"/><path d=\"M9 4h9a2 2 0 0 1 2 2v1a2 2 0 0 1-2 2H9\"/><path d=\"M15 9v1.5\"/><path d=\"M12 13h6v2.5a3 3 0 0 1-6 0z\"/><path d=\"M9 21h11\"/></g>"],"beans":["0 0 24 24","<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"rotate(45 8 8)\"><ellipse cx=\"8\" cy=\"8\" rx=\"3.25\" ry=\"5\"/><path d=\"M8 4.5c-1.1 1.2 1.1 5.8 0 7\"/></g><g transform=\"rotate(45 16 16)\"><ellipse cx=\"16\" cy=\"16\" rx=\"3.25\" ry=\"5\"/><path d=\"M16 12.5c-1.1 1.2 1.1 5.8 0 7\"/></g></g>"],"pourover-accessories":["0 0 24 24","<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M11.5 6.5V5\"/><path d=\"M10 9V7.5a.5.5 0 0 1 .5-.5h2a.5.5 0 0 1 .5.5V9\"/><path d=\"M9 9h5l2 11H7z\"/><path d=\"M15.2 11.5h1.8a2 2 0 0 1 2 2v1.5a2 2 0 0 1-2 2h-.6\"/><path d=\"M7.4 17.5C5.2 17.5 4.3 15.5 3.9 13L3 8.5\"/><path d=\"M5 22h14\"/></g>"],"espresso-accessories":["0 0 24 24","<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 4.5a2.75 2.75 0 0 0-2.75 2.75c0 1.8 1.5 2.75 1.5 4.75h2.5c0-2 1.5-2.95 1.5-4.75A2.75 2.75 0 0 0 12 4.5z\"/><ellipse cx=\"12\" cy=\"14\" rx=\"7\" ry=\"2\"/><path d=\"M5 14v3c0 1.1 3.1 2 7 2s7-.9 7-2v-3\"/></g>"],"cups":["0 0 24 24","<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 2.5v2.5M13 2.5v2.5\"/><path d=\"M5 8h12v4a6 6 0 0 1-12 0z\"/><path d=\"M17 9.5h1a2.5 2.5 0 0 1 0 5h-1.4\"/><path d=\"M3 21h17\"/></g>"],"tumblers":["0 0 24 24","<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"8\" y=\"2\" width=\"8\" height=\"3\" rx=\"1\"/><rect x=\"7\" y=\"7\" width=\"10\" height=\"15\" rx=\"3\"/><path d=\"M7 12h10\"/></g>"],"grinders":["0 0 24 24","<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 9V5h6\"/><rect x=\"18\" y=\"2.5\" width=\"3\" height=\"5\" rx=\"1.5\"/><rect x=\"7\" y=\"9\" width=\"10\" height=\"13\" rx=\"2.5\"/><path d=\"M7 17h10\"/></g>"]};
const catIcon=c=>{ const i=CAT_ICON[c.id]; return i?`<svg class="cat-ico" viewBox="${i[0]}" aria-hidden="true">${i[1]}</svg>`:""; };
/* every category gets a card: its mark on its Sadu colour and its name once; the ones not in stock yet carry a small "coming soon" tag */
function catRail(){
  const order=[...CATS.filter(c=>inCat(c).length),...CATS.filter(c=>!inCat(c).length)];
  const cards=order.map(c=>{ const n=inCat(c).length, bd=BANDS[c.band]||BANDS.cream;
    // the light "cream" cards sit a step darker here, so the picture area stands apart from the name strip below it
    const tb=c.band==="cream"?"#CDBDA8":bd[0];
    return `<li class="tile cat"><a href="#shop-${c.id}" style="--tb:${tb};--tf:${bd[1]}">
      <span class="tile-img">${catIcon(c)}${n?"":`<span class="tile-flag">${t("soon_short")}</span>`}</span>
      <span class="tile-txt"><b>${esc(L(c.short||c.name))}</b></span></a></li>`; }).join("");
  return rail("catRail",t("cats_h"),cards);
}
function brandRail(){
  const bs=brands(); if(!bs.length) return "";
  const cards=bs.map(b=>{ const p=b.items[0];
    return `<li class="tile brand"><a href="#brand-${b.id}">
      <span class="tile-img" aria-hidden="true">${p?`<img src="${p.img}" alt="" ${p.fit==="contain"?'class="contain"':""} loading="lazy" decoding="async" width="400" height="400">`:""}</span>
      <span class="tile-txt"><b dir="auto">${esc(b.name)}</b><span>${t("n_products",b.items.length)}</span></span></a></li>`; }).join("");
  return rail("brandRail",t("brands_h"),cards);
}
function railState(){
  $$(".rail").forEach(r=>{ const max=r.scrollWidth-r.clientWidth, x=Math.abs(r.scrollLeft);
    $$(`[data-rail="${r.id}"]`).forEach(b=>{ b.disabled=b.dataset.dir==="-1"?x<4:x>max-4; });
    r.closest(".rail-sec").classList.toggle("fits",max<4); });
}
document.addEventListener("click",e=>{
  const b=e.target.closest("[data-rail]"); if(!b) return;
  const r=document.getElementById(b.dataset.rail); if(!r) return;
  const step=Math.max(240,r.clientWidth*.8)*(+b.dataset.dir)*(document.documentElement.dir==="rtl"?-1:1);
  r.scrollBy({left:step,behavior:reduce.matches?"auto":"smooth"});
});
document.addEventListener("scroll",e=>{ if(e.target.classList&&e.target.classList.contains("rail")) railState(); },true);
addEventListener("resize",railState);

/* ---- slide-out menu ---- */
let menuFocus=null;
function renderMenu(){
  const catsOpen=curKey().startsWith("shop-");
  const bs=brands(), cur=curKey();
  const link=(h,label,extra="")=>`<li><a href="#${h}" ${cur===h?'aria-current="page"':""}>${label}${extra}</a></li>`;
  $("#menu").innerHTML=`<div class="drawer-head"><h2 id="menuTitle">${t("menu_h")}</h2><button class="x-btn" id="menuClose" type="button" aria-label="${t("menu_close")}"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div>
  <nav class="menu-body" aria-labelledby="menuTitle">
    <h3>${t("m_shop")}</h3><ul class="menu-list">${link("shop",t("all_products"))}
      <li class="menu-group${catsOpen?" open":""}"><button type="button" class="menu-drop" id="menuDrop" aria-expanded="${catsOpen}" aria-controls="menuCats">${t("m_cats")}<svg class="chev" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button>
        <div class="menu-sub" id="menuCats"><ul ${catsOpen?"":"inert"}>${CATS.map(c=>`<li><a href="#shop-${c.id}" ${cur.startsWith("shop-"+c.id)?'aria-current="page"':""}>${catIcon(c)}<span>${esc(L(c.name))}</span>${inCat(c).length?"":`<span class="n n-soon">${t("soon_short")}</span>`}</a></li>`).join("")}</ul></div></li></ul>
    ${bs.length?`<h3>${t("m_brands")}</h3><ul class="menu-list">${bs.map(b=>link("brand-"+b.id,`<bdi>${esc(b.name)}</bdi>`)).join("")}</ul>`:""}
    <h3>${t("m_more")}</h3><ul class="menu-list">${link("delivery",t("nav_delivery"))}${link("about",t("nav_about"))}${link("faq",t("nav_faq"))}${accountsOn()?link("account",sbUser?t("acct_mine"):t("acct_signin")):""}</ul>
    <ul class="menu-social">${socialLinks("soc")}</ul>
  </nav>
  <div class="drawer-foot menu-foot"><a class="btn" href="${wa(t("wa_hello"))}" target="_blank" rel="noopener">${ICON.wa}<span>${t("m_wa")}</span></a><button class="btn ghost" type="button" id="menuLang">${t("lang")}</button></div>`;
}
function openMenu(){
  closeDrawer(); menuFocus=document.activeElement; renderMenu();
  const m=$("#menu"),s=$("#scrim"); m.hidden=false; s.hidden=false;
  requestAnimationFrame(()=>{ m.classList.add("open"); s.classList.add("show"); $("#menuClose").focus(); });
  document.documentElement.style.overflow="hidden"; $("#menuBtn").setAttribute("aria-expanded","true");
}
function closeMenu(back=true){
  const m=$("#menu"),s=$("#scrim"); if(!m||m.hidden) return;
  m.classList.remove("open"); s.classList.remove("show"); document.documentElement.style.overflow=""; $("#menuBtn").setAttribute("aria-expanded","false");
  setTimeout(()=>{ if(!m.classList.contains("open")){ m.hidden=true; if($("#drawer").hidden) s.hidden=true; } },reduce.matches?0:460);
  if(back&&menuFocus&&menuFocus.focus) menuFocus.focus();
}
document.addEventListener("click",e=>{
  if(e.target.closest("#menuBtn")){ e.stopImmediatePropagation(); $("#menu").hidden?openMenu():closeMenu(); return; }
  if(e.target.closest("#menuClose")||(e.target.id==="scrim"&&!$("#menu").hidden)){ closeMenu(); return; }
  if(e.target.closest("#menuLang")){ closeMenu(false); $("#langBtn").click(); return; }
  if(e.target.closest("#menu a")) closeMenu(false);
},true);
/* the categories fold open and shut inside the menu */
document.addEventListener("click",e=>{
  const d=e.target.closest("#menuDrop"); if(!d) return;
  const g=d.closest(".menu-group"), open=!g.classList.contains("open");
  g.classList.toggle("open",open); d.setAttribute("aria-expanded",String(open));
  const ul=g.querySelector(".menu-sub ul"); if(open) ul.removeAttribute("inert"); else ul.setAttribute("inert","");
});
document.addEventListener("keydown",e=>{
  const m=$("#menu"); if(!m||m.hidden) return;
  if(e.key==="Escape"){ closeMenu(); return; }
  if(e.key==="Tab"){ const f=$$("#menu a,#menu button").filter(x=>x.offsetParent); if(!f.length) return; const a=f[0],z=f[f.length-1];
    if(e.shiftKey&&document.activeElement===a){ e.preventDefault(); z.focus(); } else if(!e.shiftKey&&document.activeElement===z){ e.preventDefault(); a.focus(); } }
});
/* ===== cart ===== */
const sub=()=>cart.reduce((s,l)=>s+(byId[l.id]?byId[l.id].price*l.qty:0),0);
const count=()=>cart.reduce((s,l)=>s+l.qty,0);
const fee=s=>s===0||(CONFIG.freeOver&&s>=CONFIG.freeOver)?0:CONFIG.fee;
function saveCart(){ store.set("kafei-cart2",cart); updateCount(); }
function updateCount(){ $("#cartCount").textContent=count(); $("#cartSr").textContent=t("cart_n",count()); }
function addToCart(id,q=1,color=null){ const p=byId[id]; if(!p||p.price==null||p.out) return; let c=null;
  if(p.colors&&p.colors.length){ c=colorOf(p,color)||firstColor(p); if(!c||c.out) return; }
  const k=lineKey({id,color:c&&c.id}), l=cart.find(x=>lineKey(x)===k); if(l) l.qty=Math.min(99,l.qty+q); else cart.push(c?{id,qty:q,color:c.id}:{id,qty:q}); saveCart(); replay($("#cartCount"),"tick"); toast(t("added",cName(p,c))); if(typeof track==="function") track("add_to_cart",{value:p.price/1000,item:id}); }
/* restart a one-shot CSS animation (the stylesheet turns these off for reduced motion) */
function replay(el,cls){ if(!el) return; el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); el.addEventListener("animationend",()=>el.classList.remove(cls),{once:true}); }
let toastT; function toast(m){ const e=$("#toast"); e.textContent=m; e.classList.add("show"); clearTimeout(toastT); toastT=setTimeout(()=>e.classList.remove("show"),3200); }

function field(id,label,o={}){ const req=o.req!==false;
  return `<div class="f ${o.full?"full":""}"><label for="${id}">${label}${req?' <span class="req" aria-hidden="true">*</span>':""}</label>${o.type==="textarea"?`<textarea id="${id}"></textarea>`:`<input id="${id}" type="text" ${req?'required aria-required="true"':""} ${o.auto?`autocomplete="${o.auto}"`:""} ${o.mode?`inputmode="${o.mode}"`:""}>`}<p class="err" id="${id}-err" hidden></p></div>`; }
/* ===== discount code (checked again by the server when paying) ===== */
let promo=null;
/* a code only counts the products it applies to (the owner can mark some "no discount codes") */
const codeSub=()=>cart.reduce((a,l)=>{ const p=byId[l.id]; return a+(p&&!p.noCode&&p.price!=null?p.price*l.qty:0); },0);
const skipNames=()=>[...new Set(cart.filter(l=>byId[l.id]&&byId[l.id].noCode).map(l=>L(byId[l.id].name)))];
const disc=s=>{ if(!promo||!s) return 0; const b=Math.min(codeSub(),s); return promo.kind==="percent"?Math.round(b*promo.value/100):Math.min(promo.value,b); };
const promoLabel=p=>p.kind==="percent"?`${p.value}%`:money(p.value);
const coTotals=(s,f)=>`<dt>${t("subtotal")}</dt><dd class="num">${money(s)}</dd>${promo?`<dt>${esc(t("code_line",promo.code))}</dt><dd class="num">−${money(disc(s))}</dd>`:""}<dt>${t("delivery")}</dt><dd>${f?money(f):t("free")}</dd><dt class="grand">${t("total")}</dt><dd class="grand num">${money(s-disc(s)+f)}</dd>`;
/* the payment choices the owner switched on (all of them on a page with no server) */
const payList=()=>{ const p=CONFIG.payments?CONFIG.pay:{online:true,cod:false}; const l=[...(p.online?["knet","card","apple"]:[]),...(p.cod?["cod"]:[])]; return l.length?l:["knet","card","apple"]; };
function coRefresh(){ const s=sub(),f=fee(s),d=$("#coTotals"),p=$("#coPay"),i=$("#code"),b=$("#codeBtn");
  if(d) d.innerHTML=coTotals(s,f); if(p) p.textContent=money(s-disc(s)+f);
  if(i){ i.readOnly=!!promo; if(promo) i.value=promo.code; } if(b) b.textContent=promo?t("code_remove"):t("code_apply"); }
async function applyPromo(){
  const i=$("#code"), m=$("#code-msg"), b=$("#codeBtn");
  if(promo){ promo=null; m.textContent=""; coRefresh(); i.value=""; i.focus(); return; }
  const code=i.value.trim(); if(!code){ m.textContent=t("code_need"); i.focus(); return; }
  b.disabled=true;
  try{ const r=await fetch("/api/discount",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({code,phone:($("#phone")||{}).value||"",sub:sub()})});
    const d=await r.json().catch(()=>({}));
    if(r.ok&&d.code&&!codeSub()) m.textContent=t("code_none");
    else if(r.ok&&d.code){ promo=d; const sk=skipNames(); m.textContent=t("code_on",d.code,promoLabel(d))+(sk.length?" "+t("code_skip",sk.join(lang==="ar"?"، ":", ")):""); coRefresh(); }
    else m.textContent=d.message||t("code_fail");
  }catch(e){ m.textContent=t("code_fail"); }
  b.disabled=false;
}
document.addEventListener("click",e=>{ if(e.target.closest("#codeBtn")) applyPromo(); });
document.addEventListener("keydown",e=>{ if(e.key==="Enter"&&e.target.id==="code"){ e.preventDefault(); if(!promo) applyPromo(); } });
function viewCheckout(){
  if(!cart.length) return `<div class="wrap page-head"><h1 class="display">${t("co_h")}</h1><div class="empty"><p>${t("co_empty")}</p><a class="btn" href="#shop">${t("shop_all")}</a></div></div>`;
  const s=sub(), f=fee(s);
  return `<div class="wrap page-head"><ol class="crumbs"><li><a href="#home">${t("home")}</a></li><li aria-current="page">${t("co_h")}</li></ol><h1 class="display">${t("co_h")}</h1></div>
  <div class="wrap co"><form id="coForm" novalidate><div id="errSum"></div>
    <fieldset><legend>${t("co_contact")}</legend><div class="fgrid">${field("name",t("f_name"),{auto:"name",full:true})}
      <div class="f full"><label for="phone">${t("f_phone")} <span class="req" aria-hidden="true">*</span></label><div class="tel"><span>+965</span><input id="phone" type="tel" inputmode="tel" autocomplete="tel-national" required aria-required="true" aria-describedby="phone-help" maxlength="9"></div><p class="help" id="phone-help">${t("f_phone_help")}</p><p class="err" id="phone-err" hidden></p></div></div></fieldset>
    <fieldset><legend>${t("co_addr")}</legend><div class="fgrid">
      <div class="f"><label for="gov">${t("f_gov")} <span class="req" aria-hidden="true">*</span></label><select id="gov" required aria-required="true"><option value="">${t("f_choose")}</option>${GOVS.map(g=>`<option value="${g[0]}">${lang==="ar"?g[2]:g[1]}</option>`).join("")}</select><p class="err" id="gov-err" hidden></p></div>
      ${field("area",t("f_area"))}${field("block",t("f_block"),{mode:"numeric"})}${field("street",t("f_street"))}${field("avenue",t("f_avenue"),{req:false})}${field("house",t("f_house"))}${field("notes",t("f_notes"),{type:"textarea",req:false,full:true})}</div></fieldset>
    <fieldset><legend>${t("code_l")}</legend><div class="codebox"><input id="code" type="text" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="20" aria-describedby="code-msg" value="${promo?esc(promo.code):""}" ${promo?"readonly":""}><button class="btn ghost" type="button" id="codeBtn">${promo?t("code_remove"):t("code_apply")}</button></div><p class="help" id="code-msg" aria-live="polite">${promo?esc(t("code_on",promo.code,promoLabel(promo))):""}</p></fieldset>
    <fieldset><legend>${t("co_pay")}</legend><div class="radios">${payList().map((m,i)=>`<label class="radio"><input type="radio" name="pay" value="${m}" ${i===0?"checked":""}><span>${t("pay_"+m)}</span></label>`).join("")}</div></fieldset>
    <button class="btn" type="submit" style="width:100%;min-height:58px">${t("place")}, <span class="num" id="coPay">${money(s-disc(s)+f)}</span></button><p class="demo">${t(CONFIG.payments?"demo_live":"demo")}</p><p class="demo">${lang==="ar"?`بالدفع فأنت توافق على <a href="/terms">شروط البيع</a> و<a href="/returns">سياسة الإرجاع</a>.`:`By paying you agree to our <a href="/terms">terms of sale</a> and <a href="/returns">returns policy</a>.`}</p>
  </form>
  <aside class="summary" aria-labelledby="sumH"><h2 id="sumH">${t("cart_h")}</h2>${cart.map(l=>`<p style="display:flex;justify-content:space-between;gap:12px;padding:6px 0"><span>${l.qty} × ${esc(cName(byId[l.id],colorOf(byId[l.id],l.color)))}</span><span class="num">${money(byId[l.id].price*l.qty)}</span></p>`).join("")}
    <dl class="totals" id="coTotals" style="margin-top:12px">${coTotals(s,f)}</dl></aside></div>`;
}
function viewOrder(){
  if(!lastOrder) return viewShop();
  return `<div class="wrap page-head"><h1 class="display">${t("ok_h",lastOrder.id)}</h1><p style="margin-top:18px;max-width:50ch">${t("ok_p")}</p><p style="display:flex;flex-wrap:wrap;gap:10px;margin-top:28px"><a class="btn" href="${lastOrder.wa}" target="_blank" rel="noopener">${ICON.wa}<span>${t("ok_send")}</span></a><a class="btn ghost" href="#shop">${t("ok_back")}</a></p></div>`;
}
/* ===== drawer ===== */
let lastFocus=null;
function renderDrawer(){
  const d=$("#drawer"), s=sub(), f=fee(s);
  d.innerHTML=`<div class="drawer-head"><h2 id="drawerTitle">${t("cart_h")}</h2><button class="x-btn" type="button" id="drawerClose" aria-label="${t("close")}">${ICON.close}</button></div>
  <div class="drawer-body">${cart.length?cart.map(l=>{const p=byId[l.id],k=esc(lineKey(l));return `<div class="line"><img src="${lineImg(l)}" alt="" loading="lazy"><div><h3>${esc(cName(p,colorOf(p,l.color)))}</h3><div class="ctl"><div class="stepper" role="group" aria-label="${t("qty")}"><button type="button" data-q="${k}" data-d="-1" aria-label="${t("dec")}">−</button><output>${l.qty}</output><button type="button" data-q="${k}" data-d="1" aria-label="${t("inc")}">+</button></div><button class="linkbtn" type="button" data-rm="${k}">${t("remove")}</button></div></div><span class="num">${money(p.price*l.qty)}</span></div>`}).join(""):`<div class="empty"><p>${t("empty")}</p><a class="btn" href="https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(t("wa_hello"))}" target="_blank" rel="noopener">${ICON.wa}<span>${t("ask_price")}</span></a><a class="btn ghost" href="#shop" data-close>${t("shop_all")}</a></div>`}</div>
  ${cart.length?`<div class="drawer-foot"><dl class="totals"><dt>${t("subtotal")}</dt><dd class="num">${money(s)}</dd><dt>${t("delivery")}</dt><dd>${f?money(f):t("free")}</dd><dt class="grand">${t("total")}</dt><dd class="grand num">${money(s+f)}</dd></dl><a class="btn" href="#checkout" data-close>${t("checkout")}</a></div>`:""}`;
}
function openDrawer(){ lastFocus=document.activeElement; renderDrawer(); const d=$("#drawer"),s=$("#scrim"); d.hidden=false; s.hidden=false; requestAnimationFrame(()=>{d.classList.add("open");s.classList.add("show");$("#drawerClose").focus();}); document.documentElement.style.overflow="hidden"; }
function closeDrawer(){ const d=$("#drawer"),s=$("#scrim"); if(d.hidden) return; d.classList.remove("open"); s.classList.remove("show"); document.documentElement.style.overflow=""; setTimeout(()=>{ if(!d.classList.contains("open")){d.hidden=true;s.hidden=true;} },reduce.matches?0:460); if(lastFocus&&lastFocus.isConnected) lastFocus.focus(); }
function setQty(key,q){ const l=cart.find(x=>lineKey(x)===key); if(!l) return; if(q<=0) cart=cart.filter(x=>x!==l); else l.qty=Math.min(99,q); saveCart(); renderDrawer(); }

/* ===== checkout ===== */
const RULES={name:v=>v.trim().length>=2,phone:v=>/^[4569]\d{7}$/.test(v.replace(/\D/g,"")),gov:v=>!!v,area:v=>v.trim().length>=2,block:v=>v.trim().length>=1,street:v=>v.trim().length>=1,house:v=>v.trim().length>=1};
function validate(id){ const el=document.getElementById(id); if(!el) return true; const ok=RULES[id](el.value), er=document.getElementById(id+"-err"); el.setAttribute("aria-invalid",ok?"false":"true"); const desc=[id==="phone"?"phone-help":"",ok?"":id+"-err"].filter(Boolean).join(" "); if(desc) el.setAttribute("aria-describedby",desc); else el.removeAttribute("aria-describedby"); if(er){er.hidden=ok;er.textContent=ok?"":t("e_"+id);} return ok; }
function submitCheckout(e){
  e.preventDefault(); const bad=Object.keys(RULES).filter(id=>!validate(id)); const box=$("#errSum");
  if(bad.length){ box.innerHTML=`<div class="err-summary" role="alert" tabindex="-1" id="errBox"><h2>${t("e_sum",bad.length)}</h2><ul>${bad.map(id=>`<li><a href="#${id}" data-focus="${id}">${t("e_"+id)}</a></li>`).join("")}</ul></div>`; $("#errBox").focus(); return; }
  const v=id=>document.getElementById(id).value.trim(), g=GOVS.find(x=>x[0]===v("gov")), s=sub(), f=fee(s);
  const lines=[t("wa_order"),...cart.map(l=>`• ${l.qty} × ${cName(byId[l.id],colorOf(byId[l.id],l.color))}: ${money(byId[l.id].price*l.qty)}`),...(promo?[`${t("code_line",promo.code)}: −${money(disc(s))}`]:[]),`${t("delivery")}: ${f?money(f):t("free")}`,`${t("total")}: ${money(s-disc(s)+f)}`,`${t("f_name")}: ${v("name")}`,`${t("f_phone")}: +965 ${v("phone")}`,`${t("co_addr")}: ${lang==="ar"?g[2]:g[1]}, ${v("area")}, ${t("f_block")} ${v("block")}, ${t("f_street")} ${v("street")}${v("avenue")?", "+v("avenue"):""}, ${v("house")}`,`${t("co_pay")}: ${t("pay_"+$("input[name=pay]:checked").value)}`];
  if(sbUser&&$("#saveAddr")&&$("#saveAddr").checked) saveProfile({name:v("name"),phone:v("phone").replace(/\D/g,""),gov:v("gov"),area:v("area"),block:v("block"),street:v("street"),avenue:v("avenue"),house:v("house"),notes:v("notes")},true);
  const method=$("input[name=pay]:checked").value;
  if(CONFIG.payments){ if(method==="cod") placeCod(v,g,lines,s,f); else startPayment(method,v,g,lines); return; }
  lastOrder={id:"KF-"+(20000+Math.floor(Math.random()*79999)),wa:wa(lines.join("\n"))};
  demoRecordOrder({id:lastOrder.id,status:"sent",method:"cod",total_fils:s+f,items:cart.map(l=>({id:l.id,color:l.color,name:cName(byId[l.id],colorOf(byId[l.id],l.color)),qty:l.qty}))});
  cart=[]; saveCart(); go("order");
}
async function placeCod(v,g,lines,s,f){
  const btn=$("#coForm button[type=submit]"); btn.disabled=true;
  let id=null;
  try{ const tok=await sbToken(), hd={"Content-Type":"application/json"}; if(tok) hd.Authorization="Bearer "+tok;
    const ctl=new AbortController(), timer=setTimeout(()=>ctl.abort(),6000);
    const r=await fetch(CONFIG.payments.cod,{method:"POST",headers:hd,signal:ctl.signal,body:JSON.stringify({items:cart.map(l=>({id:l.id,qty:l.qty,color:l.color})),lang,code:promo?promo.code:undefined,customer:{name:v("name"),phone:v("phone")},address:{gov:g[0],area:v("area"),block:v("block"),street:v("street"),avenue:v("avenue"),house:v("house"),notes:v("notes")}})});
    clearTimeout(timer); const d=await r.json().catch(()=>({})); if(r.ok&&d.orderId) id=d.orderId;
  }catch(e){}
  // the order still goes to WhatsApp if the server could not record it
  id=id||"KF-"+(20000+Math.floor(Math.random()*79999));
  lastOrder={id,wa:wa([lines[0]+" ("+id+")",...lines.slice(1)].join("\n"))};
  demoRecordOrder({id,status:"sent",method:"cod",total_fils:s+f,items:cart.map(l=>({id:l.id,color:l.color,name:cName(byId[l.id],colorOf(byId[l.id],l.color)),qty:l.qty}))});
  cart=[]; saveCart(); go("order");
}
async function startPayment(method,v,g,lines){
  const btn=$("#coForm button[type=submit]"), box=$("#errSum"), label=btn.innerHTML;
  btn.disabled=true; btn.innerHTML=`<span>${t("paying")}</span>`;
  const body={items:cart.map(l=>({id:l.id,qty:l.qty,color:l.color})),method,lang,code:promo?promo.code:undefined,customer:{name:v("name"),phone:v("phone")},
    address:{gov:g[1],area:v("area"),block:v("block"),street:v("street"),avenue:v("avenue"),house:v("house"),notes:v("notes")}};
  try{
    const tok=await sbToken(), hd={"Content-Type":"application/json"}; if(tok) hd.Authorization="Bearer "+tok;
    const r=await fetch(CONFIG.payments.checkout,{method:"POST",headers:hd,body:JSON.stringify(body)});
    const d=await r.json().catch(()=>({}));
    if(!r.ok||!d.link) throw new Error(d.message||t("pay_fail"));
    store.set("kafei-pending",{id:d.orderId,total:d.total,method,wa:lines.join("\n"),items:[...new Set(cart.map(l=>l.id))]});
    location.href=d.link;
  }catch(err){
    btn.disabled=false; btn.innerHTML=label;
    box.innerHTML=`<div class="err-summary" role="alert" tabindex="-1" id="errBox"><h2>${esc(err.message||t("pay_fail"))}</h2></div>`;
    $("#errBox").focus();
  }
}

/* ===== the loom: one band open at a time ===== */
function openWeft(id,focus){
  openId=id;
  $$(".weft").forEach(w=>{ const on=w.querySelector("[data-weft]").dataset.weft===id; w.dataset.open=String(on); w.querySelector(".weft-head").setAttribute("aria-expanded",String(on)); const b=w.querySelector(".weft-body"); if(on) b.removeAttribute("inert"); else b.setAttribute("inert",""); });
  if(focus) $(`[data-weft="${id}"]`).focus();
}

/* ===== events ===== */
document.addEventListener("click",e=>{
  const w=e.target.closest("[data-weft]"); if(w){ openWeft(w.dataset.weft); return; }
  const a=e.target.closest("[data-add]"); if(a){ addToCart(a.dataset.add); return; }
  if(e.target.closest("#pdpAdd")){ const ch=$("input[name=pcolor]:checked"); addToCart(e.target.closest("#pdpAdd").dataset.pid,+$("#pq").textContent,ch?ch.value:null); return; }
  const pq=e.target.closest("[data-pq]"); if(pq){ const o=$("#pq"); o.textContent=Math.max(1,Math.min(99,+o.textContent+ +pq.dataset.pq)); return; }
  const q=e.target.closest("[data-q]"); if(q){ const l=cart.find(x=>lineKey(x)===q.dataset.q); if(l) setQty(q.dataset.q,l.qty+ +q.dataset.d); return; }
  const rm=e.target.closest("[data-rm]"); if(rm){ setQty(rm.dataset.rm,0); return; }
  if(e.target.closest("#cartBtn")){ openDrawer(); return; }
  if(e.target.closest("#drawerClose")||e.target.id==="scrim"||e.target.closest("[data-close]")){ closeDrawer(); return; }
  if(e.target.closest("#langBtn")){ lang=lang==="ar"?"en":"ar"; store.set("kafei-lang",lang); applyLang(); pendingFocus=false; render(); replay($("#main"),"lang-in"); return; }
  if(e.target.closest("#promoCode")){ const c=CONFIG.promo, ok=()=>toast(t("promo_copied",c)); try{ navigator.clipboard.writeText(c).then(ok,()=>toast(c)); }catch(err){ toast(c); } return; }
  if(e.target.closest("#copyPhone")){ try{ navigator.clipboard.writeText(CONFIG.phoneDisplay).then(()=>toast(t("copied")),selectPhone); }catch(err){ selectPhone(); } return; }
  const fl=e.target.closest("[data-focus]"); if(fl){ e.preventDefault(); const el=document.getElementById(fl.dataset.focus); el&&el.focus(); }
});
function selectPhone(){ const r=document.createRange(); r.selectNodeContents($("#phoneNum")); const s=getSelection(); s.removeAllRanges(); s.addRange(r); toast(t("copy_fail")); }
document.addEventListener("keydown",e=>{
  const w=e.target.closest&&e.target.closest("[data-weft]");
  if(w&&["ArrowDown","ArrowUp","Home","End"].includes(e.key)){ const ids=P.map(p=>p.id), i=ids.indexOf(w.dataset.weft); const j=e.key==="Home"?0:e.key==="End"?ids.length-1:(i+(e.key==="ArrowDown"?1:-1)+ids.length)%ids.length; e.preventDefault(); $(`[data-weft="${ids[j]}"]`).focus(); return; }
  const d=$("#drawer"); if(d.hidden) return;
  if(e.key==="Escape"){ closeDrawer(); return; }
  if(e.key==="Tab"){ const f=$$("a[href],button:not([disabled]),input,select,textarea",d).filter(x=>x.offsetParent!==null); if(!f.length) return; const first=f[0],last=f[f.length-1]; if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();} else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();} }
});
/* colour swatches: swap the photo, the colour name and the WhatsApp question */
document.addEventListener("change",e=>{
  if(e.target.name!=="pcolor") return; const id=(curKey().match(/^p-(.+)$/)||[])[1], p=byId[id], c=colorOf(p,e.target.value); if(!c) return;
  const img=$(".pdp .vessel img"); if(img){ img.src=c.img||p.img; img.alt=cName(p,c); }
  $$(".pdp [data-detail]").forEach(d=>{ const i=+d.dataset.detail; if(c.details&&c.details[i]){ d.src=c.details[i]; d.alt=`${cName(p,c)}, ${t(i?"d_side":"d_close")}`; } });
  $("#swName").textContent=L(c.name); const a=$("#pdpAsk"); if(a) a.href=wa(t("wa_item",cName(p,c)));
});
document.addEventListener("focusout",e=>{ const id=e.target.id; if(RULES[id]&&e.target.closest("#coForm")&&(e.target.value||e.target.getAttribute("aria-invalid")==="true")) validate(id); });
document.addEventListener("submit",e=>{ if(e.target.id==="coForm") submitCheckout(e); });
applyLang();
/* products from the owner's dashboard: replace the built-in list once they arrive; keep it if they don't.
   The first draw waits for them (up to 1.5 s) so the page, and the hero intro, are drawn once with the right products.
   If they come later, the page is redrawn in place without replaying anything. */
/* (a host without the /api functions answers 404: then checkout sends every order on WhatsApp instead of showing a payment error) */
let booted=false; const boot=()=>{ if(booted) return; booted=true; render(); };
/* a link straight to an inner page draws at once (the pre-built home was cleared for it), unless it names a product only the server knows */
const deepNow=()=>{ if(!document.documentElement.classList.contains("deep")) return false; const h=curKey(); return !(h.startsWith("p-")&&!byId[h.slice(2)])&&!h.startsWith("brand-")&&!cart.some(l=>!byId[l.id]); };   /* a saved cart needs the products first */
if(CONFIG.payments&&CONFIG.payments.products){
  // until the server answers, show nothing rather than the built-in list (it may hold products you've hidden)
  const BUILTIN=P.slice(); P.length=0; for(const k of Object.keys(byId)) delete byId[k];
  const useBuiltin=()=>{ if(P.length) return; BUILTIN.forEach(x=>P.push(x)); P.forEach(x=>byId[x.id]=x); renderFooter(); };
  setTimeout(boot,1500); if(deepNow()) boot();
  fetch(CONFIG.payments.products).then(r=>{
  if(r.status===404||r.status===405){ CONFIG.payments=null; useBuiltin(); if(booted) refreshInPlace(); return null; }
  return r.status===200?r.json():null; }).then(list=>{
  if(!Array.isArray(list)){ useBuiltin(); if(booted) refreshInPlace(); return boot(); }   // no database (204) or no answer: the built-in list
  if(JSON.stringify(list)===JSON.stringify(P)){ renderFooter(); return boot(); }
  P.length=0; list.forEach(x=>P.push(x)); for(const k of Object.keys(byId)) delete byId[k]; P.forEach(x=>byId[x.id]=x);
  const have=new Set(cart.map(lineKey)); cart=cart.filter(okLine);
  for(const l of cartSaved) if(!have.has(lineKey(l))&&okLine(l)) cart.push(l);
  updateCount(); renderFooter(); if(booted) refreshInPlace(); else boot();
}).catch(()=>{ useBuiltin(); if(booted) refreshInPlace(); boot(); }); } else boot();
/* the delivery price, payment choice and hidden categories the owner set in the dashboard */
if(CONFIG.payments&&CONFIG.payments.settings) fetch(CONFIG.payments.settings).then(r=>r.status===200?r.json():null).then(d=>{
  if(!d||!Number.isInteger(d.fee)) return; const free=Number.isInteger(d.freeOver)&&d.freeOver>0?d.freeOver:null;
  const pay=d.pay&&(d.pay.online===true||d.pay.cod===true)?{online:d.pay.online===true,cod:d.pay.cod===true}:CONFIG.pay;
  /* categories the owner hid in the dashboard leave the menu, shop, footer and "coming soon" line */
  const hide=Array.isArray(d.hiddenCats)?d.hiddenCats.filter(c=>CATS_ALL.some(x=>x.id===c)):[], cats=CATS_ALL.filter(c=>!hide.includes(c.id));
  const sameCats=cats.length===CATS.length&&cats.every((c,i)=>CATS[i]===c);
  if(d.fee===CONFIG.fee&&free===CONFIG.freeOver&&pay.online===CONFIG.pay.online&&pay.cod===CONFIG.pay.cod&&sameCats) return; CONFIG.fee=d.fee; CONFIG.freeOver=free; CONFIG.pay=pay;
  if(!sameCats){ CATS.length=0; cats.forEach(c=>CATS.push(c)); renderFooter(); }
  if(booted) refreshInPlace(); }).catch(()=>{});
})();


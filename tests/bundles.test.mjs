// Bundles: a set of bags sold at one price, with no stock of its own: it sells while every bag inside has stock,
// a sale takes stock from those bags only, discount codes skip it,
// and the shop shows what's inside and what it would cost bag by bag. Placeholder products only.
// Run: node tests/bundles.test.mjs   (offline; uses the fake Supabase and a fake MyFatoorah)
import assert from "node:assert/strict";
import { Readable } from "node:stream";
process.env.FAKE_EMPTY = "1";
const { start, db } = await import("./fake-supabase.mjs");
process.env.SUPABASE_URL = "http://127.0.0.1:4922"; process.env.SUPABASE_SERVICE_ROLE_KEY = "service-test-key"; process.env.ADMIN_EMAILS = "owner@kafei.test";
process.env.MYFATOORAH_API_KEY = "test"; process.env.SITE_URL = "https://kafeikw.com";
const srv = await start(4922);
const realFetch = globalThis.fetch;
globalThis.fetch = async (url, o) => { if (!String(url).includes("myfatoorah.com")) return realFetch(url, o);
  const j = d => new Response(JSON.stringify(d), { status: 200, headers: { "Content-Type": "application/json" } });
  if (String(url).includes("InitiatePayment")) return j({ IsSuccess: true, Data: { PaymentMethods: [{ PaymentMethodId: 1, PaymentMethodCode: "kn" }] } });
  return j({ IsSuccess: true, Data: { PaymentURL: "https://pay.test/x", InvoiceId: 81 } }); };
db.settings.push({ key: "payments", value: { online: true, cod: true } });
// three test bags and one set holding one of each (placeholder names and prices)
const bag = (id, name, price) => ({ id, cat: "beans", sub: "filter", name_en: name, name_ar: name, kind_en: "Coffee beans", kind_ar: "بن", price_fils: price, img: `img/${id}.webp`, fit: "contain", visible: true, sort: 1, colors: [], brand: "Test" });
db.products.push(bag("bag-a", "Bag A", 6500), bag("bag-b", "Bag B", 9000), bag("bag-c", "Bag C", 5250),
  { ...bag("set-abc", "Test Set", 18750), sort: 2 });
db.stock.push({ product_id: "bag-a", units: 20, low_at: 2 }, { product_id: "bag-b", units: 3, low_at: 2 }, { product_id: "bag-c", units: 50, low_at: 2 }, { product_id: "set-abc", units: 1, low_at: 1 });   // a leftover number on the set itself is ignored
db.settings.push({ key: "bundles", value: { "set-abc": [{ id: "bag-a", qty: 1 }, { id: "bag-b", qty: 1 }, { id: "bag-c", qty: 1 }] } });
db.codes.push({ code: "KAFEI10", kind: "percent", value: 10, once_per_customer: false, min_order_fils: null, ends_at: null, active: true });
const checkout = (await import("../api/checkout.js")).default, cod = (await import("../api/order-cod.js")).default, products = (await import("../api/products.js")).default;
const units = id => db.stock.find(s => s.product_id === id).units;
function call(h, { method = "POST", url = "/", token, body } = {}) {
  return new Promise(ok => { const req = Readable.from(body ? [JSON.stringify(body)] : []); req.method = method; req.url = url; req.headers = { ...(token ? { authorization: "Bearer " + token } : {}), "x-forwarded-for": "1.1.1.4" };
    const res = { statusCode: 0, setHeader() {}, end(b) { ok({ status: this.statusCode, body: b ? JSON.parse(b) : null }); } }; h(req, res); });
}
const results = []; const check = async (n, fn) => { try { await fn(); results.push(["PASS", n]); } catch (e) { results.push(["FAIL", n + ": " + e.message]); } };
const order = (items, extra = {}) => ({ method: "knet", lang: "en", items, customer: { name: "Test Buyer", phone: "66001166" }, address: { gov: "capital", area: "Salmiya", block: "1", street: "2", house: "3" }, ...extra });

await check("the shop shows what's inside and the price bag by bag", async () => {
  const s = (await call(products, { method: "GET" })).body.find(p => p.id === "set-abc");
  assert.equal(s.noCode, true); assert.equal(s.bundle.separate, 20750);
  assert.deepEqual(s.bundle.items.map(x => x.id), ["bag-a", "bag-b", "bag-c"]); assert.equal(s.out, undefined); });
await check("a set is priced as one line; delivery is charged under KWD 20 when nothing is saved", async () => {
  const r = await call(checkout, { body: order([{ id: "set-abc", qty: 1 }]) }); assert.equal(r.status, 200, JSON.stringify(r.body));
  assert.equal(r.body.total, "20.250"); });                         // 18.750 + 1.500
await check("KAFEI10 doesn't come off a set", async () => {
  const r = await call(checkout, { body: order([{ id: "set-abc", qty: 1 }], { code: "KAFEI10" }) }); assert.equal(r.status, 400);
  const mixed = await call(checkout, { body: order([{ id: "set-abc", qty: 1 }, { id: "bag-a", qty: 1 }], { code: "KAFEI10" }) });
  assert.equal(mixed.status, 200, JSON.stringify(mixed.body)); assert.equal(mixed.body.total, "26.100"); });   // 25.250 - 0.650 (10% of the single bag only) + 1.500
await check("an order line names the bags inside (for the cards)", async () => {
  const r = await call(cod, { body: order([{ id: "set-abc", qty: 1 }], { method: "cod" }) }); assert.equal(r.status, 200, JSON.stringify(r.body));
  const o = db.orders.at(-1); assert.match(o.items[0].name, /Test Set \(Bag A \+ Bag B \+ Bag C\)/);
  assert.deepEqual(o.items[0].contains.map(c => c.id), ["bag-a", "bag-b", "bag-c"]); });
await check("selling a set takes stock from each bag only, not from the set", async () => {
  assert.equal(units("set-abc"), 1); assert.equal(units("bag-a"), 19); assert.equal(units("bag-b"), 2); assert.equal(units("bag-c"), 49); });
await check("a set can't take more bags than are left, counting single bags in the same cart", async () => {
  const r = await call(checkout, { body: order([{ id: "set-abc", qty: 1 }, { id: "bag-b", qty: 2 }]) }); assert.equal(r.status, 400);
  assert.match(r.body.message, /Bag B/);
  assert.equal((await call(checkout, { body: order([{ id: "set-abc", qty: 2 }]) })).status, 200);   // 2 sets: more than the 1 on the set, fine while the bags last
  assert.equal((await call(checkout, { body: order([{ id: "set-abc", qty: 3 }]) })).status, 400); });   // only 2 of Bag B left
await check("when a bag runs out, the set shows sold out", async () => {
  db.stock.find(s => s.product_id === "bag-b").units = 0;
  const s = (await call(products, { method: "GET" })).body.find(p => p.id === "set-abc"); assert.equal(s.out, true);
  assert.equal((await call(checkout, { body: order([{ id: "set-abc", qty: 1 }]) })).status, 400); });

srv.close();
for (const [s, n] of results) console.log(s, n);
const failed = results.filter(r => r[0] === "FAIL").length;
console.log(`\n${results.length - failed} passed, ${failed} failed`); process.exit(failed ? 1 : 0);

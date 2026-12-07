// Delivery price: the owner sets it in the dashboard, and checkout, the shop page and the order total all follow it.
// Run: node tests/delivery.test.mjs   (offline; uses the fake Supabase and a fake MyFatoorah)
import assert from "node:assert/strict";
import { Readable } from "node:stream";
process.env.FAKE_EMPTY = "1";
const { start, db } = await import("./fake-supabase.mjs");
process.env.SUPABASE_URL = "http://127.0.0.1:4917"; process.env.SUPABASE_SERVICE_ROLE_KEY = "service-test-key"; process.env.ADMIN_EMAILS = "owner@kafei.test";
process.env.MYFATOORAH_API_KEY = "test"; process.env.SITE_URL = "https://kafeikw.com";
const srv = await start(4917);
let lastInvoice = null; const realFetch = globalThis.fetch;
globalThis.fetch = async (url, o) => { if (!String(url).includes("myfatoorah.com")) return realFetch(url, o);
  const j = d => new Response(JSON.stringify(d), { status: 200, headers: { "Content-Type": "application/json" } });
  if (String(url).includes("InitiatePayment")) return j({ IsSuccess: true, Data: { PaymentMethods: [{ PaymentMethodId: 1, PaymentMethodCode: "kn" }] } });
  lastInvoice = JSON.parse(o.body); return j({ IsSuccess: true, Data: { PaymentURL: "https://pay.test/x", InvoiceId: 78 } }); };
const admin = (await import("../api/admin.js")).default, checkout = (await import("../api/checkout.js")).default, settings = (await import("../api/settings.js")).default;
const { cleanDelivery } = await import("../api/admin.js");
function call(h, { method = "POST", url = "/", token, body } = {}) {
  return new Promise(ok => { const req = Readable.from(body ? [JSON.stringify(body)] : []); req.method = method; req.url = url; req.headers = { ...(token ? { authorization: "Bearer " + token } : {}), "x-forwarded-for": "1.1.1.1" };
    const res = { statusCode: 0, setHeader() {}, end(b) { ok({ status: this.statusCode, body: b ? JSON.parse(b) : null }); } }; h(req, res); });
}
const results = []; const check = async (n, fn) => { try { await fn(); results.push(["PASS", n]); } catch (e) { results.push(["FAIL", n + ": " + e.message]); } };
// 4.500 a bag in the fake catalogue
const order = qty => ({ method: "knet", lang: "en", items: [{ id: "sias-cattopia", qty }], customer: { name: "Test Buyer", phone: "66001144" }, address: { gov: "capital", area: "Salmiya", block: "1", street: "2", house: "3" } });

await check("with nothing saved, delivery is the prices.json default (KWD 1.500)", async () => {
  const r = await call(checkout, { body: order(2) }); assert.equal(r.status, 200, JSON.stringify(r.body)); assert.equal(r.body.total, "10.500");
  const s = await call(settings, { method: "GET" }); assert.deepEqual(s.body, { fee: 1500, freeOver: null, pay: { online: true, cod: false }, hiddenCats: [] }); });
await check("the dashboard form is checked and turned into fils", async () => {
  assert.deepEqual(cleanDelivery({ fee: "2", free_over: "" }).value, { fee_fils: 2000, free_over_fils: null });
  assert.deepEqual(cleanDelivery({ fee: "0", free_over: "9.000" }).value, { fee_fils: 0, free_over_fils: 9000 });
  assert.match(cleanDelivery({ fee: "abc" }).error, /delivery price/);
  assert.match(cleanDelivery({ fee: "" }).error, /delivery price/);
  assert.match(cleanDelivery({ fee: "25" }).error, /delivery price/);
  assert.match(cleanDelivery({ fee: "1.500", free_over: "0.5" }).error, /Free delivery/); });
await check("customers can't change it; the owner can", async () => {
  assert.equal((await call(admin, { token: "customer-token", body: { action: "delivery_price", fee: "0" } })).status, 403);
  const r = await call(admin, { token: "admin-token", body: { action: "delivery_price", fee: "2.000", free_over: "9.000" } });
  assert.equal(r.status, 200, JSON.stringify(r.body)); assert.deepEqual(db.settings[0].value, { fee_fils: 2000, free_over_fils: 9000 }); });
await check("checkout charges the new price, and nothing over the free-delivery limit", async () => {
  const one = await call(checkout, { body: order(1) }); assert.equal(one.body.total, "6.500");          // 4.500 + 2.000
  assert.ok(lastInvoice.InvoiceItems.some(i => i.ItemName === "Delivery" && i.UnitPrice === 2), "delivery line on the invoice");
  const two = await call(checkout, { body: order(2) }); assert.equal(two.body.total, "9.000");          // 9.000 >= 9.000: free
  assert.ok(!lastInvoice.InvoiceItems.some(i => i.ItemName === "Delivery"), "no delivery line when free"); });
await check("the shop page reads the new price", async () => {
  const s = await call(settings, { method: "GET" }); assert.deepEqual(s.body, { fee: 2000, freeOver: 9000, pay: { online: true, cod: false }, hiddenCats: [] }); });
await check("the dashboard shows the current price", async () => {
  const r = await call(admin, { method: "GET", url: "/?days=30", token: "admin-token" }); assert.equal(r.status, 200);
  assert.deepEqual(r.body.deliveryPrice, { feeFils: 2000, freeOverFils: 9000 }); });

srv.close();
for (const [s, n] of results) console.log(s, n);
const failed = results.filter(r => r[0] === "FAIL").length;
console.log(`\n${results.length - failed} passed, ${failed} failed`); process.exit(failed ? 1 : 0);

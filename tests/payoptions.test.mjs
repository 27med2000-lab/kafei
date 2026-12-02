// "How customers pay": the owner switches online payment and cash on delivery on or off; checkout and the shop follow.
// Run: node tests/payoptions.test.mjs   (offline; fake Supabase and a fake MyFatoorah)
import assert from "node:assert/strict";
import { Readable } from "node:stream";
process.env.FAKE_EMPTY = "1";
const { start, db } = await import("./fake-supabase.mjs");
process.env.SUPABASE_URL = "http://127.0.0.1:4919"; process.env.SUPABASE_SERVICE_ROLE_KEY = "service-test-key"; process.env.ADMIN_EMAILS = "owner@kafei.test";
process.env.MYFATOORAH_API_KEY = "test"; process.env.SITE_URL = "https://kafeikw.com";
const srv = await start(4919);
const realFetch = globalThis.fetch;
globalThis.fetch = async (url, o) => { if (!String(url).includes("myfatoorah.com")) return realFetch(url, o);
  const j = d => new Response(JSON.stringify(d), { status: 200, headers: { "Content-Type": "application/json" } });
  if (String(url).includes("InitiatePayment")) return j({ IsSuccess: true, Data: { PaymentMethods: [{ PaymentMethodId: 1, PaymentMethodCode: "kn" }] } });
  return j({ IsSuccess: true, Data: { PaymentURL: "https://pay.test/x", InvoiceId: 79 } }); };
const admin = (await import("../api/admin.js")).default, checkout = (await import("../api/checkout.js")).default,
  cod = (await import("../api/order-cod.js")).default, settings = (await import("../api/settings.js")).default;
function call(h, { method = "POST", token, body } = {}) {
  return new Promise(ok => { const req = Readable.from(body ? [JSON.stringify(body)] : []); req.method = method; req.url = "/"; req.headers = { ...(token ? { authorization: "Bearer " + token } : {}), "x-forwarded-for": "1.1.1.1" };
    const res = { statusCode: 0, setHeader() {}, end(b) { ok({ status: this.statusCode, body: b ? JSON.parse(b) : null }); } }; h(req, res); });
}
const results = []; const check = async (n, fn) => { try { await fn(); results.push(["PASS", n]); } catch (e) { results.push(["FAIL", n + ": " + e.message]); } };
const order = (extra = {}, phone = "66001155") => ({ method: "knet", lang: "en", items: [{ id: "sias-cattopia", qty: 2 }], customer: { name: "Test Buyer", phone }, address: { gov: "capital", area: "Salmiya", block: "1", street: "2", house: "3" }, ...extra });

await check("by default: online payment on, cash on delivery off", async () => {
  assert.deepEqual((await call(settings, { method: "GET" })).body.pay, { online: true, cod: false });
  assert.equal((await call(checkout, { body: order() })).status, 200);
  const c = await call(cod, { body: order() }); assert.equal(c.status, 400); assert.match(c.body.message, /Cash on delivery isn't available/); });
await check("only the owner can change it, and one way to pay must stay on", async () => {
  assert.equal((await call(admin, { token: "customer-token", body: { action: "pay_options", online: false, cod: true } })).status, 403);
  const none = await call(admin, { token: "admin-token", body: { action: "pay_options", online: false, cod: false } }); assert.equal(none.status, 400);
  const r = await call(admin, { token: "admin-token", body: { action: "pay_options", online: false, cod: true } }); assert.equal(r.status, 200, JSON.stringify(r.body)); });
await check("cash only: online checkout is refused, the shop is told, a cash order is recorded", async () => {
  const k = await call(checkout, { body: order() }); assert.equal(k.status, 400); assert.match(k.body.message, /cash on delivery/i);
  assert.deepEqual((await call(settings, { method: "GET" })).body.pay, { online: false, cod: true });
  const c = await call(cod, { body: order() }); assert.equal(c.status, 200, JSON.stringify(c.body));
  const row = db.orders.at(-1); assert.equal(row.status, "cod"); assert.equal(row.total_fils, 9000 + 1500); });
await check("a discount code works on a cash order, once per customer", async () => {
  await call(admin, { token: "admin-token", body: { action: "code_save", code: { code: "KAFEI10", kind: "percent", value: "10", once: true } } });
  const c = await call(cod, { body: order({ code: "kafei10" }, "66001166") }); assert.equal(c.status, 200, JSON.stringify(c.body));
  const row = db.orders.at(-1); assert.equal(row.discount_code, "KAFEI10"); assert.equal(row.discount_fils, 900); assert.equal(row.total_fils, 9000 - 900 + 1500);
  const again = await call(cod, { body: order({ code: "KAFEI10" }, "66001166") }); assert.equal(again.status, 400); assert.match(again.body.message, /already used/); });
await check("the dashboard shows the current choice", async () => {
  const r = await call(admin, { method: "GET", token: "admin-token" }); assert.deepEqual(r.body.payOptions, { online: false, cod: true }); });

srv.close();
for (const [s, n] of results) console.log(s, n);
const failed = results.filter(r => r[0] === "FAIL").length;
console.log(`\n${results.length - failed} passed, ${failed} failed`); process.exit(failed ? 1 : 0);

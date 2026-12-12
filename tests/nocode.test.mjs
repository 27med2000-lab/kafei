// "Discount codes don't apply to this product": the owner ticks it in the dashboard, and the code then only
// takes money off the other items in the cart. Checked by the server, which decides what the customer pays.
// Run: node tests/nocode.test.mjs   (offline; uses the fake Supabase and a fake MyFatoorah)
import assert from "node:assert/strict";
import { Readable } from "node:stream";
process.env.FAKE_EMPTY = "1";
const { start, db } = await import("./fake-supabase.mjs");
process.env.SUPABASE_URL = "http://127.0.0.1:4921"; process.env.SUPABASE_SERVICE_ROLE_KEY = "service-test-key"; process.env.ADMIN_EMAILS = "owner@kafei.test";
process.env.MYFATOORAH_API_KEY = "test"; process.env.SITE_URL = "https://kafeikw.com";
const srv = await start(4921);
let lastInvoice = null; const realFetch = globalThis.fetch;
globalThis.fetch = async (url, o) => { if (!String(url).includes("myfatoorah.com")) return realFetch(url, o);
  const j = d => new Response(JSON.stringify(d), { status: 200, headers: { "Content-Type": "application/json" } });
  if (String(url).includes("InitiatePayment")) return j({ IsSuccess: true, Data: { PaymentMethods: [{ PaymentMethodId: 1, PaymentMethodCode: "kn" }] } });
  lastInvoice = JSON.parse(o.body); return j({ IsSuccess: true, Data: { PaymentURL: "https://pay.test/x", InvoiceId: 80 } }); };
const admin = (await import("../api/admin.js")).default, checkout = (await import("../api/checkout.js")).default, products = (await import("../api/products.js")).default;
function call(h, { method = "POST", url = "/", token, body } = {}) {
  return new Promise(ok => { const req = Readable.from(body ? [JSON.stringify(body)] : []); req.method = method; req.url = url; req.headers = { ...(token ? { authorization: "Bearer " + token } : {}), "x-forwarded-for": "1.1.1.3" };
    const res = { statusCode: 0, setHeader() {}, end(b) { ok({ status: this.statusCode, body: b ? JSON.parse(b) : null }); } }; h(req, res); });
}
const results = []; const check = async (n, fn) => { try { await fn(); results.push(["PASS", n]); } catch (e) { results.push(["FAIL", n + ": " + e.message]); } };
db.codes.push({ code: "KAFEI10", kind: "percent", value: 10, once_per_customer: false, min_order_fils: null, ends_at: null, active: true });
// placeholder products from the fake shop: a KWD 100.000 machine and a KWD 4.500 bag of beans
const MACHINE = "kuvani-maestro", BEANS = "sias-cattopia";
const order = (items, phone = "66001155") => ({ method: "knet", lang: "en", code: "KAFEI10", items, customer: { name: "Test Buyer", phone }, address: { gov: "capital", area: "Salmiya", block: "1", street: "2", house: "3" } });
const both = [{ id: MACHINE, qty: 1 }, { id: BEANS, qty: 2 }];
const machineRow = () => { const r = db.products.find(p => p.id === MACHINE);
  return { id: r.id, name_en: r.name_en, name_ar: r.name_ar, cat: r.cat, sub: r.sub, price: (r.price_fils / 1000).toFixed(3), kind_en: r.kind_en, kind_ar: r.kind_ar, visible: true, img: r.img, colors: r.colors }; };

await check("with nothing marked, the code takes 10% off every item", async () => {
  const r = await call(checkout, { body: order(both) }); assert.equal(r.status, 200, JSON.stringify(r.body));
  assert.equal(r.body.total, "99.600"); });                       // 109.000 - 10.900 + 1.500 delivery
await check("customers can't mark products", async () => {
  assert.equal((await call(admin, { token: "customer-token", body: { action: "product_save", product: { ...machineRow(), no_codes: true } } })).status, 403); });
await check("the owner marks the machine \"no discount codes\"", async () => {
  const r = await call(admin, { token: "admin-token", body: { action: "product_save", product: { ...machineRow(), no_codes: true } } });
  assert.equal(r.status, 200, JSON.stringify(r.body));
  assert.deepEqual(db.settings.find(s => s.key === "no_codes").value, { products: [MACHINE] });
  const d = await call(admin, { method: "GET", url: "/?days=30", token: "admin-token" }); assert.deepEqual(d.body.noCodes, [MACHINE]); });
await check("the shop is told which products codes skip", async () => {
  const list = (await call(products, { method: "GET" })).body;
  assert.equal(list.find(p => p.id === MACHINE).noCode, true); assert.equal(list.find(p => p.id === BEANS).noCode, undefined); });
await check("in a mixed cart the code only comes off the beans", async () => {
  const r = await call(checkout, { body: order(both) }); assert.equal(r.status, 200, JSON.stringify(r.body));
  assert.equal(r.body.total, "109.600");                          // 109.000 - 0.900 + 1.500
  assert.ok(lastInvoice.InvoiceValue === undefined || Math.abs(lastInvoice.InvoiceValue - 109.6) < 0.001); });
await check("a cart with only the machine refuses the code", async () => {
  const r = await call(checkout, { body: order([{ id: MACHINE, qty: 1 }]) }); assert.equal(r.status, 400);
  assert.match(r.body.message, /don't apply/); });
await check("unticking it brings the discount back", async () => {
  const r = await call(admin, { token: "admin-token", body: { action: "product_save", product: { ...machineRow(), no_codes: false } } }); assert.equal(r.status, 200);
  assert.deepEqual(db.settings.find(s => s.key === "no_codes").value, { products: [] });
  assert.equal((await call(checkout, { body: order(both) })).body.total, "99.600"); });

srv.close();
for (const [s, n] of results) console.log(s, n);
const failed = results.filter(r => r[0] === "FAIL").length;
console.log(`\n${results.length - failed} passed, ${failed} failed`); process.exit(failed ? 1 : 0);

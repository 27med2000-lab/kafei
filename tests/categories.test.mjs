// Hiding categories: the owner hides one in the dashboard, and it leaves the shop's products, pages, sitemap and checkout.
// Run: node tests/categories.test.mjs   (offline; uses the fake Supabase and a fake MyFatoorah)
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
const admin = (await import("../api/admin.js")).default, checkout = (await import("../api/checkout.js")).default;
const settings = (await import("../api/settings.js")).default, products = (await import("../api/products.js")).default;
const { appPage } = await import("../api/pages.js");
function call(h, { method = "POST", url = "/", token, body } = {}) {
  return new Promise(ok => { const req = Readable.from(body ? [JSON.stringify(body)] : []); req.method = method; req.url = url; req.headers = { ...(token ? { authorization: "Bearer " + token } : {}), "x-forwarded-for": "1.1.1.2" };
    const res = { statusCode: 0, setHeader() {}, end(b) { ok({ status: this.statusCode, body: b ? JSON.parse(b) : null }); } }; h(req, res); });
}
const results = []; const check = async (n, fn) => { try { await fn(); results.push(["PASS", n]); } catch (e) { results.push(["FAIL", n + ": " + e.message]); } };
const order = { method: "knet", lang: "en", items: [{ id: "sias-cattopia", qty: 1 }], customer: { name: "Test Buyer", phone: "66001144" }, address: { gov: "capital", area: "Salmiya", block: "1", street: "2", house: "3" } };
const shopIds = async () => (await call(products, { method: "GET" })).body.map(p => p.id);

await check("with nothing hidden, beans show and can be bought", async () => {
  assert.deepEqual((await call(settings, { method: "GET" })).body.hiddenCats, []);
  assert.ok((await shopIds()).includes("sias-cattopia"));
  assert.equal((await call(checkout, { body: order })).status, 200);
  assert.ok(await appPage("/shop/beans")); });
await check("customers can't hide categories, and unknown ones are refused", async () => {
  assert.equal((await call(admin, { token: "customer-token", body: { action: "cat_options", hidden: ["beans"] } })).status, 403);
  assert.equal((await call(admin, { token: "admin-token", body: { action: "cat_options", hidden: ["nope"] } })).status, 400);
  assert.equal((await call(admin, { token: "admin-token", body: { action: "cat_options", hidden: "beans" } })).status, 400); });
await check("the owner hides beans", async () => {
  const r = await call(admin, { token: "admin-token", body: { action: "cat_options", hidden: ["beans", "beans", "cups"] } });
  assert.equal(r.status, 200, JSON.stringify(r.body));
  assert.deepEqual(db.settings.find(s => s.key === "categories").value, { hidden: ["beans", "cups"] }); });
await check("the shop page is told, and beans leave the product list", async () => {
  assert.deepEqual((await call(settings, { method: "GET" })).body.hiddenCats, ["beans", "cups"]);
  assert.ok(!(await shopIds()).includes("sias-cattopia")); });
await check("a hidden category's products can't be bought", async () => {
  const r = await call(checkout, { body: order }); assert.notEqual(r.status, 200, JSON.stringify(r.body)); });
await check("its pages and sitemap entries go", async () => {
  assert.equal(await appPage("/shop/beans"), null); assert.equal(await appPage("/shop/beans/filter"), null);
  assert.equal(await appPage("/p/sias-cattopia"), null);
  const map = (await appPage("/sitemap.xml")).body; assert.ok(!map.includes("/shop/beans")); assert.ok(!map.includes("sias-cattopia")); });
await check("the dashboard shows what's hidden", async () => {
  const r = await call(admin, { method: "GET", url: "/?days=30", token: "admin-token" }); assert.deepEqual(r.body.catOptions, { hidden: ["beans", "cups"] }); });
await check("ticking it again brings it back", async () => {
  assert.equal((await call(admin, { token: "admin-token", body: { action: "cat_options", hidden: [] } })).status, 200);
  assert.ok((await shopIds()).includes("sias-cattopia")); assert.equal((await call(checkout, { body: order })).status, 200); });

srv.close();
for (const [s, n] of results) console.log(s, n);
const failed = results.filter(r => r[0] === "FAIL").length;
console.log(`\n${results.length - failed} passed, ${failed} failed`); process.exit(failed ? 1 : 0);

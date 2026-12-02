// Dashboard "Check payments": asks MyFatoorah which methods the account has, owner only, never shows the key.
// Run: node tests/paycheck.test.mjs   (offline; fake Supabase and a fake MyFatoorah)
import assert from "node:assert/strict";
import { Readable } from "node:stream";
process.env.FAKE_EMPTY = "1";
const { start } = await import("./fake-supabase.mjs");
process.env.SUPABASE_URL = "http://127.0.0.1:4918"; process.env.SUPABASE_SERVICE_ROLE_KEY = "service-test-key"; process.env.ADMIN_EMAILS = "owner@kafei.test";
process.env.MYFATOORAH_API_KEY = "secret-live-key-123"; process.env.MYFATOORAH_BASE = "https://api.myfatoorah.com";
const srv = await start(4918);
let answer = null; const realFetch = globalThis.fetch;
globalThis.fetch = async (url, o) => { if (!String(url).includes("myfatoorah.com")) return realFetch(url, o);
  return new Response(JSON.stringify(answer.body), { status: answer.status, headers: { "Content-Type": "application/json" } }); };
const admin = (await import("../api/admin.js")).default;
function call(h, { token, body } = {}) {
  return new Promise(ok => { const req = Readable.from(body ? [JSON.stringify(body)] : []); req.method = "POST"; req.url = "/"; req.headers = { ...(token ? { authorization: "Bearer " + token } : {}) };
    const res = { statusCode: 0, raw: "", setHeader() {}, end(b) { ok({ status: this.statusCode, raw: b || "", body: b ? JSON.parse(b) : null }); } }; h(req, res); });
}
const results = []; const check = async (n, fn) => { try { await fn(); results.push(["PASS", n]); } catch (e) { results.push(["FAIL", n + ": " + e.message]); } };

await check("customers can't run it", async () => {
  answer = { status: 200, body: { IsSuccess: true, Data: { PaymentMethods: [] } } };
  assert.equal((await call(admin, { token: "customer-token", body: { action: "payments_check" } })).status, 403); });
await check("a working live key lists the methods, and says which are missing", async () => {
  answer = { status: 200, body: { IsSuccess: true, Message: "Initiated Successfully!", Data: { PaymentMethods: [{ PaymentMethodCode: "kn", PaymentMethodEn: "KNET" }, { PaymentMethodCode: "vm", PaymentMethodEn: "VISA/MASTER" }] } } };
  const r = await call(admin, { token: "admin-token", body: { action: "payments_check" } });
  assert.equal(r.status, 200); assert.equal(r.body.ok, true); assert.equal(r.body.live, true); assert.equal(r.body.server, "api.myfatoorah.com");
  assert.deepEqual(r.body.has, { knet: true, card: true, apple: false }); assert.deepEqual(r.body.methods, ["KNET", "VISA/MASTER"]);
  assert.ok(!r.raw.includes("secret-live-key-123"), "the key never leaves the server"); });
await check("a refused key comes back as not ok with MyFatoorah's own message", async () => {
  answer = { status: 401, body: { IsSuccess: false, Message: "Unauthorized" } };
  const r = await call(admin, { token: "admin-token", body: { action: "payments_check" } });
  assert.equal(r.body.ok, false); assert.equal(r.body.status, 401); assert.equal(r.body.message, "Unauthorized");
  assert.equal(r.body.testServerAccepts, false); assert.deepEqual(r.body.key, { length: 19, end: "-123", spaces: false, quotesOrBearer: false }); });
await check("a test key refused on live is recognised as a test key", async () => {
  const real = globalThis.fetch;
  globalThis.fetch = async (url, o) => String(url).includes("apitest.myfatoorah.com")
    ? new Response(JSON.stringify({ IsSuccess: true, Data: { PaymentMethods: [] } }), { status: 200 })
    : String(url).includes("myfatoorah.com") ? new Response(JSON.stringify({ IsSuccess: false, Message: "The token is not valid or expired!" }), { status: 401 }) : real(url, o);
  const r = await call(admin, { token: "admin-token", body: { action: "payments_check" } }); globalThis.fetch = real;
  assert.equal(r.body.ok, false); assert.equal(r.body.testServerAccepts, true); assert.ok(!r.raw.includes("secret-live-key-123")); });

srv.close();
for (const [s, n] of results) console.log(s, n);
const failed = results.filter(r => r[0] === "FAIL").length;
console.log(`\n${results.length - failed} passed, ${failed} failed`); process.exit(failed ? 1 : 0);

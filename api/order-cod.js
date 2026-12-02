// POST /api/order-cod  same body as /api/checkout, without a method. Records a cash-on-delivery order
// (status "cod") so the dashboard sees every order, alerts the owner, then returns {orderId, total}.
// Only when the owner has cash on delivery switched on. A discount code is checked here as at checkout.
import { json, readBody, money, buildOrder, applyCode, getCatalogue, saveOrder, userFromToken, bearer, adjustStock, paySettings } from "./_lib.js";

export default async function handler(req, res) {
  if (req.method !== "POST") return json(res, 405, { error: "method", message: "Use POST." });
  const { data: b } = await readBody(req);
  const o = buildOrder(b, await getCatalogue());
  if (o.error) return json(res, o.error.status, o.error.body);
  if (!(await paySettings()).cod) return json(res, 400, { error: "method", message: "Cash on delivery isn't available. Pay online instead." });
  const codeErr = await applyCode(o, b.code).catch(() => "The discount code could not be checked. Try again.");
  if (codeErr) return json(res, 400, { error: "code", message: codeErr });
  const user = await userFromToken(bearer(req));
  const row = { id: o.orderId, user_id: user ? user.id : null, status: "cod", method: "cod", total_fils: o.total, items: o.items, address: o.addr, phone: o.phone, gov: o.gov,
    ...(o.code ? { discount_code: o.code, discount_fils: o.discount } : {}) };
  const recorded = await saveOrder(row);
  if (recorded) {
    await adjustStock(o.items, -1); // a cash order is placed now, so it leaves the shelf now
    await (await import("./alerts.js")).orderAlert(row).catch(e => console.error("order alert failed", e.message));
  }
  return json(res, 200, { orderId: o.orderId, total: money(o.total), recorded });
}

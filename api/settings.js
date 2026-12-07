// GET /api/settings  What the shop page needs: the delivery fee and free-delivery limit (fils), how customers can pay,
// and which categories the owner has hidden.
import { json, deliverySettings, paySettings, hiddenCats } from "./_lib.js";

export default async function handler(req, res) {
  if (req.method !== "GET") return json(res, 405, { error: "method" });
  const d = await deliverySettings(), p = await paySettings(), h = await hiddenCats();
  res.setHeader("Cache-Control", "public, max-age=30");
  return json(res, 200, { fee: d.feeFils, freeOver: d.freeOverFils, pay: p, hiddenCats: h });
}

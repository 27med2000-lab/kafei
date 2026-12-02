// GET /api/settings  What the shop page needs to show prices right: the delivery fee and the free-delivery limit (fils).
import { json, deliverySettings } from "./_lib.js";

export default async function handler(req, res) {
  if (req.method !== "GET") return json(res, 405, { error: "method" });
  const d = await deliverySettings();
  res.setHeader("Cache-Control", "public, max-age=30");
  return json(res, 200, { fee: d.feeFils, freeOver: d.freeOverFils });
}

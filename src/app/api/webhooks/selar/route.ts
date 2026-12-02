import { NextResponse } from "next/server";
import { timingSafeEqual } from "node:crypto";
import { adminClient } from "@/lib/supabase/admin";
import { planByAmount } from "@/lib/plans";
import { activateSubscription, workspaceForEmail } from "@/lib/payments";

export const dynamic = "force-dynamic";

const safeEq = (a: string, b: string) => {
  const x = Buffer.from(a), y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
};

/** Finds the first value stored under any of the given keys, at any depth. */
function pick(obj: unknown, keys: string[], depth = 0): unknown {
  if (!obj || typeof obj !== "object" || depth > 4) return undefined;
  const rec = obj as Record<string, unknown>;
  for (const k of Object.keys(rec)) if (keys.includes(k.toLowerCase()) && rec[k] != null && typeof rec[k] !== "object") return rec[k];
  for (const v of Object.values(rec)) { const r = pick(v, keys, depth + 1); if (r !== undefined) return r; }
  return undefined;
}

/**
 * Selar payment webhook. Authenticated by a shared secret (header `x-webhook-secret` or `?token=`).
 * Selar's payload format has not been verified against its documentation, so this fails safe:
 * a payment is applied automatically only when the paid amount matches a plan AND the buyer email
 * matches an existing account. Anything else is stored as `needs_review` for an admin.
 */
export async function POST(req: Request) {
  const secret = process.env.SELAR_WEBHOOK_SECRET;
  const given = req.headers.get("x-webhook-secret") ?? new URL(req.url).searchParams.get("token") ?? "";
  if (!secret || !safeEq(given, secret)) return NextResponse.json({ error: "unauthorized" }, { status: 401 });

  const text = await req.text();
  if (text.length > 100_000) return NextResponse.json({ error: "too large" }, { status: 413 });
  let raw: unknown;
  try { raw = JSON.parse(text); } catch { raw = Object.fromEntries(new URLSearchParams(text)); }

  const email = String(pick(raw, ["email", "customer_email", "buyer_email"]) ?? "").trim().toLowerCase() || null;
  const amountNum = Number(String(pick(raw, ["amount", "amount_paid", "price", "total"]) ?? "").replace(/[^0-9.]/g, ""));
  const amount = Number.isFinite(amountNum) && amountNum > 0 ? amountNum : null;
  const orderRef = String(pick(raw, ["order_id", "orderid", "reference", "transaction_id", "transaction_reference", "id"]) ?? "") || null;
  const status = String(pick(raw, ["status", "payment_status"]) ?? "");
  const currency = String(pick(raw, ["currency"]) ?? "USD").toUpperCase();

  const db = adminClient();
  const log = async (outcome: "applied" | "needs_review" | "duplicate" | "rejected", note: string) => {
    await db.from("tt_payment_events").insert({ raw, email, amount_usd: amount, order_ref: orderRef, outcome, note });
    return NextResponse.json({ ok: true, outcome });
  };

  if (status && !/(success|paid|complete|confirm|approved)/i.test(status)) return log("rejected", `status "${status}" is not a paid status`);
  if (!status) return log("needs_review", "no status field in payload");
  if (!orderRef) return log("needs_review", "no order reference in payload");
  if (currency !== "USD") return log("needs_review", `currency ${currency}, expected USD`);
  const plan = amount ? planByAmount(amount) : null;
  if (!plan) return log("needs_review", `amount ${amount} matches no plan`);
  if (!email) return log("needs_review", "no buyer email");
  const target = await workspaceForEmail(email);
  if (!target) return log("needs_review", "no TraceTrust account for buyer email");

  const res = await activateSubscription({ workspaceId: target.workspaceId, plan, orderRef, via: "webhook" });
  if (res.ok) return log("applied", `activated ${plan}`);
  return log(res.reason === "duplicate" ? "duplicate" : "needs_review", res.reason);
}

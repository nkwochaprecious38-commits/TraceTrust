import "server-only";
import { adminClient } from "@/lib/supabase/admin";
import type { PaidPlanId } from "@/lib/plans";

const PERIOD_DAYS = 31;

/**
 * Grants a paid plan for one billing period. The unique payment_ref makes this idempotent:
 * the same order can never be applied twice. Only call after the payment has been verified
 * (secret-authenticated webhook match, or an admin decision).
 */
export async function activateSubscription(a: { workspaceId: string; plan: PaidPlanId; orderRef: string; via: "webhook" | "admin" }) {
  const db = adminClient();
  const { data: current } = await db.from("tt_subscriptions").select("current_period_end")
    .eq("workspace_id", a.workspaceId).eq("status", "active").gt("current_period_end", new Date().toISOString())
    .order("current_period_end", { ascending: false }).limit(1).maybeSingle();
  const base = current ? new Date(current.current_period_end) : new Date(); // renewals stack onto the remaining time
  const end = new Date(base.getTime() + PERIOD_DAYS * 86_400_000);
  const { error } = await db.from("tt_subscriptions").insert({
    workspace_id: a.workspaceId, plan: a.plan, payment_ref: a.orderRef, verified_via: a.via, current_period_end: end.toISOString(),
  });
  if (error) return error.code === "23505" ? ({ ok: false, reason: "duplicate" } as const) : ({ ok: false, reason: error.message } as const);
  await db.from("tt_workspaces").update({ plan: a.plan }).eq("id", a.workspaceId);
  return { ok: true, periodEnd: end.toISOString() } as const;
}

export async function workspaceForEmail(email: string) {
  const db = adminClient();
  const { data: p } = await db.from("tt_profiles").select("id").ilike("email", email).maybeSingle();
  if (!p) return null;
  const { data: m } = await db.from("tt_workspace_members").select("workspace_id").eq("user_id", p.id).limit(1).maybeSingle();
  return m ? { userId: p.id as string, workspaceId: m.workspace_id as string } : null;
}

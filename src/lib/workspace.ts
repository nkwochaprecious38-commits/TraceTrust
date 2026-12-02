import "server-only";
import { redirect } from "next/navigation";
import type { User } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/server";
import { adminClient } from "@/lib/supabase/admin";
import { PLANS, type PlanId } from "@/lib/plans";

export function isAdminEmail(email?: string | null) {
  if (!email) return false;
  return (process.env.ADMIN_EMAILS ?? "").split(",").map((s) => s.trim().toLowerCase()).filter(Boolean).includes(email.toLowerCase());
}

export async function requireUser(): Promise<User> {
  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();
  if (!data.user) redirect("/login");
  return data.user;
}

export interface Workspace { id: string; name: string; owner_id: string; plan: PlanId }

/** Lazily creates the profile, workspace and first project the first time a user reaches the app. */
export async function ensureWorkspace(user: User): Promise<Workspace> {
  const db = adminClient();
  const name = (user.user_metadata?.full_name as string | undefined) ?? user.email?.split("@")[0] ?? "My";
  const { error: pe } = await db.from("tt_profiles").upsert({ id: user.id, email: user.email?.toLowerCase(), full_name: name });
  if (pe) throw new Error(pe.message);
  const { data: m, error: me } = await db.from("tt_workspace_members").select("workspace_id").eq("user_id", user.id).limit(1).maybeSingle();
  if (me) throw new Error(me.message);
  if (m) {
    const { data: ws } = await db.from("tt_workspaces").select("id,name,owner_id,plan").eq("id", m.workspace_id).single();
    if (ws) return ws as Workspace;
  }
  const { data: ws, error } = await db.from("tt_workspaces").insert({ name: `${name}’s workspace`, owner_id: user.id }).select("id,name,owner_id,plan").single();
  if (error || !ws) throw new Error(error?.message ?? "Could not create workspace");
  await db.from("tt_workspace_members").insert({ workspace_id: ws.id, user_id: user.id, role: "owner" });
  await db.from("tt_projects").insert({ workspace_id: ws.id, name: "My first project" });
  return ws as Workspace;
}

/** The plan that is actually in force: a paid plan only counts while its paid period has not ended. */
export async function effectivePlan(workspaceId: string): Promise<{ plan: PlanId; periodEnd: string | null }> {
  const db = adminClient();
  const { data } = await db.from("tt_subscriptions").select("plan,current_period_end")
    .eq("workspace_id", workspaceId).eq("status", "active").gt("current_period_end", new Date().toISOString())
    .order("current_period_end", { ascending: false }).limit(1).maybeSingle();
  return data ? { plan: data.plan as PlanId, periodEnd: data.current_period_end } : { plan: "free", periodEnd: null };
}

export async function tracesThisMonth(workspaceId: string) {
  const start = new Date(); start.setUTCDate(1); start.setUTCHours(0, 0, 0, 0);
  const { count } = await adminClient().from("tt_usage_events").select("id", { count: "exact", head: true })
    .eq("workspace_id", workspaceId).eq("kind", "trace").gte("created_at", start.toISOString());
  return count ?? 0;
}

export const limitsFor = (plan: PlanId) => PLANS[plan];

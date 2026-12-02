"use server";
import { randomBytes, createHash } from "node:crypto";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { adminClient } from "@/lib/supabase/admin";
import { ensureWorkspace, requireUser, effectivePlan, isAdminEmail } from "@/lib/workspace";
import { PLANS, PAID_PLANS, type PaidPlanId } from "@/lib/plans";
import { activateSubscription, workspaceForEmail } from "@/lib/payments";

export type ActionState = { error?: string; message?: string; secret?: string } | undefined;

export async function createProject(_: ActionState, fd: FormData): Promise<ActionState> {
  const name = z.string().trim().min(1, "Enter a project name").max(80).safeParse(fd.get("name"));
  if (!name.success) return { error: name.error.issues[0].message };
  const user = await requireUser(); const ws = await ensureWorkspace(user);
  const { plan } = await effectivePlan(ws.id);
  const { count } = await adminClient().from("tt_projects").select("id", { count: "exact", head: true }).eq("workspace_id", ws.id);
  if ((count ?? 0) >= PLANS[plan].projects) return { error: `Your ${PLANS[plan].name} plan allows ${PLANS[plan].projects} project(s). Upgrade for more.` };
  const supabase = await createClient();
  const { error } = await supabase.from("tt_projects").insert({ workspace_id: ws.id, name: name.data });
  if (error) return { error: "Could not create project." };
  revalidatePath("/dashboard/projects");
  return { message: "Project created." };
}

export async function createApiKey(_: ActionState, fd: FormData): Promise<ActionState> {
  const projectId = z.string().uuid().safeParse(fd.get("project_id"));
  const label = z.string().trim().max(60).safeParse(fd.get("label") || "default");
  if (!projectId.success || !label.success) return { error: "Choose a project." };
  const supabase = await createClient(); // RLS: only members of the project's workspace may insert
  const secret = "tt_" + randomBytes(32).toString("base64url");
  const { error } = await supabase.from("tt_api_keys").insert({
    project_id: projectId.data, label: label.data, key_hash: createHash("sha256").update(secret).digest("hex"), key_prefix: secret.slice(0, 10),
  });
  if (error) return { error: "Could not create key." };
  revalidatePath("/dashboard/projects");
  return { message: "Copy this key now. It will not be shown again.", secret };
}

export async function revokeApiKey(fd: FormData) {
  const id = z.string().uuid().safeParse(fd.get("id"));
  if (!id.success) return;
  const supabase = await createClient();
  await supabase.from("tt_api_keys").update({ revoked_at: new Date().toISOString() }).eq("id", id.data);
  revalidatePath("/dashboard/projects");
}

export async function updateSettings(_: ActionState, fd: FormData): Promise<ActionState> {
  const parsed = z.object({ full_name: z.string().trim().min(1).max(80), workspace: z.string().trim().min(1).max(80) }).safeParse(Object.fromEntries(fd));
  if (!parsed.success) return { error: "Names must be 1 to 80 characters." };
  const user = await requireUser(); const ws = await ensureWorkspace(user);
  const supabase = await createClient();
  await supabase.from("tt_profiles").update({ full_name: parsed.data.full_name }).eq("id", user.id);
  if (ws.owner_id === user.id) await supabase.from("tt_workspaces").update({ name: parsed.data.workspace }).eq("id", ws.id);
  revalidatePath("/dashboard", "layout");
  return { message: "Saved." };
}

/** "I've paid": records a claim for an admin to verify. It never grants access by itself. */
export async function submitPaymentClaim(_: ActionState, fd: FormData): Promise<ActionState> {
  const parsed = z.object({
    plan: z.enum(PAID_PLANS as [PaidPlanId, ...PaidPlanId[]]),
    checkout_email: z.string().trim().toLowerCase().email().max(254),
    order_ref: z.string().trim().max(120).optional(),
  }).safeParse(Object.fromEntries(fd));
  if (!parsed.success) return { error: "Choose a plan and enter the email you used at checkout." };
  const user = await requireUser(); const ws = await ensureWorkspace(user);
  const supabase = await createClient();
  const { error } = await supabase.from("tt_payment_claims").insert({
    workspace_id: ws.id, user_id: user.id, plan: parsed.data.plan, checkout_email: parsed.data.checkout_email, order_ref: parsed.data.order_ref || null,
  });
  if (error) return { error: "Could not submit. Please try again." };
  revalidatePath("/dashboard/billing");
  return { message: "Thanks. We’ll verify your payment and activate your plan." };
}

async function requireAdmin() {
  const user = await requireUser();
  if (!isAdminEmail(user.email)) throw new Error("Forbidden");
  return user;
}

export async function approveClaim(fd: FormData) {
  await requireAdmin();
  const id = z.string().uuid().parse(fd.get("id"));
  const db = adminClient();
  const { data: c } = await db.from("tt_payment_claims").select("*").eq("id", id).eq("status", "pending").single();
  if (!c) return;
  const ref = c.order_ref ? `claim:${c.order_ref}` : `claim:${c.id}`;
  const res = await activateSubscription({ workspaceId: c.workspace_id, plan: c.plan, orderRef: ref, via: "admin" });
  if (res.ok || res.reason === "duplicate") await db.from("tt_payment_claims").update({ status: "approved", decided_at: new Date().toISOString() }).eq("id", id);
  revalidatePath("/admin/payments");
}

export async function rejectClaim(fd: FormData) {
  await requireAdmin();
  const id = z.string().uuid().parse(fd.get("id"));
  await adminClient().from("tt_payment_claims").update({ status: "rejected", decided_at: new Date().toISOString() }).eq("id", id).eq("status", "pending");
  revalidatePath("/admin/payments");
}

/** Resolve a webhook event that could not be matched automatically. */
export async function applyEvent(fd: FormData) {
  await requireAdmin();
  const parsed = z.object({
    id: z.string().uuid(), email: z.string().trim().toLowerCase().email(), plan: z.enum(PAID_PLANS as [PaidPlanId, ...PaidPlanId[]]),
  }).parse(Object.fromEntries(fd));
  const db = adminClient();
  const { data: ev } = await db.from("tt_payment_events").select("order_ref,outcome").eq("id", parsed.id).single();
  const target = await workspaceForEmail(parsed.email);
  if (!ev || ev.outcome !== "needs_review" || !ev.order_ref || !target) return;
  const res = await activateSubscription({ workspaceId: target.workspaceId, plan: parsed.plan, orderRef: ev.order_ref, via: "admin" });
  await db.from("tt_payment_events").update({ outcome: res.ok ? "applied" : "duplicate", note: `resolved by admin for ${parsed.email}` }).eq("id", parsed.id);
  revalidatePath("/admin/payments");
}

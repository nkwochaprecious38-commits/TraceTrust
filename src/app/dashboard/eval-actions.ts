"use server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { adminClient } from "@/lib/supabase/admin";
import { requireUser } from "@/lib/workspace";
import { evaluate, RULES, type Rule } from "@/lib/evaluators";
import type { ActionState } from "./actions";

const ruleIds = RULES.map((r) => r.id) as [Rule, ...Rule[]];

// Reads go through the user's own session (RLS decides what they may see); writes use the service role
// only after that RLS read proves the user can see the project/evaluator/issue involved.
async function canSee(table: "tt_projects" | "tt_evaluators" | "tt_issues", id: string) {
  const { data } = await (await createClient()).from(table).select("id").eq("id", id).maybeSingle();
  return !!data;
}

export async function createEvaluator(_: ActionState, fd: FormData): Promise<ActionState> {
  await requireUser();
  const parsed = z.object({
    project_id: z.string().uuid(), name: z.string().trim().min(1, "Name your evaluator").max(80), rule: z.enum(ruleIds), value: z.string().trim().max(200).optional(),
  }).safeParse(Object.fromEntries(fd));
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  const { project_id, name, rule, value } = parsed.data;
  const meta = RULES.find((r) => r.id === rule)!;
  if (meta.needsValue === "number" && !(Number(value) > 0)) return { error: "Enter a number greater than 0." };
  if (meta.needsValue === "text" && !value) return { error: "Enter the text to look for." };
  if (!(await canSee("tt_projects", project_id))) return { error: "Project not found." };
  const { error } = await adminClient().from("tt_evaluators").insert({ project_id, name, kind: "code", config: { rule, value: meta.needsValue === "number" ? Number(value) : value ?? null } });
  if (error) return { error: "Could not save evaluator." };
  revalidatePath("/dashboard/evaluators");
  return { message: "Evaluator created." };
}

export async function runEvaluator(fd: FormData) {
  await requireUser();
  const id = z.string().uuid().safeParse(fd.get("id"));
  if (!id.success || !(await canSee("tt_evaluators", id.data))) return;
  const db = adminClient();
  const { data: ev } = await db.from("tt_evaluators").select("id,name,project_id,config").eq("id", id.data).single();
  if (!ev) return;
  const cfg = ev.config as { rule: Rule; value?: string | number };
  const { data: traces } = await db.from("tt_traces").select("id,status,duration_ms,output").eq("project_id", ev.project_id).order("started_at", { ascending: false }).limit(200);
  if (!traces?.length) return;
  const ids = traces.map((t) => t.id);
  const { data: spans } = await db.from("tt_spans").select("trace_id").in("trace_id", ids);
  const steps = new Map<string, number>(); (spans ?? []).forEach((s) => steps.set(s.trace_id, (steps.get(s.trace_id) ?? 0) + 1));

  const rows = traces.map((t) => {
    const v = evaluate(cfg.rule, cfg.value, { status: t.status, duration_ms: t.duration_ms, output: t.output, steps: steps.get(t.id) ?? 0 });
    return { evaluator_id: ev.id, trace_id: t.id, score: v.pass ? 1 : 0, label: v.pass ? "pass" : "fail", explanation: v.explanation };
  });
  await db.from("tt_eval_results").delete().eq("evaluator_id", ev.id).in("trace_id", ids); // re-running replaces, never duplicates
  await db.from("tt_eval_results").insert(rows);

  // Group failures into one issue per evaluator: open while failing, fixed when clean.
  const failing = rows.filter((r) => r.label === "fail");
  const title = `Failing check: ${ev.name}`;
  const { data: existing } = await db.from("tt_issues").select("id,status").eq("project_id", ev.project_id).eq("title", title).neq("status", "fixed").maybeSingle();
  if (failing.length) {
    const rate = failing.length / rows.length;
    const evidence = failing.slice(0, 20).map((r) => ({ trace_id: r.trace_id, reason: r.explanation }));
    const severity = rate >= 0.5 ? "high" : rate >= 0.2 ? "medium" : "low";
    const fix = `${failing.length} of ${rows.length} recent traces fail “${ev.name}”. Open the linked traces, find the shared cause, then re-run this check to confirm it is fixed.`;
    if (existing) await db.from("tt_issues").update({ evidence, severity, proposed_fix: fix }).eq("id", existing.id);
    else await db.from("tt_issues").insert({ project_id: ev.project_id, title, severity, evidence, proposed_fix: fix });
  } else if (existing) await db.from("tt_issues").update({ status: "fixed" }).eq("id", existing.id);
  revalidatePath("/dashboard/evaluators"); revalidatePath("/dashboard/issues");
}

export async function setIssueStatus(fd: FormData) {
  await requireUser();
  const p = z.object({ id: z.string().uuid(), status: z.enum(["open", "muted", "fixed"]) }).safeParse(Object.fromEntries(fd));
  if (!p.success || !(await canSee("tt_issues", p.data.id))) return;
  await adminClient().from("tt_issues").update({ status: p.data.status }).eq("id", p.data.id);
  revalidatePath("/dashboard/issues");
}

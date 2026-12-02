import { NextResponse } from "next/server";
import { createHash } from "node:crypto";
import { z } from "zod";
import { adminClient } from "@/lib/supabase/admin";
import { effectivePlan, tracesThisMonth, limitsFor } from "@/lib/workspace";

export const dynamic = "force-dynamic";

const span = z.object({
  name: z.string().min(1).max(200),
  kind: z.enum(["chain", "llm", "tool", "retriever", "agent", "eval"]).default("chain"),
  duration_ms: z.number().int().min(0).max(86_400_000).default(0),
  parent: z.number().int().min(0).optional(), // index into the spans array; must point earlier
  attributes: z.record(z.string(), z.unknown()).default({}),
});
const body = z.object({
  name: z.string().min(1).max(200),
  status: z.enum(["ok", "error"]).default("ok"),
  duration_ms: z.number().int().min(0).max(86_400_000).default(0),
  input: z.unknown().optional(),
  output: z.unknown().optional(),
  spans: z.array(span).max(500).default([]),
});

/** POST a trace. Auth: `Authorization: Bearer tt_...` (project API key). */
export async function POST(req: Request) {
  const token = /^Bearer\s+(tt_[A-Za-z0-9_-]{20,})$/.exec(req.headers.get("authorization") ?? "")?.[1];
  if (!token) return NextResponse.json({ error: "Missing or malformed API key" }, { status: 401 });
  const db = adminClient();
  const hash = createHash("sha256").update(token).digest("hex");
  const { data: key } = await db.from("tt_api_keys").select("id,project_id,revoked_at").eq("key_hash", hash).maybeSingle();
  if (!key || key.revoked_at) return NextResponse.json({ error: "Invalid API key" }, { status: 401 });

  const parsed = body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid body", issues: parsed.error.issues.slice(0, 5) }, { status: 400 });

  const { data: project } = await db.from("tt_projects").select("workspace_id").eq("id", key.project_id).single();
  if (!project) return NextResponse.json({ error: "Project not found" }, { status: 404 });
  const { plan } = await effectivePlan(project.workspace_id);
  const used = await tracesThisMonth(project.workspace_id);
  if (used >= limitsFor(plan).tracesPerMonth)
    return NextResponse.json({ error: "Monthly trace limit reached. Upgrade your plan." }, { status: 429 });

  const t = parsed.data;
  const { data: trace, error } = await db.from("tt_traces").insert({
    project_id: key.project_id, name: t.name, status: t.status, duration_ms: t.duration_ms, input: t.input ?? null, output: t.output ?? null,
  }).select("id").single();
  if (error || !trace) return NextResponse.json({ error: "Could not store trace" }, { status: 500 });

  const ids: string[] = [];
  for (let i = 0; i < t.spans.length; i++) { // insert in order so parents exist before children
    const s = t.spans[i];
    const parent = s.parent !== undefined && s.parent < i ? ids[s.parent] : null;
    const { data: row } = await db.from("tt_spans").insert({
      trace_id: trace.id, parent_id: parent, name: s.name, kind: s.kind, duration_ms: s.duration_ms, attributes: s.attributes,
    }).select("id").single();
    ids.push(row?.id ?? "");
  }
  await db.from("tt_usage_events").insert({ workspace_id: project.workspace_id, kind: "trace", quantity: 1 });
  return NextResponse.json({ id: trace.id, spans: ids.length }, { status: 201 });
}

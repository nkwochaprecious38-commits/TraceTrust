import { NextResponse } from "next/server";
import { adminClient } from "@/lib/supabase/admin";
import { diagnose, missingEnv, supabaseHost } from "@/lib/diagnose";

export const dynamic = "force-dynamic";

/** Deployment self-check. Reports which settings exist (true/false only, never values) and whether the database is reachable. */
export async function GET() {
  const set = (k: string) => !!process.env[k];
  let database: { ok: boolean; problem?: string } = { ok: false, problem: "server configuration is missing" };
  if (!missingEnv().length) {
    const { error } = await adminClient().from("tt_workspaces").select("id", { head: true, count: "exact" }).limit(1);
    database = error ? { ok: false, problem: diagnose(new Error(error.message)).title } : { ok: true };
  }
  return NextResponse.json({
    supabaseProject: supabaseHost(),
    env: {
      NEXT_PUBLIC_SUPABASE_URL: set("NEXT_PUBLIC_SUPABASE_URL"), NEXT_PUBLIC_SUPABASE_ANON_KEY: set("NEXT_PUBLIC_SUPABASE_ANON_KEY"),
      SUPABASE_SERVICE_ROLE_KEY: set("SUPABASE_SERVICE_ROLE_KEY"), NEXT_PUBLIC_SITE_URL: set("NEXT_PUBLIC_SITE_URL"),
      SELAR_WEBHOOK_SECRET: set("SELAR_WEBHOOK_SECRET"), ADMIN_EMAILS: set("ADMIN_EMAILS"),
      NEXT_PUBLIC_PLAN_LINK_STARTER: set("NEXT_PUBLIC_PLAN_LINK_STARTER"), NEXT_PUBLIC_PLAN_LINK_PROFESSIONAL: set("NEXT_PUBLIC_PLAN_LINK_PROFESSIONAL"), NEXT_PUBLIC_PLAN_LINK_ENTERPRISE: set("NEXT_PUBLIC_PLAN_LINK_ENTERPRISE"),
      GEMINI_API_KEY: set("GEMINI_API_KEY"),
    },
    database,
  });
}

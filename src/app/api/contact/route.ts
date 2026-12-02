import { NextResponse } from "next/server";
import { z } from "zod";
import { adminClient } from "@/lib/supabase/admin";

const schema = z.object({
  name: z.string().trim().min(1).max(100), email: z.string().trim().email().max(254),
  company: z.string().trim().max(120).optional(), message: z.string().trim().max(4000).optional(),
  topic: z.string().trim().max(60), website: z.string().max(0).optional(), // honeypot must stay empty
});

export async function POST(req: Request) {
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid submission" }, { status: 400 });
  const { name, email, company, message, topic } = parsed.data;
  const { error } = await adminClient().from("tt_demo_requests").insert({ name, email: email.toLowerCase(), company: company || null, message: `[${topic}] ${message ?? ""}`.trim() });
  if (error) return NextResponse.json({ error: "Could not save" }, { status: 500 });
  return NextResponse.json({ ok: true });
}

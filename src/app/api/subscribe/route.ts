import { NextResponse } from "next/server";
import { z } from "zod";
import { adminClient } from "@/lib/supabase/admin";

const schema = z.object({ email: z.string().email().max(254) });

export async function POST(req: Request) {
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid email" }, { status: 400 });
  const { error } = await adminClient()
    .from("tt_newsletter_subscribers")
    .upsert({ email: parsed.data.email.toLowerCase() }, { onConflict: "email" });
  if (error) return NextResponse.json({ error: "Could not subscribe" }, { status: 500 });
  return NextResponse.json({ ok: true });
}

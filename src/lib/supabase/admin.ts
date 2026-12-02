import "server-only";
import { createClient } from "@supabase/supabase-js";

// Server-only: uses the service-role key, which bypasses RLS. Never import from client code.
export function adminClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new Error("Supabase env vars are not set");
  return createClient(url, key, { auth: { persistSession: false } });
}

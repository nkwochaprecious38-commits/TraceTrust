import "server-only";

export interface Diagnosis { title: string; detail: string }

const REQUIRED = ["NEXT_PUBLIC_SUPABASE_URL", "NEXT_PUBLIC_SUPABASE_ANON_KEY", "SUPABASE_SERVICE_ROLE_KEY"] as const;
export const missingEnv = () => REQUIRED.filter((k) => !process.env[k]);
export const supabaseHost = () => { try { return new URL(process.env.NEXT_PUBLIC_SUPABASE_URL ?? "").host; } catch { return "(not set)"; } };

/** Turns a low-level failure into a message that says what to fix. Names only, never secret values. */
export function diagnose(err: unknown): Diagnosis {
  const msg = err instanceof Error ? err.message : String(err);
  const miss = missingEnv();
  if (miss.length) return { title: "Server configuration is missing", detail: `These environment variables are not set on the server: ${miss.join(", ")}. Add them where the site is hosted (for Vercel: Project Settings → Environment Variables), then redeploy.` };
  if (/could not find the table|schema cache|does not exist|PGRST205/i.test(msg)) return { title: "Database tables are missing", detail: `The server is connected to ${supabaseHost()}, but the TraceTrust tables are not there. Run supabase/migrations/0001_tracetrust_core.sql and then 0002_tracetrust_grants.sql in that project’s SQL editor. If this is not the project you ran them in, update NEXT_PUBLIC_SUPABASE_URL and the keys to match.` };
  if (/permission denied/i.test(msg)) return { title: "Database permissions are missing", detail: "Run supabase/migrations/0002_tracetrust_grants.sql in the Supabase SQL editor." };
  if (/invalid api key|jwt|apikey/i.test(msg)) return { title: "Supabase rejected the server key", detail: `The keys on the server do not match the project at ${supabaseHost()}. Check that the URL, anon key and service-role key all come from the same project.` };
  return { title: "We couldn’t load your workspace", detail: `Unexpected error: ${msg}. Check the server logs.` };
}

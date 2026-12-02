"use server";
import { redirect } from "next/navigation";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { safeNext } from "@/lib/safe-next";

export type FormState = { error?: string; message?: string; values?: Record<string, string> } | undefined;

// React resets the form after an action, so echo back non-secret fields (never passwords) to keep what the user typed.
const keep = (fd: FormData): Record<string, string> =>
  Object.fromEntries(["name", "email"].filter((k) => typeof fd.get(k) === "string").map((k) => [k, fd.get(k) as string]));

const email = z.string().trim().toLowerCase().email("Enter a valid email address").max(254);
const password = z.string().min(8, "Password must be at least 8 characters").max(72, "Password is too long");
const site = () => process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export async function signIn(_: FormState, fd: FormData): Promise<FormState> {
  const parsed = z.object({ email, password: z.string().min(1, "Enter your password") }).safeParse(Object.fromEntries(fd));
  if (!parsed.success) return { error: parsed.error.issues[0].message, values: keep(fd) };
  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword(parsed.data);
  if (error) return { error: "Incorrect email or password.", values: keep(fd) };
  redirect(safeNext(fd.get("next")));
}

export async function signUp(_: FormState, fd: FormData): Promise<FormState> {
  const parsed = z
    .object({ email, password, name: z.string().trim().min(1, "Enter your name").max(80) })
    .safeParse(Object.fromEntries(fd));
  if (!parsed.success) return { error: parsed.error.issues[0].message, values: keep(fd) };
  const supabase = await createClient();
  const { data, error } = await supabase.auth.signUp({
    email: parsed.data.email,
    password: parsed.data.password,
    options: { data: { full_name: parsed.data.name }, emailRedirectTo: `${site()}/auth/callback` },
  });
  if (error) return { error: error.message.toLowerCase().includes("already") ? "An account with this email already exists. Try signing in." : error.message, values: keep(fd) };
  // A user with an existing account comes back with no identities (Supabase hides duplicates).
  if (data.user && data.user.identities?.length === 0) return { error: "An account with this email already exists. Try signing in.", values: keep(fd) };
  if (data.session) redirect(safeNext(fd.get("next")));
  return { message: "Check your email to confirm your account, then sign in." };
}

export async function forgotPassword(_: FormState, fd: FormData): Promise<FormState> {
  const parsed = z.object({ email }).safeParse(Object.fromEntries(fd));
  if (!parsed.success) return { error: parsed.error.issues[0].message, values: keep(fd) };
  const supabase = await createClient();
  await supabase.auth.resetPasswordForEmail(parsed.data.email, { redirectTo: `${site()}/auth/callback?next=/reset-password` });
  // Same answer whether or not the account exists.
  return { message: "If an account exists for that email, a reset link is on its way." };
}

export async function resetPassword(_: FormState, fd: FormData): Promise<FormState> {
  const parsed = z.object({ password, confirm: z.string() }).safeParse(Object.fromEntries(fd));
  if (!parsed.success) return { error: parsed.error.issues[0].message, values: keep(fd) };
  if (parsed.data.password !== parsed.data.confirm) return { error: "Passwords do not match.", values: keep(fd) };
  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();
  if (!data.user) return { error: "Your reset link has expired. Request a new one." };
  const { error } = await supabase.auth.updateUser({ password: parsed.data.password });
  if (error) return { error: error.message };
  redirect("/dashboard");
}

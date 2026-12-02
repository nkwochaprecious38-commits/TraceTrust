import { redirect } from "next/navigation";
import AuthForm from "@/components/AuthForm";
import { resetPassword } from "../actions";
import { createClient } from "@/lib/supabase/server";

export const metadata = { title: "Choose a new password | TraceTrust" };

export default async function Reset() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();
  if (!data.user) redirect("/forgot-password");
  return (
    <>
      <h1 className="serif text-3xl">Choose a new password</h1>
      <p className="mt-2 mb-7 text-sm text-dim">Use at least 8 characters.</p>
      <AuthForm action={resetPassword} submit="Update password" fields={[
        { name: "password", label: "New password", type: "password", autoComplete: "new-password" },
        { name: "confirm", label: "Confirm password", type: "password", autoComplete: "new-password" },
      ]} />
    </>
  );
}

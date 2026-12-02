import Link from "next/link";
import AuthForm from "@/components/AuthForm";
import { signUp } from "../actions";

export const metadata = { title: "Start free | TraceTrust" };

export default function Signup() {
  return (
    <>
      <h1 className="serif text-3xl">Start free</h1>
      <p className="mt-2 mb-7 text-sm text-dim">Create your workspace. No card required.</p>
      <AuthForm action={signUp} submit="Create account" fields={[
        { name: "name", label: "Full name", autoComplete: "name" },
        { name: "email", label: "Work email", type: "email", autoComplete: "email" },
        { name: "password", label: "Password (8+ characters)", type: "password", autoComplete: "new-password" },
      ]} />
      <p className="mt-6 text-sm text-dim">Already have an account? <Link href="/login" className="text-ink underline underline-offset-4">Sign in</Link></p>
    </>
  );
}

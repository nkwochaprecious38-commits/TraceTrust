import Link from "next/link";
import AuthForm from "@/components/AuthForm";
import { signIn } from "../actions";
import { safeNext } from "@/lib/safe-next";

export const metadata = { title: "Sign in | TraceTrust" };

export default async function Login({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const { next } = await searchParams;
  return (
    <>
      <h1 className="serif text-3xl">Welcome back</h1>
      <p className="mt-2 mb-7 text-sm text-dim">Sign in to your TraceTrust workspace.</p>
      <AuthForm action={signIn} submit="Sign in" next={safeNext(next)} fields={[
        { name: "email", label: "Email", type: "email", autoComplete: "email" },
        { name: "password", label: "Password", type: "password", autoComplete: "current-password" },
      ]} />
      <div className="mt-6 flex justify-between text-sm text-dim">
        <Link href="/forgot-password" className="hover:text-ink">Forgot password?</Link>
        <Link href="/signup" className="hover:text-ink">Create account</Link>
      </div>
    </>
  );
}

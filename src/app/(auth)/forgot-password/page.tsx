import Link from "next/link";
import AuthForm from "@/components/AuthForm";
import { forgotPassword } from "../actions";

export const metadata = { title: "Reset password | TraceTrust" };

export default function Forgot() {
  return (
    <>
      <h1 className="serif text-3xl">Reset your password</h1>
      <p className="mt-2 mb-7 text-sm text-dim">Enter your email and we’ll send you a reset link.</p>
      <AuthForm action={forgotPassword} submit="Send reset link" fields={[{ name: "email", label: "Email", type: "email", autoComplete: "email" }]} />
      <p className="mt-6 text-sm text-dim"><Link href="/login" className="hover:text-ink">← Back to sign in</Link></p>
    </>
  );
}

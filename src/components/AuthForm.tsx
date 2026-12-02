"use client";
import { useActionState } from "react";
import type { FormState } from "@/app/(auth)/actions";

export interface Field { name: string; label: string; type?: string; autoComplete?: string; placeholder?: string }

export default function AuthForm({
  action, fields, submit, next,
}: { action: (s: FormState, fd: FormData) => Promise<FormState>; fields: Field[]; submit: string; next?: string }) {
  const [state, formAction, pending] = useActionState(action, undefined);
  return (
    <form action={formAction} className="space-y-4" noValidate>
      {next && <input type="hidden" name="next" value={next} />}
      {fields.map((f) => (
        <div key={f.name}>
          <label htmlFor={f.name} className="mono-label mb-1.5 block !text-[12px] text-dim">{f.label}</label>
          <input
            id={f.name} name={f.name} type={f.type ?? "text"} defaultValue={state?.values?.[f.name] ?? ""} autoComplete={f.autoComplete} placeholder={f.placeholder} required
            className="w-full border border-line bg-white/[0.04] px-3 py-3 text-[15px] text-ink outline-none placeholder:text-faint focus:border-brand2"
          />
        </div>
      ))}
      {state?.error && <p role="alert" className="border border-red-400/40 bg-red-500/10 px-3 py-2 text-sm text-red-300">{state.error}</p>}
      {state?.message && <p role="status" className="border border-brand2/40 bg-brand2/10 px-3 py-2 text-sm text-ink">{state.message}</p>}
      <button disabled={pending} className="btn btn-pink w-full disabled:opacity-60">{pending ? "Please wait…" : submit}</button>
    </form>
  );
}

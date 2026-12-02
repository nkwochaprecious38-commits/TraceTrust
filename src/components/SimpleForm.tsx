"use client";
import { useActionState, useEffect, useRef, useState, startTransition, type ReactNode } from "react";
import type { ActionState } from "@/app/dashboard/actions";

export default function SimpleForm({ action, children, submit, className = "" }: {
  action: (s: ActionState, fd: FormData) => Promise<ActionState>; children: ReactNode; submit: string; className?: string;
}) {
  const [state, formAction, pending] = useActionState(action, undefined);
  const [copied, setCopied] = useState(false);
  const ref = useRef<HTMLFormElement>(null);
  // Submit manually so React does not wipe the fields after a failed attempt; clear them only on success.
  useEffect(() => { if (state?.message && !state.error) ref.current?.reset(); }, [state]);
  return (
    <form ref={ref} className={className} onSubmit={(e) => { e.preventDefault(); const fd = new FormData(e.currentTarget); startTransition(() => formAction(fd)); }}>
      {children}
      <button disabled={pending} className="btn btn-pink btn-sm mt-3 disabled:opacity-60">{pending ? "Working…" : submit}</button>
      {state?.error && <p role="alert" className="mt-3 text-sm text-red-300">{state.error}</p>}
      {state?.message && <p role="status" className="mt-3 text-sm text-brand2">{state.message}</p>}
      {state?.secret && (
        <div className="mt-3 flex items-center gap-2 border border-line bg-black/40 p-3 font-mono text-[12px] break-all">
          <code className="flex-1">{state.secret}</code>
          <button type="button" className="btn btn-outline btn-sm" onClick={() => { navigator.clipboard?.writeText(state.secret!); setCopied(true); }}>{copied ? "Copied" : "Copy"}</button>
        </div>
      )}
    </form>
  );
}

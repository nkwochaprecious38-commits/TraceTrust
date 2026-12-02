"use client";
import { useState } from "react";
export default function Newsletter() {
  const [state, setState] = useState<"idle" | "busy" | "ok" | "err">("idle");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const email = new FormData(e.currentTarget).get("email");
    setState("busy");
    try {
      const r = await fetch("/api/subscribe", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ email }) });
      setState(r.ok ? "ok" : "err");
    } catch { setState("err"); }
  }
  return (
    <section className="bg-teal px-5 py-12">
      <div className="mx-auto flex max-w-[1280px] flex-col justify-between gap-6 md:flex-row md:items-center">
        <div>
          <h2 className="serif text-3xl md:text-4xl">Get the latest on AI &amp; Observability</h2>
          <p className="mt-3 max-w-sm text-[15px]">Sign up for our newsletter, <strong>The Trace Log</strong>, and stay in the know with updates and new resources.</p>
        </div>
        {state === "ok" ? <p role="status" className="text-lg">You’re in. Check your inbox soon.</p> : (
          <form onSubmit={submit} className="flex w-full max-w-md">
            <input name="email" type="email" required placeholder="Email address" aria-label="Email address" className="min-w-0 flex-1 bg-[#0c0c0d] px-3 py-3 text-sm text-white outline-none placeholder:text-white/50" />
            <button disabled={state === "busy"} className="btn bg-violet text-white !px-5 !py-3 !text-xs disabled:opacity-60">{state === "busy" ? "…" : "Subscribe"}</button>
          </form>
        )}
        {state === "err" && <p role="alert" className="text-sm text-red-200">Something went wrong. Try again.</p>}
      </div>
    </section>
  );
}

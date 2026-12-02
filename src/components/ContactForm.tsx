"use client";
import { useState } from "react";

export default function ContactForm({ topic, button = "Send", showCompany = true }: { topic: string; button?: string; showCompany?: boolean }) {
  const [state, setState] = useState<"idle" | "busy" | "ok" | "err">("idle");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setState("busy");
    try {
      const r = await fetch("/api/contact", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ ...Object.fromEntries(fd), topic }) });
      setState(r.ok ? "ok" : "err");
    } catch { setState("err"); }
  }
  if (state === "ok") return <p role="status" className="border border-brand2/40 bg-brand2/10 p-5 text-ink">Thanks. We’ve received your message and will reply by email.</p>;
  const cls = "w-full border border-line bg-white/[0.04] px-3 py-3 text-[15px] text-ink outline-none placeholder:text-faint focus:border-brand2";
  return (
    <form onSubmit={submit} className="space-y-4">
      <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden /> {/* honeypot */}
      <div className="grid gap-4 md:grid-cols-2">
        <input name="name" required maxLength={100} placeholder="Name" aria-label="Name" className={cls} />
        <input name="email" type="email" required maxLength={254} placeholder="Work email" aria-label="Email" className={cls} />
      </div>
      {showCompany && <input name="company" maxLength={120} placeholder="Company (optional)" aria-label="Company" className={cls} />}
      <textarea name="message" rows={5} maxLength={4000} placeholder="How can we help?" aria-label="Message" className={cls} />
      {state === "err" && <p role="alert" className="text-sm text-red-300">Something went wrong. Please try again.</p>}
      <button disabled={state === "busy"} className="btn btn-pink disabled:opacity-60">{state === "busy" ? "Sending…" : button}</button>
    </form>
  );
}

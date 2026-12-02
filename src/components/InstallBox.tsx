"use client";
import { useState } from "react";
const tabs = { npx: "npx tracetrust init", uvx: "uvx tracetrust init", prompt: "Set up TraceTrust tracing in this project" } as const;
export default function InstallBox() {
  const [t, setT] = useState<keyof typeof tabs>("npx");
  const [copied, setCopied] = useState(false);
  return (
    <div className="mt-10 w-full max-w-[230px] border border-line bg-white/[0.04] p-2.5">
      <div className="flex gap-1">
        {(Object.keys(tabs) as (keyof typeof tabs)[]).map((k) => (
          <button key={k} onClick={() => setT(k)} className={`rounded-[3px] px-2 py-1 font-mono text-[11px] ${t === k ? "bg-white/10 text-white" : "text-white/40"}`}>{k}</button>
        ))}
      </div>
      <div className="mt-3 flex items-center justify-between gap-2 px-1 pb-1 font-mono text-[11px] text-white/70">
        <span className="truncate">{tabs[t]}</span>
        <button aria-label="Copy" onClick={() => { navigator.clipboard?.writeText(tabs[t]); setCopied(true); setTimeout(() => setCopied(false), 1200); }} className="border border-line px-1.5 py-1 text-[10px]">{copied ? "✓" : "⧉"}</button>
      </div>
    </div>
  );
}

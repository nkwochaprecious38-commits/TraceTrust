"use client";
import { useState } from "react";

// Real calls against the ingest API (POST /api/v1/traces). Replace tt_YOUR_KEY with a key from Projects & keys.
const tabs = {
  curl: `curl -X POST https://YOUR_DOMAIN/api/v1/traces \\
  -H "Authorization: Bearer tt_YOUR_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{"name":"support-agent","duration_ms":820}'`,
  node: `await fetch("https://YOUR_DOMAIN/api/v1/traces", {
  method: "POST",
  headers: { Authorization: "Bearer tt_YOUR_KEY", "Content-Type": "application/json" },
  body: JSON.stringify({ name: "support-agent", duration_ms: 820 }),
});`,
  python: `requests.post("https://YOUR_DOMAIN/api/v1/traces",
  headers={"Authorization": "Bearer tt_YOUR_KEY"},
  json={"name": "support-agent", "duration_ms": 820})`,
} as const;

export default function InstallBox() {
  const [t, setT] = useState<keyof typeof tabs>("curl");
  const [copied, setCopied] = useState(false);
  return (
    <div className="mt-10 w-full max-w-[460px] border border-line bg-white/[0.04] p-2.5">
      <div className="flex items-center gap-1">
        {(Object.keys(tabs) as (keyof typeof tabs)[]).map((k) => (
          <button key={k} onClick={() => setT(k)} className={`rounded-[3px] px-2 py-1 font-mono text-[11px] ${t === k ? "bg-white/10 text-white" : "text-white/40"}`}>{k}</button>
        ))}
        <button aria-label="Copy snippet" onClick={() => { navigator.clipboard?.writeText(tabs[t]); setCopied(true); setTimeout(() => setCopied(false), 1200); }} className="ml-auto border border-line px-2 py-1 font-mono text-[10px] text-white/70">{copied ? "copied" : "copy"}</button>
      </div>
      <pre className="mt-3 overflow-x-auto px-1 pb-1 font-mono text-[11px] leading-5 text-white/70">{tabs[t]}</pre>
    </div>
  );
}

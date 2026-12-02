"use client";
import { useState } from "react";
const tabs = ["Observe", "Evaluate", "Learn", "Tracy"] as const;
const issues = [
  ["LLM invents financial claims absent from tool output", "llm_response_generation", 3],
  ["100% of agent runs execute with no guardrail safety check", "guardrail_safety_check", 2],
  ["LLM endorses harmful actions the tool output warns against", "llm_intent_classification", 2],
] as const;
export default function ProductTabs() {
  const [t, setT] = useState<(typeof tabs)[number]>("Observe");
  return (
    <div className="relative mx-auto max-w-[1380px]">
      <div className="overflow-hidden rounded-xl bg-[#101114] text-white shadow-2xl">
        <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3 text-sm">
          <span className="font-medium">support_agent</span>
          <span className="ml-auto rounded bg-white px-3 py-1 text-xs text-black">Online evaluators 1</span>
        </div>
        <div className="flex gap-5 border-b border-white/10 px-4 py-2 text-xs text-white/60">
          {["Traces", "Spans", "Sessions", "Agent graph", "Evals & metrics", "Beacon"].map((x) => (
            <span key={x} className={x === "Beacon" ? "border-b-2 border-brand2 pb-1 text-white" : ""}>{x}</span>
          ))}
        </div>
        <div className="grid gap-px bg-white/10 md:grid-cols-[1fr_1fr]">
          <div className="bg-[#101114] p-5"><div className="text-xs text-white/60">Issues found ({t})</div>
            <div className="mt-4 flex items-center gap-6">
              <div className="grid h-24 w-24 place-items-center rounded-full border-[10px] border-[#8b5cf6] border-t-[#f59e0b] border-r-[#ec4899] text-sm">8<br /><span className="text-[9px] text-white/50">issues</span></div>
              <ul className="space-y-1 font-mono text-[11px] text-white/70">{issues.map(([, n, c]) => <li key={n}>{n} · {c}</li>)}</ul>
            </div>
          </div>
          <div className="bg-[#101114] p-5"><div className="text-xs text-white/60">Issues over time</div>
            <div className="mt-4 flex h-24 items-end gap-3">{[40, 80, 20, 0, 0, 14, 0].map((h, i) => <span key={i} className="w-6 bg-[#8b5cf6]" style={{ height: h }} />)}</div>
          </div>
        </div>
        <div className="grid gap-px bg-white/10 md:grid-cols-[320px_1fr]">
          <div className="space-y-2 bg-[#0d0e11] p-4 text-xs">
            {issues.map(([h], i) => <div key={h} className={`rounded p-3 ${i === 0 ? "bg-[#172036]" : "bg-white/5"}`}>#{i + 1} {h}</div>)}
          </div>
          <div className="bg-[#101114] p-5 text-sm">
            <h4 className="text-base">{issues[0][0]}</h4>
            <p className="mt-3 text-xs text-white/60">The model states confident, specific figures with no basis in the tool output. An evaluator flagged the fabrication in both traces. Proposed fix: add a grounding check before the final response.</p>
          </div>
        </div>
      </div>
      <div role="tablist" className="mx-auto mt-6 flex w-fit gap-1 rounded-xl bg-white/35 p-1.5 backdrop-blur">
        {tabs.map((x) => (
          <button key={x} role="tab" aria-selected={t === x} onClick={() => setT(x)} className={`rounded-lg px-4 py-2.5 text-[15px] md:px-8 ${t === x ? "bg-white text-black" : "text-black/70 hover:bg-white/40"}`}>{x}</button>
        ))}
      </div>
    </div>
  );
}

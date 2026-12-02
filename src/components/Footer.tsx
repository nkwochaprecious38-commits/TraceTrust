"use client";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";

const cols: Record<string, [string, string][]> = {
  Platform: [
    ["TraceTrust Cloud", "/products/cloud"],
    ["Tracy", "/products/tracy"],
    ["TraceStore", "/products/tracestore"],
    ["Self-hosted", "/products/self-hosted"],
    ["Open-source SDK", "/sdk"],
    ["Cloud Docs", "/docs"],
    ["SDK Docs", "/docs/sdk"],
    ["Pricing", "/pricing"],
  ],
  Learn: [
    ["Blog", "/blog"],
    ["Guides, templates, and reports", "/resources"],
    ["A Guide to Agent Evals", "/guides/agent-evaluation"],
    ["Customers", "/customers"],
    ["Events", "/events"],
    ["Community", "/community"],
    ["Glossary", "/glossary"],
  ],
  Topics: [
    ["LLM Evaluations", "/resources/llm-evaluation"],
    ["Agent Evaluation Metrics", "/guides/agent-evaluation-metrics"],
    ["LLM Evals: Proving AI ROI", "/resources/ai-roi-framework"],
    ["AI Agent Analytics: A Buyer’s Guide", "/resources/agent-analytics-buyers-guide"],
    ["LLM-as-a-Judge", "/guides/llm-as-a-judge"],
    ["TraceTrust vs. Braintrust", "/compare/tracetrust-vs-braintrust"],
    ["TraceTrust vs. LangSmith", "/compare/tracetrust-vs-langsmith"],
    ["TraceTrust vs. Langfuse", "/compare/tracetrust-vs-langfuse"],
    ["AI Observability Tools (2026)", "/resources/ai-observability-tools"],
    ["What Is an Agent Observability Platform?", "/resources/agent-observability-platform"],
    ["LLM & Agent Evaluation Platforms", "/resources/evaluation-platforms"],
  ],
  Company: [
    ["About", "/about"],
    ["Careers", "/careers"],
    ["Press", "/press"],
    ["Partners", "/partners"],
    ["Security", "/trust-center"],
  ],
};

export default function Footer() {
  const [light, setLight] = useState(false);
  useEffect(() => {
    try {
      const t = localStorage.getItem("tt-theme");
      if (t === "light") { setLight(true); document.documentElement.dataset.theme = "light"; }
    } catch {}
  }, []);
  const toggle = () => {
    const next = !light;
    setLight(next);
    document.documentElement.dataset.theme = next ? "light" : "dark";
    try { localStorage.setItem("tt-theme", next ? "light" : "dark"); } catch {}
  };
  return (
    <footer className="bg-page px-4 pb-8 pt-20 md:px-4">
      <div className="mx-auto grid max-w-[1440px] gap-10 md:grid-cols-[1fr_1fr_1.6fr_1fr_1fr]">
        {Object.entries(cols).map(([h, links]) => (
          <div key={h}>
            <h4 className="mb-5 text-[17px] text-ink">{h}</h4>
            <ul className="space-y-3">
              {links.map(([l, href]) => (
                <li key={l}>
                  <Link href={href} className="mono-label !text-[12px] !normal-case text-dim hover:text-ink">{l}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div className="flex flex-col items-start gap-3">
          <Link href="/signup" className="btn btn-pink btn-sm">Start free</Link>
          {[["Book a demo", "/request-a-demo"], ["Sign In", "/login"], ["Contact", "/contact"], ["Platform Status", "/status"], ["Privacy Policy", "/privacy-policy"]].map(([l, h]) => (
            <Link key={l} href={h} className="mono-label !text-[12px] !normal-case text-dim hover:text-ink">{l}</Link>
          ))}
          <div className="mt-2 flex gap-3 text-dim">
            {["LinkedIn", "X", "YouTube"].map((s) => (
              <a key={s} href="#" aria-label={s} className="grid h-5 w-5 place-items-center border border-line text-[10px] hover:text-ink">{s[0]}</a>
            ))}
          </div>
        </div>
      </div>
      <div className="mx-auto mt-24 flex max-w-[1440px] flex-col justify-between gap-6 md:flex-row md:items-end">
        <Image src="/logo.png" alt="TraceTrust" width={184} height={74} className="h-14 w-auto rounded-sm" />
        <div className="flex flex-col items-start gap-4 md:items-end">
          <p className="mono-label !text-[12px] text-dim">
            Copyright © 2026 TraceTrust, Inc • <Link href="/privacy-policy" className="hover:text-ink">Privacy Policy</Link>
          </p>
          <button
            onClick={toggle}
            aria-label="Toggle light and dark theme"
            aria-pressed={light}
            className="flex h-6 w-11 items-center rounded-full border border-line bg-page2 px-0.5"
          >
            <span className={`h-5 w-5 rounded-full bg-ink transition-transform ${light ? "translate-x-5" : ""}`} />
          </button>
        </div>
      </div>
    </footer>
  );
}

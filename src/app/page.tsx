import Link from "next/link";
import Faq from "@/components/Faq";
import Testimonials from "@/components/Testimonials";
import InstallBox from "@/components/InstallBox";
import ProductTabs from "@/components/ProductTabs";
import TraceTree from "@/components/TraceTree";
import Newsletter from "@/components/Newsletter";

// Placeholder wordmarks: replace with real customer logos once you have permission to show them.
const logosA = ["Northwind", "Lumen", "Parcelo", "Voyager", "Kestrel", "Halcyon", "Ordina", "Brightpath"];
const logosB = ["Ledgerly", "Foxglove", "Tandem", "Orbital", "Mosaic", "Pinecrest", "Quanta", "Helix"];

function Marquee({ items, dir }: { items: string[]; dir: "l" | "r" }) {
  const row = [...items, ...items];
  return (
    <div className="overflow-hidden">
      <div className={`flex w-max gap-14 ${dir === "l" ? "marquee-l" : "marquee-r"}`}>
        {row.concat(row).map((n, i) => (
          <span key={i} className="serif whitespace-nowrap text-2xl text-white/60">{n}</span>
        ))}
      </div>
    </div>
  );
}

const arrow = (
  <svg width="10" height="10" viewBox="0 0 10 10" className="ml-1.5 inline" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M2 8L8 2M3 2h5v5" /></svg>
);

export default function Home() {
  return (
    <>
      {/* 3. HERO */}
      <section className="bg-[#0c0c0d] px-4 pb-16 pt-14 md:pt-16">
        <div className="mx-auto max-w-[1440px]">
          <h1 className="serif max-w-[760px] text-[40px] leading-[1.15] md:text-[60px] md:leading-[72px]">
            Agent observability and evaluation you can trust.
          </h1>
          <p className="mt-7 max-w-[400px] text-lg text-dim">
            Every live run becomes evidence, and every piece of evidence makes your agents better.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/signup" className="btn btn-pink">Start free</Link>
            <Link href="/request-a-demo" className="btn btn-outline">Book a demo</Link>
          </div>
          <InstallBox />
        </div>
      </section>

      {/* 4. LOGO MARQUEE */}
      <section className="bg-[#0c0c0d] py-8">
        <p className="mb-8 text-center text-dim">Built for teams shipping AI agents (sample names shown, real customers coming soon)</p>
        <div className="space-y-6">
          <Marquee items={logosA} dir="l" />
          <Marquee items={logosB} dir="r" />
        </div>
      </section>

      {/* 5. PRODUCT SHOT BAND */}
      <section className="relative overflow-hidden bg-periwinkle px-3 pb-8 pt-10 md:pt-20 md:pb-14">
        <div className="streaks pointer-events-none absolute inset-x-0 top-6 h-24 opacity-70" aria-hidden />
        <div className="streaks pointer-events-none absolute inset-x-0 bottom-24 h-24 opacity-70" aria-hidden />
        <ProductTabs />
      </section>

      {/* 6. STATS */}
      <section className="px-4 py-16 md:py-24">
        <div className="mx-auto grid max-w-3xl gap-10 text-center md:grid-cols-3">
          {[["1 endpoint", "to ingest a trace from any language"], ["Row-level", "isolation on every workspace table"], ["From $47", "per month, billed monthly"]].map(([n, l]) => (
            <div key={n}>
              <div className="serif text-5xl md:text-[56px]">{n}</div>
              <div className="mt-3 text-sm text-dim">{l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. END-TO-END WORKFLOWS */}
      <section className="px-5 py-12 md:py-24">
        <div className="mx-auto max-w-[1280px]">
          <p className="eyebrow">TraceTrust Cloud: the agent experience</p>
          <h2 className="serif mt-5 max-w-[520px] text-4xl md:text-5xl md:leading-[57px]">Debugging agents takes a full workflow</h2>
          <div className="mt-14 grid items-start gap-10 lg:grid-cols-[400px_1fr]">
            <div className="space-y-6">
              {[
                ["OBSERVE", "bg-[#0b4c6c] text-[#7fd4ff]", "What did my agent actually do?", "Trace every step from the team that wrote the open trace standard, so each tool call, retrieval and model response is on one timeline."],
                ["EVALUATE", "bg-[#2a1670] text-[#b7a8ff]", "Is my agent getting better or worse?", "Run span, trace and session evals at scale, with LLM judges, code checks and human labels in one framework."],
                ["LEARN", "bg-[#4a1a12] text-[#ff9a86]", "Will this fix actually make things better?", "Test prompts and harness changes against real datasets before they reach production."],
              ].map(([tag, cls, h, p], i) => (
                <div key={tag} className={`border-r border-line pr-6 ${i === 0 ? "" : "opacity-60 hover:opacity-100"} transition-opacity`}>
                  <span className={`mono-label !text-[11px] px-2 py-1 ${cls}`}>{tag}</span>
                  <h3 className="mt-4 text-[22px] font-medium leading-8">{h}</h3>
                  <p className="mt-3 text-[15px] text-dim">{p}</p>
                </div>
              ))}
            </div>
            <TraceTree />
          </div>
        </div>
      </section>

      {/* 8. INFRASTRUCTURE */}
      <section className="px-5 py-12 md:py-24">
        <div className="mx-auto max-w-[1280px]">
          <p className="eyebrow">Built for AI engineers</p>
          <div className="mt-5 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <h2 className="serif max-w-[520px] text-4xl md:text-5xl md:leading-[57px]">The foundation for agents that keep getting better</h2>
            <p className="max-w-[340px] text-[15px] text-dim">
              Teams can build agents faster than they can review traces. Beacon surfaces what matters, uncovers root causes, and drafts review-ready fixes.
            </p>
          </div>
          <div className="mt-12 grid gap-4 md:grid-cols-2">
            <article className="overflow-hidden rounded-2xl bg-[#0a6aa1]">
              <div className="relative h-[300px] overflow-hidden bg-[#0a6aa1] p-8">
                <div className="dots absolute inset-0 text-white/15" aria-hidden />
                <div className="relative mx-auto mt-2 w-[85%] rounded-xl bg-white/20 p-3 backdrop-blur">
                  <div className="rounded-lg bg-[#0d1b2a] p-4 text-[11px] text-white/80">
                    <div className="mb-2 text-white/50">Tasks 2/2</div>
                    <div className="space-y-1.5">
                      <div>✓ Analyze the trace for issues</div>
                      <div>✓ Extract the prompt from the LLM span</div>
                      <div className="mt-3 rounded bg-white/10 p-2">Create a dataset from problematic traces</div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-[#0a6aa1] p-6">
                <h3 className="text-[22px] font-medium">Tracy: Your AI engineering agent</h3>
                <p className="mt-3 text-[15px] text-white/85">Like a coding agent, but for AI engineering. Tracy runs evals, debugs issues, and improves your agents. Give it a problem. It fixes it.</p>
                <Link href="/products/tracy" className="mono-label mt-5 inline-block !text-[12px] text-pink">View docs {arrow}</Link>
              </div>
            </article>
            <article className="overflow-hidden rounded-2xl bg-[#141416]">
              <div className="relative flex h-[300px] items-center justify-center gap-4 overflow-hidden">
                {["◧", "✺", "⬡"].map((g, i) => (
                  <div key={g} className={`grid place-items-center rounded-2xl text-5xl ${i === 1 ? "h-28 w-28 bg-[#d97757] text-white" : "h-20 w-20 bg-white/5 text-white/70"}`}>{g}</div>
                ))}
              </div>
              <div className="p-6">
                <h3 className="text-[22px] font-medium">AI-native: Agent-first debugging for coding agents</h3>
                <p className="mt-3 text-[15px] text-dim">Run agent-native workflows across Cursor, Claude Code, OpenCode and beyond to debug, evaluate and improve agents faster.</p>
                <Link href="/docs/quickstart" className="mono-label mt-5 inline-block !text-[12px] text-pink">View docs {arrow}</Link>
              </div>
            </article>
            <article className="overflow-hidden rounded-2xl bg-[#101012] md:col-span-2">
              <div className="relative grid h-[260px] place-items-center overflow-hidden">
                <div className="dots absolute inset-0 text-white/5" aria-hidden />
                <div className="relative flex w-full max-w-3xl items-center justify-between gap-4 px-6 text-xs">
                  <div className="space-y-3">
                    {["TRACES", "EVALS", "DATASETS"].map((t) => <div key={t} className="mono-label !text-[11px] rounded bg-white/10 px-6 py-2">{t}</div>)}
                  </div>
                  <div className="mono-label !text-[11px] rounded-xl bg-[#b6d312] px-6 py-8 text-center text-black">TraceStore<br />Database</div>
                  <div className="space-y-3">
                    {["BigQuery", "Snowflake", "Databricks"].map((t) => <div key={t} className="rounded bg-white/10 px-6 py-2 text-white/80">{t}</div>)}
                  </div>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-[22px] font-medium">TraceStore: The datastore for GenAI traces</h3>
                <p className="mt-3 max-w-xl text-[15px] text-dim">TraceStore keeps traces in open formats that connect natively to BigQuery, Databricks or Snowflake through your existing data fabric.</p>
                <Link href="/products/tracestore" className="mono-label mt-5 inline-block !text-[12px] text-pink">View docs {arrow}</Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 9. SECURITY BAND */}
      <section className="relative overflow-hidden bg-violet px-5 pb-28 pt-20 text-center">
        <h2 className="serif text-4xl md:text-5xl md:leading-[57px]">
          <span className="text-white/60">Your data stays yours,</span><br />and stays protected
        </h2>
        <ul className="mx-auto mt-12 grid max-w-4xl grid-cols-2 gap-y-8 md:grid-cols-5 md:divide-x md:divide-white/15">
          {[["🔒", "Encrypted in transit"], ["🧱", "Tenant isolation (RLS)"], ["#", "API keys stored hashed"], ["⇩", "Export and delete on request"], ["⌂", "Self-hosting planned"]].map(([i, b]) => (
            <li key={b} className="flex flex-col items-center gap-4 px-4">
              <div className="grid h-14 w-14 place-items-center rounded-full border border-white/40 text-lg text-white/80">{i}</div>
              <span className="text-[15px]">{b}</span>
            </li>
          ))}
        </ul>
        <p className="mx-auto mt-6 max-w-xl text-xs text-white/60">TraceTrust does not yet hold third-party certifications such as SOC 2. The Trust Center describes exactly what we do today.</p>
        <Link href="/trust-center" className="mono-label mt-6 inline-block !text-[12px] text-periwinkle">Trust center {arrow}</Link>
        <div aria-hidden className="absolute inset-x-0 bottom-0 flex h-20 items-end gap-[3px] opacity-70">
          {Array.from({ length: 160 }).map((_, i) => (
            <span key={i} className="flex-1 bg-periwinkle" style={{ height: `${12 + Math.abs(Math.sin(i / 6) * Math.cos(i / 17)) * 62}px` }} />
          ))}
        </div>
      </section>

      {/* 10. OPEN SOURCE */}
      <section className="px-4 py-16 md:py-24">
        <div className="mx-auto max-w-[1000px] rounded-2xl bg-[#141416] p-8 md:p-14">
          <h2 className="serif text-3xl md:text-[40px]">Built on open formats &amp; simple standards</h2>
          <div className="mt-10 grid gap-10 md:grid-cols-2">
            <div className="flex gap-5">
              <div className="grid h-20 w-20 shrink-0 place-items-center bg-brand2 text-3xl text-white">◈</div>
              <div>
                <h3 className="text-xl text-brand2">Plain HTTP ingest</h3>
                <p className="mt-2 text-sm text-dim">Send traces from any language with one authenticated request. No proprietary agent, no lock-in, and your data stays exportable.</p>
              </div>
            </div>
            <div className="flex gap-5">
              <div className="grid h-20 w-20 shrink-0 place-items-center text-4xl text-white">⬢</div>
              <div>
                <h3 className="text-xl">Span-based trace model</h3>
                <p className="mt-2 text-sm text-dim">Traces are trees of typed spans (LLM, tool, retriever, agent), modeled on familiar OpenTelemetry concepts so they map cleanly to what you already run.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 11. TESTIMONIALS */}
      <Testimonials />

      {/* 12. NEWSLETTER */}
      <Newsletter />

      {/* 13. FAQ */}
      <Faq />

      {/* 14. FINAL CTA */}
      <section className="bg-[#340f80] px-4 py-14 md:py-20">
        <div className="mx-auto max-w-[1000px] overflow-hidden rounded-lg bg-[#0c0c0d]">
          <div className="flex flex-col items-start justify-between gap-6 p-8 md:flex-row md:items-end md:p-10">
            <div>
              <h2 className="serif text-5xl">Ship with proof.</h2>
              <p className="mt-4 max-w-md text-sm text-dim">TraceTrust gives AI teams observability and evals to understand and improve agent performance.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/signup" className="btn btn-pink">Start free</Link>
              <Link href="/request-a-demo" className="btn btn-outline">Book a demo</Link>
            </div>
          </div>
          <div className="dots h-5 text-periwinkle/70" aria-hidden />
        </div>
      </section>
    </>
  );
}

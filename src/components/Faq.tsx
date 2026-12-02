const qs = [
  ["How do I get started?", "Create a free account, run one init command in your project, and your first traces appear in minutes. The SDK is open source and works with common agent frameworks."],
  ["Does TraceTrust work with my stack?", "Yes. Instrumentation follows open OpenTelemetry-based conventions, so it works across major model providers, agent frameworks and languages."],
  ["What about data privacy?", "You choose what is captured and where it is stored. Self-hosting is available, and we do not train models on your data."],
  ["Can I use TraceTrust for generative AI?", "Yes. It is built for LLM apps, RAG pipelines and multi-step agents, including tool calls, retrieval and session-level evaluation."],
  ["What’s the difference between Cloud and the open-source SDK?", "The SDK is the free, self-run toolkit for tracing and evals. Cloud adds managed storage, Signal issue detection, Tracy, team access controls and support."],
];
export default function Faq() {
  return (
    <section className="px-5 py-12 md:py-24" id="faq">
      <div className="mx-auto grid max-w-[1280px] gap-10 md:grid-cols-2">
        <div>
          <p className="eyebrow">FAQ</p>
          <h2 className="serif mt-3 max-w-md text-4xl md:text-[40px] md:leading-[48px]">Everything you need to know about TraceTrust.</h2>
        </div>
        <div className="border-t border-line">
          {qs.map(([q, a]) => (
            <details key={q} className="group border-b border-line py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between text-[17px] font-medium">
                {q}<span className="text-xl text-faint group-open:rotate-45 transition-transform">+</span>
              </summary>
              <p className="mt-3 max-w-lg text-[15px] text-dim">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

const qs = [
  ["How do I get started?", "Create a free account, make an API key, and send a trace to the ingest endpoint. It is one HTTPS request from any language. The quickstart has copy-paste examples."],
  ["Does TraceTrust work with my stack?", "If it can make an HTTPS request, yes. The ingest API is language-agnostic, and spans carry free-form attributes for model, tokens, tool names and anything else you track."],
  ["What about data privacy?", "You decide what goes into each trace. Workspaces are isolated with row-level security, API keys are stored hashed, and you can ask us to export or delete your data."],
  ["Can I use TraceTrust for generative AI?", "Yes. Traces model LLM calls, tool calls, retrieval and agent steps as typed spans, so multi-step agents are readable end to end."],
  ["How does billing work?", "There is a free tier, then Starter ($47), Professional ($57) and Enterprise ($97) per month. Paid plans activate after payment is verified, and each plan has a monthly trace allowance."],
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

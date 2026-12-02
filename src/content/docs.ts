import type { Article } from "./types";

export const docs: Article[] = [
  { slug: "quickstart", eyebrow: "Docs", title: "Quickstart: send your first trace",
    lead: "Three steps from a new account to a trace in your dashboard.",
    sections: [
      { h: "1. Create an account and a key", p: ["Sign up, then open Projects & keys in the dashboard. Create an API key for your project and copy it. It is shown once and stored only as a hash."] },
      { h: "2. Send a trace", p: ["Make an authenticated POST to /api/v1/traces on your TraceTrust domain:", "curl -X POST https://YOUR_DOMAIN/api/v1/traces -H \"Authorization: Bearer tt_YOUR_KEY\" -H \"Content-Type: application/json\" -d '{\"name\":\"support-agent\",\"duration_ms\":820,\"spans\":[{\"name\":\"plan\",\"kind\":\"agent\",\"duration_ms\":300},{\"name\":\"search_docs\",\"kind\":\"tool\",\"duration_ms\":120,\"parent\":0}]}'"] },
      { h: "3. Open it in the dashboard", p: ["Go to Traces and click your trace to see its spans as a tree, with durations and the input and output you sent."] },
    ] },
  { slug: "api", eyebrow: "Docs", title: "Ingest API reference",
    lead: "POST /api/v1/traces records one trace and its spans.",
    sections: [
      { h: "Authentication", p: ["Send your project API key as a bearer token: Authorization: Bearer tt_… Keys belong to one project and can be revoked at any time."] },
      { h: "Request body (JSON)", bullets: ["name (string, required): what this run was, up to 200 characters.", "status (\"ok\" or \"error\", default ok).", "duration_ms (integer, default 0).", "input and output (any JSON, optional).", "spans (array, up to 500): each with name, kind (chain, llm, tool, retriever, agent or eval), duration_ms, attributes (object) and optional parent, the index of an earlier span in the same array."] },
      { h: "Responses", bullets: ["201: { id, spans } the new trace id and span count.", "400: the body failed validation; the response lists the first issues.", "401: missing, malformed or revoked API key.", "429: your plan’s monthly trace limit is reached."] },
    ] },
  { slug: "traces-and-spans", eyebrow: "Docs", title: "Traces and spans",
    lead: "How TraceTrust models one run of your agent.",
    sections: [
      { h: "Trace", p: ["A trace is one end-to-end run: a user request through to the final response. It has a name, a status, a total duration and optional input and output."] },
      { h: "Span", p: ["A span is one step inside the trace. Spans form a tree through their parent index. Use kind to say what the step was: llm, tool, retriever, agent, chain or eval."] },
      { h: "Attributes", p: ["Attach anything useful to a span as attributes: model name, token counts, tool arguments, document ids. Attributes are free-form JSON."] },
    ] },
  { slug: "evaluators", eyebrow: "Docs", title: "Evaluators and issues",
    lead: "Score traces with deterministic rules and track what fails.",
    sections: [
      { h: "Rules", bullets: ["Latency under N ms.", "Trace did not error.", "Steps (span count) under N.", "Output contains, or does not contain, some text (case-insensitive)."] },
      { h: "Running an evaluator", p: ["Create an evaluator for a project, then run it. It scores that project’s latest 200 traces. Re-running replaces earlier scores, so results never double-count."] },
      { h: "Issues", p: ["When an evaluator has failures, TraceTrust keeps one open issue for it with links to the failing traces. Severity is high at 50% failing or more, medium at 20% or more, otherwise low. When a re-run finds no failures, the issue closes itself. AI-judge evaluators are not available yet."] },
    ] },
  { slug: "projects-and-keys", eyebrow: "Docs", title: "Projects and API keys",
    lead: "How to organise traffic and control access.",
    sections: [
      { h: "Projects", p: ["Use one project per agent or per environment so traces stay separate. The number of projects is set by your plan."] },
      { h: "Keys", p: ["Create keys per service and label them. Revoke a key from Projects & keys and it stops working immediately. Keys are stored hashed, so a lost key can’t be recovered, only replaced."] },
    ] },
  { slug: "plans-and-limits", eyebrow: "Docs", title: "Plans and limits",
    lead: "What each plan includes and what happens at the limit.",
    sections: [
      { h: "Monthly trace allowance", p: ["Each plan includes a number of traces per calendar month, counted in UTC. When it is reached the ingest API returns 429 until the month rolls over or you upgrade."] },
      { h: "Paying and activation", p: ["Paid plans are bought through the checkout links on the Billing page. Use the same email as your TraceTrust account. A plan activates only after payment is verified, either automatically or by our team, and lasts one 31-day period per verified payment."] },
    ] },
  { slug: "security", eyebrow: "Docs", title: "Security practices",
    lead: "What protects your data today.",
    sections: [
      { h: "Isolation", p: ["Every workspace table uses row-level security, so users only read rows belonging to workspaces they are members of."] },
      { h: "Secrets", p: ["API keys are stored as SHA-256 hashes. Server-only credentials are never sent to the browser."] },
      { h: "Transport", p: ["All traffic is served over HTTPS."] },
    ] },
];

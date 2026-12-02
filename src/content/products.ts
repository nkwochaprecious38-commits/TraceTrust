import type { Section } from "@/components/Page";
export interface Product { slug: string; name: string; status: "live" | "soon"; tagline: string; lead: string; cards: { title: string; text: string }[]; sections: Section[] }

export const products: Product[] = [
  { slug: "cloud", name: "TraceTrust Cloud", status: "live", tagline: "The managed platform for agent traces",
    lead: "Record every run of your agents, open any trace as a tree of steps, and control usage by project and plan.",
    cards: [
      { title: "End-to-end traces", text: "Capture the whole run: model calls, tool calls, retrieval and agent steps as nested, typed spans." },
      { title: "Projects and API keys", text: "Separate agents and environments, issue a key per service and revoke it in one click." },
      { title: "Evaluators and issues", text: "Score recent traces with rule-based checks. Failures become issues with links to the exact traces." },
      { title: "Usage and plans", text: "See traces used against your monthly allowance, and upgrade from the billing page." },
    ],
    sections: [
      { h: "From request to root cause", p: ["Send a trace with one HTTPS request. In the dashboard, open it and read the exact sequence of steps with timings, inputs and outputs. No more reproducing failures by hand."] },
      { h: "Built for teams", bullets: ["Workspaces with row-level isolation.", "Hashed API keys with instant revocation.", "Clear monthly limits with a hard, predictable response when reached."] },
    ] },
  { slug: "tracy", name: "Tracy", status: "soon", tagline: "Your AI engineering agent",
    lead: "Tracy is planned as an assistant that reads your traces, runs checks and proposes fixes. It is not available yet.",
    cards: [
      { title: "Investigates traces", text: "Point it at a failing run and have it summarise what went wrong." },
      { title: "Runs evaluations", text: "Ask it to score a set of traces against your rubric." },
      { title: "Proposes fixes", text: "Get suggested prompt and tool changes you can review." },
    ],
    sections: [{ h: "Status", p: ["Tracy is on the roadmap and depends on the evaluation tooling that comes first. Join the waitlist and we will tell you when early access opens."] }] },
  { slug: "beacon", name: "Beacon", status: "soon", tagline: "Find issues. Get proposed fixes.",
    lead: "Rule-based evaluators already raise issues when checks fail. Beacon is planned to go further: scanning production traces for recurring problems you did not write a rule for. That part is not available yet.",
    cards: [
      { title: "Surfaces patterns", text: "Group similar failures instead of paging you for each one." },
      { title: "Shows evidence", text: "Every issue links to the traces that support it." },
      { title: "Suggests next steps", text: "Draft a fix, a dataset or an evaluator from the issue." },
    ],
    sections: [{ h: "Status", p: ["Beacon is on the roadmap. Join the waitlist to hear about early access."] }] },
  { slug: "tracestore", name: "TraceStore", status: "soon", tagline: "The datastore for your GenAI traces",
    lead: "TraceStore is planned as an export and warehouse connection for your trace data. It is not available yet.",
    cards: [
      { title: "Open formats", text: "Keep your traces in formats your data team already uses." },
      { title: "Warehouse sync", text: "Send traces to the warehouse you already run." },
      { title: "You own the data", text: "Export and delete on request is available today by contacting us." },
    ],
    sections: [{ h: "Status", p: ["Warehouse connections are on the roadmap. If you need your data sooner, contact us and we will arrange an export."] }] },
  { slug: "self-hosted", name: "Self-hosted TraceTrust", status: "soon", tagline: "Run TraceTrust in your own environment",
    lead: "A self-hosted edition is planned for teams with strict data residency needs. It is not available yet.",
    cards: [
      { title: "Your infrastructure", text: "Run the platform where your data must stay." },
      { title: "Same product", text: "The same traces, projects and dashboard as Cloud." },
      { title: "Talk to us early", text: "Tell us your requirements so we can prioritise them." },
    ],
    sections: [{ h: "Status", p: ["Self-hosting is on the roadmap. Join the waitlist and describe your environment."] }] },
];

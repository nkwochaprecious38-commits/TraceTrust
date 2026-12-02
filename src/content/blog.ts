import type { Article } from "./types";

export const posts: Article[] = [
  { slug: "why-we-are-building-tracetrust", date: "2026-11-18", eyebrow: "Company", title: "Why we are building TraceTrust",
    lead: "Teams ship agents faster than they can understand them. We want to close that gap.",
    sections: [{ p: ["When an agent misbehaves in production, the first question is always the same: what did it actually do? Answering it usually means digging through logs that were never designed for branching, multi-step runs.", "TraceTrust starts there. It records each run as a tree of typed steps so you can open a single trace and see the decision that went wrong. From that foundation we are building evaluation and automated issue detection."] }] },
  { slug: "five-signs-your-agent-needs-tracing", date: "2026-11-25", eyebrow: "Engineering", title: "Five signs your agent needs tracing",
    lead: "If any of these sound familiar, you are flying blind.",
    sections: [{ bullets: ["You debug by re-running the prompt and hoping to reproduce the failure.", "Nobody can say how many tool calls a typical run makes.", "Cost went up last week and you don’t know why.", "A fix for one case quietly broke another.", "Customers report problems before your monitoring does."] }, { p: ["Each of these goes away once every run is recorded with its steps, timings and outputs."] }] },
  { slug: "writing-your-first-eval", date: "2026-12-01", eyebrow: "Engineering", title: "Writing your first eval in an afternoon",
    lead: "You do not need a framework to start measuring quality.",
    sections: [{ p: ["Pick one failure you have seen twice. Write down in one sentence what a correct run looks like. Collect twenty real examples, half passing and half failing, and label them by hand.", "Now write the check, either as code or as a narrow judge prompt, and measure whether it agrees with your labels. When it does, run it on every new change."] }] },
];

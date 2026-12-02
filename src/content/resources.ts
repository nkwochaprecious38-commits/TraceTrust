import type { Article } from "./types";

export const resources: Article[] = [
  { slug: "llm-evaluation", eyebrow: "Resource", title: "LLM evaluation: from vibes to a repeatable process",
    lead: "A starting framework for teams that currently judge model quality by eyeballing a few outputs.",
    sections: [
      { h: "The problem with spot checks", p: ["Trying five prompts before a release feels like testing and is not. It misses rare failures, can’t be repeated and can’t be compared across versions."] },
      { h: "A minimal evaluation process", bullets: ["Collect real inputs from production traces.", "Write the failure modes you care about as explicit checks.", "Run the checks automatically on every candidate change.", "Review the failures, not the averages."] },
      { h: "Datasets", p: ["Save interesting traces as a dataset. Include normal cases, edge cases and past incidents. Version the dataset so a score today means the same thing next month."] },
      { h: "Where TraceTrust fits", p: ["TraceTrust stores your traces with their spans so the examples you evaluate are the ones that really happened. Today you can capture traces, score them with rule-based evaluators (latency, errors, step count, output text) and turn failures into issues. AI-judge evaluators and datasets are on the roadmap."] },
    ] },
  { slug: "ai-roi-framework", eyebrow: "Resource", title: "Proving the ROI of an AI feature with evals",
    lead: "Leadership asks whether the AI feature is worth it. Quality measurements give you an answer that survives the question.",
    sections: [
      { h: "Tie quality to a business number", p: ["Pick the outcome the feature exists to improve: tickets resolved without escalation, time saved per task, conversion on assisted flows. Quality scores matter because they predict that number."] },
      { h: "A simple ROI frame", bullets: ["Value: successful tasks × value per task.", "Cost: model spend + engineering time + review time for failures.", "Risk: cost of failures that reach customers."] },
      { h: "Show the trend, not a snapshot", p: ["A line that shows success rate and cost per successful task over releases is more persuasive than any single number, and it shows when a change made things worse."] },
    ] },
  { slug: "agent-analytics-buyers-guide", eyebrow: "Buyer’s guide", title: "A buyer’s guide to agent analytics",
    lead: "Questions to ask when you compare tools for understanding what your agents do in production.",
    sections: [
      { h: "Capture", bullets: ["Does it capture full traces with nested spans, not just prompts and completions?", "How do you send data? Is there a plain HTTP option as well as libraries?", "Can you control what is recorded to keep sensitive data out?"] },
      { h: "Analysis", bullets: ["Can you filter by status, latency and project, and open a single trace to see every step?", "Can you turn a bad trace into a test case?"] },
      { h: "Operations", bullets: ["How is data isolated between customers or teams?", "What are the usage limits, and what happens when you reach them?", "Can you export your data?"] },
      { h: "Cost", p: ["Compare on the unit you actually scale: traces per month. Check whether prices are public and whether limits are enforced softly or hard."] },
    ] },
  { slug: "ai-observability-tools", eyebrow: "Overview", title: "AI observability tools in 2026: what to look for",
    lead: "The category has matured. This is how to think about the choices without a feature-by-feature chase.",
    sections: [
      { h: "What observability means for AI", p: ["Traditional observability answers whether a service is up and fast. AI observability also asks whether the output was good, which needs the inputs, outputs and intermediate steps of each run."] },
      { h: "Core capabilities", bullets: ["Tracing of model calls, tool calls and retrieval.", "Search and filtering over production traffic.", "Evaluation: automated checks and human review.", "Datasets built from real traces."] },
      { h: "How to choose", p: ["Run a one-week trial on your real traffic. The best tool is the one your engineers open daily, so test how fast they can go from an alert to the exact failing step."] },
    ] },
  { slug: "agent-observability-platform", eyebrow: "Explainer", title: "What is an agent observability platform?",
    lead: "A plain-language explanation of what these platforms do and why agents need them.",
    sections: [
      { h: "Definition", p: ["An agent observability platform records what AI agents do in production, step by step, and helps teams understand, evaluate and improve that behaviour."] },
      { h: "What it records", bullets: ["Every model call with inputs, outputs and timing.", "Tool calls and their results.", "The tree of steps that make up one run."] },
      { h: "Why not just logs?", p: ["Logs are flat and unstructured. Agent runs are trees with parent and child steps, large payloads and judgement-based failures. A purpose-built trace view makes the structure visible."] },
    ] },
  { slug: "evaluation-platforms", eyebrow: "Overview", title: "LLM and agent evaluation platforms compared by approach",
    lead: "Rather than ranking products, this compares the approaches platforms take so you can match one to your team.",
    sections: [
      { h: "Approach 1: evaluation-first", p: ["Built around datasets and experiments. Strong for offline testing before release; you bring or generate the examples."] },
      { h: "Approach 2: observability-first", p: ["Built around production traces, with evaluation applied to what really happened. Strong for catching issues you did not predict."] },
      { h: "Approach 3: both together", p: ["The most useful loop: observe production, turn failures into datasets, evaluate fixes offline, ship, observe again. TraceTrust is built for this loop, starting with tracing."] },
      { h: "How to decide", p: ["Ask where your pain is today. If you can’t see what happens in production, start with tracing. If you can see it but can’t measure it, start with evaluation."] },
    ] },
];

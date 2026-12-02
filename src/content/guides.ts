import type { Article } from "./types";

export const guides: Article[] = [
  {
    slug: "agent-evaluation", eyebrow: "Guide", title: "A practical guide to evaluating AI agents",
    lead: "Agents fail in ways a single prompt never does. Here is how to measure them at the level where failures actually happen.",
    sections: [
      { h: "Why agents need more than output checks", p: ["A chatbot answer is one step. An agent is a chain of decisions: which tool to call, with which arguments, whether to retry, when to stop. A final answer can look right while the path was wasteful, unsafe or lucky.", "Evaluating only the final text hides the cause of a regression. You need to be able to say which step went wrong."] },
      { h: "Evaluate at three levels", bullets: ["Span level: did this tool call use valid arguments? Did the retrieval step return relevant documents?", "Trace level: did the whole run reach the goal, within a reasonable number of steps and time?", "Session level: across a multi-turn conversation, did the agent stay consistent and resolve the user’s problem?"] },
      { h: "Build the loop", p: ["Start from real traces. Pick a failure you have seen, write a check that detects it, and run that check on every new trace. When you change a prompt or tool, replay a saved set of traces and compare scores before shipping.", "Keep a small, curated dataset of hard cases. Ten well-chosen failures teach you more than a thousand average runs."] },
      { h: "Mix evaluator types", p: ["Use code checks for anything deterministic (schema validity, forbidden phrases, latency budgets). Use an LLM judge for judgement calls such as helpfulness, and spot-check it with human labels so you know when to trust it."] },
    ],
  },
  {
    slug: "agent-evaluation-metrics", eyebrow: "Guide", title: "Agent evaluation metrics that are worth tracking",
    lead: "A short list of metrics that tell you whether an agent is getting better, and what each one can and cannot tell you.",
    sections: [
      { h: "Outcome metrics", bullets: ["Task success rate: the share of runs that achieve the user’s goal. Define success per task, not globally.", "Escalation rate: how often a human has to step in. Rising escalation is an early warning even when success looks flat."] },
      { h: "Process metrics", bullets: ["Tool-call accuracy: valid tool, valid arguments, sensible order.", "Steps per run: more steps usually mean more cost and more chances to fail.", "Retry and loop rate: repeated identical calls signal an agent that is stuck."] },
      { h: "Quality and safety metrics", bullets: ["Groundedness: are claims supported by retrieved or tool-returned evidence?", "Policy violations: outputs that break rules you have defined, counted per thousand runs."] },
      { h: "Operational metrics", bullets: ["P50 and P95 latency per run and per span.", "Cost per successful task, not cost per call. A cheap agent that fails is expensive."] },
      { h: "Reading metrics honestly", p: ["Track each metric with its sample size and compare like with like (same task mix, same time window). A metric that moves because the traffic changed has not told you anything about the agent."] },
    ],
  },
  {
    slug: "llm-as-a-judge", eyebrow: "Guide", title: "LLM-as-a-judge: how to use it without fooling yourself",
    lead: "Using a model to grade a model scales well and fails quietly. These practices keep the scores meaningful.",
    sections: [
      { h: "What it is", p: ["An LLM judge reads an input, an output and a rubric, then returns a score or label and a short explanation. It is useful for qualities that are hard to code, such as tone, helpfulness or whether an answer addresses the question."] },
      { h: "Write a narrow rubric", p: ["Ask one question per judge. “Is the answer supported by the provided context?” works better than “Is this a good answer?”. Define each label in plain terms and include an example of each."] },
      { h: "Calibrate against humans", p: ["Label a sample of 50 to 100 outputs yourself, run the judge on the same set and compare. If agreement is low, fix the rubric before trusting the numbers. Re-check whenever you change the judge model."] },
      { h: "Known failure modes", bullets: ["Position and verbosity bias: judges can prefer longer or earlier answers.", "Self-preference: a model may rate its own style higher.", "Drift: the same judge prompt can score differently after a model update."] },
      { h: "Keep deterministic checks too", p: ["Anything you can check with code, check with code. Use the judge for the rest and treat its output as a signal that you audit, not as ground truth."] },
    ],
  },
];

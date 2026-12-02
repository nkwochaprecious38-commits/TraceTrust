// Deterministic (non-AI) evaluator rules. Pure functions so they are easy to test and always give the same answer.
export type Rule = "latency_under_ms" | "status_ok" | "steps_under" | "output_contains" | "output_not_contains";

export const RULES: { id: Rule; label: string; needsValue: "number" | "text" | null; help: string }[] = [
  { id: "latency_under_ms", label: "Latency under (ms)", needsValue: "number", help: "Passes when the trace finishes faster than this." },
  { id: "status_ok", label: "Trace did not error", needsValue: null, help: "Passes when the trace status is ok." },
  { id: "steps_under", label: "Steps under (span count)", needsValue: "number", help: "Passes when the run used fewer spans than this." },
  { id: "output_contains", label: "Output contains text", needsValue: "text", help: "Case-insensitive match against the trace output." },
  { id: "output_not_contains", label: "Output does not contain text", needsValue: "text", help: "Fails if a forbidden phrase appears in the output." },
];

export interface TraceFacts { status: string; duration_ms: number; output: unknown; steps: number }
export interface Verdict { pass: boolean; explanation: string }

const outText = (o: unknown) => (o == null ? "" : typeof o === "string" ? o : JSON.stringify(o)).toLowerCase();

export function evaluate(rule: Rule, value: string | number | undefined, t: TraceFacts): Verdict {
  switch (rule) {
    case "latency_under_ms": { const lim = Number(value); const pass = t.duration_ms < lim; return { pass, explanation: `${t.duration_ms} ms ${pass ? "<" : "≥"} ${lim} ms` }; }
    case "status_ok": return { pass: t.status === "ok", explanation: `status is ${t.status}` };
    case "steps_under": { const lim = Number(value); const pass = t.steps < lim; return { pass, explanation: `${t.steps} steps ${pass ? "<" : "≥"} ${lim}` }; }
    case "output_contains": { const pass = outText(t.output).includes(String(value).toLowerCase()); return { pass, explanation: pass ? `output contains “${value}”` : `output is missing “${value}”` }; }
    case "output_not_contains": { const hit = outText(t.output).includes(String(value).toLowerCase()); return { pass: !hit, explanation: hit ? `output contains forbidden “${value}”` : `no “${value}” in output` }; }
  }
}

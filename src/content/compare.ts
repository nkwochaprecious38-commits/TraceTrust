export interface Compare { slug: string; other: string; kind: string }
// Deliberately avoids claims about competitors' current features. Check each vendor's own documentation.
export const compares: Compare[] = [
  { slug: "tracetrust-vs-braintrust", other: "Braintrust", kind: "an evaluation-focused platform" },
  { slug: "tracetrust-vs-langsmith", other: "LangSmith", kind: "an LLM application development and tracing platform" },
  { slug: "tracetrust-vs-langfuse", other: "Langfuse", kind: "an LLM engineering and observability platform" },
];

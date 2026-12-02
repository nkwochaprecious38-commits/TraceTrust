import { PageHero, CtaBand } from "@/components/Page";
import { glossary } from "@/content/glossary";
export const metadata = { title: "Glossary | TraceTrust" };
export default function Glossary() { return (<><PageHero eyebrow="Glossary" title="AI engineering terminology" lead="Plain-language definitions for the terms you will meet." />
  <section className="px-5 pb-16"><dl className="mx-auto max-w-[760px] divide-y divide-line border-y border-line">{[...glossary].sort((a, b) => a[0].localeCompare(b[0])).map(([t, d]) => <div key={t} className="py-5"><dt className="serif text-2xl">{t}</dt><dd className="mt-2 text-dim">{d}</dd></div>)}</dl></section><CtaBand /></>); }

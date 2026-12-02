import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero, Prose, CtaBand } from "@/components/Page";
import { compares } from "@/content/compare";
export const dynamicParams = false;
export const generateStaticParams = () => compares.map((c) => ({ slug: c.slug }));
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; const c = compares.find((x) => x.slug === slug); return { title: c ? `TraceTrust vs. ${c.other} | TraceTrust` : "TraceTrust" }; }
export default async function Compare({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const c = compares.find((x) => x.slug === slug); if (!c) notFound();
  return (<><PageHero eyebrow="Compare" title={`TraceTrust vs. ${c.other}`} lead={`${c.other} is ${c.kind}. Here is how to decide whether TraceTrust is the better fit for your team.`}>
      <Link href="/pricing" className="btn btn-outline">See pricing</Link></PageHero>
    <Prose sections={[
      { h: "What TraceTrust offers today", bullets: ["Tracing of agent runs as trees of typed spans, with inputs, outputs and timings.", "Rule-based evaluators that score recent traces and raise issues when checks fail.", "Projects, hashed API keys and per-workspace isolation.", "Public monthly plans from $47, plus a free tier.", "A plain HTTPS ingest API usable from any language."] },
      { h: "What is still on our roadmap", bullets: ["AI-judge evaluators and datasets.", "Cross-trace pattern detection and an AI engineering assistant.", "Warehouse export and a self-hosted edition."] },
      { h: `How to evaluate ${c.other}`, p: [`We do not list ${c.other}’s features here because they change, and you should read them from the source. Compare the current documentation and pricing of both tools against these questions:`], bullets: ["Can you send data from your language and framework without friction?", "Can you open one failing run and see every step?", "How is your data isolated, and can you export it?", "What are the limits, and what happens when you reach them?"] },
      { h: "Choose TraceTrust if", p: ["You want simple, clearly priced trace capture now, a plain HTTP integration and a platform that is growing toward evaluation and automated issue detection. If you need mature evaluation tooling today, check whether another product already covers it."] },
    ]} /><CtaBand /></>);
}

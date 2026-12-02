import { PageHero, CardGrid, CtaBand } from "@/components/Page";
import { docs } from "@/content/docs";
export const metadata = { title: "Documentation | TraceTrust" };
export default function Docs() { return (<><PageHero eyebrow="Documentation" title="Build with TraceTrust" lead="Everything you need to send traces, organise projects and understand your plan." />
  <CardGrid items={docs.map((d) => ({ title: d.title, text: d.lead, href: `/docs/${d.slug}` }))} /><CtaBand /></>); }

import { PageHero, CardGrid, CtaBand } from "@/components/Page";
import { resources } from "@/content/resources";
import { guides } from "@/content/guides";
export const metadata = { title: "Resources | TraceTrust" };
export default function Resources() { return (<><PageHero eyebrow="Resources" title="Guides, templates and reports" lead="Learn how to evaluate, observe and improve AI agents." />
  <CardGrid items={[...guides.map((g) => ({ title: g.title, text: g.lead, href: `/guides/${g.slug}`, badge: "Guide" })), ...resources.map((r) => ({ title: r.title, text: r.lead, href: `/resources/${r.slug}`, badge: r.eyebrow }))]} /><CtaBand /></>); }

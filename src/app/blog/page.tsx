import { PageHero, CardGrid, CtaBand } from "@/components/Page";
import { posts } from "@/content/blog";
export const metadata = { title: "Blog | TraceTrust" };
export default function Blog() { return (<><PageHero eyebrow="Blog" title="AI engineering notes" lead="Practical writing on tracing, evaluating and improving agents." />
  <CardGrid items={posts.map((p) => ({ title: p.title, text: p.lead, href: `/blog/${p.slug}`, badge: p.eyebrow }))} /><CtaBand /></>); }

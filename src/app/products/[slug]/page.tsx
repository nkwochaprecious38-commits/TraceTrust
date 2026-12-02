import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero, CardGrid, Prose, CtaBand } from "@/components/Page";
import ContactForm from "@/components/ContactForm";
import { products } from "@/content/products";
export const dynamicParams = false;
export const generateStaticParams = () => products.map((p) => ({ slug: p.slug }));
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; const p = products.find((x) => x.slug === slug); return { title: p ? `${p.name} | TraceTrust` : "TraceTrust", description: p?.lead }; }
export default async function Product({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const p = products.find((x) => x.slug === slug); if (!p) notFound();
  const live = p.status === "live";
  return (<>
    <PageHero eyebrow={live ? "Product" : "Coming soon"} title={p.tagline} lead={p.lead}>
      {live ? <><Link href="/signup" className="btn btn-pink">Start free</Link><Link href="/docs/quickstart" className="btn btn-outline">Read the quickstart</Link></> : <a href="#waitlist" className="btn btn-pink">Join the waitlist</a>}
    </PageHero>
    <CardGrid items={p.cards} /><Prose sections={p.sections} />
    {!live && <section id="waitlist" className="px-5 pb-20"><div className="mx-auto max-w-[640px]"><h2 className="serif mb-5 text-3xl">Join the {p.name} waitlist</h2><ContactForm topic={`waitlist:${p.slug}`} button="Join waitlist" showCompany={false} /></div></section>}
    {live && <CtaBand />}</>);
}

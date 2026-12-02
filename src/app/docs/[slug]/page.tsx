import { notFound } from "next/navigation";
import ArticlePage from "@/components/ArticlePage";
import { docs } from "@/content/docs";
export const dynamicParams = false;
export const generateStaticParams = () => docs.map((g) => ({ slug: g.slug }));
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; const a = docs.find((g) => g.slug === slug); return { title: a ? `${a.title} | TraceTrust Docs` : "TraceTrust", description: a?.lead }; }
export default async function Page({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; const a = docs.find((g) => g.slug === slug); if (!a) notFound(); return <ArticlePage a={a} back={["Documentation", "/docs"]} />; }

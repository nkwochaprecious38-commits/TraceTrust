import { notFound } from "next/navigation";
import ArticlePage from "@/components/ArticlePage";
import { posts } from "@/content/blog";
export const dynamicParams = false;
export const generateStaticParams = () => posts.map((g) => ({ slug: g.slug }));
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; const a = posts.find((g) => g.slug === slug); return { title: a ? `${a.title} | TraceTrust Blog` : "TraceTrust", description: a?.lead }; }
export default async function Page({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; const a = posts.find((g) => g.slug === slug); if (!a) notFound(); return <ArticlePage a={a} back={["Blog", "/blog"]} />; }

import Image from "next/image";
import { PageHero, Prose } from "@/components/Page";
export const metadata = { title: "Press | TraceTrust" };
const colors = [["Page", "#0C0C0D"], ["Brand blue", "#2F6BFF"], ["Brand cyan", "#19B8FF"], ["Accent pink", "#FF3DA5"]];
export default function Press() { return (<>
  <PageHero eyebrow="Press" title="Press and brand" lead="Logo files and brand colours for anyone writing about TraceTrust. For interviews or questions, use the contact page." />
  <section className="px-5 pb-12"><div className="mx-auto max-w-[760px]"><div className="grid place-items-center border border-line bg-[#0c0c0d] p-10"><Image src="/logo.png" alt="TraceTrust logo" width={360} height={112} /></div>
    <a href="/logo.png" download className="btn btn-outline btn-sm mt-4">Download logo (PNG)</a>
    <ul className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">{colors.map(([n, c]) => <li key={c} className="border border-line"><div className="h-14" style={{ background: c }} /><div className="p-2 text-xs"><div>{n}</div><div className="text-faint">{c}</div></div></li>)}</ul></div></section>
  <Prose sections={[{ h: "Newsroom", p: ["No press releases have been published yet. Announcements will appear here."] }]} /></>); }

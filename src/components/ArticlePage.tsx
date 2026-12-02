import Link from "next/link";
import { PageHero, Prose, CtaBand } from "@/components/Page";
import type { Article } from "@/content/types";

export default function ArticlePage({ a, back }: { a: Article; back: [string, string] }) {
  return (
    <>
      <PageHero eyebrow={a.eyebrow} title={a.title} lead={a.lead}>
        <Link href={back[1]} className="mono-label !text-[12px] text-dim hover:text-ink">← {back[0]}</Link>
        {a.date && <span className="mono-label !text-[12px] text-faint">{new Date(a.date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}</span>}
      </PageHero>
      <Prose sections={a.sections} />
      <CtaBand />
    </>
  );
}

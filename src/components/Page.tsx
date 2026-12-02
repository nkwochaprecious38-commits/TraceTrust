import Link from "next/link";
import type { ReactNode } from "react";

export function PageHero({ eyebrow, title, lead, children }: { eyebrow?: string; title: string; lead?: string; children?: ReactNode }) {
  return (
    <section className="px-5 pb-12 pt-14 md:pt-20">
      <div className="mx-auto max-w-[1100px]">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1 className="serif mt-4 max-w-[860px] text-[40px] leading-[1.12] md:text-[56px] md:leading-[64px]">{title}</h1>
        {lead && <p className="mt-6 max-w-[640px] text-lg text-dim">{lead}</p>}
        {children && <div className="mt-8 flex flex-wrap gap-4">{children}</div>}
      </div>
    </section>
  );
}

export interface Section { h?: string; p?: string[]; bullets?: string[] }

export function Prose({ sections }: { sections: Section[] }) {
  return (
    <section className="px-5 pb-16">
      <div className="mx-auto max-w-[760px] space-y-10">
        {sections.map((s, i) => (
          <div key={i}>
            {s.h && <h2 className="serif mb-4 text-3xl">{s.h}</h2>}
            {s.p?.map((t, j) => <p key={j} className="mb-4 text-[17px] leading-7 text-dim">{t}</p>)}
            {s.bullets && <ul className="list-disc space-y-2 pl-5 text-[17px] leading-7 text-dim marker:text-pink">{s.bullets.map((b) => <li key={b}>{b}</li>)}</ul>}
          </div>
        ))}
      </div>
    </section>
  );
}

export function CtaBand({ title = "Ship with proof.", text = "Create a free workspace and send your first trace today." }: { title?: string; text?: string }) {
  return (
    <section className="bg-[#340f80] px-4 py-14 md:py-20">
      <div className="mx-auto flex max-w-[1000px] flex-col items-start justify-between gap-6 bg-[#0c0c0d] p-8 md:flex-row md:items-end md:p-10">
        <div><h2 className="serif text-4xl">{title}</h2><p className="mt-3 max-w-md text-sm text-dim">{text}</p></div>
        <div className="flex flex-wrap gap-3"><Link href="/signup" className="btn btn-pink">Start free</Link><Link href="/request-a-demo" className="btn btn-outline">Book a demo</Link></div>
      </div>
    </section>
  );
}

export function CardGrid({ items, cols = 3 }: { items: { title: string; text: string; href?: string; badge?: string }[]; cols?: 2 | 3 }) {
  return (
    <section className="px-5 pb-16">
      <div className={`mx-auto grid max-w-[1100px] gap-4 ${cols === 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
        {items.map((i) => {
          const body = (<><div className="flex items-start justify-between gap-3"><h3 className="text-xl">{i.title}</h3>{i.badge && <span className="mono-label shrink-0 bg-white/10 px-2 py-1 !text-[10px]">{i.badge}</span>}</div><p className="mt-3 text-[15px] text-dim">{i.text}</p></>);
          return i.href ? <Link key={i.title} href={i.href} className="border border-line bg-page2 p-6 transition-colors hover:border-pink">{body}</Link> : <div key={i.title} className="border border-line bg-page2 p-6">{body}</div>;
        })}
      </div>
    </section>
  );
}

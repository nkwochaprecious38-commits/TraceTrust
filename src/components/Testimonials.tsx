"use client";
import { useState } from "react";
// Placeholder quotes: swap in real, approved customer quotes before launch.
const items = [
  { co: "Northwind Labs", q: "We rely on TraceTrust for both pre-launch development and post-launch debugging.", n: "Sample Name", r: "Staff Engineer" },
  { co: "Lumen AI", q: "Signal found the regression before our users did, and handed us the fix.", n: "Sample Name", r: "Head of ML" },
  { co: "Parcelo", q: "Evals went from a spreadsheet to a pipeline we trust every release.", n: "Sample Name", r: "AI Lead" },
];
export default function Testimonials() {
  const [i, setI] = useState(0);
  const t = items[i];
  const go = (d: number) => setI((i + d + items.length) % items.length);
  return (
    <section className="px-5 py-16 md:py-24" aria-label="Customer testimonials">
      <div className="relative mx-auto grid max-w-[900px] items-center gap-10 md:grid-cols-[1fr_1fr]">
        <button aria-label="Previous" onClick={() => go(-1)} className="absolute -left-16 top-1/2 hidden h-10 w-10 -translate-y-1/2 rounded-full border border-line lg:block">‹</button>
        <button aria-label="Next" onClick={() => go(1)} className="absolute -right-16 top-1/2 hidden h-10 w-10 -translate-y-1/2 rounded-full border border-line lg:block">›</button>
        <div className="relative mx-auto h-[320px] w-[300px]">
          <div className="absolute -left-1 -top-1 h-16 w-16 bg-pink" />
          <div className="absolute left-3 top-3 grid h-[250px] w-[250px] place-items-center bg-neutral-700 text-neutral-400">photo</div>
          <div className="absolute left-[200px] top-[50px] h-[250px] w-[100px] bg-[#7cc4f5]" />
        </div>
        <div>
          <div className="serif text-2xl text-[#9b3fd0]">{t.co}</div>
          <p className="serif mt-4 text-[22px] leading-8">“{t.q}”</p>
          <p className="mt-8 text-sm">{t.n}</p>
          <p className="text-sm text-dim">{t.r} | {t.co}</p>
          <div className="mt-6 flex gap-3">{items.map((_, k) => <button key={k} aria-label={`Show ${k + 1}`} onClick={() => setI(k)} className={`h-0.5 w-12 ${k === i ? "bg-pink" : "bg-white/25"}`} />)}</div>
          <div className="mt-6 flex gap-3 lg:hidden"><button onClick={() => go(-1)} className="btn btn-outline btn-sm">Prev</button><button onClick={() => go(1)} className="btn btn-outline btn-sm">Next</button></div>
        </div>
      </div>
    </section>
  );
}

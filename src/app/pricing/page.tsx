import Link from "next/link";
import { PageHero, CtaBand } from "@/components/Page";
import { PLANS, type PlanId } from "@/lib/plans";

export const metadata = { title: "Pricing | TraceTrust", description: "Simple monthly plans for agent observability, from free to Enterprise." };

const order: PlanId[] = ["free", "starter", "professional", "enterprise"];
const rows: [string, (p: (typeof PLANS)[PlanId]) => string][] = [
  ["Traces / month", (p) => p.tracesPerMonth.toLocaleString()], ["Projects", (p) => String(p.projects)], ["Seats", (p) => String(p.seats)],
  ["Price", (p) => (p.priceUsd ? `$${p.priceUsd} / mo` : "$0")],
];
const faqs = [
  ["How does payment work?", "Paid plans are billed monthly through Selar’s hosted checkout. Use the same email as your TraceTrust account. Your plan activates once the payment is verified."],
  ["What happens at my trace limit?", "The ingest API returns a 429 until the next month or until you upgrade. Nothing already stored is deleted."],
  ["Can I change plans?", "Yes. Buy the plan you want from the Billing page; time already paid carries over."],
  ["Do you offer refunds?", "Contact us within 7 days of your first payment and we’ll review it case by case."],
];

export default function Pricing() {
  return (
    <>
      <PageHero eyebrow="Pricing" title="Simple plans that grow with your agents" lead="Start free. Upgrade when your trace volume or team does. Billed monthly in USD." />
      <section className="px-5 pb-16"><div className="mx-auto grid max-w-[1200px] gap-4 md:grid-cols-2 lg:grid-cols-4">
        {order.map((id) => { const p = PLANS[id]; const hot = id === "professional"; return (
          <div key={id} className={`flex flex-col border bg-page2 p-6 ${hot ? "border-pink" : "border-line"}`}>
            {hot && <span className="mono-label mb-3 w-fit bg-pink px-2 py-1 !text-[10px] text-black">Most popular</span>}
            <h2 className="text-xl">{p.name}</h2>
            <div className="serif mt-3 text-5xl">${p.priceUsd}<span className="text-base text-dim"> / mo</span></div>
            <p className="mt-3 text-sm text-dim">{p.blurb}</p>
            <ul className="mt-5 flex-1 space-y-2 text-sm text-dim">{p.features.map((f) => <li key={f}>✓ {f}</li>)}</ul>
            <Link href={id === "free" ? "/signup" : "/dashboard/billing"} className={`btn mt-6 ${hot ? "btn-pink" : "btn-outline"}`}>{id === "free" ? "Start free" : `Get ${p.name}`}</Link>
          </div>);})}
      </div></section>
      <section className="px-5 pb-16"><div className="mx-auto max-w-[1000px] overflow-x-auto border border-line"><table className="w-full text-left text-sm">
        <thead className="mono-label !text-[12px] text-faint"><tr><th className="p-4">Compare</th>{order.map((id) => <th key={id} className="p-4">{PLANS[id].name}</th>)}</tr></thead>
        <tbody>{rows.map(([l, f]) => <tr key={l} className="border-t border-line"><td className="p-4 text-dim">{l}</td>{order.map((id) => <td key={id} className="p-4">{f(PLANS[id])}</td>)}</tr>)}</tbody></table></div></section>
      <section className="px-5 pb-20"><div className="mx-auto max-w-[760px]"><h2 className="serif mb-6 text-3xl">Pricing questions</h2>
        {faqs.map(([q, a]) => <details key={q} className="group border-b border-line py-4"><summary className="flex cursor-pointer list-none justify-between font-medium">{q}<span className="text-faint group-open:rotate-45">+</span></summary><p className="mt-3 text-dim">{a}</p></details>)}</div></section>
      <CtaBand />
    </>
  );
}

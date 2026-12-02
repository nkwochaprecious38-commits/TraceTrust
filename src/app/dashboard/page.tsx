import Link from "next/link";
import { requireUser, ensureWorkspace, effectivePlan, tracesThisMonth } from "@/lib/workspace";
import { createClient } from "@/lib/supabase/server";
import { PLANS } from "@/lib/plans";
import { PageHead, Card, Empty } from "@/components/dashboard";

export default async function Overview() {
  const user = await requireUser(); const ws = await ensureWorkspace(user);
  const { plan, periodEnd } = await effectivePlan(ws.id);
  const used = await tracesThisMonth(ws.id); const limit = PLANS[plan].tracesPerMonth;
  const supabase = await createClient();
  const { data: recent } = await supabase.from("tt_traces").select("id,name,status,duration_ms,started_at").order("started_at", { ascending: false }).limit(8);
  const errors = (recent ?? []).filter((t) => t.status === "error").length;
  const pct = Math.min(100, Math.round((used / limit) * 100));
  return (
    <>
      <PageHead title={`Welcome, ${(user.user_metadata?.full_name as string | undefined)?.split(" ")[0] ?? "there"}`} sub="Here’s how your agents are doing this month." />
      <div className="grid gap-4 md:grid-cols-3">
        <Card><div className="mono-label !text-[11px] text-faint">Traces this month</div><div className="serif mt-2 text-4xl">{used.toLocaleString()}</div>
          <div className="mt-3 h-1.5 bg-white/10"><div className="h-full bg-brand2" style={{ width: `${pct}%` }} /></div>
          <div className="mt-2 text-xs text-dim">{pct}% of {limit.toLocaleString()}</div></Card>
        <Card><div className="mono-label !text-[11px] text-faint">Plan</div><div className="serif mt-2 text-4xl">{PLANS[plan].name}</div>
          <div className="mt-3 text-xs text-dim">{periodEnd ? `Paid through ${new Date(periodEnd).toLocaleDateString()}` : "No paid plan active"}</div>
          <Link href="/dashboard/billing" className="mono-label mt-3 inline-block !text-[12px] text-pink">Manage billing →</Link></Card>
        <Card><div className="mono-label !text-[11px] text-faint">Errors in last 8 traces</div><div className="serif mt-2 text-4xl">{errors}</div></Card>
      </div>
      <h2 className="mono-label mt-10 mb-3 !text-[13px] text-dim">Recent traces</h2>
      {recent?.length ? (
        <div className="border border-line">{recent.map((t) => (
          <Link key={t.id} href={`/dashboard/traces/${t.id}`} className="flex items-center justify-between border-b border-line px-4 py-3 text-sm last:border-0 hover:bg-white/5">
            <span>{t.name}</span><span className="flex gap-5 text-dim"><span className={t.status === "error" ? "text-red-400" : "text-emerald-400"}>{t.status}</span><span>{t.duration_ms} ms</span></span>
          </Link>))}</div>
      ) : (
        <Empty><p>No traces yet. Create an API key, then send your first trace.</p>
          <Link href="/docs/quickstart" className="btn btn-pink btn-sm mt-4">Open the quickstart</Link></Empty>
      )}
    </>
  );
}

import { notFound } from "next/navigation";
import { requireUser, isAdminEmail } from "@/lib/workspace";
import { adminClient } from "@/lib/supabase/admin";
import { PLANS, PAID_PLANS } from "@/lib/plans";
import { PageHead, Card, Empty, inputCls } from "@/components/dashboard";
import { approveClaim, rejectClaim, applyEvent } from "@/app/dashboard/actions";

export const metadata = { title: "Admin: payments | TraceTrust" };

export default async function AdminPayments() {
  const user = await requireUser();
  if (!isAdminEmail(user.email)) notFound();
  const db = adminClient();
  const { data: claims } = await db.from("tt_payment_claims").select("*").eq("status", "pending").order("created_at");
  const { data: events } = await db.from("tt_payment_events").select("*").eq("outcome", "needs_review").order("created_at", { ascending: false }).limit(30);
  const { data: recent } = await db.from("tt_payment_events").select("id,email,amount_usd,outcome,note,created_at").order("created_at", { ascending: false }).limit(15);
  return (
    <div className="mx-auto max-w-5xl px-5 py-10">
      <PageHead title="Payments" sub="Verify claims against your Selar sales before approving. Approving grants one 31-day period." />
      <h2 className="mono-label mb-3 !text-[13px] text-dim">Pending claims</h2>
      {claims?.length ? <div className="space-y-3">{claims.map((c) => (
        <Card key={c.id} className="flex flex-wrap items-center justify-between gap-3 text-sm">
          <div>{PLANS[c.plan as keyof typeof PLANS].name} · <b>{c.checkout_email}</b>{c.order_ref && <> · ref {c.order_ref}</>}<div className="text-xs text-faint">{new Date(c.created_at).toLocaleString()}</div></div>
          <div className="flex gap-2"><form action={approveClaim}><input type="hidden" name="id" value={c.id} /><button className="btn btn-pink btn-sm">Approve</button></form>
            <form action={rejectClaim}><input type="hidden" name="id" value={c.id} /><button className="btn btn-outline btn-sm">Reject</button></form></div>
        </Card>))}</div> : <Empty>No pending claims.</Empty>}
      <h2 className="mono-label mt-10 mb-3 !text-[13px] text-dim">Webhook events needing review</h2>
      {events?.length ? <div className="space-y-3">{events.map((e) => (
        <Card key={e.id} className="text-sm"><div>{e.email ?? "no email"} · ${e.amount_usd ?? "?"} · ref {e.order_ref ?? "none"}</div><div className="text-xs text-faint">{e.note}</div>
          {e.order_ref && <form action={applyEvent} className="mt-3 flex flex-wrap gap-2"><input type="hidden" name="id" value={e.id} />
            <input name="email" type="email" placeholder="TraceTrust account email" defaultValue={e.email ?? ""} className={`${inputCls} max-w-xs`} required />
            <select name="plan" className={`${inputCls} max-w-[180px]`}>{PAID_PLANS.map((p) => <option key={p} value={p}>{PLANS[p].name}</option>)}</select>
            <button className="btn btn-pink btn-sm">Apply</button></form>}
        </Card>))}</div> : <Empty>Nothing to review.</Empty>}
      <h2 className="mono-label mt-10 mb-3 !text-[13px] text-dim">Recent webhook activity</h2>
      <div className="border border-line text-xs">{recent?.length ? recent.map((e) => <div key={e.id} className="flex justify-between border-b border-line p-2 last:border-0"><span>{e.email ?? "—"} · ${e.amount_usd ?? "?"}</span><span className="text-dim">{e.outcome}: {e.note}</span></div>) : <div className="p-3 text-dim">No events yet.</div>}</div>
    </div>
  );
}

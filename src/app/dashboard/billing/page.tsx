import { requireUser, ensureWorkspace, effectivePlan, tracesThisMonth } from "@/lib/workspace";
import { createClient } from "@/lib/supabase/server";
import { PLANS, PAID_PLANS } from "@/lib/plans";
import { PageHead, Card, inputCls } from "@/components/dashboard";
import SimpleForm from "@/components/SimpleForm";
import { submitPaymentClaim } from "../actions";

export const metadata = { title: "Billing | TraceTrust" };

export default async function Billing() {
  const user = await requireUser(); const ws = await ensureWorkspace(user);
  const { plan, periodEnd } = await effectivePlan(ws.id);
  const used = await tracesThisMonth(ws.id);
  const supabase = await createClient();
  const { data: claims } = await supabase.from("tt_payment_claims").select("id,plan,status,created_at").order("created_at", { ascending: false }).limit(5);
  return (
    <>
      <PageHead title="Billing" sub="Plans are billed monthly through our secure checkout partner, Selar." />
      <Card className="mb-8"><div className="flex flex-wrap items-center justify-between gap-4">
        <div><div className="mono-label !text-[11px] text-faint">Current plan</div><div className="serif text-3xl">{PLANS[plan].name}</div>
          <div className="mt-1 text-sm text-dim">{periodEnd ? `Paid through ${new Date(periodEnd).toLocaleDateString()}` : "Free tier"} · {used.toLocaleString()} / {PLANS[plan].tracesPerMonth.toLocaleString()} traces this month</div></div>
      </div></Card>
      <div className="grid gap-4 md:grid-cols-3">{PAID_PLANS.map((id) => { const p = PLANS[id]; return (
        <Card key={id} className={id === plan ? "!border-brand2" : ""}>
          <h2 className="text-lg">{p.name}</h2><div className="serif mt-1 text-4xl">${p.priceUsd}<span className="text-base text-dim"> / mo</span></div>
          <ul className="mt-4 space-y-1.5 text-sm text-dim">{p.features.map((f) => <li key={f}>✓ {f}</li>)}</ul>
          {id === plan ? <p className="mono-label mt-5 !text-[12px] text-brand2">Current plan</p>
            : p.checkoutUrl ? <a href={p.checkoutUrl} target="_blank" rel="noopener noreferrer" className="btn btn-pink btn-sm mt-5 w-full">{plan === "free" ? "Subscribe" : "Switch"} to {p.name}</a>
            : <p className="mt-5 text-xs text-faint">Checkout link not configured.</p>}
        </Card>);})}</div>
      <Card className="mt-8 max-w-xl">
        <h2 className="text-lg">Already paid?</h2>
        <p className="mt-1 text-sm text-dim">Plans activate once payment is verified, usually automatically. Paying alone does not unlock a plan. If yours has not activated, tell us which one you bought and the email you used at checkout.</p>
        <SimpleForm action={submitPaymentClaim} submit="Submit for verification" className="mt-4 space-y-3">
          <select name="plan" className={inputCls} defaultValue="starter" aria-label="Plan">{PAID_PLANS.map((id) => <option key={id} value={id}>{PLANS[id].name} (${PLANS[id].priceUsd})</option>)}</select>
          <input name="checkout_email" type="email" defaultValue={user.email ?? ""} className={inputCls} aria-label="Checkout email" required />
          <input name="order_ref" className={inputCls} placeholder="Order reference (optional)" />
        </SimpleForm>
        {claims?.length ? <ul className="mt-4 text-xs text-dim">{claims.map((c) => <li key={c.id}>{PLANS[c.plan as keyof typeof PLANS].name}: {c.status} ({new Date(c.created_at).toLocaleDateString()})</li>)}</ul> : null}
      </Card>
    </>
  );
}

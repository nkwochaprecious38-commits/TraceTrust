import Link from "next/link";
import { requireUser, ensureWorkspace, isAdminEmail, effectivePlan } from "@/lib/workspace";
import { PLANS } from "@/lib/plans";
import Logo from "@/components/Logo";
import { diagnose } from "@/lib/diagnose";

export const metadata = { title: "Dashboard | TraceTrust" };

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser();
  let ws, plan;
  try {
    ws = await ensureWorkspace(user);
    ({ plan } = await effectivePlan(ws.id));
  } catch (err) {
    console.error("[dashboard] could not load workspace:", err);
    const d = diagnose(err);
    return (
      <div className="mx-auto max-w-xl px-5 py-24">
        <h1 className="serif text-4xl">{d.title}</h1>
        <p className="mt-4 text-dim">You’re signed in, but the app couldn’t finish setting up your workspace. {d.detail}</p>
        <p className="mt-4 text-xs text-faint">Tip: open /api/health to see which settings the server is missing.</p>
        <form action="/auth/signout" method="post" className="mt-6"><button className="btn btn-outline btn-sm">Sign out</button></form>
      </div>
    );
  }
  const nav = [["Overview", "/dashboard"], ["Traces", "/dashboard/traces"], ["Evaluators", "/dashboard/evaluators"], ["Issues", "/dashboard/issues"], ["Projects & keys", "/dashboard/projects"], ["Billing", "/dashboard/billing"], ["Settings", "/dashboard/settings"]];
  if (isAdminEmail(user.email)) nav.push(["Admin: payments", "/admin/payments"]);
  return (
    <div className="mx-auto grid min-h-[calc(100vh-72px)] max-w-[1440px] md:grid-cols-[240px_1fr]">
      <aside className="border-b border-line p-4 md:border-b-0 md:border-r">
        <Logo height={44} href="/dashboard" />
        <div className="mt-5 text-sm"><div className="truncate text-ink">{ws.name}</div><div className="mono-label !text-[11px] text-faint">{PLANS[plan].name} plan</div></div>
        <nav className="mt-6 flex gap-2 overflow-x-auto md:flex-col md:gap-1" aria-label="Dashboard">
          {nav.map(([l, h]) => <Link key={h} href={h} className="mono-label shrink-0 px-3 py-2 !text-[13px] text-dim hover:bg-white/5 hover:text-ink">{l}</Link>)}
        </nav>
        <form action="/auth/signout" method="post" className="mt-6">
          <div className="mb-2 truncate text-xs text-faint">{user.email}</div>
          <button className="btn btn-outline btn-sm w-full">Sign out</button>
        </form>
      </aside>
      <div className="min-w-0 p-5 md:p-10">{children}</div>
    </div>
  );
}

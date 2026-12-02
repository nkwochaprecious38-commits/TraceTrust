import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { PageHead, Card, Empty } from "@/components/dashboard";
import { setIssueStatus } from "../eval-actions";

export const metadata = { title: "Issues | TraceTrust" };
const sev: Record<string, string> = { high: "text-red-400", medium: "text-amber-400", low: "text-sky-300" };

export default async function Issues() {
  const supabase = await createClient();
  const { data } = await supabase.from("tt_issues").select("id,title,severity,status,evidence,proposed_fix,created_at").order("created_at", { ascending: false });
  return (
    <>
      <PageHead title="Issues" sub="Created automatically when an evaluator finds failing traces. Re-run the evaluator after a fix to close it." />
      {data?.length ? <div className="space-y-4">{data.map((i) => {
        const ev = (i.evidence as { trace_id: string; reason: string }[]) ?? [];
        return (
          <Card key={i.id}>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div><h2 className="text-lg">{i.title}</h2><div className="mt-1 text-sm"><span className={sev[i.severity]}>{i.severity}</span> <span className="text-faint">· {i.status}</span></div></div>
              <div className="flex gap-2">{(["muted", "fixed", "open"] as const).filter((s) => s !== i.status).map((s) => (
                <form key={s} action={setIssueStatus}><input type="hidden" name="id" value={i.id} /><input type="hidden" name="status" value={s} /><button className="btn btn-outline btn-sm">Mark {s}</button></form>))}</div>
            </div>
            {i.proposed_fix && <p className="mt-3 text-sm text-dim">{i.proposed_fix}</p>}
            <ul className="mt-3 space-y-1 text-sm">{ev.slice(0, 5).map((e) => <li key={e.trace_id}><Link className="underline underline-offset-4" href={`/dashboard/traces/${e.trace_id}`}>Trace {e.trace_id.slice(0, 8)}</Link> <span className="text-faint">· {e.reason}</span></li>)}
              {ev.length > 5 && <li className="text-faint">…and {ev.length - 5} more</li>}</ul>
          </Card>);})}</div> : <Empty>No issues. Run an evaluator on your traces to find some.</Empty>}
    </>
  );
}

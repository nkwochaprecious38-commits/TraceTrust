import { createClient } from "@/lib/supabase/server";
import { RULES, type Rule } from "@/lib/evaluators";
import { PageHead, Card, Empty, inputCls } from "@/components/dashboard";
import SimpleForm from "@/components/SimpleForm";
import { createEvaluator, runEvaluator } from "../eval-actions";

export const metadata = { title: "Evaluators | TraceTrust" };

export default async function Evaluators() {
  const supabase = await createClient();
  const { data: projects } = await supabase.from("tt_projects").select("id,name").order("created_at");
  const { data: evs } = await supabase.from("tt_evaluators").select("id,name,config,project_id,tt_projects(name)").order("created_at", { ascending: false });
  const { data: results } = await supabase.from("tt_eval_results").select("evaluator_id,label");
  const stats = new Map<string, { pass: number; total: number }>();
  (results ?? []).forEach((r) => { const s = stats.get(r.evaluator_id) ?? { pass: 0, total: 0 }; s.total++; if (r.label === "pass") s.pass++; stats.set(r.evaluator_id, s); });
  return (
    <>
      <PageHead title="Evaluators" sub="Rule-based checks that score your recent traces. Failures become issues automatically." />
      <Card className="mb-8">
        <SimpleForm action={createEvaluator} submit="Create evaluator" className="grid gap-3 md:grid-cols-2">
          <input name="name" placeholder="Name, e.g. Fast enough" aria-label="Name" className={inputCls} required />
          <select name="project_id" aria-label="Project" className={inputCls}>{projects?.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}</select>
          <select name="rule" aria-label="Rule" className={inputCls} defaultValue="latency_under_ms">{RULES.map((r) => <option key={r.id} value={r.id}>{r.label}</option>)}</select>
          <input name="value" placeholder="Value (number or text, if the rule needs one)" aria-label="Value" className={inputCls} />
        </SimpleForm>
        <p className="mt-3 text-xs text-faint">AI-judge evaluators are not available yet. These rules are deterministic, so the same trace always gets the same score.</p>
      </Card>
      {evs?.length ? <div className="space-y-3">{evs.map((e) => {
        const c = e.config as { rule: Rule; value?: string | number }; const rule = RULES.find((r) => r.id === c.rule); const s = stats.get(e.id);
        return (
          <Card key={e.id} className="flex flex-wrap items-center justify-between gap-4">
            <div><h2 className="text-lg">{e.name}</h2>
              <div className="text-sm text-dim">{rule?.label}{c.value != null ? `: ${c.value}` : ""} · {(e.tt_projects as unknown as { name: string } | null)?.name}</div>
              <div className="mt-1 text-sm">{s ? <><span className={s.pass === s.total ? "text-emerald-400" : "text-amber-400"}>{Math.round((s.pass / s.total) * 100)}% pass</span> <span className="text-faint">({s.pass}/{s.total} traces)</span></> : <span className="text-faint">Not run yet</span>}</div></div>
            <form action={runEvaluator}><input type="hidden" name="id" value={e.id} /><button className="btn btn-pink btn-sm">Run on latest 200 traces</button></form>
          </Card>);})}</div> : <Empty>No evaluators yet. Create one above, then run it.</Empty>}
    </>
  );
}

import { notFound } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { PageHead, Card } from "@/components/dashboard";

interface Span { id: string; parent_id: string | null; name: string; kind: string; duration_ms: number }

export default async function TraceDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();
  const supabase = await createClient();
  const { data: trace } = await supabase.from("tt_traces").select("*").eq("id", id).maybeSingle();
  if (!trace) notFound();
  const { data: spans } = await supabase.from("tt_spans").select("id,parent_id,name,kind,duration_ms").eq("trace_id", id);
  const byParent = new Map<string | null, Span[]>();
  (spans ?? []).forEach((s) => byParent.set(s.parent_id, [...(byParent.get(s.parent_id) ?? []), s]));
  const render = (parent: string | null, depth: number): React.ReactNode =>
    (byParent.get(parent) ?? []).map((s) => (
      <div key={s.id}>
        <div className="flex items-center justify-between border-b border-line py-2 pr-3 text-sm" style={{ paddingLeft: 12 + depth * 20 }}>
          <span><span className="mono-label mr-2 !text-[10px] text-faint">{s.kind}</span>{s.name}</span><span className="text-dim">{s.duration_ms} ms</span>
        </div>{render(s.id, depth + 1)}
      </div>));
  return (
    <>
      <Link href="/dashboard/traces" className="mono-label !text-[12px] text-dim hover:text-ink">← Traces</Link>
      <PageHead title={trace.name} sub={`${trace.status} · ${trace.duration_ms} ms · ${new Date(trace.started_at).toLocaleString()}`} />
      <Card className="!p-0">{spans?.length ? render(null, 0) : <p className="p-5 text-dim">This trace has no spans.</p>}</Card>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {(["input", "output"] as const).map((k) => (
          <Card key={k}><div className="mono-label mb-2 !text-[11px] text-faint">{k}</div>
            <pre className="max-h-72 overflow-auto whitespace-pre-wrap break-words text-xs text-dim">{trace[k] == null ? "—" : JSON.stringify(trace[k], null, 2)}</pre></Card>))}
      </div>
    </>
  );
}

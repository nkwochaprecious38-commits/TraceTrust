import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { PageHead, Empty } from "@/components/dashboard";

export const metadata = { title: "Traces | TraceTrust" };

export default async function Traces() {
  const supabase = await createClient();
  const { data } = await supabase.from("tt_traces").select("id,name,status,duration_ms,started_at,tt_projects(name)").order("started_at", { ascending: false }).limit(100);
  return (
    <>
      <PageHead title="Traces" sub="The latest 100 traces across your projects." />
      {data?.length ? (
        <div className="overflow-x-auto border border-line"><table className="w-full text-left text-sm">
          <thead className="mono-label !text-[11px] text-faint"><tr><th className="p-3">Name</th><th>Project</th><th>Status</th><th>Duration</th><th>Started</th></tr></thead>
          <tbody>{data.map((t) => (
            <tr key={t.id} className="border-t border-line hover:bg-white/5">
              <td className="p-3"><Link href={`/dashboard/traces/${t.id}`} className="underline-offset-4 hover:underline">{t.name}</Link></td>
              <td className="text-dim">{(t.tt_projects as unknown as { name: string } | null)?.name}</td>
              <td className={t.status === "error" ? "text-red-400" : "text-emerald-400"}>{t.status}</td>
              <td className="text-dim">{t.duration_ms} ms</td><td className="text-dim">{new Date(t.started_at).toLocaleString()}</td>
            </tr>))}</tbody></table></div>
      ) : <Empty>No traces yet. See the <Link className="underline" href="/docs/quickstart">quickstart</Link>.</Empty>}
    </>
  );
}

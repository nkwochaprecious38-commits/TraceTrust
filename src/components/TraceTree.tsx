const rows: [string, number, string, string][] = [
  ["ROUTER-CHAT", 0, "1.25s", "text-amber-500"],
  ["traces_agent", 1, "1.10s", "text-amber-500"],
  ["Orchestrator - 1", 2, "0.79s", "text-red-500"],
  ["get_llm_integration", 3, "0.34s", "text-neutral-500"],
  ["GQL Query", 4, "0.12s", "text-neutral-500"],
  ["list_traces", 3, "0.24s", "text-neutral-500"],
  ["GQL Query", 4, "0.09s", "text-neutral-500"],
  ["Orchestrator - 2", 2, "0.38s", "text-red-500"],
  ["eval_task_sub", 3, "0.34s", "text-neutral-500"],
];
export default function TraceTree() {
  return (
    <div className="relative overflow-hidden rounded-xl bg-[#241757] p-6 md:p-12">
      <div className="dots absolute inset-0 text-[#3a58d6]/60" aria-hidden />
      <div className="relative mx-auto max-w-[420px] rounded-3xl bg-white/45 p-4 backdrop-blur">
        <div className="rounded-2xl bg-[#f6f6f8] py-4 pr-6 text-neutral-800">
          {rows.map(([n, d, t, c], i) => (
            <div key={i} className="flex items-center justify-between py-[7px] pr-0" style={{ paddingLeft: 16 + d * 20 }}>
              <span className="flex items-center gap-2 text-[17px]"><span className="grid h-5 w-5 place-items-center rounded bg-yellow-300 text-[10px]">⚙</span>{n}</span>
              <span className={`text-[15px] ${c}`}>{t}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

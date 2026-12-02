import { createClient } from "@/lib/supabase/server";
import { PageHead, Card, inputCls } from "@/components/dashboard";
import SimpleForm from "@/components/SimpleForm";
import { createProject, createApiKey, revokeApiKey } from "../actions";

export const metadata = { title: "Projects & keys | TraceTrust" };

export default async function Projects() {
  const supabase = await createClient();
  const { data: projects } = await supabase.from("tt_projects").select("id,name,tt_api_keys(id,label,key_prefix,revoked_at,created_at)").order("created_at");
  return (
    <>
      <PageHead title="Projects & API keys" sub="Each project has its own keys. Keys are stored hashed and shown once." />
      <Card className="mb-8"><SimpleForm action={createProject} submit="Create project" className="flex flex-wrap items-end gap-3">
        <div className="min-w-[240px] flex-1"><label htmlFor="pname" className="mono-label mb-1 block !text-[11px] text-faint">New project</label><input id="pname" name="name" className={inputCls} placeholder="support-agent" required /></div>
      </SimpleForm></Card>
      <div className="space-y-6">{projects?.map((p) => {
        const keys = (p.tt_api_keys as { id: string; label: string; key_prefix: string; revoked_at: string | null }[]) ?? [];
        return (
          <Card key={p.id}><h2 className="text-lg">{p.name}</h2>
            <ul className="mt-3 divide-y divide-line text-sm">{keys.length ? keys.map((k) => (
              <li key={k.id} className="flex items-center justify-between py-2">
                <span><code className="text-dim">{k.key_prefix}…</code> <span className="ml-2">{k.label}</span>{k.revoked_at && <span className="ml-2 text-red-400">revoked</span>}</span>
                {!k.revoked_at && <form action={revokeApiKey}><input type="hidden" name="id" value={k.id} /><button className="btn btn-outline btn-sm">Revoke</button></form>}
              </li>)) : <li className="py-2 text-dim">No keys yet.</li>}</ul>
            <SimpleForm action={createApiKey} submit="Create API key" className="mt-4"><input type="hidden" name="project_id" value={p.id} />
              <input name="label" placeholder="Label (optional)" className={`${inputCls} max-w-xs`} /></SimpleForm>
          </Card>);})}</div>
    </>
  );
}

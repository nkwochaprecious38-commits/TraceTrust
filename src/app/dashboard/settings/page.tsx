import { requireUser, ensureWorkspace } from "@/lib/workspace";
import { PageHead, Card, inputCls } from "@/components/dashboard";
import SimpleForm from "@/components/SimpleForm";
import { updateSettings } from "../actions";

export const metadata = { title: "Settings | TraceTrust" };

export default async function Settings() {
  const user = await requireUser(); const ws = await ensureWorkspace(user);
  const isOwner = ws.owner_id === user.id;
  return (
    <>
      <PageHead title="Settings" />
      <Card className="max-w-xl"><SimpleForm action={updateSettings} submit="Save changes">
        <label htmlFor="n" className="mono-label mb-1 block !text-[11px] text-faint">Your name</label>
        <input id="n" name="full_name" defaultValue={(user.user_metadata?.full_name as string) ?? ""} className={inputCls} required />
        <label htmlFor="w" className="mono-label mt-4 mb-1 block !text-[11px] text-faint">Workspace name {isOwner ? "" : "(owner only)"}</label>
        <input id="w" name="workspace" defaultValue={ws.name} className={inputCls} readOnly={!isOwner} required />
        <p className="mt-4 text-xs text-faint">Signed in as {user.email}</p>
      </SimpleForm></Card>
    </>
  );
}

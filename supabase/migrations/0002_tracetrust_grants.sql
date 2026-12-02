-- Table privileges for signed-in users. This Supabase project does not auto-grant new tables to
-- `authenticated`, so without this every user-scoped query fails with "permission denied".
-- Row Level Security (migration 0001) still decides WHICH rows; these grants decide WHICH operations and columns.
-- Least privilege: users can never write subscriptions, usage, payment events, or their own plan/owner.

-- Signed-in users get nothing on lead/payment tables (service role only) and nothing for anon.
revoke all on public.tt_newsletter_subscribers, public.tt_demo_requests, public.tt_payment_events from anon, authenticated;

grant select on public.tt_profiles to authenticated;
grant update (full_name) on public.tt_profiles to authenticated;

grant select on public.tt_workspaces to authenticated;
grant update (name) on public.tt_workspaces to authenticated;          -- not plan, not owner_id

grant select on public.tt_workspace_members to authenticated;

grant select, delete on public.tt_projects to authenticated;
grant insert (workspace_id, name) on public.tt_projects to authenticated;
grant update (name) on public.tt_projects to authenticated;

-- Key hashes are never readable from the browser; users can create keys and revoke them.
grant select (id, project_id, label, key_prefix, revoked_at, created_at) on public.tt_api_keys to authenticated;
grant insert (project_id, label, key_hash, key_prefix) on public.tt_api_keys to authenticated;
grant update (revoked_at) on public.tt_api_keys to authenticated;

grant select, delete on public.tt_traces to authenticated;             -- traces are written by the ingest API (service role)
grant select on public.tt_spans to authenticated;
grant select on public.tt_evaluators, public.tt_eval_results, public.tt_issues to authenticated;

grant select on public.tt_subscriptions, public.tt_usage_events to authenticated;   -- read-only for users

grant select on public.tt_payment_claims to authenticated;
grant insert (workspace_id, user_id, plan, checkout_email, order_ref) on public.tt_payment_claims to authenticated;

revoke execute on function public.tt_is_member(uuid), public.tt_project_ws(uuid) from public, anon;
grant execute on function public.tt_is_member(uuid), public.tt_project_ws(uuid) to authenticated;

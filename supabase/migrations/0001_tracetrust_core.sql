-- TraceTrust core schema. Every object is prefixed tt_ because this Supabase project is shared
-- with other apps. Nothing here alters or reads existing tables. No triggers on auth.users:
-- profiles/workspaces are created lazily by the app on first sign-in.

create table if not exists public.tt_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  full_name text,
  created_at timestamptz not null default now()
);

create table if not exists public.tt_workspaces (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 80),
  owner_id uuid not null references auth.users(id) on delete cascade,
  plan text not null default 'free' check (plan in ('free','starter','professional','enterprise')),
  created_at timestamptz not null default now()
);

create table if not exists public.tt_workspace_members (
  workspace_id uuid not null references public.tt_workspaces(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null default 'member' check (role in ('owner','admin','member')),
  created_at timestamptz not null default now(),
  primary key (workspace_id, user_id)
);

create table if not exists public.tt_projects (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.tt_workspaces(id) on delete cascade,
  name text not null check (char_length(name) between 1 and 80),
  created_at timestamptz not null default now()
);

create table if not exists public.tt_api_keys (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.tt_projects(id) on delete cascade,
  label text not null default 'default',
  key_hash text not null unique,      -- sha256 of the key; the plaintext is shown once
  key_prefix text not null,
  revoked_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists public.tt_traces (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.tt_projects(id) on delete cascade,
  name text not null,
  status text not null default 'ok' check (status in ('ok','error')),
  duration_ms integer not null default 0,
  input jsonb,
  output jsonb,
  started_at timestamptz not null default now()
);
create index if not exists tt_traces_project_started on public.tt_traces (project_id, started_at desc);

create table if not exists public.tt_spans (
  id uuid primary key default gen_random_uuid(),
  trace_id uuid not null references public.tt_traces(id) on delete cascade,
  parent_id uuid references public.tt_spans(id) on delete cascade,
  name text not null,
  kind text not null default 'chain' check (kind in ('chain','llm','tool','retriever','agent','eval')),
  duration_ms integer not null default 0,
  attributes jsonb not null default '{}'::jsonb
);
create index if not exists tt_spans_trace on public.tt_spans (trace_id);

create table if not exists public.tt_evaluators (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.tt_projects(id) on delete cascade,
  name text not null,
  kind text not null check (kind in ('llm_judge','code','human')),
  config jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists public.tt_eval_results (
  id uuid primary key default gen_random_uuid(),
  evaluator_id uuid not null references public.tt_evaluators(id) on delete cascade,
  trace_id uuid not null references public.tt_traces(id) on delete cascade,
  score numeric,
  label text,
  explanation text,
  created_at timestamp with time zone not null default now()
);

create table if not exists public.tt_issues (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.tt_projects(id) on delete cascade,
  title text not null,
  severity text not null default 'medium' check (severity in ('low','medium','high')),
  status text not null default 'open' check (status in ('open','muted','fixed')),
  evidence jsonb not null default '[]'::jsonb,
  proposed_fix text,
  created_at timestamptz not null default now()
);

create table if not exists public.tt_subscriptions (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.tt_workspaces(id) on delete cascade,
  plan text not null check (plan in ('starter','professional','enterprise')),
  status text not null default 'active' check (status in ('active','expired','cancelled')),
  payment_ref text unique,           -- order reference; unique so one payment can never be applied twice
  verified_via text not null check (verified_via in ('webhook','admin')),
  verified_at timestamptz not null default now(),
  current_period_end timestamptz not null,
  created_at timestamptz not null default now()
);

create table if not exists public.tt_usage_events (
  id bigint generated always as identity primary key,
  workspace_id uuid not null references public.tt_workspaces(id) on delete cascade,
  kind text not null check (kind in ('trace','eval','ai_call')),
  quantity integer not null default 1,
  created_at timestamptz not null default now()
);
create index if not exists tt_usage_ws_time on public.tt_usage_events (workspace_id, created_at desc);

create table if not exists public.tt_newsletter_subscribers (
  email text primary key,
  created_at timestamptz not null default now()
);

create table if not exists public.tt_demo_requests (
  id uuid primary key default gen_random_uuid(),
  name text not null, email text not null, company text, message text,
  created_at timestamptz not null default now()
);

-- Payment confirmation. Rows are written only by server code (service role) after verification.
create table if not exists public.tt_payment_events (
  id uuid primary key default gen_random_uuid(),
  source text not null default 'selar',
  raw jsonb not null,
  email text, amount_usd numeric, order_ref text,
  outcome text not null check (outcome in ('applied','needs_review','duplicate','rejected')),
  note text,
  created_at timestamptz not null default now()
);
create index if not exists tt_payment_events_ref on public.tt_payment_events (order_ref);

-- A signed-in user saying "I paid"; never grants access by itself. An admin approves it.
create table if not exists public.tt_payment_claims (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.tt_workspaces(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  plan text not null check (plan in ('starter','professional','enterprise')),
  checkout_email text not null,
  order_ref text,
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  created_at timestamptz not null default now(),
  decided_at timestamptz
);

-- Membership helper (security definer avoids recursive RLS on tt_workspace_members).
create or replace function public.tt_is_member(ws uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.tt_workspace_members m where m.workspace_id = ws and m.user_id = auth.uid());
$$;

create or replace function public.tt_project_ws(p uuid) returns uuid
language sql stable security definer set search_path = public as $$
  select workspace_id from public.tt_projects where id = p;
$$;

-- RLS on everything.
alter table public.tt_profiles enable row level security;
alter table public.tt_workspaces enable row level security;
alter table public.tt_workspace_members enable row level security;
alter table public.tt_projects enable row level security;
alter table public.tt_api_keys enable row level security;
alter table public.tt_traces enable row level security;
alter table public.tt_spans enable row level security;
alter table public.tt_evaluators enable row level security;
alter table public.tt_eval_results enable row level security;
alter table public.tt_issues enable row level security;
alter table public.tt_subscriptions enable row level security;
alter table public.tt_usage_events enable row level security;
alter table public.tt_newsletter_subscribers enable row level security; -- no policies: service role only
alter table public.tt_demo_requests enable row level security;          -- no policies: service role only
alter table public.tt_payment_events enable row level security;         -- no policies: service role only
alter table public.tt_payment_claims enable row level security;

create policy tt_profiles_self on public.tt_profiles for all to authenticated
  using (id = auth.uid()) with check (id = auth.uid());

create policy tt_ws_select on public.tt_workspaces for select to authenticated using (public.tt_is_member(id));
create policy tt_ws_insert on public.tt_workspaces for insert to authenticated with check (owner_id = auth.uid());
create policy tt_ws_update on public.tt_workspaces for update to authenticated using (owner_id = auth.uid());

create policy tt_members_select on public.tt_workspace_members for select to authenticated using (public.tt_is_member(workspace_id));
create policy tt_members_self_owner on public.tt_workspace_members for insert to authenticated
  with check (user_id = auth.uid() and exists (select 1 from public.tt_workspaces w where w.id = workspace_id and w.owner_id = auth.uid()));

create policy tt_projects_all on public.tt_projects for all to authenticated
  using (public.tt_is_member(workspace_id)) with check (public.tt_is_member(workspace_id));
create policy tt_keys_all on public.tt_api_keys for all to authenticated
  using (public.tt_is_member(public.tt_project_ws(project_id))) with check (public.tt_is_member(public.tt_project_ws(project_id)));
create policy tt_traces_all on public.tt_traces for all to authenticated
  using (public.tt_is_member(public.tt_project_ws(project_id))) with check (public.tt_is_member(public.tt_project_ws(project_id)));
create policy tt_spans_all on public.tt_spans for all to authenticated
  using (exists (select 1 from public.tt_traces t where t.id = trace_id and public.tt_is_member(public.tt_project_ws(t.project_id))))
  with check (exists (select 1 from public.tt_traces t where t.id = trace_id and public.tt_is_member(public.tt_project_ws(t.project_id))));
create policy tt_evaluators_all on public.tt_evaluators for all to authenticated
  using (public.tt_is_member(public.tt_project_ws(project_id))) with check (public.tt_is_member(public.tt_project_ws(project_id)));
create policy tt_eval_results_select on public.tt_eval_results for select to authenticated
  using (exists (select 1 from public.tt_evaluators e where e.id = evaluator_id and public.tt_is_member(public.tt_project_ws(e.project_id))));
create policy tt_issues_all on public.tt_issues for all to authenticated
  using (public.tt_is_member(public.tt_project_ws(project_id))) with check (public.tt_is_member(public.tt_project_ws(project_id)));

-- Subscriptions and usage are read-only for users; writes happen server-side after verified payment.
create policy tt_subs_select on public.tt_subscriptions for select to authenticated using (public.tt_is_member(workspace_id));
create policy tt_usage_select on public.tt_usage_events for select to authenticated using (public.tt_is_member(workspace_id));

create policy tt_claims_select on public.tt_payment_claims for select to authenticated using (user_id = auth.uid());
create policy tt_claims_insert on public.tt_payment_claims for insert to authenticated
  with check (user_id = auth.uid() and status = 'pending' and public.tt_is_member(workspace_id));

-- Contact/lead forms and API-key lookups run server-side with the service role.

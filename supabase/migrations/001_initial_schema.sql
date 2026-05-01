-- ════════════════════════════════════════════════════════════
-- Mission Control — Supabase Migration v0.1.0
-- Run this in Supabase SQL Editor (Project → SQL Editor → New)
-- ════════════════════════════════════════════════════════════

-- Enable required extensions
create extension if not exists "uuid-ossp";

-- ─── ENUMS ────────────────────────────────────────────────────
create type user_role as enum ('lead_be', 'be', 'qc');

create type task_status as enum (
  'new', 'in_progress', 'waiting_review', 'rework', 'done', 'blocked', 'cancelled'
);

create type task_priority as enum ('critical', 'high', 'medium', 'low');

create type review_status as enum ('pending', 'approved', 'rework_needed', 'rejected');

create type review_severity as enum ('minor', 'major', 'critical');

create type blocker_type as enum (
  'dependency', 'approval_pending', 'environment', 'unclear_requirement', 'resource', 'vendor'
);

create type escalation_level as enum ('team', 'cross_team', 'dept_head', 'vendor');

create type blocker_status as enum ('open', 'in_progress', 'resolved');

create type severity_level as enum ('low', 'medium', 'high', 'critical');

create type request_status as enum (
  'new', 'clarification_needed', 'approved', 'rejected', 'converted'
);

create type intake_source as enum ('email', 'meeting', 'chat', 'manual');

-- ─── TABLES ───────────────────────────────────────────────────

-- users (extends Supabase auth.users via trigger)
create table public.users (
  id          uuid primary key default uuid_generate_v4(),
  email       text unique not null,
  full_name   text not null,
  avatar_url  text,
  role        user_role not null default 'be',
  team        text,
  is_active   boolean not null default true,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

-- requests (declared before tasks for FK)
create table public.requests (
  id                uuid primary key default uuid_generate_v4(),
  title             text not null,
  description       text,
  requester_name    text not null,
  business_unit     text,
  category          text,
  priority_score    integer check (priority_score between 0 and 100),
  status            request_status not null default 'new',
  desired_deadline  date,
  impact            severity_level not null default 'medium',
  urgency           severity_level not null default 'medium',
  intake_source     intake_source not null default 'manual',
  manager_notes     text,
  converted_task_id uuid,             -- FK added below after tasks
  first_response_at timestamptz,
  created_at        timestamptz not null default now(),
  updated_at        timestamptz not null default now()
);

-- tasks
create table public.tasks (
  id              uuid primary key default uuid_generate_v4(),
  title           text not null,
  description     text,
  status          task_status not null default 'new',
  priority        task_priority not null default 'medium',
  assignee_id     uuid references public.users(id) on delete set null,
  created_by      uuid not null references public.users(id),
  reviewer_id     uuid references public.users(id) on delete set null,
  due_date        date,
  completed_at    timestamptz,
  tags            text[],
  is_personal     boolean not null default false,
  parent_task_id  uuid references public.tasks(id) on delete set null,
  request_id      uuid references public.requests(id) on delete set null,
  estimated_hours numeric(6,2),
  actual_hours    numeric(6,2),
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

-- back-fill FK on requests → tasks
alter table public.requests
  add constraint fk_requests_converted_task
  foreign key (converted_task_id) references public.tasks(id) on delete set null;

-- reviews
create table public.reviews (
  id             uuid primary key default uuid_generate_v4(),
  task_id        uuid not null references public.tasks(id) on delete cascade,
  reviewer_id    uuid not null references public.users(id),
  status         review_status not null default 'pending',
  decision_note  text,
  severity       review_severity,
  rework_due_date date,
  reviewed_at    timestamptz,
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now()
);

-- blockers
create table public.blockers (
  id               uuid primary key default uuid_generate_v4(),
  task_id          uuid not null references public.tasks(id) on delete cascade,
  title            text not null,
  description      text,
  type             blocker_type not null,
  escalation_level escalation_level not null default 'team',
  owner_id         uuid not null references public.users(id),
  status           blocker_status not null default 'open',
  severity         severity_level not null default 'medium',
  next_action      text,
  follow_up_date   date,
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now()
);

-- notifications
create table public.notifications (
  id             uuid primary key default uuid_generate_v4(),
  user_id        uuid not null references public.users(id) on delete cascade,
  type           text not null,
  title          text not null,
  body           text,
  reference_id   uuid,
  reference_type text,
  is_read        boolean not null default false,
  created_at     timestamptz not null default now()
);

-- sla_policies
create table public.sla_policies (
  id                   uuid primary key default uuid_generate_v4(),
  name                 text not null,
  category             text,
  target_hours         integer not null,
  warning_threshold_pct integer not null default 80,
  is_active            boolean not null default true,
  created_at           timestamptz not null default now()
);

-- activity_logs
create table public.activity_logs (
  id          uuid primary key default uuid_generate_v4(),
  actor_id    uuid not null references public.users(id),
  action      text not null,
  entity_type text not null,
  entity_id   uuid not null,
  old_value   jsonb,
  new_value   jsonb,
  created_at  timestamptz not null default now()
);

-- one_on_ones
create table public.one_on_ones (
  id              uuid primary key default uuid_generate_v4(),
  manager_id      uuid not null references public.users(id),
  subordinate_id  uuid not null references public.users(id),
  meeting_date    date not null,
  agenda          text,
  notes           text,
  created_at      timestamptz not null default now()
);

-- ─── INDEXES ──────────────────────────────────────────────────
create index idx_tasks_assignee      on public.tasks(assignee_id);
create index idx_tasks_status        on public.tasks(status);
create index idx_tasks_due_date      on public.tasks(due_date);
create index idx_tasks_created_by    on public.tasks(created_by);
create index idx_reviews_task        on public.reviews(task_id);
create index idx_reviews_reviewer    on public.reviews(reviewer_id);
create index idx_blockers_task       on public.blockers(task_id);
create index idx_blockers_status     on public.blockers(status);
create index idx_notifications_user  on public.notifications(user_id, is_read);
create index idx_activity_entity     on public.activity_logs(entity_type, entity_id);

-- ─── UPDATED_AT TRIGGER ───────────────────────────────────────
create or replace function update_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger trg_tasks_updated_at     before update on public.tasks    for each row execute function update_updated_at();
create trigger trg_reviews_updated_at   before update on public.reviews  for each row execute function update_updated_at();
create trigger trg_blockers_updated_at  before update on public.blockers for each row execute function update_updated_at();
create trigger trg_requests_updated_at  before update on public.requests for each row execute function update_updated_at();
create trigger trg_users_updated_at     before update on public.users    for each row execute function update_updated_at();

-- ─── ROW LEVEL SECURITY ───────────────────────────────────────
alter table public.users         enable row level security;
alter table public.tasks         enable row level security;
alter table public.reviews       enable row level security;
alter table public.blockers      enable row level security;
alter table public.requests      enable row level security;
alter table public.notifications enable row level security;
alter table public.sla_policies  enable row level security;
alter table public.activity_logs enable row level security;
alter table public.one_on_ones   enable row level security;

-- Helper: get current user's role
create or replace function get_my_role()
returns user_role language sql security definer stable as $$
  select role from public.users where id = auth.uid();
$$;

-- USERS: everyone reads their own, lead_be reads all
create policy "users: own row" on public.users
  for select using (id = auth.uid());
create policy "users: lead_be reads all" on public.users
  for select using (get_my_role() = 'lead_be');
create policy "users: lead_be writes all" on public.users
  for all using (get_my_role() = 'lead_be');

-- TASKS: lead_be full access; BE reads own; QC reads assigned
create policy "tasks: lead_be all" on public.tasks
  for all using (get_my_role() = 'lead_be');
create policy "tasks: be own" on public.tasks
  for select using (assignee_id = auth.uid() or created_by = auth.uid());
create policy "tasks: be update own" on public.tasks
  for update using (assignee_id = auth.uid());
create policy "tasks: qc assigned reviews" on public.tasks
  for select using (
    get_my_role() = 'qc' and
    exists (select 1 from public.reviews r where r.task_id = tasks.id and r.reviewer_id = auth.uid())
  );

-- REVIEWS: lead_be all; QC reads+writes assigned
create policy "reviews: lead_be all" on public.reviews
  for all using (get_my_role() = 'lead_be');
create policy "reviews: qc assigned" on public.reviews
  for all using (reviewer_id = auth.uid());

-- BLOCKERS: lead_be all; BE reads own task blockers
create policy "blockers: lead_be all" on public.blockers
  for all using (get_my_role() = 'lead_be');
create policy "blockers: be own task" on public.blockers
  for select using (
    exists (select 1 from public.tasks t where t.id = blockers.task_id and t.assignee_id = auth.uid())
  );

-- REQUESTS: lead_be all
create policy "requests: lead_be all" on public.requests
  for all using (get_my_role() = 'lead_be');

-- NOTIFICATIONS: own only
create policy "notifications: own" on public.notifications
  for all using (user_id = auth.uid());

-- SLA POLICIES: lead_be all; others read active
create policy "sla: read active" on public.sla_policies
  for select using (is_active = true);
create policy "sla: lead_be all" on public.sla_policies
  for all using (get_my_role() = 'lead_be');

-- ACTIVITY LOGS: lead_be reads all; others read own
create policy "actlog: lead_be all" on public.activity_logs
  for select using (get_my_role() = 'lead_be');
create policy "actlog: own" on public.activity_logs
  for select using (actor_id = auth.uid());

-- ONE ON ONES: lead_be and participant
create policy "1on1: lead_be all" on public.one_on_ones
  for all using (get_my_role() = 'lead_be');
create policy "1on1: subordinate read" on public.one_on_ones
  for select using (subordinate_id = auth.uid());

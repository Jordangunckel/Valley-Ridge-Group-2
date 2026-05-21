create extension if not exists "pgcrypto";

create type public.user_role as enum ('client_admin', 'valley_admin', 'team_member');
create type public.audit_status as enum ('not_started', 'passed', 'failed', 'needs_work');
create type public.crm_platform as enum ('jobnimbus', 'acculynx');

create table public.users (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  email text not null unique,
  role public.user_role not null default 'team_member',
  can_edit_core_settings boolean not null default false,
  created_at timestamptz not null default now()
);

create table public.companies (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  crm public.crm_platform not null,
  market text,
  status text not null default 'Onboarding',
  client_notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.company_users (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references public.companies(id) on delete cascade,
  user_id uuid not null references public.users(id) on delete cascade,
  role public.user_role not null,
  unique (company_id, user_id)
);

create table public.service_modules (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references public.companies(id) on delete cascade,
  key text not null,
  name text not null,
  enabled boolean not null default true,
  unique (company_id, key)
);

create table public.service_toggles (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references public.companies(id) on delete cascade,
  module_key text not null default 'lead_management',
  key text not null,
  label text not null,
  enabled boolean not null default false,
  updated_at timestamptz not null default now(),
  unique (company_id, module_key, key)
);

create table public.crm_audits (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references public.companies(id) on delete cascade,
  module_key text not null default 'lead_management',
  category text not null,
  purpose text not null,
  status public.audit_status not null default 'not_started',
  issues_found text,
  recommended_fix text,
  completed_by uuid references public.users(id),
  completed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.audit_items (
  id uuid primary key default gen_random_uuid(),
  audit_id uuid not null references public.crm_audits(id) on delete cascade,
  label text not null,
  status public.audit_status not null default 'not_started',
  notes text,
  sort_order int not null default 0
);

create table public.lead_management_preferences (
  company_id uuid primary key references public.companies(id) on delete cascade,
  speed_to_lead_goal text not null default '5 minutes',
  max_call_attempts int not null default 3,
  call_attempt_schedule text,
  voicemail_rule text not null default 'First attempt only',
  text_after_missed_call boolean not null default true,
  email_after_missed_call boolean not null default true,
  appointment_booking_goal text not null default 'Book inspection',
  require_decision_maker boolean not null default false,
  require_spouse boolean not null default false,
  allow_same_day_appointments boolean not null default true,
  after_hours_handling text,
  weekend_handling text,
  escalation_contact_name text,
  escalation_contact_phone text,
  escalation_contact_email text,
  updated_at timestamptz not null default now()
);

create table public.qualification_questions (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references public.companies(id) on delete cascade,
  question text not null,
  required boolean not null default true,
  is_custom boolean not null default false,
  sort_order int not null default 0
);

create table public.script_templates (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references public.companies(id) on delete cascade,
  template_type text not null,
  title text not null,
  body text not null,
  updated_at timestamptz not null default now(),
  unique (company_id, template_type)
);

create table public.internal_notes (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references public.companies(id) on delete cascade,
  author_id uuid references public.users(id),
  note text not null,
  is_internal boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.activity_log (
  id uuid primary key default gen_random_uuid(),
  company_id uuid references public.companies(id) on delete set null,
  actor_id uuid references public.users(id) on delete set null,
  action text not null,
  entity_type text not null,
  entity_id text,
  before_value jsonb,
  after_value jsonb,
  created_at timestamptz not null default now()
);

alter table public.users enable row level security;
alter table public.companies enable row level security;
alter table public.company_users enable row level security;
alter table public.service_modules enable row level security;
alter table public.service_toggles enable row level security;
alter table public.crm_audits enable row level security;
alter table public.audit_items enable row level security;
alter table public.lead_management_preferences enable row level security;
alter table public.qualification_questions enable row level security;
alter table public.script_templates enable row level security;
alter table public.internal_notes enable row level security;
alter table public.activity_log enable row level security;

create or replace function public.current_user_role()
returns public.user_role
language sql stable security definer
as $$
  select role from public.users where id = auth.uid()
$$;

create or replace function public.can_access_company(target_company_id uuid)
returns boolean
language sql stable security definer
as $$
  select exists (
    select 1
    from public.company_users cu
    where cu.company_id = target_company_id
      and cu.user_id = auth.uid()
  ) or public.current_user_role() = 'valley_admin'
$$;

create policy "users can read own profile or valley admins read all"
on public.users for select
using (id = auth.uid() or public.current_user_role() = 'valley_admin');

create policy "company access by assignment or valley admin"
on public.companies for select
using (public.can_access_company(id));

create policy "company edit by client admin or valley admin"
on public.companies for update
using (
  public.current_user_role() = 'valley_admin'
  or exists (
    select 1 from public.company_users cu
    where cu.company_id = companies.id
      and cu.user_id = auth.uid()
      and cu.role = 'client_admin'
  )
);

create policy "company users visible to assigned users"
on public.company_users for select
using (public.can_access_company(company_id));

create policy "lead module read access"
on public.service_modules for select
using (public.can_access_company(company_id));

create policy "service toggles read access"
on public.service_toggles for select
using (public.can_access_company(company_id));

create policy "service toggles edit access"
on public.service_toggles for update
using (public.current_user_role() in ('valley_admin', 'client_admin'));

create policy "audits visible to assigned users"
on public.crm_audits for select
using (public.can_access_company(company_id));

create policy "audits editable by valley admins"
on public.crm_audits for all
using (public.current_user_role() = 'valley_admin');

create policy "audit items visible through audit access"
on public.audit_items for select
using (exists (select 1 from public.crm_audits ca where ca.id = audit_items.audit_id and public.can_access_company(ca.company_id)));

create policy "audit items editable by valley admins"
on public.audit_items for all
using (public.current_user_role() = 'valley_admin');

create policy "preferences visible to assigned users"
on public.lead_management_preferences for select
using (public.can_access_company(company_id));

create policy "preferences editable by client admins or valley admins"
on public.lead_management_preferences for all
using (public.current_user_role() in ('client_admin', 'valley_admin'));

create policy "questions visible to assigned users"
on public.qualification_questions for select
using (public.can_access_company(company_id));

create policy "questions editable by client admins or valley admins"
on public.qualification_questions for all
using (public.current_user_role() in ('client_admin', 'valley_admin'));

create policy "scripts visible to assigned users"
on public.script_templates for select
using (public.can_access_company(company_id));

create policy "scripts editable by client admins or valley admins"
on public.script_templates for all
using (public.current_user_role() in ('client_admin', 'valley_admin'));

create policy "notes visible by note type and role"
on public.internal_notes for select
using (
  public.can_access_company(company_id)
  and (
    is_internal = false
    or public.current_user_role() in ('valley_admin', 'team_member')
  )
);

create policy "internal notes editable by valley users"
on public.internal_notes for all
using (public.current_user_role() in ('valley_admin', 'team_member'));

create policy "activity visible to valley admins"
on public.activity_log for select
using (public.current_user_role() = 'valley_admin');

create policy "activity insert for authenticated users"
on public.activity_log for insert
with check (auth.uid() is not null);

-- EM Mentorship events, announcements, and browser push subscriptions.
-- Apply only to the dedicated EM Mentorship Supabase project.
create extension if not exists pgcrypto;

create table if not exists public.event_admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);
alter table public.event_admins enable row level security;
create policy "Admins can read their own admin grant"
  on public.event_admins for select to authenticated
  using (user_id = (select auth.uid()));

create table if not exists public.events (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null default '',
  category text not null default 'Mentorship Meeting'
    check (category in ('Mentorship Meeting','Workshop','Conference','Outreach','Announcement')),
  starts_at timestamptz not null,
  ends_at timestamptz not null,
  platform text check (platform in ('Google Meet','Zoom','Other')),
  primary_meeting_url text,
  backup_meeting_url text,
  active_meeting_link text not null default 'primary'
    check (active_meeting_link in ('primary','backup')),
  status text not null default 'draft'
    check (status in ('draft','published','cancelled')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint event_time_order check (ends_at > starts_at),
  constraint meeting_primary_url_valid check (
    primary_meeting_url is null or primary_meeting_url ~ '^https://'
  ),
  constraint meeting_backup_url_valid check (
    backup_meeting_url is null or backup_meeting_url ~ '^https://'
  )
);
create index if not exists events_public_schedule_idx
  on public.events (starts_at) where status = 'published';
alter table public.events enable row level security;
create policy "Anyone can view published events"
  on public.events for select to anon, authenticated
  using (status = 'published' or exists (
    select 1 from public.event_admins a where a.user_id = (select auth.uid())
  ));
create policy "Event admins can create events"
  on public.events for insert to authenticated
  with check (exists (
    select 1 from public.event_admins a where a.user_id = (select auth.uid())
  ));
create policy "Event admins can update events"
  on public.events for update to authenticated
  using (exists (
    select 1 from public.event_admins a where a.user_id = (select auth.uid())
  ))
  with check (exists (
    select 1 from public.event_admins a where a.user_id = (select auth.uid())
  ));
create policy "Event admins can delete events"
  on public.events for delete to authenticated
  using (exists (
    select 1 from public.event_admins a where a.user_id = (select auth.uid())
  ));

create table if not exists public.event_push_subscriptions (
  id uuid primary key default gen_random_uuid(),
  endpoint text not null unique,
  p256dh text not null,
  auth text not null,
  reminder_24h boolean not null default true,
  reminder_1h boolean not null default true,
  reminder_15m boolean not null default true,
  reminder_start boolean not null default true,
  created_at timestamptz not null default now(),
  last_seen_at timestamptz not null default now()
);
alter table public.event_push_subscriptions enable row level security;
-- Subscription writes and reads are intentionally server-only. A Supabase Edge
-- Function using the service role handles registration and delivery.
revoke all on public.event_push_subscriptions from anon, authenticated;
grant select on public.events to anon, authenticated;
grant insert, update, delete on public.events to authenticated;

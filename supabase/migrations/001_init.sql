-- NachimbanLab (나침반랩) Initial Database Schema
-- Includes tables, opt-in consent columns for external email/KakaoTalk delivery,
-- RLS policies, and duplicate-booking protection constraint.

create extension if not exists "pgcrypto";

-- 1. Profiles (linked to auth.users)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  display_name text not null default '',
  preferred_track text check (preferred_track in ('career', 'student')),
  tier text not null default 'free' check (tier in ('free', 'subscriber')),
  role text not null default 'member' check (role in ('member', 'consultant', 'admin')),
  -- Opt-in personalized info delivery consent (handled by separate external sender)
  required_terms_accepted boolean not null default false,
  marketing_opt_in boolean not null default false,
  channel_email boolean not null default false,
  channel_kakao boolean not null default false,
  phone text not null default '',
  consented_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Index for external sender system querying opted-in users by track & channels
create index if not exists idx_profiles_marketing_opt_in_track
  on public.profiles (preferred_track, marketing_opt_in, channel_email, channel_kakao)
  where marketing_opt_in = true;

-- 2. Subscriptions
create table if not exists public.subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  plan_code text not null default 'standard_monthly',
  status text not null default 'active' check (status in ('active', 'past_due', 'canceled', 'trialing')),
  current_period_start timestamptz not null default now(),
  current_period_end timestamptz,
  canceled_at timestamptz,
  created_at timestamptz not null default now()
);

-- 3. Payments
create table if not exists public.payments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  subscription_id uuid references public.subscriptions(id) on delete set null,
  amount_krw integer not null check (amount_krw >= 0),
  currency text not null default 'KRW',
  provider text not null default 'manual',
  provider_payment_id text,
  status text not null default 'paid' check (status in ('pending', 'paid', 'failed', 'refunded')),
  paid_at timestamptz,
  created_at timestamptz not null default now()
);

-- 4. Resources (오픈 / 회원전용 / 구독전용)
create table if not exists public.resources (
  id text primary key,
  track text not null check (track in ('career', 'student')),
  title text not null,
  summary text not null,
  category text not null,
  access_tier text not null default 'open' check (access_tier in ('open', 'member', 'subscriber')),
  reading_time_min integer not null default 5,
  content_markdown text not null,
  tags text[] not null default '{}',
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 5. Diagnostic / Pre-Consulting Intake Results (5-question practical intake)
create table if not exists public.diagnostic_results (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete set null,
  track text not null check (track in ('career', 'student')),
  answers jsonb not null, -- { stage, field, blocker, preparation, note }
  summary_text text not null,
  recommended_action text not null,
  recommended_resource_ids text[] not null default '{}',
  booking_memo text not null default '',
  created_at timestamptz not null default now()
);

-- Index to fetch each user's latest intake summary quickly (useful for external sender & consultants)
create index if not exists idx_diagnostic_results_user_track_created
  on public.diagnostic_results (user_id, track, created_at desc);

-- 6. Subscriber Goals
create table if not exists public.subscriber_goals (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  track text not null check (track in ('career', 'student')),
  title text not null,
  target_date date,
  status text not null default 'in_progress' check (status in ('in_progress', 'completed', 'paused')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 7. Goal Tasks
create table if not exists public.goal_tasks (
  id uuid primary key default gen_random_uuid(),
  goal_id uuid not null references public.subscriber_goals(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  is_done boolean not null default false,
  due_date date,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- 8. Consulting Slots
create table if not exists public.consulting_slots (
  id uuid primary key default gen_random_uuid(),
  consultant_name text not null,
  track text not null check (track in ('career', 'student')),
  slot_date date not null,
  slot_time text not null,
  duration_min integer not null default 30,
  allowed_modes text[] not null default array['online', 'offline'],
  is_available boolean not null default true,
  created_at timestamptz not null default now(),
  unique (consultant_name, slot_date, slot_time)
);

-- 9. Bookings (with duplicate-booking protection)
create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  slot_id uuid references public.consulting_slots(id) on delete set null,
  track text not null check (track in ('career', 'student')),
  session_type text not null check (session_type in ('trial_30', 'consulting_60')),
  topic text not null,
  mode text not null check (mode in ('online', 'offline')),
  booking_date date not null,
  booking_time text not null,
  consultant_name text not null,
  notes text default '',
  status text not null default 'confirmed' check (status in ('pending', 'confirmed', 'completed', 'canceled')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Prevent duplicate active bookings for the same consultant, date, and time
create unique index if not exists idx_bookings_no_duplicate_slot
  on public.bookings (consultant_name, booking_date, booking_time)
  where status in ('pending', 'confirmed');

-- Prevent a user from double-booking the exact same date and time
create unique index if not exists idx_bookings_user_no_overlap
  on public.bookings (user_id, booking_date, booking_time)
  where status in ('pending', 'confirmed');

-- Row Level Security (RLS)
alter table public.profiles enable row level security;
alter table public.subscriptions enable row level security;
alter table public.payments enable row level security;
alter table public.resources enable row level security;
alter table public.diagnostic_results enable row level security;
alter table public.subscriber_goals enable row level security;
alter table public.goal_tasks enable row level security;
alter table public.consulting_slots enable row level security;
alter table public.bookings enable row level security;

-- Profiles policies
create policy "Users can view own profile"
  on public.profiles for select using (auth.uid() = id);
create policy "Users can update own profile"
  on public.profiles for update using (auth.uid() = id);

-- Subscriptions policies
create policy "Users can view own subscriptions"
  on public.subscriptions for select using (auth.uid() = user_id);

-- Payments policies
create policy "Users can view own payments"
  on public.payments for select using (auth.uid() = user_id);

-- Resources policies (strict separation by tier)
create policy "Published open resources are public"
  on public.resources for select
  using (is_published = true and access_tier = 'open');

create policy "Authenticated users can view member resources"
  on public.resources for select
  using (is_published = true and access_tier = 'member' and auth.uid() is not null);

create policy "Subscribers can view subscriber resources"
  on public.resources for select
  using (
    is_published = true
    and access_tier = 'subscriber'
    and exists (
      select 1 from public.subscriptions s
      where s.user_id = auth.uid() and s.status in ('active', 'trialing')
    )
  );

-- Diagnostic results policies
create policy "Users can view own diagnostics"
  on public.diagnostic_results for select using (auth.uid() = user_id);
create policy "Users can insert diagnostics"
  on public.diagnostic_results for insert
  with check (user_id is null or auth.uid() = user_id);

-- Subscriber goals & tasks policies
create policy "Users manage own goals"
  on public.subscriber_goals for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Users manage own goal tasks"
  on public.goal_tasks for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Consulting slots policies
create policy "Available slots are viewable by everyone"
  on public.consulting_slots for select using (is_available = true);

-- Bookings policies
create policy "Users can view own bookings"
  on public.bookings for select using (auth.uid() = user_id);
create policy "Users can create own bookings"
  on public.bookings for insert with check (auth.uid() = user_id);
create policy "Users can update own bookings"
  on public.bookings for update using (auth.uid() = user_id);

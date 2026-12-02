-- Kafei: shop settings the owner changes from the dashboard (first one: the delivery price).
-- Run once in Supabase > SQL Editor > New query > paste > Run. Safe to run again.
-- Only the server (service role) reads and writes this table.
create table if not exists public.shop_settings (
  key text primary key,
  value jsonb not null,
  updated_at timestamptz not null default now()
);
alter table public.shop_settings enable row level security;   -- no policies on purpose: server only

-- delivery: fee in fils (1500 = KWD 1.500), and free delivery from this items total (null = never free)
insert into public.shop_settings (key, value) values ('delivery', '{"fee_fils": 1500, "free_over_fils": null}')
on conflict (key) do nothing;

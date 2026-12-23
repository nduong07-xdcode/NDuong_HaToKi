create table if not exists public.site_portfolio (
  id integer primary key check (id = 1),
  content jsonb not null check (jsonb_typeof(content) = 'object')
);

alter table public.site_portfolio enable row level security;
revoke all on public.site_portfolio from anon, authenticated;
grant select, insert, update on public.site_portfolio to service_role;

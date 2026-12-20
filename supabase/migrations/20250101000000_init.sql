create table if not exists public.items (id uuid primary key default gen_random_uuid(), name text not null check (char_length(name) between 1 and 100), created_at timestamptz not null default now());
alter table public.items enable row level security;
create policy "items are readable by authenticated users" on public.items for select to authenticated using (true);
create policy "items are insertable by authenticated users" on public.items for insert to authenticated with check (true);

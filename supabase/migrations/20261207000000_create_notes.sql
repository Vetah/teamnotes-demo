-- As originally created (before rescue): no Row Level Security.
create table public.notes (id bigint generated always as identity primary key, user_id uuid not null default auth.uid() references auth.users(id) on delete cascade, title text not null, body text not null default '', created_at timestamptz not null default now());
grant select, insert, update, delete on public.notes to anon, authenticated;

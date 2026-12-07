-- Rescue fix: every signed-in user could read, edit and delete everyone's notes,
-- and anyone with the public key could read them without signing in.
alter table public.notes enable row level security;
revoke all on public.notes from anon;
create policy "Users can read their own notes" on public.notes for select to authenticated using ((select auth.uid()) = user_id);
create policy "Users can add their own notes" on public.notes for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "Users can update their own notes" on public.notes for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "Users can delete their own notes" on public.notes for delete to authenticated using ((select auth.uid()) = user_id);

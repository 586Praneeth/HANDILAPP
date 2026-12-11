begin;

create table public.website_feedback (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  add_text text not null check (char_length(btrim(add_text)) >= 15),
  remove_text text not null default '',
  problem_text text not null default ''
);

alter table public.website_feedback enable row level security;

revoke all on table public.website_feedback from public, anon, authenticated;
grant insert (add_text, remove_text, problem_text)
  on table public.website_feedback to anon, authenticated;

create policy "Website visitors can submit feedback"
  on public.website_feedback
  for insert
  to anon, authenticated
  with check (true);

notify pgrst, 'reload schema';

commit;

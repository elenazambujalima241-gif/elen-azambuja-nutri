drop policy if exists "guides_select_published_or_nutri" on public.guides;

create policy "guides_select_published" on public.guides
  for select to anon, authenticated
  using (published = true);

create policy "guides_select_nutri_all" on public.guides
  for select to authenticated
  using ((select private.is_nutritionist()));

-- VELORA Creative Studio: run this in Supabase SQL Editor.
-- Create a Storage bucket named `portfolio` and set it to PUBLIC in Storage settings.
-- Then create your admin user in Authentication > Users and set app_metadata.role = admin
-- using the Supabase dashboard/admin tooling. Never expose a service_role key in the website.

create table if not exists public.portfolio_items (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 1 and 90),
  section text not null check (section in ('ads','edit','production')),
  category text,
  description text,
  file_path text not null unique,
  media_type text not null check (media_type in ('image','video')),
  published boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.portfolio_items enable row level security;

create or replace function public.velora_is_admin()
returns boolean
language sql stable
as $$
  select coalesce((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin', false);
$$;

drop policy if exists "Public can read published portfolio" on public.portfolio_items;
create policy "Public can read published portfolio"
on public.portfolio_items for select
using (published = true or public.velora_is_admin());

drop policy if exists "Admins can add portfolio items" on public.portfolio_items;
create policy "Admins can add portfolio items"
on public.portfolio_items for insert
with check (public.velora_is_admin());

drop policy if exists "Admins can update portfolio items" on public.portfolio_items;
create policy "Admins can update portfolio items"
on public.portfolio_items for update
using (public.velora_is_admin()) with check (public.velora_is_admin());

drop policy if exists "Admins can delete portfolio items" on public.portfolio_items;
create policy "Admins can delete portfolio items"
on public.portfolio_items for delete
using (public.velora_is_admin());

-- Storage policies for the `portfolio` bucket.
drop policy if exists "Public can view portfolio files" on storage.objects;
create policy "Public can view portfolio files"
on storage.objects for select
using (bucket_id = 'portfolio');

drop policy if exists "Admins can upload portfolio files" on storage.objects;
create policy "Admins can upload portfolio files"
on storage.objects for insert
with check (bucket_id = 'portfolio' and public.velora_is_admin());

drop policy if exists "Admins can update portfolio files" on storage.objects;
create policy "Admins can update portfolio files"
on storage.objects for update
using (bucket_id = 'portfolio' and public.velora_is_admin())
with check (bucket_id = 'portfolio' and public.velora_is_admin());

drop policy if exists "Admins can delete portfolio files" on storage.objects;
create policy "Admins can delete portfolio files"
on storage.objects for delete
using (bucket_id = 'portfolio' and public.velora_is_admin());

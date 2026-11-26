create table public.expedition_photo_members (
  user_id uuid primary key references auth.users(id) on delete cascade,
  role text not null check (role in ('student', 'teacher'))
);

alter table public.expedition_photo_members enable row level security;
revoke all on public.expedition_photo_members from anon, authenticated;
grant select on public.expedition_photo_members to authenticated;

create policy "Members can read their own role"
on public.expedition_photo_members for select to authenticated
using (user_id = (select auth.uid()));

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('expedition-photos', 'expedition-photos', false, 2097152, array['image/jpeg']);

create policy "Expedition members can view photos"
on storage.objects for select to authenticated
using (
  bucket_id = 'expedition-photos'
  and (select exists (
    select 1 from public.expedition_photo_members membership
    where membership.user_id = (select auth.uid())
  ))
);

create policy "Expedition members can upload new photos"
on storage.objects for insert to authenticated
with check (
  bucket_id = 'expedition-photos'
  and name ~ '^[1-5]/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.jpg$'
  and (select exists (
    select 1 from public.expedition_photo_members membership
    where membership.user_id = (select auth.uid())
  ))
);

create policy "Expedition teachers can delete photos"
on storage.objects for delete to authenticated
using (
  bucket_id = 'expedition-photos'
  and (select exists (
    select 1 from public.expedition_photo_members membership
    where membership.user_id = (select auth.uid()) and membership.role = 'teacher'
  ))
);

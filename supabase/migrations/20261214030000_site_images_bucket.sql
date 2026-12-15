-- Preview photographs for the redesign. Separate from practitioner portraits.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'site-images',
  'site-images',
  true,
  10485760,
  array['image/jpeg', 'image/png', 'image/webp']::text[]
)
on conflict (id) do update
set public = excluded.public,
    file_size_limit = excluded.file_size_limit,
    allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists site_images_public_read on storage.objects;
drop policy if exists site_images_service_role_manage on storage.objects;

create policy site_images_public_read
on storage.objects
for select
to anon, authenticated
using (bucket_id = 'site-images');

create policy site_images_service_role_manage
on storage.objects
for all
to service_role
using (bucket_id = 'site-images')
with check (bucket_id = 'site-images');

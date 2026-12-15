# Deployment

Do not deploy this branch to production. It is a preview.

When a preview is approved:

1. Apply `supabase/migrations/20261214030000_site_images_bucket.sql` to the Supabase project before using /preview/images.
2. Confirm the preview environment has `NEXT_PUBLIC_SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY`.
3. Keep `VERCEL_ENV=preview` so the upload route stays off production.
4. Rollback by reverting the branch. Practitioner profiles and `profile-images` are not part of this change.

Production must not receive this branch until Jitesh asks for it.

-- Add uploaded poster images to events in the dedicated EM Mentorship project.
alter table public.events add column if not exists poster_image_path text;

create policy "EM event admins can upload event posters"
on storage.objects for insert to authenticated
with check (
  bucket_id = 'em-mentorship-media'
  and (storage.foldername(name))[1] = 'event-posters'
  and exists (
    select 1 from public.event_admins a
    where a.user_id = (select auth.uid())
  )
);

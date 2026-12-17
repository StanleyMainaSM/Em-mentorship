# EM Mentorship Events & Announcements backend

This migration is intended for a **dedicated EM Mentorship Supabase project**. The linked Supabase accounts currently show projects for NexaTalk and Avelixa, but no project identified as EM Mentorship. Do not apply this migration to either unrelated project.

## Data model
- `events`: published events are public; drafts and admin operations require an authenticated user whose UUID is explicitly inserted into `event_admins`.
- Each event supports start/end timestamps (stored as UTC), Google Meet/Zoom/Other, primary and backup HTTPS meeting URLs, and switching the active link.
- `event_push_subscriptions`: push endpoint and encryption keys are private; only a trusted Edge Function should access them.

## Required setup before the feature can be live
1. Create/identify a dedicated EM Mentorship Supabase project and add its URL and publishable key to the website environment.
2. Apply `supabase/migrations/202612170001_events_announcements.sql`.
3. Create the administrator's Supabase Auth account, then insert that user's UUID into `public.event_admins` using the SQL editor.
4. Configure VAPID public/private keys as Edge Function secrets; never put the private key or service-role key in browser code.
5. Deploy the push subscription and scheduled-delivery Edge Functions and configure a scheduler for 24-hour, 1-hour, 15-minute, and start-time reminders.
6. Test push delivery on HTTPS and supported browsers before publishing.

Push permission must be requested only after the visitor clicks an explicit opt-in button. Delivery depends on browser/device support and permission; calendar links are a useful fallback.

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL as string;
const SUPABASE_KEY = (import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY || import.meta.env.VITE_SUPABASE_ANON_KEY) as string;

export const isSupabaseConfigured = Boolean(SUPABASE_URL && SUPABASE_KEY);
export const mediaPublicUrl = (path: string) => `${SUPABASE_URL}/storage/v1/object/public/em-mentorship-media/${path}`;

export async function emApi(path: string, init: RequestInit = {}, accessToken?: string) {
  if (!isSupabaseConfigured) throw new Error('EM Mentorship services are not configured yet.');
  const headers = new Headers(init.headers);
  headers.set('apikey', SUPABASE_KEY);
  headers.set('Authorization', `Bearer ${accessToken || SUPABASE_KEY}`);
  if (init.body && !(init.body instanceof FormData) && !headers.has('Content-Type')) headers.set('Content-Type', 'application/json');
  const response = await fetch(`${SUPABASE_URL}${path}`, { ...init, headers });
  const raw = await response.text();
  if (!response.ok) {
    let message = raw || 'Request failed.';
    try { message = JSON.parse(raw).message || JSON.parse(raw).error_description || JSON.parse(raw).error || message; } catch { /* keep raw error */ }
    throw new Error(message);
  }
  return raw ? JSON.parse(raw) : null;
}

export { SUPABASE_URL, SUPABASE_KEY };

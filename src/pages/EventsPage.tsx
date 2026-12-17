import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Bell, CalendarDays, Clock3, ExternalLink, Video, Radio, CalendarPlus, RefreshCw, Info } from 'lucide-react';
import { PageId } from '../types/navigation';
import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../components/Reveal';

interface EventsPageProps { onNavigate: (page: PageId) => void; }
type Announcement = { id:string; title:string; body:string; image_path:string|null; published_at:string|null };
type EventStatus = 'draft' | 'published' | 'cancelled';
interface MentorshipEvent {
  id: string; title: string; description: string | null; category: string | null; poster_image_path: string | null;
  starts_at: string; ends_at: string; platform: string | null;
  primary_meeting_url: string | null; backup_meeting_url: string | null;
  active_meeting_link: 'primary' | 'backup' | null; status: EventStatus;
}
const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const SUPABASE_KEY = (import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY || import.meta.env.VITE_SUPABASE_ANON_KEY) as string | undefined;
const EAT = 'Africa/Nairobi';
const configured = Boolean(SUPABASE_URL && SUPABASE_KEY);
const dateTime = (value: string, options: Intl.DateTimeFormatOptions = {}) =>
  new Intl.DateTimeFormat('en-KE', { timeZone: EAT, ...options }).format(new Date(value));
const activeUrl = (event: MentorshipEvent) =>
  event.active_meeting_link === 'backup' ? event.backup_meeting_url : event.primary_meeting_url || event.backup_meeting_url;

function calendarUrl(event: MentorshipEvent) {
  const start = new Date(event.starts_at).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const end = new Date(event.ends_at).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const params = new URLSearchParams({ action: 'TEMPLATE', text: event.title, dates: start + '/' + end, details: event.description || 'EM Mentorship online gathering.', location: activeUrl(event) || event.platform || 'Online' });
  return 'https://calendar.google.com/calendar/render?' + params.toString();
}
function downloadIcs(event: MentorshipEvent) {
  const stamp = (value: string) => new Date(value).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const escape = (value: string) => value.replace(/\\/g, '\\\\').replace(/,/g, '\\,').replace(/;/g, '\\;').replace(/\n/g, '\\n');
  const lines = ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//EM Mentorship//Events//EN','BEGIN:VEVENT',`UID:${event.id}@emmentorship`,`DTSTAMP:${stamp(new Date().toISOString())}`,`DTSTART:${stamp(event.starts_at)}`,`DTEND:${stamp(event.ends_at)}`,`SUMMARY:${escape(event.title)}`,`DESCRIPTION:${escape(event.description || '')}`,`URL:${activeUrl(event) || ''}`,'END:VEVENT','END:VCALENDAR'];
  const blob = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob); const anchor = document.createElement('a'); anchor.href = url; anchor.download = 'em-mentorship-event.ics'; anchor.click(); URL.revokeObjectURL(url);
}
function countdown(target: string, now: number) {
  const diff = Math.max(0, new Date(target).getTime() - now);
  const days = Math.floor(diff / 86400000); const hours = Math.floor(diff % 86400000 / 3600000);
  const minutes = Math.floor(diff % 3600000 / 60000); const seconds = Math.floor(diff % 60000 / 1000);
  return { days, hours, minutes, seconds, done: diff === 0 };
}

export const EventsPage: React.FC<EventsPageProps> = ({ onNavigate }) => {
  const [events, setEvents] = useState<MentorshipEvent[]>([]);
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [now, setNow] = useState(Date.now());
  const [permission, setPermission] = useState<NotificationPermission | 'unsupported'>(() => typeof window !== 'undefined' && 'Notification' in window ? Notification.permission : 'unsupported');
  const [notice, setNotice] = useState('');
  const [busy, setBusy] = useState(false);

  const loadEvents = useCallback(async () => {
    if (!configured) { setLoading(false); return; }
    setLoading(true); setLoadError('');
    try {
      const response = await fetch(`${SUPABASE_URL}/rest/v1/events?select=id,title,description,category,poster_image_path,starts_at,ends_at,platform,primary_meeting_url,backup_meeting_url,active_meeting_link,status&status=eq.published&order=starts_at.asc`, { headers: { apikey: SUPABASE_KEY!, Authorization: `Bearer ${SUPABASE_KEY}` } });
      if (!response.ok) throw new Error('The event schedule could not be loaded. Please try again shortly.');
      const rows = await response.json() as MentorshipEvent[];
      setEvents(rows.filter(event => new Date(event.ends_at).getTime() > Date.now() - 86400000));
      const updates = await fetch(`${SUPABASE_URL}/rest/v1/announcements?select=id,title,body,image_path,published_at&status=eq.published&order=published_at.desc`, { headers: { apikey: SUPABASE_KEY!, Authorization: `Bearer ${SUPABASE_KEY}` } });
      if (updates.ok) setAnnouncements(await updates.json() as Announcement[]);
    } catch (error) { setLoadError(error instanceof Error ? error.message : 'Unable to load events.'); }
    finally { setLoading(false); }
  }, []);
  useEffect(() => { void loadEvents(); }, [loadEvents]);
  useEffect(() => { const timer = window.setInterval(() => setNow(Date.now()), 1000); return () => window.clearInterval(timer); }, []);

  const upcoming = useMemo(() => events.filter(event => new Date(event.ends_at).getTime() >= now).sort((a,b) => new Date(a.starts_at).getTime()-new Date(b.starts_at).getTime()), [events, now]);
  const live = upcoming.find(event => new Date(event.starts_at).getTime() <= now && new Date(event.ends_at).getTime() > now);
  const next = live || upcoming[0];

  const enableNotifications = async () => {
    setNotice('');
    if (!configured) { setNotice('Website notifications will become available once the dedicated EM Mentorship backend is connected.'); return; }
    if (!('serviceWorker' in navigator) || !('PushManager' in window) || !('Notification' in window)) { setNotice('This browser does not support web push notifications.'); return; }
    setBusy(true);
    try {
      const result = await Notification.requestPermission();
      setPermission(result);
      if (result !== 'granted') { setNotice('Notifications were not enabled. You can change this in your browser settings.'); return; }
      const registration = await navigator.serviceWorker.register('/service-worker.js');
      const keyResponse = await fetch(`${SUPABASE_URL}/functions/v1/push-public-key`, { headers: { apikey: SUPABASE_KEY! } });
      if (!keyResponse.ok) throw new Error('Notification service is not ready yet.');
      const { publicKey } = await keyResponse.json() as { publicKey: string };
      const subscription = await registration.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: Uint8Array.from(atob(publicKey.replace(/-/g,'+').replace(/_/g,'/')), c => c.charCodeAt(0)) });
      const save = await fetch(`${SUPABASE_URL}/functions/v1/subscribe-to-event-notifications`, { method: 'POST', headers: { 'Content-Type': 'application/json', apikey: SUPABASE_KEY! }, body: JSON.stringify({ subscription: subscription.toJSON(), reminders: [1440, 60, 15, 0] }) });
      if (!save.ok) throw new Error('Your browser allowed notifications, but the subscription could not be saved. Please try again later.');
      setNotice('You are subscribed. We will send reminders for published events and important schedule changes.');
    } catch (error) { setNotice(error instanceof Error ? error.message : 'Could not enable notifications.'); }
    finally { setBusy(false); }
  };

  const eventStatus = (event: MentorshipEvent) => {
    const start = new Date(event.starts_at).getTime(); const end = new Date(event.ends_at).getTime();
    return start <= now && end > now ? 'LIVE NOW' : 'UPCOMING';
  };

  return <div>
    <PageHeader currentPage="events" kicker="Gather, learn & grow" title="Events & Announcements" subtitle="Find upcoming online gatherings, meeting details and important updates from EM Mentorship." onNavigate={onNavigate} siblingLinks={[{ id: 'events', label: 'Events & Announcements' }, { id: 'gallery', label: 'Gallery' }]} />
    <section className="bg-[#F7F4ED] py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div><p className="eyebrow text-[#9A7412]">The schedule</p><h2 className="mt-2 font-serif text-3xl font-semibold text-[#0B192C] sm:text-4xl">Upcoming gatherings</h2><p className="mt-2 max-w-xl text-sm leading-6 text-slate-600">All event times are shown in East Africa Time (EAT · Nairobi).</p></div>
            <button type="button" onClick={() => void loadEvents()} className="inline-flex min-h-10 items-center gap-2 border border-[#D8D2C5] bg-white px-4 text-xs font-bold uppercase tracking-wider text-[#0B192C] hover:border-[#C59B27]"><RefreshCw className="h-4 w-4" /> Refresh schedule</button>
          </div>
          {loading ? <div className="rounded-sm border border-[#E2DDD2] bg-white p-12 text-center text-sm text-slate-500">Loading the latest schedule…</div> : loadError ? <div role="alert" className="border border-red-200 bg-white p-7 text-sm text-red-800">{loadError}</div> : !next ? <div className="border border-[#DED8CC] bg-white px-6 py-14 text-center sm:px-12">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#F7F4ED] text-[#9A7412]"><CalendarDays className="h-6 w-6" /></div>
            <p className="mt-5 eyebrow text-[#9A7412]">No event currently published</p><h3 className="mt-2 font-serif text-2xl font-semibold text-[#0B192C] sm:text-3xl">The next gathering will appear here</h3>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-slate-600">EM Mentorship events are announced when scheduled. Check back here for the date, time and official joining details.</p>
            <div className="mx-auto mt-7 max-w-md border border-[#E8E1D3] bg-[#FBFAF7] p-5">
              <p className="font-semibold text-[#0B192C]">Get notified when a new event is announced</p>
              <p className="mt-2 text-xs leading-5 text-slate-600">Enable browser notifications on this device. You do not need to create a member account.</p>
              <button type="button" onClick={enableNotifications} disabled={busy || permission === 'denied'} className="mt-4 inline-flex min-h-11 w-full items-center justify-center gap-2 bg-[#D4AF37] px-4 text-xs font-extrabold uppercase tracking-wider text-[#07111F] disabled:opacity-50"><Bell className="h-4 w-4"/>{busy?'Enabling…':permission==='granted'?'Enable event reminders':'Turn on notifications'}</button>
              {notice && <p role="status" className="mt-3 text-xs leading-5 text-[#70520B]">{notice}</p>}
            </div>
            <a href="https://wa.me/254701197626" target="_blank" rel="noreferrer" className="mt-6 inline-flex min-h-11 items-center justify-center bg-[#0B192C] px-5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#132844]">Ask about upcoming sessions <ExternalLink className="ml-2 h-4 w-4" /></a>
          </div> : <div className="grid gap-6 lg:grid-cols-[1.3fr_.7fr]">
            <article className="border border-[#DED8CC] bg-white p-6 sm:p-9">
              <div className="flex flex-wrap items-center gap-3"><span className={`inline-flex items-center gap-2 px-3 py-1 text-[10px] font-extrabold tracking-[.15em] ${live ? 'bg-red-50 text-red-700' : 'bg-[#F7F4ED] text-[#8A6714]'}`}>{live && <span className="h-2 w-2 animate-pulse rounded-full bg-red-600" />}{eventStatus(next)}</span><span className="text-xs text-slate-500">{next.category || 'EM Mentorship event'}</span></div>
              {next.poster_image_path && <img src={`${SUPABASE_URL}/storage/v1/object/public/em-mentorship-media/${next.poster_image_path}`} alt={`${next.title} event poster`} className="mb-6 max-h-[520px] w-full rounded-sm bg-[#F7F4ED] object-contain"/>}<h3 className="mt-5 font-serif text-3xl font-semibold leading-tight text-[#0B192C] sm:text-4xl">{next.title}</h3>
              {next.description && <p className="mt-4 whitespace-pre-line text-sm leading-7 text-slate-600">{next.description}</p>}
              <div className="mt-7 grid gap-4 border-y border-[#ECE7DE] py-5 sm:grid-cols-2">
                <div className="flex items-start gap-3"><CalendarDays className="mt-1 h-5 w-5 text-[#A17A19]" /><div><p className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Date</p><p className="mt-1 text-sm font-semibold text-[#0B192C]">{dateTime(next.starts_at,{weekday:'long',day:'numeric',month:'long',year:'numeric'})}</p></div></div>
                <div className="flex items-start gap-3"><Clock3 className="mt-1 h-5 w-5 text-[#A17A19]" /><div><p className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Time · EAT</p><p className="mt-1 text-sm font-semibold text-[#0B192C]">{dateTime(next.starts_at,{hour:'numeric',minute:'2-digit'})} – {dateTime(next.ends_at,{hour:'numeric',minute:'2-digit'})}</p></div></div>
                <div className="flex items-start gap-3"><Video className="mt-1 h-5 w-5 text-[#A17A19]" /><div><p className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Platform</p><p className="mt-1 text-sm font-semibold text-[#0B192C]">{next.platform || 'Online meeting'}</p></div></div>
              </div>
              {activeUrl(next) ? <a href={activeUrl(next)!} target="_blank" rel="noreferrer" className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 bg-[#D4AF37] px-6 text-xs font-extrabold uppercase tracking-wider text-[#07111F] hover:bg-[#E7CA74]">{live ? 'Join the meeting' : 'Open meeting link'} <ExternalLink className="h-4 w-4" /></a> : <p className="mt-6 flex items-center gap-2 text-xs text-slate-500"><Info className="h-4 w-4" /> Meeting link will be published by the organiser.</p>}
              <div className="mt-5 flex flex-wrap gap-4 text-xs font-semibold text-[#0B192C]"><a className="inline-flex items-center gap-2 underline underline-offset-4" href={calendarUrl(next)} target="_blank" rel="noreferrer"><CalendarPlus className="h-4 w-4" /> Google Calendar</a><button type="button" className="underline underline-offset-4" onClick={() => downloadIcs(next)}>Download .ics</button></div>
            </article>
            <aside className="bg-[#0B192C] p-6 text-white sm:p-8">
              <p className="eyebrow text-[#E7CA74]">{live ? 'Session in progress' : 'Countdown'}</p><h3 className="mt-3 font-serif text-2xl font-semibold">{live ? 'We are live' : 'Until we meet'}</h3>
              {(() => { const c = countdown(live ? next.ends_at : next.starts_at, now); return <div className="mt-7 grid grid-cols-2 gap-3">{[['Days',c.days],['Hours',c.hours],['Minutes',c.minutes],['Seconds',c.seconds]].map(([label,value]) => <div key={label} className="border border-white/15 bg-white/5 p-4"><p className="font-serif text-3xl tabular-nums text-[#E7CA74]">{String(value).padStart(2,'0')}</p><p className="mt-1 text-[9px] font-bold uppercase tracking-[.18em] text-white/55">{label}</p></div>)}</div>; })()}
              <div className="mt-8 border-t border-white/15 pt-6"><p className="text-sm font-semibold">Stay informed</p><p className="mt-2 text-xs leading-6 text-white/65">Opt in to receive event reminders and important changes on this device.</p>
                <button type="button" onClick={enableNotifications} disabled={busy || permission === 'denied'} className="mt-4 inline-flex min-h-11 w-full items-center justify-center gap-2 bg-[#D4AF37] px-4 text-xs font-extrabold uppercase tracking-wider text-[#07111F] hover:bg-[#E7CA74] disabled:cursor-not-allowed disabled:opacity-50"><Bell className="h-4 w-4" />{busy ? 'Enabling…' : permission === 'granted' ? 'Enable event reminders' : 'Turn on notifications'}</button>
                {permission === 'denied' && <p className="mt-2 text-[11px] text-white/60">Notifications are blocked in your browser settings.</p>}
                {notice && <p role="status" className="mt-3 text-xs leading-5 text-[#E7CA74]">{notice}</p>}
              </div>
            </aside>
          </div>}
        </Reveal>
        {upcoming.length > 1 && <div className="mt-12"><p className="eyebrow text-[#9A7412]">Also scheduled</p><div className="mt-4 grid gap-4 md:grid-cols-2">{upcoming.filter(event => event.id !== next?.id).map(event => <article key={event.id} className="border border-[#DED8CC] bg-white p-5"><p className="text-[10px] font-bold uppercase tracking-widest text-[#9A7412]">{dateTime(event.starts_at,{day:'numeric',month:'short',year:'numeric'})} · {dateTime(event.starts_at,{hour:'numeric',minute:'2-digit'})} EAT</p>{event.poster_image_path && <img src={`${SUPABASE_URL}/storage/v1/object/public/em-mentorship-media/${event.poster_image_path}`} alt={`${event.title} event poster`} className="mb-3 max-h-56 w-full object-contain"/>}<h3 className="mt-2 font-serif text-xl font-semibold text-[#0B192C]">{event.title}</h3>{event.description && <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-600">{event.description}</p>}</article>)}</div></div>}
        {announcements.length > 0 && <section className="mt-14"><p className="eyebrow text-[#9A7412]">Latest updates</p><h2 className="mt-2 font-serif text-3xl font-semibold text-[#0B192C]">Announcements</h2><div className="mt-5 grid gap-4 md:grid-cols-2">{announcements.map(item=><article key={item.id} className="border border-[#DED8CC] bg-white p-6"><p className="text-[10px] font-bold uppercase tracking-widest text-[#9A7412]">{item.published_at?dateTime(item.published_at,{day:'numeric',month:'long',year:'numeric'}):'EM Mentorship update'}</p><h3 className="mt-2 font-serif text-xl font-semibold text-[#0B192C]">{item.title}</h3>{item.image_path&&<img src={`${SUPABASE_URL}/storage/v1/object/public/em-mentorship-media/${item.image_path}`} alt={item.title+' announcement image'} className="mt-4 max-h-80 w-full rounded-sm bg-[#F7F4ED] object-contain"/>}<p className="mt-2 whitespace-pre-line text-sm leading-6 text-slate-600">{item.body}</p></article>)}</div></section>}
        {!configured && <p className="mt-6 text-center text-xs text-slate-500">The event schedule will connect once the dedicated EM Mentorship database is configured.</p>}
      </div>
    </section>
  </div>;
};

import React, { useState } from 'react';
import { Calendar, ArrowRight, AlertCircle, Mail, MessageCircle } from 'lucide-react';
import { ORGANIZATION } from '../data/organization';
import { PageId } from '../types/navigation';
import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../components/Reveal';

interface EventsPageProps {
  onNavigate: (page: PageId) => void;
}

type EventCategory =
  | 'All'
  | 'Mentorship Meetings'
  | 'Workshops & Conferences'
  | 'Outreach'
  | 'Announcements';

const CATEGORIES: EventCategory[] = [
  'All',
  'Mentorship Meetings',
  'Workshops & Conferences',
  'Outreach',
  'Announcements',
];

export const EventsPage: React.FC<EventsPageProps> = ({ onNavigate }) => {
  const [selectedCategory, setSelectedCategory] = useState<EventCategory>('All');
  const [notifyEmail, setNotifyEmail] = useState('');
  const [notifyRole, setNotifyRole] = useState('Young Person (13–23)');
  const [notifyError, setNotifyError] = useState('');
  const [previewPrepared, setPreviewPrepared] = useState(false);

  const handlePrepareNotice = (e: React.FormEvent) => {
    e.preventDefault();
    setNotifyError('');
    const trimmed = notifyEmail.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setNotifyError('Please enter a valid email address.');
      return;
    }
    setPreviewPrepared(true);
  };

  const mailtoInquiry = `${ORGANIZATION.emailHref}?subject=${encodeURIComponent(
    `Schedule Updates Request (${notifyRole})`
  )}&body=${encodeURIComponent(
    `Hello ${ORGANIZATION.founderName},\n\nI would like to receive updates on upcoming EM Mentorship meetings and events in Nairobi.\nRole: ${notifyRole}\nEmail: ${notifyEmail}`
  )}`;

  const whatsappInquiry = `${ORGANIZATION.whatsappUrl}?text=${encodeURIComponent(
    `Hello ${ORGANIZATION.founderName}, I would like to be informed about upcoming EM Mentorship sessions (${notifyRole}, ${notifyEmail}).`
  )}`;

  return (
    <div>
      <PageHeader
        currentPage="events"
        kicker="Nairobi Schedule & Notices"
        title="Events and Announcements"
        subtitle="Official dates for mentorship meetings, workshops, conferences, and community outreach in Nairobi, Kenya."
        onNavigate={onNavigate}
        siblingLinks={[
          { id: 'events', label: 'Events & Announcements' },
          { id: 'gallery', label: 'Gallery' },
        ]}
      />

      <section className="bg-white py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-8 border-b border-[#E1E5EC]">
              <div
                role="tablist"
                aria-label="Filter announcements by category"
                className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#F5F6F8] border border-[#E1E5EC] rounded-md self-start"
              >
                {CATEGORIES.map((category) => {
                  const isActive = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedCategory(category)}
                      className={`px-3.5 py-2 text-xs font-semibold rounded transition-colors whitespace-nowrap min-h-[36px] ${
                        isActive
                          ? 'bg-[#0B192C] text-white'
                          : 'text-slate-600 hover:text-[#0B192C]'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>

              <p className="text-xs text-slate-500">
                Nairobi, Kenya &middot; Ages 13–23
              </p>
            </div>

            {/* Honest Empty Schedule State */}
            <div className="mt-10 border border-[#E1E5EC] rounded-md p-8 sm:p-12 bg-[#F5F6F8]">
              <div className="max-w-2xl mx-auto text-center">
                <div className="w-12 h-12 rounded-full bg-white border border-[#E1E5EC] flex items-center justify-center mx-auto text-[#0B192C]">
                  <Calendar className="w-5 h-5" aria-hidden="true" />
                </div>
                <p className="mt-5 text-xs font-medium tracking-[0.16em] uppercase text-[#9A7412]">
                  {selectedCategory === 'All'
                    ? 'Current Calendar Status'
                    : `${selectedCategory} Status`}
                </p>
                <h2 className="mt-2 font-serif text-2xl sm:text-3xl font-semibold text-[#0B192C]">
                  {selectedCategory === 'All'
                    ? 'Periodic Meetings Announced When Scheduled'
                    : `No Upcoming ${selectedCategory} Date Posted`}
                </h2>
                <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
                  EM Mentorship holds periodic in-person mentorship meetings in Nairobi
                  whenever scheduled and announced by {ORGANIZATION.founderName} (
                  {ORGANIZATION.founderAlias}), rather than on a fixed weekly calendar.
                  Between gatherings, mentor advice videos and inspirational quotes are
                  shared in the WhatsApp group and on{' '}
                  <a
                    href={ORGANIZATION.tiktokUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#0B192C] underline hover:text-[#9A7412]"
                  >
                    TikTok
                  </a>
                  .
                </p>

                <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
                  <a
                    href={ORGANIZATION.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0B192C] hover:bg-[#132844] rounded-md transition-colors min-h-[44px]"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Inquire via WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => onNavigate('contact')}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#0B192C] bg-white border border-[#E1E5EC] hover:border-[#C59B27] rounded-md transition-colors min-h-[44px]"
                  >
                    <span>Contact Details</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Honest Direct Request Band (No Fake Newsletter Backend) */}
      <section className="bg-[#0B192C] text-white py-14 lg:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-6">
              <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#E7CA74] mb-2">
                Schedule Inquiries
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-white">
                Request Upcoming Session Details
              </h2>
              <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                This preview prepares a message you can send directly to{' '}
                {ORGANIZATION.founderName} via Email or WhatsApp (automated email
                subscriptions are not yet enabled).
              </p>
            </div>

            <div className="md:col-span-6">
              {previewPrepared ? (
                <div
                  role="status"
                  className="bg-[#132844] border border-[#D4AF37]/50 rounded-md p-6 space-y-4"
                >
                  <div>
                    <p className="text-xs uppercase tracking-[0.12em] text-[#E7CA74]">
                      Demonstration Preview Ready
                    </p>
                    <p className="mt-1 text-sm text-white leading-relaxed">
                      Online list signup is not yet active. Send your request directly
                      to <span className="font-semibold">{ORGANIZATION.email}</span> or
                      WhatsApp <span className="font-semibold tabular-nums">{ORGANIZATION.phoneDisplay}</span>:
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <a
                      href={mailtoInquiry}
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#0B192C] bg-[#D4AF37] hover:bg-[#E7CA74] rounded-md transition-colors"
                    >
                      <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Send via Email</span>
                    </a>
                    <a
                      href={whatsappInquiry}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white border border-white/25 hover:border-[#E7CA74] rounded-md transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Send via WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setPreviewPrepared(false)}
                      className="text-xs text-slate-300 hover:text-white underline"
                    >
                      Edit details
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handlePrepareNotice} noValidate className="space-y-3">
                  <div>
                    <label htmlFor="notify-role" className="sr-only">
                      Your Role
                    </label>
                    <select
                      id="notify-role"
                      value={notifyRole}
                      onChange={(e) => setNotifyRole(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#132844] text-white border border-white/20 rounded-md"
                    >
                      <option>Young Person (13–23)</option>
                      <option>Parent / Guardian</option>
                      <option>Prospective Mentor</option>
                      <option>School / Community Contact</option>
                    </select>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-2.5">
                    <label htmlFor="notify-email" className="sr-only">
                      Email Address
                    </label>
                    <input
                      id="notify-email"
                      type="email"
                      value={notifyEmail}
                      onChange={(e) => {
                        setNotifyEmail(e.target.value);
                        if (notifyError) setNotifyError('');
                      }}
                      placeholder="you@example.com"
                      className="flex-1 px-3.5 py-2.5 text-sm bg-white text-[#0B192C] placeholder:text-slate-400 rounded-md border border-transparent"
                    />
                    <button
                      type="submit"
                      className="px-5 py-2.5 text-sm font-semibold text-[#0B192C] bg-[#D4AF37] hover:bg-[#E7CA74] rounded-md transition-colors whitespace-nowrap min-h-[44px]"
                    >
                      Prepare Request
                    </button>
                  </div>

                  {notifyError && (
                    <p
                      role="alert"
                      className="flex items-center gap-1.5 text-xs text-amber-300"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{notifyError}</span>
                    </p>
                  )}
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

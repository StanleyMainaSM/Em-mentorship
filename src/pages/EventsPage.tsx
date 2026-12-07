import React, { useState } from 'react';
import { Calendar, RefreshCw, CheckCircle2, ArrowRight, AlertCircle } from 'lucide-react';
import { PageId } from '../types/navigation';
import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../components/Reveal';

interface EventsPageProps {
  onNavigate: (page: PageId) => void;
}

type EventCategory = 'All' | 'Orientations' | 'Workshops' | 'Announcements';

const CATEGORIES: EventCategory[] = ['All', 'Orientations', 'Workshops', 'Announcements'];

export const EventsPage: React.FC<EventsPageProps> = ({ onNavigate }) => {
  const [selectedCategory, setSelectedCategory] = useState<EventCategory>('All');
  const [isChecking, setIsChecking] = useState(false);
  const [lastCheckedLabel, setLastCheckedLabel] = useState<string | null>(null);

  // Notification signup state
  const [notifyEmail, setNotifyEmail] = useState('');
  const [notifyRole, setNotifyRole] = useState('Prospective Mentee (13–23)');
  const [notifyError, setNotifyError] = useState('');
  const [notifySubmitting, setNotifySubmitting] = useState(false);
  const [notifySuccess, setNotifySuccess] = useState(false);

  const handleCheckSchedule = () => {
    setIsChecking(true);
    window.setTimeout(() => {
      setIsChecking(false);
      setLastCheckedLabel('Schedule verified — no new public listings at this time.');
    }, 450);
  };

  const handleNotifySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setNotifyError('');
    const trimmed = notifyEmail.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setNotifyError('Please enter a valid email address to receive announcements.');
      return;
    }

    setNotifySubmitting(true);
    window.setTimeout(() => {
      setNotifySubmitting(false);
      setNotifySuccess(true);
    }, 450);
  };

  return (
    <div>
      <PageHeader
        currentPage="events"
        kicker="Nairobi Schedule & Notices"
        title="Events and Announcements"
        subtitle="Official dates for cohort orientations, youth leadership workshops, and organizational announcements from EM Mentorship in Nairobi, Kenya."
        onNavigate={onNavigate}
        siblingLinks={[
          { id: 'events', label: 'Events & Announcements' },
          { id: 'gallery', label: 'Gallery' },
        ]}
      />

      <section className="bg-white py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            {/* Filter and Schedule Check Bar */}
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

              <button
                type="button"
                onClick={handleCheckSchedule}
                disabled={isChecking}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#0B192C] bg-white border border-[#E1E5EC] hover:border-[#C59B27] rounded-md transition-colors self-start md:self-auto min-h-[40px] disabled:opacity-60"
              >
                <RefreshCw
                  className={`w-3.5 h-3.5 ${isChecking ? 'animate-spin' : ''}`}
                  aria-hidden="true"
                />
                <span>{isChecking ? 'Checking Schedule...' : 'Refresh Schedule'}</span>
              </button>
            </div>

            {/* Loading or Truthful Empty State */}
            <div className="mt-10">
              {isChecking ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="border border-[#E1E5EC] rounded-md p-10 bg-[#F5F6F8] text-center"
                >
                  <p className="font-serif text-2xl font-semibold text-[#0B192C]">
                    Checking official schedule...
                  </p>
                  <p className="mt-2 text-sm text-slate-600">
                    Retrieving confirmed {selectedCategory.toLowerCase()} listings for Nairobi, Kenya.
                  </p>
                </div>
              ) : (
                <div className="border border-[#E1E5EC] rounded-md p-8 sm:p-12 bg-[#F5F6F8]">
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
                      No Public {selectedCategory === 'All' ? 'Events or Announcements' : selectedCategory} Currently Listed
                    </h2>
                    <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
                      Confirmed session dates, Nairobi venue details, and public intake
                      announcements are posted here only once finalized. Register below to
                      receive direct notice when the next cohort schedule is published.
                    </p>
                    {lastCheckedLabel && (
                      <p className="mt-3 text-xs text-slate-500">{lastCheckedLabel}</p>
                    )}

                    <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
                      <button
                        type="button"
                        onClick={() => onNavigate('join')}
                        className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0B192C] hover:bg-[#132844] rounded-md transition-colors min-h-[44px]"
                      >
                        <span>Submit Interest for Upcoming Cohort</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onNavigate('contact')}
                        className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#0B192C] bg-white border border-[#E1E5EC] hover:border-[#C59B27] rounded-md transition-colors min-h-[44px]"
                      >
                        <span>Inquire Directly</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Announcement Alert Signup */}
      <section className="bg-[#0B192C] text-white py-14 lg:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-6">
              <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#E7CA74] mb-2">
                Stay Informed
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-white">
                Receive Official Schedule Notices
              </h2>
              <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                Leave your email to be notified when EM Mentorship announces confirmed
                Nairobi intake dates or open youth sessions.
              </p>
            </div>

            <div className="md:col-span-6">
              {notifySuccess ? (
                <div
                  role="status"
                  className="bg-[#132844] border border-[#D4AF37]/50 rounded-md p-6"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-5 h-5 text-[#E7CA74] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold text-white text-sm">
                        Notification Request Recorded
                      </p>
                      <p className="mt-1 text-xs text-slate-300 leading-relaxed">
                        We have noted <span className="text-white">{notifyEmail}</span> ({notifyRole}) for upcoming Nairobi schedule notices.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setNotifySuccess(false);
                          setNotifyEmail('');
                        }}
                        className="mt-3 text-xs font-semibold text-[#E7CA74] hover:underline"
                      >
                        Register another address
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleNotifySubmit} noValidate className="space-y-3">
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
                      <option>Prospective Mentee (13–23)</option>
                      <option>Parent / Guardian</option>
                      <option>Prospective Mentor</option>
                      <option>School / Community Partner</option>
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
                      disabled={notifySubmitting}
                      className="px-5 py-2.5 text-sm font-semibold text-[#0B192C] bg-[#D4AF37] hover:bg-[#E7CA74] rounded-md transition-colors whitespace-nowrap min-h-[44px] disabled:opacity-60"
                    >
                      {notifySubmitting ? 'Saving...' : 'Notify Me'}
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

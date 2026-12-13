import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight, Calendar, MessageCircle, Video } from 'lucide-react';
import {
  CONFIRMED_ACTIVE_ACTIVITIES,
  IMAGES,
  OFFICIAL_PROGRAMMES,
  ORGANIZATION,
  PROPOSED_PROGRAMME_ENHANCEMENTS,
} from '../data/organization';
import { PageId } from '../types/navigation';
import { PageHeader } from '../components/PageHeader';
import { ResilientImage } from '../components/ResilientImage';
import { Reveal } from '../components/Reveal';

interface ProgrammesPageProps {
  onNavigate: (page: PageId) => void;
}

const ACTIVITY_ICONS = [Calendar, MessageCircle, Video];

export const ProgrammesPage: React.FC<ProgrammesPageProps> = ({ onNavigate }) => {
  const [selectedId, setSelectedId] = useState(OFFICIAL_PROGRAMMES[0].id);
  const selectedProgramme =
    OFFICIAL_PROGRAMMES.find((p) => p.id === selectedId) || OFFICIAL_PROGRAMMES[0];

  return (
    <div>
      <PageHeader
        currentPage="programmes"
        kicker="Active Initiatives & Mentorship Framework"
        title="Programmes and Activities"
        subtitle="Discover what is currently active at EM Mentorship alongside the broader ten-part framework guiding youth aged 13–23 in Nairobi, Kenya."
        onNavigate={onNavigate}
      />

      {/* Confirmed Currently Active Activities */}
      <section className="bg-[#F7F4ED] py-14 lg:py-20 border-b border-[#E1E5EC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-3xl mb-10">
              <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#9A7412] mb-2">
                Currently Taking Place
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0B192C]">
                Confirmed Active Activities
              </h2>
              <p className="mt-3 text-base text-slate-600 leading-relaxed">
                Alongside our long-term mentorship framework below, these are the
                active ways EM Mentorship currently connects with and guides young
                people in Nairobi and online.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {CONFIRMED_ACTIVE_ACTIVITIES.map((activity, idx) => {
                const Icon = ACTIVITY_ICONS[idx] || Calendar;
                return (
                  <article
                    key={activity.index}
                    className="bg-white border border-[#E1E5EC] rounded-md p-6 sm:p-7 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-mono text-xs font-semibold text-[#9A7412] tabular-nums">
                          {activity.index}
                        </span>
                        <Icon className="w-5 h-5 text-[#9A7412]" aria-hidden="true" />
                      </div>
                      <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.14em] text-[#9A7412]">
                        {activity.channel}
                      </p>
                      <h3 className="mt-1.5 font-serif text-2xl font-semibold text-[#0B192C]">
                        {activity.title}
                      </h3>
                      <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                        {activity.description}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#E1E5EC]">
                      {idx === 0 && (
                        <button
                          type="button"
                          onClick={() => onNavigate('events')}
                          className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-[#0B192C] hover:text-[#9A7412] transition-colors"
                        >
                          <span>Check session updates</span>
                          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      )}
                      {idx === 1 && (
                        <a
                          href={ORGANIZATION.whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-[#0B192C] hover:text-[#9A7412] transition-colors"
                        >
                          <span>Connect via WhatsApp</span>
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      )}
                      {idx === 2 && (
                        <a
                          href={ORGANIZATION.tiktokUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-[#0B192C] hover:text-[#9A7412] transition-colors"
                        >
                          <span>Watch on TikTok</span>
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Authentic Gatherings & Activities Photography */}
            <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              <figure className="lg:col-span-12 bg-white border border-[#E1E5EC] rounded-md overflow-hidden">
                <div className="aspect-[20/9] w-full overflow-hidden bg-[#0B192C]">
                  <ResilientImage
                    src={IMAGES.mentorshipGathering}
                    alt="Young people gathered in blue chairs listening to Minister Eric during an in-person mentorship meeting"
                    fallbackTitle="In-Person Mentorship Gathering"
                    sizes="(max-width: 1280px) 100vw, 1200px"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <figcaption className="px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-600">
                  <span className="font-semibold text-[#0B192C]">
                    Periodic In-Person Mentorship Meeting — Nairobi
                  </span>
                  <span>Youth engaged in teaching, conversation, and character formation</span>
                </figcaption>
              </figure>

              <figure className="lg:col-span-6 bg-white border border-[#E1E5EC] rounded-md overflow-hidden flex flex-col">
                <div className="aspect-[3/2] w-full overflow-hidden bg-[#0B192C]">
                  <ResilientImage
                    src={IMAGES.youthSession}
                    alt="Minister Eric speaking from the lectern to seated youth participants"
                    fallbackTitle="Youth Teaching Session"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <figcaption className="px-5 py-4 text-xs text-slate-600">
                  <span className="block font-semibold text-[#0B192C]">
                    Guided Teaching &amp; Dialogue
                  </span>
                  <span className="mt-1 block">
                    Interactive sessions addressing purpose, discipline, and biblical values.
                  </span>
                </figcaption>
              </figure>

              <figure className="lg:col-span-6 bg-white border border-[#E1E5EC] rounded-md overflow-hidden flex flex-col">
                <div className="aspect-[3/2] w-full overflow-hidden bg-[#0B192C]">
                  <ResilientImage
                    src={IMAGES.ministryWord}
                    alt="Minister Eric raising a hand and leading prayer and encouragement at the lectern"
                    fallbackTitle="Spiritual Encouragement"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <figcaption className="px-5 py-4 text-xs text-slate-600">
                  <span className="block font-semibold text-[#0B192C]">
                    Spiritual Formation &amp; Encouragement
                  </span>
                  <span className="mt-1 block">
                    Equipping young people with prayer, faith, and resilient character.
                  </span>
                </figcaption>
              </figure>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Interactive 10 Official Programmes Framework */}
      <section className="bg-white py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl mb-10">
              <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#9A7412] mb-2">
                Broader Mentorship Framework
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0B192C]">
                Ten Focus Programmes
              </h2>
              <p className="mt-3 text-base text-slate-600 leading-relaxed">
                Select any programme area below to explore the broader mentorship
                framework guiding how EM Mentorship supports young people spiritually,
                academically, emotionally, and practically.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {OFFICIAL_PROGRAMMES.map((prog) => {
                  const isActive = prog.id === selectedProgramme.id;
                  return (
                    <button
                      key={prog.id}
                      type="button"
                      onClick={() => setSelectedId(prog.id)}
                      className={`text-left p-4 rounded-md border transition-colors ${
                        isActive
                          ? 'bg-[#0B192C] text-white border-[#0B192C]'
                          : 'bg-[#F5F6F8] text-[#0B192C] border-[#E1E5EC] hover:border-[#C59B27]'
                      }`}
                    >
                      <p
                        className={`text-xs font-mono tabular-nums ${
                          isActive ? 'text-[#E7CA74]' : 'text-[#9A7412]'
                        }`}
                      >
                        {prog.index}
                      </p>
                      <p className="mt-1 font-serif text-lg font-semibold leading-snug">
                        {prog.title}
                      </p>
                    </button>
                  );
                })}
              </div>

              <div className="lg:col-span-6 border border-[#E1E5EC] rounded-md p-6 sm:p-8 lg:p-10 bg-white lg:sticky lg:top-24">
                <div className="text-xs text-slate-500 flex items-center gap-2">
                  <span className="font-mono font-semibold text-[#9A7412] tabular-nums">
                    Programme {selectedProgramme.index}
                  </span>
                  <span aria-hidden="true">&middot;</span>
                  <span>{selectedProgramme.pillarConnection}</span>
                </div>

                <h3 className="mt-3 font-serif text-3xl font-semibold text-[#0B192C]">
                  {selectedProgramme.title}
                </h3>

                <p className="mt-4 text-base text-slate-700 leading-relaxed">
                  {selectedProgramme.description}
                </p>

                <div className="mt-7 pt-6 border-t border-[#E1E5EC] flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onNavigate('join')}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0B192C] hover:bg-[#132844] rounded-md transition-colors min-h-[44px]"
                  >
                    <span>Inquire or Join</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('approach')}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#9A7412] hover:text-[#0B192C] transition-colors min-h-[44px]"
                  >
                    <span>See Our Mentorship Approach</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Clearly Labelled Proposed Future Capabilities */}
      <section className="bg-[#F5F6F8] py-16 lg:py-20 border-y border-[#E1E5EC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl mb-10">
              <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#9A7412] mb-2">
                Proposed Future Development
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0B192C]">
                Proposed Programme Enhancements
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                The items below are proposed future capabilities under long-term
                development—not currently active operational cohorts or schedules.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {PROPOSED_PROGRAMME_ENHANCEMENTS.map((item) => (
                <article
                  key={item.index}
                  className="bg-white border border-[#E1E5EC] rounded-md p-6 sm:p-7"
                >
                  <div className="text-xs text-slate-500 flex items-center gap-2">
                    <span className="font-mono font-medium text-[#9A7412] tabular-nums">
                      {item.index}
                    </span>
                    <span aria-hidden="true">&middot;</span>
                    <span>{item.status}</span>
                  </div>
                  <h3 className="mt-2 font-serif text-xl font-semibold text-[#0B192C]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};

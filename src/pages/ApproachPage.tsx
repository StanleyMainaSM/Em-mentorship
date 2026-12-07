import React from 'react';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { APPROACH_STEPS, IMAGES } from '../data/organization';
import { PageId } from '../types/navigation';
import { PageHeader } from '../components/PageHeader';
import { ResilientImage } from '../components/ResilientImage';
import { Reveal } from '../components/Reveal';

interface ApproachPageProps {
  onNavigate: (page: PageId) => void;
}

const SAFEGUARDING_STANDARDS = [
  {
    title: 'Vetted & Accountable Mentors',
    detail:
      'Adult mentors commit to clear character standards, respectful boundaries, and structured oversight.',
  },
  {
    title: 'Parental Engagement for Minors',
    detail:
      'Participants under 18 require transparent parent or guardian awareness and documented consent.',
  },
  {
    title: 'Constructive Peer Culture',
    detail:
      'Sessions foster mutual dignity, attentive listening, and confidentiality within safeguarding limits.',
  },
];

export const ApproachPage: React.FC<ApproachPageProps> = ({ onNavigate }) => {
  return (
    <div>
      <PageHeader
        currentPage="approach"
        kicker="Methodology"
        title="Our Approach"
        subtitle="Mentorship is most transformative when relational warmth meets structured accountability. Here is how EM Mentorship guides young people aged 13–23."
        onNavigate={onNavigate}
        siblingLinks={[
          { id: 'about', label: 'About Us' },
          { id: 'approach', label: 'Our Approach' },
          { id: 'impact', label: 'Our Impact' },
        ]}
      />

      {/* 4-Stage Methodology */}
      <section className="bg-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              <div className="lg:col-span-5 lg:sticky lg:top-24">
                <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#9A7412] mb-2">
                  The Mentorship Cycle
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0B192C] leading-[1.15]">
                  From listening well to leading with integrity.
                </h2>
                <p className="mt-4 text-base text-slate-600 leading-relaxed">
                  Rather than one-off motivational talks, our approach walks patiently
                  with each cohort through four repeatable stages.
                </p>
                <div className="mt-6 aspect-[4/3] rounded-md overflow-hidden border border-[#E1E5EC] bg-[#F5F6F8]">
                  <ResilientImage
                    src={IMAGES.approach}
                    alt="East African young adults discussing ideas and taking notes in a mentorship workshop"
                    fallbackTitle="Peer Leadership Dialogue"
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="mt-2.5 text-xs text-slate-500 font-serif italic">
                  Fig. 02 — Collaborative peer dialogue anchored in practical reflection.
                </p>
              </div>

              <div className="lg:col-span-7 space-y-5">
                {APPROACH_STEPS.map((item) => (
                  <article
                    key={item.step}
                    className="border border-[#E1E5EC] rounded-md p-6 sm:p-7 bg-white"
                  >
                    <div className="flex items-center gap-2.5 text-xs text-slate-500">
                      <span className="font-mono font-semibold text-[#9A7412] tabular-nums">
                        Stage {item.step}
                      </span>
                      <span aria-hidden="true">&middot;</span>
                      <span>{item.subtitle}</span>
                    </div>
                    <h3 className="mt-2 font-serif text-2xl font-semibold text-[#0B192C]">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                      {item.detail}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Safeguarding Charter */}
      <section className="bg-[#F5F6F8] py-16 lg:py-20 border-y border-[#E1E5EC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex items-start gap-3 mb-8 max-w-2xl">
              <ShieldCheck className="w-6 h-6 text-[#9A7412] shrink-0 mt-1" aria-hidden="true" />
              <div>
                <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#9A7412]">
                  Youth Safeguarding &amp; Ethics
                </p>
                <h2 className="mt-1 font-serif text-3xl font-semibold text-[#0B192C]">
                  A Safe, Principled Environment for Ages 13–23
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {SAFEGUARDING_STANDARDS.map((std) => (
                <div
                  key={std.title}
                  className="bg-white border border-[#E1E5EC] rounded-md p-6"
                >
                  <h3 className="font-serif text-xl font-semibold text-[#0B192C]">
                    {std.title}
                  </h3>
                  <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                    {std.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('impact')}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0B192C] hover:bg-[#132844] rounded-md transition-colors min-h-[44px]"
              >
                <span>See Our Impact Framework</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('join')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#9A7412] hover:text-[#0B192C] transition-colors min-h-[44px]"
              >
                <span>Apply as a Volunteer Mentor</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};

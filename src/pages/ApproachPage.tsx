import React from 'react';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { APPROACH_ELEMENTS, IMAGES, ORGANIZATION } from '../data/organization';
import { PageId } from '../types/navigation';
import { PageHeader } from '../components/PageHeader';
import { ResilientImage } from '../components/ResilientImage';
import { Reveal } from '../components/Reveal';

interface ApproachPageProps {
  onNavigate: (page: PageId) => void;
}

export const ApproachPage: React.FC<ApproachPageProps> = ({ onNavigate }) => {
  return (
    <div>
      <PageHeader
        currentPage="approach"
        kicker="Official Mentorship Approach"
        title="Our Approach"
        subtitle="Seven relational and practical principles guiding how EM Mentorship walks alongside young people aged 13–23 in Nairobi, Kenya."
        onNavigate={onNavigate}
        siblingLinks={[
          { id: 'about', label: 'About Us' },
          { id: 'approach', label: 'Our Approach' },
          { id: 'impact', label: 'Our Impact' },
        ]}
      />

      {/* Seven Official Approach Elements */}
      <section className="bg-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              <div className="lg:col-span-5 lg:sticky lg:top-24">
                <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#9A7412] mb-2">
                  How We Mentor
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0B192C] leading-[1.15]">
                  Seven Commitments in Every Mentorship Relationship.
                </h2>
                <p className="mt-4 text-base text-slate-600 leading-relaxed">
                  Led by {ORGANIZATION.founderName} ({ORGANIZATION.founderAlias}), EM
                  Mentorship combines biblical teaching, genuine care, unhurried
                  listening, and safeguarding so young people can grow without fear.
                </p>
                <div className="mt-6 aspect-[3/2] rounded-md overflow-hidden border border-[#E1E5EC] bg-[#F5F6F8]">
                  <ResilientImage
                    src={IMAGES.mentorTeaching}
                    alt="Minister Eric smiling and speaking into a microphone while teaching young people"
                    fallbackTitle="Mentorship Teaching"
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <p className="mt-2.5 text-xs text-slate-500 font-serif italic">
                  {ORGANIZATION.founderAlias} teaching with clarity, warmth, and practical biblical guidance.
                </p>

                <div className="mt-6 aspect-[3/2] rounded-md overflow-hidden border border-[#E1E5EC] bg-[#F5F6F8]">
                  <ResilientImage
                    src={IMAGES.mentorDialogue}
                    alt="Minister Eric engaging attentively with youth at a mentorship session"
                    fallbackTitle="Interactive Mentorship"
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <p className="mt-2.5 text-xs text-slate-500 font-serif italic">
                  Listening and responding to real-life questions in an approachable environment.
                </p>
              </div>

              <div className="lg:col-span-7 space-y-4">
                {APPROACH_ELEMENTS.map((item) => (
                  <article
                    key={item.index}
                    className="border border-[#E1E5EC] rounded-md p-6 sm:p-7 bg-white"
                  >
                    <div className="flex items-center gap-2.5 text-xs text-slate-500">
                      <span className="font-mono font-semibold text-[#9A7412] tabular-nums">
                        {item.index}
                      </span>
                      <span aria-hidden="true">&middot;</span>
                      <span>Official Mentorship Element</span>
                    </div>
                    <h3 className="mt-2 font-serif text-2xl font-semibold text-[#0B192C]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
                      {item.detail}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Safeguarding Highlight Band */}
      <section className="bg-[#F5F6F8] py-16 lg:py-20 border-y border-[#E1E5EC]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white border border-[#E1E5EC] rounded-md p-6 sm:p-10">
              <div className="lg:col-span-5">
                <div className="aspect-[3/2] rounded-md overflow-hidden border border-[#E1E5EC] bg-[#0B192C]">
                  <ResilientImage
                    src={IMAGES.communityPrayer}
                    alt="Minister Eric leading prayer in a supportive community gathering"
                    fallbackTitle="Prayer and Guidance"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
              <div className="lg:col-span-7 flex items-start gap-3.5">
                <ShieldCheck className="w-6 h-6 text-[#9A7412] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#9A7412]">
                    Safeguarding &amp; Trust
                  </p>
                  <h2 className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-[#0B192C]">
                    Safe, Respectful, and Supportive Spaces
                  </h2>
                  <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                    Every young person aged 13–23 deserves an environment where they can
                    ask questions, seek guidance, and receive encouragement without
                    judgment—supported in partnership with parents and families.
                  </p>
                  <div className="mt-6 flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={() => onNavigate('impact')}
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0B192C] hover:bg-[#132844] rounded-md transition-colors min-h-[44px]"
                    >
                      <span>View Our Impact &amp; Commitments</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('join')}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#9A7412] hover:text-[#0B192C] transition-colors min-h-[44px]"
                    >
                      <span>Join EM Mentorship</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};

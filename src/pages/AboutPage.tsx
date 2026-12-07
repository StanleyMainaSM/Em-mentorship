import React from 'react';
import { ArrowRight } from 'lucide-react';
import {
  CORE_OBJECTIVES,
  CORE_VALUES,
  IMAGES,
  ORGANIZATION,
} from '../data/organization';
import { PageId } from '../types/navigation';
import { PageHeader } from '../components/PageHeader';
import { ResilientImage } from '../components/ResilientImage';
import { Reveal } from '../components/Reveal';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <div>
      <PageHeader
        currentPage="about"
        kicker="Official Organization Profile"
        title="About EM Mentorship"
        subtitle="A youth mentorship initiative based in Nairobi, Kenya—mentoring, guiding, teaching, encouraging, and equipping young people aged 13–23."
        onNavigate={onNavigate}
        siblingLinks={[
          { id: 'about', label: 'About Us' },
          { id: 'approach', label: 'Our Approach' },
          { id: 'impact', label: 'Our Impact' },
        ]}
      />

      {/* Vision, Mission & Organizational Identity */}
      <section className="bg-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              <div className="lg:col-span-7 space-y-8">
                <div>
                  <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#9A7412] mb-2">
                    Our Vision
                  </p>
                  <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0B192C] leading-snug">
                    {ORGANIZATION.vision}
                  </h2>
                </div>

                <div className="pt-6 border-t border-[#E1E5EC]">
                  <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#9A7412] mb-2">
                    Our Mission
                  </p>
                  <p className="text-base sm:text-lg text-slate-700 leading-relaxed max-w-prose">
                    {ORGANIZATION.mission}
                  </p>
                </div>

                <div className="pt-6 border-t border-[#E1E5EC]">
                  <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#9A7412] mb-4">
                    Core Objectives
                  </p>
                  <ul className="space-y-3">
                    {CORE_OBJECTIVES.map((objective, idx) => (
                      <li
                        key={objective}
                        className="flex items-start gap-3 text-sm sm:text-base text-slate-700 leading-relaxed"
                      >
                        <span className="font-mono text-xs font-semibold text-[#9A7412] tabular-nums mt-1 shrink-0">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span>{objective}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="lg:col-span-5 space-y-6">
                <div className="aspect-[4/3] rounded-md overflow-hidden border border-[#E1E5EC] bg-[#F5F6F8]">
                  <ResilientImage
                    src={IMAGES.about}
                    alt="Illustrative scene representing youth mentorship and guidance"
                    fallbackTitle="EM Mentorship"
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="text-xs text-slate-500 font-serif italic">
                  Illustrative image — Representing mentorship support and open dialogue.
                </p>

                <dl className="border border-[#E1E5EC] rounded-md divide-y divide-[#E1E5EC] bg-[#F5F6F8]">
                  <div className="px-5 py-3.5 flex items-center justify-between gap-4 text-sm">
                    <dt className="text-slate-500">Organization</dt>
                    <dd className="font-semibold text-[#0B192C] text-right">
                      {ORGANIZATION.name}
                    </dd>
                  </div>
                  <div className="px-5 py-3.5 flex items-center justify-between gap-4 text-sm">
                    <dt className="text-slate-500">Founder</dt>
                    <dd className="font-semibold text-[#0B192C] text-right">
                      {ORGANIZATION.founderName} ({ORGANIZATION.founderAlias})
                    </dd>
                  </div>
                  <div className="px-5 py-3.5 flex items-center justify-between gap-4 text-sm">
                    <dt className="text-slate-500">Location</dt>
                    <dd className="font-semibold text-[#0B192C] text-right">
                      {ORGANIZATION.location}
                    </dd>
                  </div>
                  <div className="px-5 py-3.5 flex items-center justify-between gap-4 text-sm">
                    <dt className="text-slate-500">Target Group</dt>
                    <dd className="font-semibold text-[#0B192C] tabular-nums text-right">
                      {ORGANIZATION.ageRange}
                    </dd>
                  </div>
                  <div className="px-5 py-3.5 flex items-center justify-between gap-4 text-sm">
                    <dt className="text-slate-500">Motto</dt>
                    <dd className="font-serif italic font-semibold text-[#0B192C] text-right">
                      {ORGANIZATION.motto}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Eight Official Core Values */}
      <section className="bg-[#F5F6F8] py-16 lg:py-20 border-y border-[#E1E5EC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl mb-10">
              <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#9A7412] mb-2">
                Our Eight Core Values
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0B192C]">
                Convictions That Shape Our Mentorship
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {CORE_VALUES.map((val) => (
                <article
                  key={val.index}
                  className="bg-white border border-[#E1E5EC] rounded-md p-6"
                >
                  <p className="font-mono text-xs font-medium text-[#9A7412] tabular-nums">
                    {val.index}
                  </p>
                  <h3 className="mt-2 font-serif text-2xl font-semibold text-[#0B192C]">
                    {val.name}
                  </h3>
                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                    {val.meaning}
                  </p>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Editorial Pull Quote & Next Steps */}
      <section className="bg-white py-16 lg:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="py-10 border-y border-[#E1E5EC]">
            <blockquote className="font-serif italic text-2xl sm:text-3xl text-[#0B192C] leading-snug">
              &ldquo;{ORGANIZATION.tagline}&rdquo;
            </blockquote>
            <p className="mt-4 text-xs tracking-[0.16em] uppercase text-[#9A7412]">
              {ORGANIZATION.name} &middot; {ORGANIZATION.motto}
            </p>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('pillars')}
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#0B192C] hover:bg-[#132844] rounded-md transition-colors min-h-[44px]"
            >
              <span>Explore Our Seven Pillars</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('join')}
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#0B192C] border border-[#E1E5EC] hover:border-[#C59B27] rounded-md transition-colors min-h-[44px]"
            >
              <span>Join EM Mentorship</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

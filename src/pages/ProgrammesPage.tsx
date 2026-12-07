import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { ACTIVITY_FORMATS, COHORT_PROGRAMMES } from '../data/organization';
import { PageId } from '../types/navigation';
import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../components/Reveal';

interface ProgrammesPageProps {
  onNavigate: (page: PageId) => void;
}

export const ProgrammesPage: React.FC<ProgrammesPageProps> = ({ onNavigate }) => {
  const [selectedCohortCode, setSelectedCohortCode] = useState(
    COHORT_PROGRAMMES[0].code
  );
  const selectedCohort =
    COHORT_PROGRAMMES.find((c) => c.code === selectedCohortCode) ||
    COHORT_PROGRAMMES[0];

  return (
    <div>
      <PageHeader
        currentPage="programmes"
        kicker="Youth Pathways (Ages 13–23)"
        title="Programmes and Activities"
        subtitle="Age-appropriate cohorts and practical mentorship formats designed to nurture purpose, build character, and cultivate leadership in Nairobi."
        onNavigate={onNavigate}
      />

      {/* Interactive Age Cohort Selector */}
      <section className="bg-white py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl mb-8">
              <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#9A7412] mb-2">
                Three Progressive Cohorts
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0B192C]">
                Mentorship Structured by Stage of Growth
              </h2>
            </div>

            {/* Segmented Cohort Tabs */}
            <div
              role="tablist"
              aria-label="Select age cohort"
              className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8"
            >
              {COHORT_PROGRAMMES.map((cohort) => {
                const isActive = cohort.code === selectedCohort.code;
                return (
                  <button
                    key={cohort.code}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedCohortCode(cohort.code)}
                    className={`text-left p-5 rounded-md border transition-colors ${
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
                      {cohort.code} &middot; {cohort.ageGroup}
                    </p>
                    <p className="mt-1.5 font-serif text-xl font-semibold">
                      {cohort.name}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Selected Cohort Panel */}
            <div className="border border-[#E1E5EC] rounded-md p-6 sm:p-8 lg:p-10 bg-white">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-7">
                  <div className="text-xs text-slate-500 flex items-center gap-2">
                    <span className="font-mono font-semibold text-[#9A7412]">
                      {selectedCohort.code}
                    </span>
                    <span aria-hidden="true">&middot;</span>
                    <span className="tabular-nums">{selectedCohort.ageGroup}</span>
                    <span aria-hidden="true">&middot;</span>
                    <span>{selectedCohort.stageLabel}</span>
                  </div>
                  <h3 className="mt-2 font-serif text-3xl font-semibold text-[#0B192C]">
                    {selectedCohort.name}
                  </h3>
                  <p className="mt-4 text-base text-slate-600 leading-relaxed max-w-2xl">
                    {selectedCohort.description}
                  </p>
                  <p className="mt-5 text-sm text-slate-700">
                    <span className="font-semibold text-[#0B192C]">Delivery Format: </span>
                    {selectedCohort.format}
                  </p>
                </div>

                <div className="lg:col-span-5 bg-[#F5F6F8] border border-[#E1E5EC] rounded-md p-6">
                  <h4 className="text-xs font-semibold tracking-[0.14em] uppercase text-[#9A7412] mb-4">
                    Core Curriculum Priorities
                  </h4>
                  <ul className="space-y-3">
                    {selectedCohort.coreFocus.map((item) => (
                      <li
                        key={item}
                        className="text-sm text-[#0B192C] flex items-start gap-2.5"
                      >
                        <span className="text-[#9A7412] font-semibold" aria-hidden="true">
                          &mdash;
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 pt-5 border-t border-[#E1E5EC]">
                    <button
                      type="button"
                      onClick={() => onNavigate('join')}
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#0B192C] hover:bg-[#132844] rounded-md transition-colors min-h-[44px]"
                    >
                      <span>Apply for {selectedCohort.name}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Core Activity Formats */}
      <section className="bg-[#F5F6F8] py-16 lg:py-20 border-y border-[#E1E5EC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl mb-10">
              <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#9A7412] mb-2">
                How Sessions Work
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0B192C]">
                Core Activities &amp; Engagement Formats
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {ACTIVITY_FORMATS.map((act) => (
                <article
                  key={act.index}
                  className="bg-white border border-[#E1E5EC] rounded-md p-6 sm:p-7"
                >
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span className="font-mono font-medium text-[#9A7412] tabular-nums">
                      {act.index}
                    </span>
                    <span aria-hidden="true">&middot;</span>
                    <span>{act.cadence}</span>
                  </div>
                  <h3 className="mt-2 font-serif text-2xl font-semibold text-[#0B192C]">
                    {act.title}
                  </h3>
                  <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                    {act.summary}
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

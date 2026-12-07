import React from 'react';
import { ArrowRight, FileCheck2 } from 'lucide-react';
import { IMPACT_FRAMEWORK } from '../data/organization';
import { PageId } from '../types/navigation';
import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../components/Reveal';

interface ImpactPageProps {
  onNavigate: (page: PageId) => void;
}

export const ImpactPage: React.FC<ImpactPageProps> = ({ onNavigate }) => {
  return (
    <div>
      <PageHeader
        currentPage="impact"
        kicker="Accountability & Outcomes"
        title="Our Impact"
        subtitle="EM Mentorship measures growth with honesty and discipline—tracking purpose clarity, character consistency, and readiness across ages 13–23."
        onNavigate={onNavigate}
        siblingLinks={[
          { id: 'about', label: 'About Us' },
          { id: 'approach', label: 'Our Approach' },
          { id: 'impact', label: 'Our Impact' },
        ]}
      />

      {/* Evaluation Domains */}
      <section className="bg-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl mb-10">
              <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#9A7412] mb-2">
                Measurement Framework
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0B192C]">
                Four Dimensions of Youth Growth
              </h2>
              <p className="mt-3 text-base text-slate-600 leading-relaxed">
                Every mentorship cycle evaluates progress across four observable domains
                aligned with our Seven Pillars.
              </p>
            </div>

            <div className="border border-[#E1E5EC] rounded-md overflow-hidden divide-y divide-[#E1E5EC]">
              {IMPACT_FRAMEWORK.map((row) => (
                <div
                  key={row.index}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 p-6 bg-white items-start"
                >
                  <div className="lg:col-span-4 flex items-baseline gap-3">
                    <span className="font-mono text-xs font-semibold text-[#9A7412] tabular-nums">
                      {row.index}
                    </span>
                    <h3 className="font-serif text-2xl font-semibold text-[#0B192C]">
                      {row.domain}
                    </h3>
                  </div>
                  <div className="lg:col-span-4">
                    <p className="text-xs uppercase tracking-[0.1em] text-slate-500 mb-1">
                      What We Observe
                    </p>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      {row.indicatorFocus}
                    </p>
                  </div>
                  <div className="lg:col-span-4">
                    <p className="text-xs uppercase tracking-[0.1em] text-slate-500 mb-1">
                      How It Is Documented
                    </p>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      {row.measurementMethod}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Transparent Empty State for Published Metrics & Testimonials */}
      <section className="bg-[#F5F6F8] py-16 lg:py-20 border-y border-[#E1E5EC]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="bg-white border border-[#E1E5EC] rounded-md p-8 sm:p-10 text-center">
              <div className="w-12 h-12 rounded-full bg-[#F5F6F8] border border-[#E1E5EC] flex items-center justify-center mx-auto text-[#0B192C]">
                <FileCheck2 className="w-5 h-5" aria-hidden="true" />
              </div>
              <p className="mt-5 text-xs font-medium tracking-[0.16em] uppercase text-[#9A7412]">
                Public Reporting Standard
              </p>
              <h2 className="mt-2 font-serif text-2xl sm:text-3xl font-semibold text-[#0B192C]">
                Cohort Reports &amp; Participant Reflections Pending Publication
              </h2>
              <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl mx-auto">
                EM Mentorship publishes verified outcome summaries, participant
                testimonials, and institutional partnerships only after formal review
                and consent. Public cohort figures will appear in this archive once
                ratified by our Nairobi secretariat.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0B192C] hover:bg-[#132844] rounded-md transition-colors min-h-[44px]"
                >
                  <span>Request Organizational Briefing</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('pillars')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#0B192C] border border-[#E1E5EC] hover:border-[#C59B27] rounded-md transition-colors min-h-[44px]"
                >
                  <span>Review Our Seven Pillars</span>
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};

import React from 'react';
import { ArrowRight } from 'lucide-react';
import {
  ESTABLISHED_IMPACT_FACTS,
  LONG_TERM_COMMITMENTS,
  ORGANIZATION,
} from '../data/organization';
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
        kicker="Established Reach & Long-Term Commitment"
        title="Our Impact"
        subtitle="EM Mentorship shares only verified facts about our current reach in Nairobi, Kenya, alongside our long-term commitment to serving young people aged 13–23."
        onNavigate={onNavigate}
        siblingLinks={[
          { id: 'about', label: 'About Us' },
          { id: 'approach', label: 'Our Approach' },
          { id: 'impact', label: 'Our Impact' },
        ]}
      />

      {/* Established Facts */}
      <section className="bg-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl mb-10">
              <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#9A7412] mb-2">
                Established Organizational Reach
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0B192C]">
                Current Footprint in Nairobi
              </h2>
              <p className="mt-3 text-base text-slate-600 leading-relaxed">
                Grounded in direct mentorship relationships led by{' '}
                {ORGANIZATION.founderName} ({ORGANIZATION.founderAlias}).
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {ESTABLISHED_IMPACT_FACTS.map((fact) => (
                <article
                  key={fact.label}
                  className="border border-[#E1E5EC] rounded-md p-7 bg-[#F5F6F8]"
                >
                  <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#9A7412]">
                    {fact.label}
                  </p>
                  <p className="mt-2 font-serif text-2xl sm:text-3xl font-semibold text-[#0B192C] tabular-nums">
                    {fact.value}
                  </p>
                  <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                    {fact.context}
                  </p>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Long-Term Commitments */}
      <section className="bg-[#F5F6F8] py-16 lg:py-20 border-y border-[#E1E5EC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl mb-10">
              <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#9A7412] mb-2">
                Long-Term Commitment
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0B192C]">
                Building Lasting Mentorship Capacity
              </h2>
              <p className="mt-3 text-base text-slate-600 leading-relaxed">
                As EM Mentorship grows, our focus remains on four steady commitments to
                the young people and families we serve.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {LONG_TERM_COMMITMENTS.map((item) => (
                <article
                  key={item.index}
                  className="bg-white border border-[#E1E5EC] rounded-md p-6 sm:p-7"
                >
                  <p className="font-mono text-xs font-medium text-[#9A7412] tabular-nums">
                    {item.index}
                  </p>
                  <h3 className="mt-2 font-serif text-2xl font-semibold text-[#0B192C]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                    {item.detail}
                  </p>
                </article>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('join')}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#0B192C] hover:bg-[#132844] rounded-md transition-colors min-h-[44px]"
              >
                <span>Join EM Mentorship</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#0B192C] bg-white border border-[#E1E5EC] hover:border-[#C59B27] rounded-md transition-colors min-h-[44px]"
              >
                <span>Contact {ORGANIZATION.founderName}</span>
              </button>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};

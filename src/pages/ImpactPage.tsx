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
        kicker="A Developing Initiative"
        title="Our Impact and Direction"
        subtitle="A transparent look at the initiative’s current stage, intended audience and location, alongside the direction it hopes to grow towards."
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
                Our Current Stage
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0B192C]">
                A small initiative taking shape
              </h2>
              <p className="mt-3 text-base text-slate-600 leading-relaxed">
                Current activity is at an early stage: periodic in-person mentorship meetings, advice videos and inspirational quotes shared in the WhatsApp group, and mentorship videos shared by the founder on TikTok.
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

      {/* Participant Stories and Consent */}
      <section className="bg-white py-16 lg:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="border border-[#E1E5EC] bg-[#F5F6F8] p-7 sm:p-10 lg:p-12">
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#9A7412]">Stories and Reflections</p>
              <h2 className="mt-3 max-w-2xl font-serif text-3xl sm:text-4xl font-semibold text-[#0B192C]">Making room for authentic voices.</h2>
              <p className="mt-5 max-w-3xl text-base leading-relaxed text-slate-600">
                We want this space to share genuine reflections from young people and families who have been part of EM Mentorship. Stories and testimonials will only be published after they have been reviewed and permission has been given by the people featured. For anyone under 18, appropriate parent or guardian consent will also be required.
              </p>
              <p className="mt-4 max-w-3xl text-sm leading-relaxed text-slate-500">
                No participant quotation or personal story is presented here until it has been supplied and approved. This helps us protect young people’s privacy while making room for authentic voices.
              </p>
              <button type="button" onClick={() => onNavigate('contact')} className="mt-7 inline-flex min-h-11 items-center gap-2 bg-[#0B192C] px-5 text-xs font-bold uppercase tracking-[0.12em] text-white transition hover:bg-[#132844]">
                Share a story or enquire
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </Reveal>
        </div>
      </section>
    </div>

  );
};

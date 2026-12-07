import React from 'react';
import { ArrowRight } from 'lucide-react';
import { IMAGES, ORGANIZATION } from '../data/organization';
import { PageId } from '../types/navigation';
import { PageHeader } from '../components/PageHeader';
import { ResilientImage } from '../components/ResilientImage';
import { Reveal } from '../components/Reveal';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
}

const CORE_VALUES = [
  {
    index: '01',
    title: 'Purposeful Direction',
    description:
      'Helping young people discern meaning, personal values, and intentional goals early in life.',
  },
  {
    index: '02',
    title: 'Ethical Character',
    description:
      'Upholding honesty, personal accountability, humility, and moral courage in every context.',
  },
  {
    index: '03',
    title: 'Disciplined Learning',
    description:
      'Living out "Learn Today, Lead Tomorrow" through curiosity, study discipline, and humility to be taught.',
  },
  {
    index: '04',
    title: 'Safeguarded Community',
    description:
      'Maintaining respectful, safe, and constructive spaces for teenagers and young adults aged 13–23.',
  },
];

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <div>
      <PageHeader
        currentPage="about"
        kicker="Institutional Overview"
        title="About EM Mentorship"
        subtitle="Nurturing Purpose. Building Character. Shaping the Future — serving teenagers and young adults aged 13–23 in Nairobi, Kenya."
        onNavigate={onNavigate}
        siblingLinks={[
          { id: 'about', label: 'About Us' },
          { id: 'approach', label: 'Our Approach' },
          { id: 'impact', label: 'Our Impact' },
        ]}
      />

      {/* Editorial Narrative */}
      <section className="bg-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              <div className="lg:col-span-7 space-y-6">
                <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#9A7412]">
                  Mandate &amp; Identity
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0B192C] leading-[1.15]">
                  Investing in character and clarity during the formative years of youth.
                </h2>

                <div className="space-y-5 text-base text-slate-700 leading-relaxed max-w-prose">
                  <p className="first-letter:font-serif first-letter:text-5xl first-letter:font-semibold first-letter:text-[#0B192C] first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-none">
                    EM Mentorship is a youth mentorship organization based in Nairobi,
                    Kenya, dedicated to accompanying teenagers and young adults aged 13
                    to 23 as they navigate identity, education, character formation, and
                    early leadership responsibilities.
                  </p>
                  <p>
                    Young people in Nairobi and across the region grow up amid rapid
                    social, academic, and technological shifts. While ambition is
                    abundant, structured and principled mentorship is often scarce. EM
                    Mentorship exists to bridge that gap through intentional guidance
                    rooted in trust, accountability, and practical readiness.
                  </p>
                  <p>
                    Our motto—<strong>Learn Today, Lead Tomorrow</strong>—reflects a
                    deliberate conviction: enduring leadership does not begin when a
                    title is conferred; it begins in the daily habits of listening,
                    discipline, integrity, and service practiced today.
                  </p>
                </div>
              </div>

              <div className="lg:col-span-5 space-y-6">
                <div className="aspect-[4/3] rounded-md overflow-hidden border border-[#E1E5EC] bg-[#F5F6F8]">
                  <ResilientImage
                    src={IMAGES.about}
                    alt="Kenyan mentor engaging two young students in discussion in Nairobi"
                    fallbackTitle="EM Mentorship"
                    className="w-full h-full object-cover"
                  />
                </div>

                <dl className="border border-[#E1E5EC] rounded-md divide-y divide-[#E1E5EC] bg-[#F5F6F8]">
                  <div className="px-5 py-3.5 flex items-center justify-between gap-4 text-sm">
                    <dt className="text-slate-500">Organization</dt>
                    <dd className="font-semibold text-[#0B192C]">{ORGANIZATION.name}</dd>
                  </div>
                  <div className="px-5 py-3.5 flex items-center justify-between gap-4 text-sm">
                    <dt className="text-slate-500">Location</dt>
                    <dd className="font-semibold text-[#0B192C]">{ORGANIZATION.location}</dd>
                  </div>
                  <div className="px-5 py-3.5 flex items-center justify-between gap-4 text-sm">
                    <dt className="text-slate-500">Age Focus</dt>
                    <dd className="font-semibold text-[#0B192C] tabular-nums">
                      13–23 Years
                    </dd>
                  </div>
                  <div className="px-5 py-3.5 flex items-center justify-between gap-4 text-sm">
                    <dt className="text-slate-500">Motto</dt>
                    <dd className="font-serif italic font-semibold text-[#0B192C]">
                      {ORGANIZATION.motto}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Core Principles */}
      <section className="bg-[#F5F6F8] py-16 lg:py-20 border-y border-[#E1E5EC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl mb-10">
              <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#9A7412] mb-2">
                Foundational Ethos
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0B192C]">
                Standards That Anchor Our Work
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {CORE_VALUES.map((val) => (
                <div
                  key={val.index}
                  className="bg-white border border-[#E1E5EC] rounded-md p-6 sm:p-7"
                >
                  <p className="font-mono text-xs font-medium text-[#9A7412] tabular-nums">
                    {val.index}
                  </p>
                  <h3 className="mt-2 font-serif text-2xl font-semibold text-[#0B192C]">
                    {val.title}
                  </h3>
                  <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                    {val.description}
                  </p>
                </div>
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
              EM Mentorship &middot; {ORGANIZATION.location}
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

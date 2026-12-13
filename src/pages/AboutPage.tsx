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
                <div className="aspect-[3/4] max-w-sm mx-auto lg:max-w-none rounded-md overflow-hidden border border-[#E1E5EC] bg-[#F5F6F8]">
                  <ResilientImage
                    src={IMAGES.mentorSeated}
                    alt="Elick Mungai Mongare (Minister Eric), founder of EM Mentorship in Nairobi"
                    fallbackTitle="EM Mentorship"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <p className="text-xs text-slate-500 font-serif italic">
                  {ORGANIZATION.founderName} ({ORGANIZATION.founderAlias}) — Founder &amp; Lead Mentor at EM Mentorship.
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

      {/* Founder Profile */}
      <section className="bg-[#07111F] text-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
              <div className="lg:col-span-4">
                <div className="relative mx-auto max-w-[300px] overflow-hidden border border-[#D4AF37]/50 bg-[#10243D]">
                  <div className="aspect-[3/4] w-full overflow-hidden">
                    <ResilientImage
                      src={IMAGES.founderPortrait}
                      alt="Portrait of Elick Mungai Mongare (Minister Eric), Founder of EM Mentorship"
                      fallbackTitle={ORGANIZATION.founderName}
                      sizes="(max-width: 1024px) 300px, 28vw"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <div className="border-t border-[#D4AF37]/30 bg-[#0B192C]/95 px-4 py-3 text-center">
                    <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#E7CA74]">Founder · EM Mentorship</span>
                  </div>
                </div>
              </div>
              <div className="lg:col-span-8">
                <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#E7CA74]">Meet the Founder</p>
                <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight">{ORGANIZATION.founderName}</h2>
                <p className="mt-2 text-sm font-semibold uppercase tracking-[0.14em] text-[#E7CA74]">{ORGANIZATION.founderAlias}</p>
                <p className="mt-6 max-w-3xl text-base sm:text-lg leading-relaxed text-white/75">
                  As the founder of EM Mentorship, {ORGANIZATION.founderName} leads an initiative committed to nurturing purpose, building character, and helping young people prepare for meaningful and responsible lives. The work brings together biblical teaching, practical life skills, personal guidance, and leadership development for young people aged 13–23.
                </p>
                <p className="mt-4 max-w-3xl text-sm leading-relaxed text-white/60">
                  The founder’s work is reflected in the organisation’s vision and its Seven Pillars: a framework for supporting the spiritual, academic, moral, emotional, social, career, and guidance needs of young people.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a href={ORGANIZATION.whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center justify-center bg-[#D4AF37] px-5 text-xs font-bold uppercase tracking-[0.12em] text-[#07111F] transition hover:bg-[#E7CA74]">Connect with the Founder</a>
                  <a href={ORGANIZATION.emailHref} className="inline-flex min-h-11 items-center justify-center border border-white/25 px-5 text-xs font-bold uppercase tracking-[0.12em] text-white transition hover:border-[#D4AF37] hover:text-[#E7CA74]">Send an Email</a>
                </div>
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

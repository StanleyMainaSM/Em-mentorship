import React, { useState } from 'react';
import { ArrowRight, Compass, ShieldCheck, Users, Target } from 'lucide-react';
import {
  COHORT_PROGRAMMES,
  IMAGES,
  ORGANIZATION,
  SEVEN_PILLARS,
} from '../data/organization';
import { PageId } from '../types/navigation';
import { ResilientImage } from '../components/ResilientImage';
import { Reveal } from '../components/Reveal';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const [activePillarIndex, setActivePillarIndex] = useState(0);
  const activePillar = SEVEN_PILLARS[activePillarIndex];

  return (
    <div>
      {/* 1. Institutional Hero */}
      <section className="bg-[#0B192C] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#E7CA74] mb-4">
                <span>{ORGANIZATION.location}</span>
                <span className="mx-2 text-slate-400" aria-hidden="true">
                  &middot;
                </span>
                <span>{ORGANIZATION.ageRange}</span>
              </p>

              <h1 className="font-serif text-[clamp(2.35rem,4.2vw,3.85rem)] font-semibold leading-[1.08] tracking-tight text-white">
                {ORGANIZATION.tagline}
              </h1>

              <p className="mt-6 text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl">
                EM Mentorship walks alongside teenagers and young adults aged 13–23 in
                Nairobi, Kenya, cultivating ethical character, clarity of purpose, and
                practical readiness for leadership.
              </p>

              <p className="mt-4 font-serif italic text-xl text-[#E7CA74]">
                &ldquo;{ORGANIZATION.motto}&rdquo;
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('join')}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#0B192C] bg-[#D4AF37] hover:bg-[#E7CA74] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[44px]"
                >
                  <span>Join EM Mentorship</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('pillars')}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-white border border-white/25 hover:border-[#E7CA74] hover:text-[#E7CA74] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[44px]"
                >
                  <span>Explore Seven Pillars</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative h-72 sm:h-96 lg:h-full min-h-[340px] rounded-md overflow-hidden border border-white/15 bg-[#132844]">
                <ResilientImage
                  src={IMAGES.hero}
                  alt="Kenyan teenagers and young adults engaged in a structured mentorship dialogue in Nairobi"
                  fallbackTitle="EM Mentorship — Nairobi"
                  className="w-full h-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#07111F]/70 via-transparent to-transparent"
                />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-slate-200">
                  <span>Nairobi Youth Mentorship</span>
                  <span className="text-[#E7CA74] font-medium">Ages 13–23</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Institutional Identity Strip (4-column full width) */}
      <section
        aria-label="Organizational Highlights"
        className="bg-[#F5F6F8] border-b border-[#E1E5EC]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            <div className="flex items-start gap-3.5">
              <Users className="w-5 h-5 text-[#9A7412] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-xs font-medium tracking-[0.12em] uppercase text-slate-500">
                  Target Audience
                </p>
                <p className="mt-1 text-sm font-semibold text-[#0B192C] tabular-nums">
                  Youth Aged 13–23
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <Compass className="w-5 h-5 text-[#9A7412] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-xs font-medium tracking-[0.12em] uppercase text-slate-500">
                  Framework
                </p>
                <p className="mt-1 text-sm font-semibold text-[#0B192C]">
                  Seven Core Pillars
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <Target className="w-5 h-5 text-[#9A7412] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-xs font-medium tracking-[0.12em] uppercase text-slate-500">
                  Guiding Motto
                </p>
                <p className="mt-1 text-sm font-semibold text-[#0B192C]">
                  Learn Today, Lead Tomorrow
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <ShieldCheck className="w-5 h-5 text-[#9A7412] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-xs font-medium tracking-[0.12em] uppercase text-slate-500">
                  Base of Operations
                </p>
                <p className="mt-1 text-sm font-semibold text-[#0B192C]">
                  Nairobi, Kenya
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. About & Purpose Narrative */}
      <section className="bg-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <div className="lg:col-span-5">
                <div className="aspect-[4/3] rounded-md overflow-hidden border border-[#E1E5EC] bg-[#F5F6F8]">
                  <ResilientImage
                    src={IMAGES.about}
                    alt="A Kenyan mentor speaking with two young students over study notebooks in Nairobi"
                    fallbackTitle="Mentorship in Practice"
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="mt-2.5 text-xs text-slate-500 font-serif italic">
                  Fig. 01 — Structured guidance supporting academic discipline and personal clarity.
                </p>
              </div>

              <div className="lg:col-span-7">
                <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#9A7412] mb-3">
                  Who We Are
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0B192C] leading-[1.15]">
                  Principled mentorship for the decisive decade between adolescence and adulthood.
                </h2>
                <p className="mt-5 text-base text-slate-600 leading-relaxed max-w-2xl">
                  The years between 13 and 23 shape habits, convictions, and life
                  direction. Based in Nairobi, Kenya, EM Mentorship provides an
                  intentional environment where young people are listened to, challenged
                  constructively, and equipped to grow in purpose and integrity.
                </p>
                <p className="mt-4 text-base text-slate-600 leading-relaxed max-w-2xl">
                  Rather than leaving character formation to chance, our programmes unite
                  structured mentorship, practical life competencies, and community
                  responsibility under one enduring standard: Learn Today, Lead Tomorrow.
                </p>

                <div className="mt-8 pt-6 border-t border-[#E1E5EC] flex flex-wrap items-center gap-6">
                  <button
                    type="button"
                    onClick={() => onNavigate('about')}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B192C] hover:text-[#9A7412] transition-colors whitespace-nowrap"
                  >
                    <span>Read About EM Mentorship</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('approach')}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-[#0B192C] transition-colors whitespace-nowrap"
                  >
                    <span>Explore Our Approach</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. Interactive Seven Pillars Preview */}
      <section className="bg-[#F5F6F8] py-16 lg:py-24 border-y border-[#E1E5EC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div className="max-w-2xl">
                <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#9A7412] mb-2">
                  Developmental Architecture
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0B192C]">
                  Our Seven Pillars
                </h2>
                <p className="mt-3 text-base text-slate-600 leading-relaxed">
                  Seven interconnected areas of formation guiding every cohort session,
                  workshop, and mentorship check-in.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('pillars')}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#0B192C] bg-white border border-[#E1E5EC] hover:border-[#C59B27] rounded-md transition-colors whitespace-nowrap shrink-0 self-start md:self-auto min-h-[44px]"
              >
                <span>View Full Framework</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              <div className="lg:col-span-5 flex flex-col divide-y divide-[#E1E5EC] bg-white border border-[#E1E5EC] rounded-md overflow-hidden">
                {SEVEN_PILLARS.map((pillar, idx) => {
                  const selected = idx === activePillarIndex;
                  return (
                    <button
                      key={pillar.id}
                      type="button"
                      onClick={() => setActivePillarIndex(idx)}
                      className={`text-left px-5 py-3.5 flex items-center justify-between gap-4 transition-colors min-h-[48px] ${
                        selected
                          ? 'bg-[#0B192C] text-white'
                          : 'bg-white text-[#0B192C] hover:bg-[#F5F6F8]'
                      }`}
                    >
                      <span className="flex items-center gap-3.5 min-w-0">
                        <span
                          className={`font-mono text-xs tabular-nums shrink-0 ${
                            selected ? 'text-[#E7CA74]' : 'text-[#9A7412]'
                          }`}
                        >
                          {pillar.index}
                        </span>
                        <span className="text-sm font-semibold truncate">
                          {pillar.title}
                        </span>
                      </span>
                      <span
                        className={`text-xs shrink-0 ${
                          selected ? 'text-slate-300' : 'text-slate-500'
                        }`}
                      >
                        {pillar.theme}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="lg:col-span-7 bg-white border border-[#E1E5EC] rounded-md p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 text-xs text-slate-500">
                    <span className="font-mono font-medium text-[#9A7412] tabular-nums">
                      Pillar {activePillar.index}
                    </span>
                    <span aria-hidden="true">&middot;</span>
                    <span>{activePillar.theme}</span>
                    <span aria-hidden="true">&middot;</span>
                    <span>{activePillar.ageRelevance}</span>
                  </div>

                  <h3 className="mt-3 font-serif text-2xl sm:text-3xl font-semibold text-[#0B192C]">
                    {activePillar.title}
                  </h3>

                  <p className="mt-4 text-base text-slate-600 leading-relaxed">
                    {activePillar.summary}
                  </p>

                  <div className="mt-6 pt-6 border-t border-[#E1E5EC]">
                    <p className="text-xs font-medium tracking-[0.12em] uppercase text-slate-500 mb-3">
                      Key Mentorship Focus
                    </p>
                    <ul className="space-y-2.5">
                      {activePillar.focusAreas.map((item) => (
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
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-[#E1E5EC] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="font-serif italic text-base text-slate-700">
                    &ldquo;{activePillar.guidingQuestion}&rdquo;
                  </p>
                  <button
                    type="button"
                    onClick={() => onNavigate('pillars')}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#9A7412] hover:text-[#0B192C] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Inspect Pillar Details</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. Programmes by Age Cohort */}
      <section className="bg-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div className="max-w-2xl">
                <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#9A7412] mb-2">
                  Structured Pathways
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0B192C]">
                  Programmes Tailored by Stage
                </h2>
                <p className="mt-3 text-base text-slate-600 leading-relaxed">
                  Mentorship content and dialogue adapt thoughtfully across three age
                  bands from 13 to 23 years.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('programmes')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B192C] hover:text-[#9A7412] transition-colors whitespace-nowrap shrink-0"
              >
                <span>All Programmes &amp; Activities</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {COHORT_PROGRAMMES.map((cohort) => (
                <article
                  key={cohort.code}
                  className="border border-[#E1E5EC] rounded-md p-6 sm:p-7 bg-white flex flex-col justify-between hover:border-[#C59B27] transition-colors"
                >
                  <div>
                    <div className="text-xs text-slate-500 flex items-center gap-2">
                      <span className="font-mono font-medium text-[#9A7412]">
                        {cohort.code}
                      </span>
                      <span aria-hidden="true">&middot;</span>
                      <span className="tabular-nums">{cohort.ageGroup}</span>
                    </div>
                    <h3 className="mt-2.5 font-serif text-2xl font-semibold text-[#0B192C]">
                      {cohort.name}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-slate-500">
                      {cohort.stageLabel}
                    </p>
                    <p className="mt-4 text-sm text-slate-600 leading-relaxed">
                      {cohort.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-5 border-t border-[#E1E5EC]">
                    <button
                      type="button"
                      onClick={() => onNavigate('programmes')}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B192C] hover:text-[#9A7412] transition-colors"
                    >
                      <span>View Cohort Curriculum</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 6. Quick Access to Transparency, Events, Gallery & CTA */}
      <section className="bg-[#0B192C] text-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#E7CA74] mb-3">
                Get Involved in Nairobi
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-white leading-[1.15]">
                Step into a community committed to purposeful youth growth.
              </h2>
              <p className="mt-4 text-base text-slate-300 leading-relaxed max-w-2xl">
                Whether you are a teenager or young adult (13–23), a parent seeking a
                trustworthy mentorship space, or an ethical leader ready to volunteer as
                a mentor, we welcome your inquiry.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('join')}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#0B192C] bg-[#D4AF37] hover:bg-[#E7CA74] rounded-md transition-colors whitespace-nowrap min-h-[44px]"
                >
                  <span>Apply or Volunteer</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-white border border-white/25 hover:border-[#E7CA74] hover:text-[#E7CA74] rounded-md transition-colors whitespace-nowrap min-h-[44px]"
                >
                  <span>Contact Secretariat</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
              <button
                type="button"
                onClick={() => onNavigate('impact')}
                className="text-left p-5 rounded-md bg-[#132844] border border-white/15 hover:border-[#D4AF37] transition-colors flex items-center justify-between gap-4"
              >
                <div>
                  <p className="text-xs uppercase tracking-[0.12em] text-[#E7CA74]">
                    Accountability
                  </p>
                  <p className="mt-1 font-serif text-xl font-semibold text-white">
                    Our Impact &amp; Evaluation
                  </p>
                </div>
                <ArrowRight className="w-4 h-4 text-[#E7CA74] shrink-0" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('events')}
                className="text-left p-5 rounded-md bg-[#132844] border border-white/15 hover:border-[#D4AF37] transition-colors flex items-center justify-between gap-4"
              >
                <div>
                  <p className="text-xs uppercase tracking-[0.12em] text-[#E7CA74]">
                    Schedules &amp; Notices
                  </p>
                  <p className="mt-1 font-serif text-xl font-semibold text-white">
                    Events &amp; Announcements
                  </p>
                </div>
                <ArrowRight className="w-4 h-4 text-[#E7CA74] shrink-0" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('gallery')}
                className="text-left p-5 rounded-md bg-[#132844] border border-white/15 hover:border-[#D4AF37] transition-colors flex items-center justify-between gap-4 sm:col-span-2 lg:col-span-1"
              >
                <div>
                  <p className="text-xs uppercase tracking-[0.12em] text-[#E7CA74]">
                    Visual Perspectives
                  </p>
                  <p className="mt-1 font-serif text-xl font-semibold text-white">
                    Explore the Gallery
                  </p>
                </div>
                <ArrowRight className="w-4 h-4 text-[#E7CA74] shrink-0" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

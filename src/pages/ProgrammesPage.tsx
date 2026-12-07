import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  OFFICIAL_PROGRAMMES,
  PROPOSED_PROGRAMME_ENHANCEMENTS,
} from '../data/organization';
import { PageId } from '../types/navigation';
import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../components/Reveal';

interface ProgrammesPageProps {
  onNavigate: (page: PageId) => void;
}

export const ProgrammesPage: React.FC<ProgrammesPageProps> = ({ onNavigate }) => {
  const [selectedId, setSelectedId] = useState(OFFICIAL_PROGRAMMES[0].id);
  const selectedProgramme =
    OFFICIAL_PROGRAMMES.find((p) => p.id === selectedId) || OFFICIAL_PROGRAMMES[0];

  return (
    <div>
      <PageHeader
        currentPage="programmes"
        kicker="Current Activities & Wider Framework"
        title="Programmes and Activities"
        subtitle="See what EM Mentorship currently does, the wider areas that guide its purpose, and ideas it may develop over time."
        onNavigate={onNavigate}
      />

      <section className="bg-[#F7F4ED] py-14 border-y border-[#E9E1D2]"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><Reveal><p className="eyebrow text-[#9A7412]">Taking place now</p><h2 className="mt-3 font-serif text-3xl font-semibold text-[#0B192C] sm:text-4xl">Current activities</h2><p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600">EM Mentorship is a young, developing initiative. These are the activities currently confirmed.</p><div className="mt-8 grid gap-4 md:grid-cols-3"><article className="border border-[#E5DDCE] bg-white p-6"><h3 className="font-serif text-xl font-semibold">Periodic in-person meetings</h3><p className="mt-3 text-sm leading-7 text-slate-600">Meetings are arranged from time to time. Dates are announced by the mentor in the WhatsApp group when planned.</p></article><article className="border border-[#E5DDCE] bg-white p-6"><h3 className="font-serif text-xl font-semibold">WhatsApp group encouragement</h3><p className="mt-3 text-sm leading-7 text-slate-600">Mentorship advice videos and inspirational quotes are shared with group members.</p></article><article className="border border-[#E5DDCE] bg-white p-6"><h3 className="font-serif text-xl font-semibold">TikTok advice videos</h3><p className="mt-3 text-sm leading-7 text-slate-600">The founder/mentor also shares mentorship and advice videos on TikTok.</p></article></div></Reveal></div></section>
      {/* Wider programme framework — not ten active services */}
      <section className="bg-white py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl mb-10">
              <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#9A7412] mb-2">
                Wider Programme Framework
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0B192C]">
                Ten Areas in Our Wider Framework
              </h2>
              <p className="mt-3 text-base text-slate-600 leading-relaxed">
                These areas describe the initiative’s wider direction. They are not ten separately running programmes. Current activities are listed first.
                spiritually, academically, emotionally, and practically.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {OFFICIAL_PROGRAMMES.map((prog) => {
                  const isActive = prog.id === selectedProgramme.id;
                  return (
                    <button
                      key={prog.id}
                      type="button"
                      onClick={() => setSelectedId(prog.id)}
                      className={`text-left p-4 rounded-md border transition-colors ${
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
                        {prog.index}
                      </p>
                      <p className="mt-1 font-serif text-lg font-semibold leading-snug">
                        {prog.title}
                      </p>
                    </button>
                  );
                })}
              </div>

              <div className="lg:col-span-6 border border-[#E1E5EC] rounded-md p-6 sm:p-8 lg:p-10 bg-white lg:sticky lg:top-24">
                <div className="text-xs text-slate-500 flex items-center gap-2">
                  <span className="font-mono font-semibold text-[#9A7412] tabular-nums">
                    Programme {selectedProgramme.index}
                  </span>
                  <span aria-hidden="true">&middot;</span>
                  <span>{selectedProgramme.pillarConnection}</span>
                </div>

                <h3 className="mt-3 font-serif text-3xl font-semibold text-[#0B192C]">
                  {selectedProgramme.title}
                </h3>

                <p className="mt-4 text-base text-slate-700 leading-relaxed">
                  {selectedProgramme.description}
                </p>

                <div className="mt-7 pt-6 border-t border-[#E1E5EC] flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onNavigate('join')}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0B192C] hover:bg-[#132844] rounded-md transition-colors min-h-[44px]"
                  >
                    <span>Inquire or Join</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('approach')}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#9A7412] hover:text-[#0B192C] transition-colors min-h-[44px]"
                  >
                    <span>See Our Mentorship Approach</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Clearly Labelled Proposed Future Capabilities */}
      <section className="bg-[#F5F6F8] py-16 lg:py-20 border-y border-[#E1E5EC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl mb-10">
              <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#9A7412] mb-2">
                Proposed Future Development
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0B192C]">
                Proposed Programme Enhancements
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                The items below are proposed future capabilities under long-term
                development—not currently active operational cohorts or schedules.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {PROPOSED_PROGRAMME_ENHANCEMENTS.map((item) => (
                <article
                  key={item.index}
                  className="bg-white border border-[#E1E5EC] rounded-md p-6 sm:p-7"
                >
                  <div className="text-xs text-slate-500 flex items-center gap-2">
                    <span className="font-mono font-medium text-[#9A7412] tabular-nums">
                      {item.index}
                    </span>
                    <span aria-hidden="true">&middot;</span>
                    <span>{item.status}</span>
                  </div>
                  <h3 className="mt-2 font-serif text-xl font-semibold text-[#0B192C]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                    {item.description}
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

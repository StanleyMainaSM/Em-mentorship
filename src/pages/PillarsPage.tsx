import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { SEVEN_PILLARS, PillarItem } from '../data/organization';
import { PageId } from '../types/navigation';
import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../components/Reveal';

interface PillarsPageProps {
  onNavigate: (page: PageId) => void;
}

type ThemeFilter = 'All' | 'Purpose' | 'Character' | 'Future';

const FILTERS: ThemeFilter[] = ['All', 'Purpose', 'Character', 'Future'];

export const PillarsPage: React.FC<PillarsPageProps> = ({ onNavigate }) => {
  const [filter, setFilter] = useState<ThemeFilter>('All');
  const [selectedId, setSelectedId] = useState<string>(SEVEN_PILLARS[0].id);

  const visiblePillars =
    filter === 'All'
      ? SEVEN_PILLARS
      : SEVEN_PILLARS.filter((p) => p.theme === filter);

  const activePillar: PillarItem =
    visiblePillars.find((p) => p.id === selectedId) || visiblePillars[0];

  return (
    <div>
      <PageHeader
        currentPage="pillars"
        kicker="Developmental Framework"
        title="Our Seven Pillars"
        subtitle="Seven structured pillars translating EM Mentorship’s mission—Nurturing Purpose, Building Character, Shaping the Future—into practical youth formation for ages 13–23."
        onNavigate={onNavigate}
      />

      <section className="bg-white py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            {/* Interactive Filter Tabs */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 border-b border-[#E1E5EC]">
              <div>
                <p className="text-sm font-semibold text-[#0B192C]">
                  Filter by Formation Dimension
                </p>
                <p className="text-xs text-slate-500 mt-0.5">
                  Showing <span className="tabular-nums font-medium">{visiblePillars.length}</span> of{' '}
                  <span className="tabular-nums">7</span> pillars
                </p>
              </div>

              <div
                role="tablist"
                aria-label="Filter pillars by theme"
                className="inline-flex items-center gap-1 p-1 bg-[#F5F6F8] border border-[#E1E5EC] rounded-md self-start sm:self-auto"
              >
                {FILTERS.map((item) => {
                  const isActive = filter === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => {
                        setFilter(item);
                        const nextList =
                          item === 'All'
                            ? SEVEN_PILLARS
                            : SEVEN_PILLARS.filter((p) => p.theme === item);
                        if (nextList.length > 0 && !nextList.some((p) => p.id === selectedId)) {
                          setSelectedId(nextList[0].id);
                        }
                      }}
                      className={`px-3.5 py-2 text-xs font-semibold rounded transition-colors whitespace-nowrap min-h-[36px] ${
                        isActive
                          ? 'bg-[#0B192C] text-white'
                          : 'text-slate-600 hover:text-[#0B192C]'
                      }`}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Interactive Master-Detail View */}
            <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5 space-y-3">
                {visiblePillars.map((pillar) => {
                  const isSelected = pillar.id === activePillar.id;
                  return (
                    <button
                      key={pillar.id}
                      type="button"
                      onClick={() => setSelectedId(pillar.id)}
                      className={`w-full text-left p-5 rounded-md border transition-colors ${
                        isSelected
                          ? 'bg-[#0B192C] text-white border-[#0B192C]'
                          : 'bg-white text-[#0B192C] border-[#E1E5EC] hover:border-[#C59B27]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-3 text-xs mb-1.5">
                        <span
                          className={`font-mono tabular-nums font-medium ${
                            isSelected ? 'text-[#E7CA74]' : 'text-[#9A7412]'
                          }`}
                        >
                          Pillar {pillar.index}
                        </span>
                        <span className={isSelected ? 'text-slate-300' : 'text-slate-500'}>
                          {pillar.theme}
                        </span>
                      </div>
                      <h2 className="font-serif text-xl font-semibold leading-snug">
                        {pillar.title}
                      </h2>
                    </button>
                  );
                })}
              </div>

              <div className="lg:col-span-7 bg-[#F5F6F8] border border-[#E1E5EC] rounded-md p-6 sm:p-8 lg:p-10 lg:sticky lg:top-24">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
                  <span className="font-mono font-semibold text-[#9A7412] tabular-nums">
                    Pillar {activePillar.index}
                  </span>
                  <span aria-hidden="true">&middot;</span>
                  <span>{activePillar.theme} Dimension</span>
                  <span aria-hidden="true">&middot;</span>
                  <span>{activePillar.ageRelevance}</span>
                </div>

                <h3 className="mt-3 font-serif text-3xl sm:text-4xl font-semibold text-[#0B192C]">
                  {activePillar.title}
                </h3>

                <p className="mt-4 text-base text-slate-700 leading-relaxed">
                  {activePillar.summary}
                </p>

                <div className="mt-7 pt-6 border-t border-[#E1E5EC]">
                  <h4 className="text-xs font-semibold tracking-[0.14em] uppercase text-slate-500 mb-3">
                    Core Focus Areas
                  </h4>
                  <ul className="space-y-3">
                    {activePillar.focusAreas.map((area) => (
                      <li
                        key={area}
                        className="bg-white border border-[#E1E5EC] rounded-md px-4 py-3 text-sm text-[#0B192C]"
                      >
                        {area}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 pt-6 border-t border-[#E1E5EC]">
                  <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#9A7412] mb-2">
                    Mentee Reflection Prompt
                  </p>
                  <p className="font-serif italic text-xl text-[#0B192C]">
                    &ldquo;{activePillar.guidingQuestion}&rdquo;
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onNavigate('programmes')}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0B192C] hover:bg-[#132844] rounded-md transition-colors min-h-[44px]"
                  >
                    <span>See How Pillars Shape Programmes</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('join')}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#9A7412] hover:text-[#0B192C] transition-colors min-h-[44px]"
                  >
                    <span>Apply as Mentee or Mentor</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};

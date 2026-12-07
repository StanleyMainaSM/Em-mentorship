import React from 'react';
import { ChevronRight } from 'lucide-react';
import { PageId, ROUTES } from '../types/navigation';

interface SubNavLink {
  id: PageId;
  label: string;
}

interface PageHeaderProps {
  currentPage: PageId;
  kicker: string;
  title: string;
  subtitle: string;
  onNavigate: (page: PageId) => void;
  siblingLinks?: SubNavLink[];
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  currentPage,
  kicker,
  title,
  subtitle,
  onNavigate,
  siblingLinks,
}) => {
  return (
    <section className="bg-[#0B192C] text-white border-b border-[#1D3A60]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-12 lg:pt-16 lg:pb-14">
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex items-center gap-2 text-xs text-slate-300">
            <li>
              <button
                type="button"
                onClick={() => onNavigate('home')}
                className="hover:text-[#E7CA74] transition-colors whitespace-nowrap"
              >
                Home
              </button>
            </li>
            <li aria-hidden="true" className="text-slate-500">
              <ChevronRight className="w-3.5 h-3.5" />
            </li>
            <li className="text-[#E7CA74] font-medium whitespace-nowrap">
              {ROUTES[currentPage].label}
            </li>
          </ol>
        </nav>

        <div className="max-w-3xl">
          <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#E7CA74] mb-3">
            {kicker}
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold tracking-tight text-white leading-[1.12]">
            {title}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
            {subtitle}
          </p>
        </div>

        {siblingLinks && siblingLinks.length > 0 && (
          <div className="mt-8 pt-6 border-t border-white/15 flex flex-wrap items-center gap-2 sm:gap-6">
            {siblingLinks.map((link) => {
              const isActive = link.id === currentPage;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => onNavigate(link.id)}
                  className={`text-sm font-medium pb-1.5 border-b-2 transition-colors whitespace-nowrap shrink-0 min-h-[40px] flex items-center ${
                    isActive
                      ? 'border-[#D4AF37] text-[#E7CA74]'
                      : 'border-transparent text-slate-300 hover:text-white'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

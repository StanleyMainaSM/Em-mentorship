import React from 'react';
import { ChevronRight } from 'lucide-react';
import { PageId, ROUTES } from '../types/navigation';

interface SubNavLink { id: PageId; label: string; }
interface PageHeaderProps {
  currentPage: PageId;
  kicker: string;
  title: string;
  subtitle: string;
  onNavigate: (page: PageId) => void;
  siblingLinks?: SubNavLink[];
}

export const PageHeader: React.FC<PageHeaderProps> = ({ currentPage, kicker, title, subtitle, onNavigate, siblingLinks }) => (
  <section className="relative isolate overflow-hidden bg-[#07111F] text-white">
    <div className="absolute -right-20 -top-36 -z-10 h-[460px] w-[460px] rounded-full border border-[#D4AF37]/20" />
    <div className="absolute -right-5 -top-20 -z-10 h-[330px] w-[330px] rounded-full border border-[#D4AF37]/15" />
    <div className="mx-auto max-w-[1400px] px-5 pb-14 pt-10 sm:px-8 sm:pb-16 lg:px-16 lg:pb-20 lg:pt-14">
      <nav aria-label="Breadcrumb" className="mb-10">
        <ol className="flex items-center gap-2 text-[11px] uppercase tracking-[.12em] text-white/45">
          <li><button type="button" onClick={() => onNavigate('home')} className="transition hover:text-[#E7CA74]">Home</button></li>
          <li aria-hidden="true"><ChevronRight className="h-3 w-3" /></li>
          <li className="font-semibold text-[#E7CA74]">{ROUTES[currentPage].label}</li>
        </ol>
      </nav>
      <div className="max-w-4xl">
        <div className="flex items-center gap-4">
          <span className="gold-rule" />
          <p className="eyebrow text-[#E7CA74]">{kicker}</p>
        </div>
        <h1 className="mt-6 max-w-4xl font-serif text-5xl font-semibold leading-[.98] tracking-[-.025em] text-white sm:text-6xl lg:text-7xl">{title}</h1>
        <p className="mt-6 max-w-2xl text-base leading-8 text-white/65 sm:text-lg">{subtitle}</p>
      </div>
      {siblingLinks && siblingLinks.length > 0 && (
        <div className="mt-12 flex flex-wrap gap-x-7 gap-y-3 border-t border-white/15 pt-6">
          {siblingLinks.map((link) => {
            const active = link.id === currentPage;
            return <button key={link.id} type="button" onClick={() => onNavigate(link.id)} className={`border-b pb-2 text-xs font-bold uppercase tracking-[.12em] transition ${active ? 'border-[#D4AF37] text-[#E7CA74]' : 'border-transparent text-white/50 hover:text-white'}`}>{link.label}</button>;
          })}
        </div>
      )}
    </div>
  </section>
);

import React, { useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { PageId, ROUTES } from '../types/navigation';
import { ORGANIZATION } from '../data/organization';

interface HeaderProps {
  currentPage: PageId | null;
  onNavigate: (page: PageId) => void;
}

const PRIMARY_NAV_IDS: PageId[] = ['about', 'pillars', 'programmes', 'impact', 'events', 'gallery', 'videos', 'contact'];
const ALL_MOBILE_NAV_IDS: PageId[] = ['home', 'about', 'pillars', 'programmes', 'approach', 'impact', 'events', 'gallery', 'videos', 'contact', 'join'];

export const Header: React.FC<HeaderProps> = ({ currentPage, onNavigate }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => setMobileOpen(false), [currentPage]);
  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const go = (page: PageId) => {
    setMobileOpen(false);
    onNavigate(page);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#07111F] text-white shadow-[0_8px_30px_rgba(7,17,31,.12)]">
      <div className="mx-auto flex h-[76px] max-w-[1400px] items-center justify-between gap-6 px-5 sm:px-8 lg:px-16">
        <a href="/" onClick={(event) => { event.preventDefault(); go('home'); }} aria-label="EM Mentorship home" className="shrink-0">
          <BrandMark variant="light" size="md" />
        </a>

        <nav aria-label="Main navigation" className="hidden items-center gap-7 xl:flex">
          {PRIMARY_NAV_IDS.map((id) => {
            const route = ROUTES[id];
            const active = currentPage === id || (id === 'about' && currentPage !== null && ['approach', 'impact'].includes(currentPage));
            return (
              <a
                key={id}
                href={route.path}
                onClick={(event) => { event.preventDefault(); go(id); }}
                aria-current={currentPage === id ? 'page' : undefined}
                className={`relative py-3 text-[11px] font-bold uppercase tracking-[.13em] transition-colors hover:text-[#E7CA74] ${active ? 'text-[#E7CA74]' : 'text-white/75'}`}
              >
                {route.shortLabel}
                {active && <span className="absolute inset-x-0 bottom-0 h-px bg-[#D4AF37]" />}
              </a>
            );
          })}
        </nav>

        <div className="hidden items-center gap-5 xl:flex">
          <a href={ORGANIZATION.tiktokUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-[.12em] text-white/60 transition hover:text-[#E7CA74]">
            Follow us <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <button onClick={() => go('join')} className="inline-flex min-h-11 items-center gap-3 bg-[#D4AF37] px-5 text-[11px] font-extrabold uppercase tracking-[.12em] text-[#07111F] transition hover:bg-[#E7CA74]">
            Join the community <span aria-hidden="true">↗</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((open) => !open)}
          aria-expanded={mobileOpen}
          aria-controls="em-mobile-navigation"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          className="inline-flex h-11 w-11 items-center justify-center border border-white/20 text-white transition hover:border-[#D4AF37] hover:text-[#E7CA74] xl:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div id="em-mobile-navigation" className="fixed inset-x-0 bottom-0 top-[76px] z-50 overflow-y-auto bg-[#07111F] px-5 pb-10 pt-5 xl:hidden">
          <nav aria-label="Mobile navigation" className="mx-auto flex max-w-xl flex-col">
            {ALL_MOBILE_NAV_IDS.map((id, index) => {
              const route = ROUTES[id];
              const active = currentPage === id;
              return (
                <a key={id} href={route.path} onClick={(event) => { event.preventDefault(); go(id); }} aria-current={active ? 'page' : undefined} className={`flex min-h-14 items-center justify-between border-b border-white/10 text-lg font-serif ${active ? 'text-[#E7CA74]' : 'text-white'}`}>
                  <span><span className="mr-4 font-mono text-[10px] text-[#D4AF37]/70">{String(index + 1).padStart(2, '0')}</span>{route.label}</span>
                  {active && <span className="h-1.5 w-1.5 rounded-full bg-[#D4AF37]" />}
                </a>
              );
            })}
          </nav>
          <a href={ORGANIZATION.whatsappUrl} target="_blank" rel="noopener noreferrer" className="mx-auto mt-8 flex min-h-14 max-w-xl items-center justify-center bg-[#D4AF37] text-xs font-bold uppercase tracking-[.14em] text-[#07111F]">Connect on WhatsApp</a>
        </div>
      )}
    </header>
  );
};

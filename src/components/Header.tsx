import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { PageId, ROUTES } from '../types/navigation';

interface HeaderProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
}

const PRIMARY_NAV_IDS: PageId[] = ['about', 'pillars', 'programmes', 'events', 'gallery'];

const ALL_MOBILE_NAV_IDS: PageId[] = [
  'home',
  'about',
  'pillars',
  'programmes',
  'approach',
  'impact',
  'events',
  'gallery',
  'contact',
  'join',
];

export const Header: React.FC<HeaderProps> = ({ currentPage, onNavigate }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [currentPage]);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [mobileOpen]);

  const handleLinkClick = (page: PageId) => {
    setMobileOpen(false);
    onNavigate(page);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#E1E5EC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 lg:h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          aria-label="EM Mentorship Home"
          className="inline-flex items-center whitespace-nowrap shrink-0 focus-visible:outline-2"
        >
          <BrandMark variant="dark" size="md" />
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-700"
        >
          {PRIMARY_NAV_IDS.map((id) => {
            const route = ROUTES[id];
            const isActive =
              currentPage === id ||
              (id === 'about' && (currentPage === 'approach' || currentPage === 'impact'));
            return (
              <a
                key={id}
                href={route.path}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(id);
                }}
                aria-current={currentPage === id ? 'page' : undefined}
                className={`relative py-2 whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive
                    ? 'text-[#0B192C] font-semibold'
                    : 'text-slate-600 hover:text-[#0B192C]'
                }`}
              >
                {route.shortLabel}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-[2px] bg-[#C59B27]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={ROUTES.join.path}
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('join');
            }}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#0B192C] hover:bg-[#132844] border border-[#0B192C] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Join Us
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-md text-[#0B192C] hover:bg-[#F5F6F8] border border-[#E1E5EC] transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          className="lg:hidden bg-white border-b border-[#E1E5EC] px-4 py-4 max-h-[82vh] overflow-y-auto"
        >
          <nav aria-label="Mobile Navigation" className="grid grid-cols-1 gap-1">
            {ALL_MOBILE_NAV_IDS.map((id) => {
              const route = ROUTES[id];
              const isActive = currentPage === id;
              return (
                <a
                  key={id}
                  href={route.path}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(id);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex items-center justify-between px-3.5 py-3 rounded-md text-sm font-medium min-h-[44px] transition-colors ${
                    isActive
                      ? 'bg-[#0B192C] text-white'
                      : 'text-slate-700 hover:bg-[#F5F6F8] hover:text-[#0B192C]'
                  }`}
                >
                  <span>{route.label}</span>
                  {isActive && <span className="text-xs text-[#E7CA74]">Current</span>}
                </a>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
};

import React from 'react';
import { Mail, MapPin, Clock, ArrowUpRight } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { ORGANIZATION } from '../data/organization';
import { PageId, ROUTES } from '../types/navigation';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

const ORG_LINKS: PageId[] = ['home', 'about', 'pillars', 'programmes', 'approach'];
const COMMUNITY_LINKS: PageId[] = ['impact', 'events', 'gallery', 'contact', 'join'];

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const year = new Date().getFullYear();

  const handleNav = (e: React.MouseEvent, page: PageId) => {
    e.preventDefault();
    onNavigate(page);
  };

  return (
    <footer className="bg-[#07111F] text-slate-300 border-t border-[#1D3A60]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Identity Column */}
          <div className="lg:col-span-4 space-y-4">
            <a
              href="/"
              onClick={(e) => handleNav(e, 'home')}
              className="inline-block"
              aria-label="EM Mentorship Home"
            >
              <BrandMark variant="light" size="md" />
            </a>
            <p className="font-serif text-lg italic text-[#E7CA74] leading-snug">
              {ORGANIZATION.tagline}
            </p>
            <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
              Dedicated to guiding teenagers and young adults aged 13–23 in Nairobi,
              Kenya toward principled character and purposeful leadership.
            </p>
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-slate-400 pt-1">
              Motto: {ORGANIZATION.motto}
            </p>
          </div>

          {/* Organization Links */}
          <div className="lg:col-span-2">
            <h2 className="text-xs font-semibold tracking-[0.14em] uppercase text-[#E7CA74] mb-4">
              Organization
            </h2>
            <ul className="space-y-2.5 text-sm">
              {ORG_LINKS.map((id) => (
                <li key={id}>
                  <a
                    href={ROUTES[id].path}
                    onClick={(e) => handleNav(e, id)}
                    className="text-slate-300 hover:text-white transition-colors"
                  >
                    {ROUTES[id].label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Engagement Links */}
          <div className="lg:col-span-3">
            <h2 className="text-xs font-semibold tracking-[0.14em] uppercase text-[#E7CA74] mb-4">
              Impact & Engagement
            </h2>
            <ul className="space-y-2.5 text-sm">
              {COMMUNITY_LINKS.map((id) => (
                <li key={id}>
                  <a
                    href={ROUTES[id].path}
                    onClick={(e) => handleNav(e, id)}
                    className="text-slate-300 hover:text-white transition-colors"
                  >
                    {ROUTES[id].label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social Channels */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="text-xs font-semibold tracking-[0.14em] uppercase text-[#E7CA74]">
              Nairobi Secretariat
            </h2>
            <ul className="space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{ORGANIZATION.location}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" aria-hidden="true" />
                <a
                  href={`mailto:${ORGANIZATION.email}`}
                  className="hover:text-white transition-colors"
                >
                  {ORGANIZATION.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{ORGANIZATION.officeHours}</span>
              </li>
            </ul>

            <div className="pt-2">
              <p className="text-xs font-medium tracking-[0.12em] uppercase text-slate-400 mb-2.5">
                Connect
              </p>
              <div className="flex flex-wrap items-center gap-4 text-sm">
                <a
                  href="https://www.linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-slate-300 hover:text-[#E7CA74] transition-colors"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <a
                  href="https://www.instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-slate-300 hover:text-[#E7CA74] transition-colors"
                >
                  <span>Instagram</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <a
                  href="https://x.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-slate-300 hover:text-[#E7CA74] transition-colors"
                >
                  <span>X</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>&copy; {year} EM Mentorship. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span>Nairobi, Kenya</span>
            <span aria-hidden="true">&middot;</span>
            <span>Serving Youth Ages 13–23</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

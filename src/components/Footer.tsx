import React from 'react';
import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { ORGANIZATION } from '../data/organization';
import { PageId, ROUTES } from '../types/navigation';

interface FooterProps { onNavigate: (page: PageId) => void; }

const FOOTER_LINKS: PageId[] = ['about', 'pillars', 'programmes', 'approach', 'impact', 'events', 'gallery', 'videos', 'contact'];

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-[#07111F] text-white">
      <div className="mx-auto max-w-[1400px] px-5 pb-8 pt-16 sm:px-8 lg:px-16 lg:pt-20">
        <div className="grid gap-12 border-b border-white/10 pb-14 lg:grid-cols-[1.15fr_.7fr_1fr]">
          <div>
            <BrandMark variant="light" size="lg" />
            <p className="mt-8 max-w-md font-serif text-3xl leading-tight text-white sm:text-4xl">
              Nurturing purpose.<br /><i className="text-[#E7CA74]">Building character.</i><br />Shaping the future.
            </p>
            <p className="mt-5 max-w-sm text-sm leading-7 text-white/55">
              A mentorship journey grounded in faith, meaningful relationships, and the potential of every young person.
            </p>
            <p className="mt-5 font-serif text-lg italic text-[#E7CA74]">{ORGANIZATION.motto}</p>
          </div>

          <div>
            <p className="eyebrow text-[#E7CA74]">Explore</p>
            <div className="gold-rule mt-4" />
            <nav aria-label="Footer navigation" className="mt-6 grid grid-cols-2 gap-x-5 gap-y-4">
              {FOOTER_LINKS.map((id) => (
                <a key={id} href={ROUTES[id].path} onClick={(event) => { event.preventDefault(); onNavigate(id); }} className="text-sm text-white/65 transition hover:text-[#E7CA74]">{ROUTES[id].label}</a>
              ))}
            </nav>
            <button onClick={() => onNavigate('join')} className="mt-8 inline-flex items-center gap-2 border-b border-[#D4AF37] pb-2 text-xs font-bold uppercase tracking-[.14em] text-[#E7CA74] hover:gap-4">Join EM Mentorship <ArrowUpRight className="h-4 w-4" /></button>
          </div>

          <div>
            <p className="eyebrow text-[#E7CA74]">Connect with us</p>
            <div className="gold-rule mt-4" />
            <p className="mt-6 font-serif text-2xl text-white">{ORGANIZATION.founderName}</p>
            <p className="mt-1 text-xs uppercase tracking-[.12em] text-white/45">Founder · {ORGANIZATION.founderAlias}</p>
            <div className="mt-7 space-y-4">
              <a href={ORGANIZATION.phoneHref} className="flex items-center gap-3 text-sm text-white/70 transition hover:text-[#E7CA74]"><Phone className="h-4 w-4 text-[#D4AF37]" />{ORGANIZATION.phoneDisplay}</a>
              <a href={ORGANIZATION.emailHref} className="flex items-center gap-3 break-all text-sm text-white/70 transition hover:text-[#E7CA74]"><Mail className="h-4 w-4 shrink-0 text-[#D4AF37]" />{ORGANIZATION.email}</a>
              <p className="flex items-center gap-3 text-sm text-white/70"><MapPin className="h-4 w-4 text-[#D4AF37]" />{ORGANIZATION.location}</p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={ORGANIZATION.whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 border border-white/20 px-4 text-xs font-bold uppercase tracking-[.1em] text-white transition hover:border-[#D4AF37] hover:text-[#E7CA74]"><MessageCircle className="h-4 w-4" /> WhatsApp</a>
              <a href={ORGANIZATION.tiktokUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 border border-white/20 px-4 text-xs font-bold uppercase tracking-[.1em] text-white transition hover:border-[#D4AF37] hover:text-[#E7CA74]">TikTok <ArrowUpRight className="h-3.5 w-3.5" /></a>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 pt-7 text-[11px] text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} EM Mentorship. All rights reserved.</p>
          <p>{ORGANIZATION.location} <span className="mx-2 text-[#D4AF37]">·</span> {ORGANIZATION.audience}</p>
        </div>
      </div>
    </footer>
  );
};

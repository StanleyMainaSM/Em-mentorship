import React from 'react';
import { ArrowLeft, Home } from 'lucide-react';
import { PageId } from '../types/navigation';

interface NotFoundPageProps {
  onNavigate: (page: PageId) => void;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({ onNavigate }) => (
  <section className="relative isolate flex min-h-[65vh] items-center overflow-hidden bg-[#07111F] text-white">
    <div className="absolute -right-24 -top-28 -z-10 h-[440px] w-[440px] rounded-full border border-[#D4AF37]/20" />
    <div className="absolute -right-8 -top-12 -z-10 h-[300px] w-[300px] rounded-full border border-[#D4AF37]/15" />
    <div className="mx-auto w-full max-w-[1400px] px-5 py-20 sm:px-8 lg:px-16">
      <div className="max-w-2xl">
        <p className="eyebrow text-[#E7CA74]">404 · Page not found</p>
        <h1 className="mt-6 font-serif text-5xl font-semibold leading-[.98] tracking-[-.025em] sm:text-6xl lg:text-7xl">
          This page is not part of our journey.
        </h1>
        <p className="mt-6 max-w-xl text-base leading-8 text-white/65 sm:text-lg">
          The address may be incorrect, or the page may have moved. You can return to the EM Mentorship homepage or contact our team for assistance.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <button type="button" onClick={() => onNavigate('home')} className="inline-flex min-h-12 items-center gap-2 bg-[#D4AF37] px-6 text-xs font-extrabold uppercase tracking-[.12em] text-[#07111F] transition hover:bg-[#E7CA74]">
            <Home className="h-4 w-4" /> Go to homepage
          </button>
          <button type="button" onClick={() => onNavigate('contact')} className="inline-flex min-h-12 items-center gap-2 border border-white/25 px-6 text-xs font-bold uppercase tracking-[.12em] text-white transition hover:border-[#E7CA74] hover:text-[#E7CA74]">
            <ArrowLeft className="h-4 w-4" /> Contact us
          </button>
        </div>
      </div>
    </div>
  </section>
);

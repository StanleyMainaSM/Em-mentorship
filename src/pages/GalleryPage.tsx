import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X, Maximize2 } from 'lucide-react';
import { GALLERY_ITEMS, GalleryItem } from '../data/organization';
import { PageId } from '../types/navigation';
import { PageHeader } from '../components/PageHeader';
import { ResilientImage } from '../components/ResilientImage';
import { Reveal } from '../components/Reveal';

interface GalleryPageProps {
  onNavigate: (page: PageId) => void;
}

type GalleryCategory = 'All' | 'Mentorship' | 'Workshops' | 'Community';
const GALLERY_FILTERS: GalleryCategory[] = ['All', 'Mentorship', 'Workshops', 'Community'];

export const GalleryPage: React.FC<GalleryPageProps> = ({ onNavigate }) => {
  const [filter, setFilter] = useState<GalleryCategory>('All');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const visibleItems =
    filter === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === filter);

  useEffect(() => {
    if (!lightboxItem) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxItem(null);
      } else if (e.key === 'ArrowRight') {
        const idx = visibleItems.findIndex((i) => i.id === lightboxItem.id);
        if (idx !== -1) {
          setLightboxItem(visibleItems[(idx + 1) % visibleItems.length]);
        }
      } else if (e.key === 'ArrowLeft') {
        const idx = visibleItems.findIndex((i) => i.id === lightboxItem.id);
        if (idx !== -1) {
          setLightboxItem(
            visibleItems[(idx - 1 + visibleItems.length) % visibleItems.length]
          );
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxItem, visibleItems]);

  const navigateLightbox = (direction: 1 | -1) => {
    if (!lightboxItem) return;
    const idx = visibleItems.findIndex((i) => i.id === lightboxItem.id);
    if (idx === -1) return;
    const nextIdx = (idx + direction + visibleItems.length) % visibleItems.length;
    setLightboxItem(visibleItems[nextIdx]);
  };

  return (
    <div>
      <PageHeader
        currentPage="gallery"
        kicker="Visual Perspectives"
        title="Gallery"
        subtitle="Photographic perspectives reflecting the spirit of Kenyan youth mentorship, leadership dialogue, education, and community stewardship in Nairobi."
        onNavigate={onNavigate}
        siblingLinks={[
          { id: 'events', label: 'Events & Announcements' },
          { id: 'gallery', label: 'Gallery' },
        ]}
      />

      <section className="bg-white py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            {/* Filter Controls */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 border-b border-[#E1E5EC]">
              <p className="text-xs text-slate-500">
                Showing{' '}
                <span className="font-semibold text-[#0B192C] tabular-nums">
                  {visibleItems.length}
                </span>{' '}
                thematic photographs &middot; Official cohort photography is added upon
                parental and participant consent.
              </p>

              <div
                role="tablist"
                aria-label="Filter gallery by theme"
                className="inline-flex items-center gap-1 p-1 bg-[#F5F6F8] border border-[#E1E5EC] rounded-md self-start sm:self-auto"
              >
                {GALLERY_FILTERS.map((cat) => {
                  const isActive = filter === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setFilter(cat)}
                      className={`px-3.5 py-2 text-xs font-semibold rounded transition-colors whitespace-nowrap min-h-[36px] ${
                        isActive
                          ? 'bg-[#0B192C] text-white'
                          : 'text-slate-600 hover:text-[#0B192C]'
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Editorial Catalog Grid */}
            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {visibleItems.map((item) => (
                <figure
                  key={item.id}
                  className="group border border-[#E1E5EC] rounded-md overflow-hidden bg-white flex flex-col"
                >
                  <button
                    type="button"
                    onClick={() => setLightboxItem(item)}
                    aria-label={`Inspect ${item.title} in full view`}
                    className="relative aspect-[4/3] w-full overflow-hidden bg-[#F5F6F8] text-left focus-visible:outline-2"
                  >
                    <ResilientImage
                      src={item.image}
                      alt={item.alt}
                      fallbackTitle={item.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute bottom-3 right-3 w-8 h-8 rounded bg-[#0B192C]/85 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <Maximize2 className="w-4 h-4" />
                    </span>
                  </button>

                  <figcaption className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="text-xs text-slate-500 flex items-center gap-2">
                        <span className="font-mono font-medium text-[#9A7412] tabular-nums">
                          {item.figureNumber}
                        </span>
                        <span aria-hidden="true">&middot;</span>
                        <span>{item.category}</span>
                        <span aria-hidden="true">&middot;</span>
                        <span>{item.location}</span>
                      </div>
                      <h2 className="mt-2 font-serif text-xl font-semibold text-[#0B192C]">
                        {item.title}
                      </h2>
                      <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                        {item.caption}
                      </p>
                    </div>
                  </figcaption>
                </figure>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Accessible Lightbox Modal */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-50 bg-[#07111F]/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-white rounded-md overflow-hidden border border-[#E1E5EC]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#E1E5EC] bg-[#F5F6F8]">
              <div className="text-xs text-slate-600 flex items-center gap-2">
                <span className="font-mono font-semibold text-[#9A7412]">
                  {lightboxItem.figureNumber}
                </span>
                <span aria-hidden="true">&middot;</span>
                <span>{lightboxItem.category}</span>
              </div>
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Close image preview"
                className="w-9 h-9 rounded-md flex items-center justify-center text-[#0B192C] hover:bg-white border border-transparent hover:border-[#E1E5EC] transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="relative bg-[#0B192C] aspect-[16/10] max-h-[65vh] w-full flex items-center justify-center overflow-hidden">
              <ResilientImage
                src={lightboxItem.image}
                alt={lightboxItem.alt}
                fallbackTitle={lightboxItem.title}
                className="w-full h-full object-contain"
              />
            </div>

            <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3
                  id="lightbox-title"
                  className="font-serif text-2xl font-semibold text-[#0B192C]"
                >
                  {lightboxItem.title}
                </h3>
                <p className="mt-1 text-sm text-slate-600">{lightboxItem.caption}</p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => navigateLightbox(-1)}
                  aria-label="Previous image"
                  className="w-10 h-10 rounded-md border border-[#E1E5EC] hover:border-[#C59B27] flex items-center justify-center text-[#0B192C] transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => navigateLightbox(1)}
                  aria-label="Next image"
                  className="w-10 h-10 rounded-md border border-[#E1E5EC] hover:border-[#C59B27] flex items-center justify-center text-[#0B192C] transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  MessageCircle,
  X,
} from 'lucide-react';
import {
  GALLERY_ITEMS,
  GalleryCategory,
  GalleryItem,
  ORGANIZATION,
} from '../data/organization';
import { PageId } from '../types/navigation';
import { PageHeader } from '../components/PageHeader';
import { ResilientImage } from '../components/ResilientImage';
import { Reveal } from '../components/Reveal';
import { emApi, isSupabaseConfigured, mediaPublicUrl } from '../lib/emSupabase';

interface GalleryPageProps {
  onNavigate: (page: PageId) => void;
}

type FilterOption = 'All' | GalleryCategory;
const GALLERY_FILTERS: FilterOption[] = [
  'All',
  'Mentorship',
  'Events',
  'Leadership',
  'Community',
];

export const GalleryPage: React.FC<GalleryPageProps> = ({ onNavigate }) => {
  const [filter, setFilter] = useState<FilterOption>('All');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);
  const [uploadedPhotos, setUploadedPhotos] = useState<Array<{id:string;title:string;description:string;storage_path:string|null;external_url:string|null}>>([]);

  useEffect(() => {
    if (!isSupabaseConfigured) return;
    void emApi('/rest/v1/media_items?select=id,title,description,storage_path,external_url&media_type=eq.image&status=eq.published&order=sort_order.asc,created_at.desc')
      .then(setUploadedPhotos).catch(() => setUploadedPhotos([]));
  }, []);

  const visibleItems =
    filter === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === filter);

  const currentIndex = lightboxItem
    ? visibleItems.findIndex((i) => i.id === lightboxItem.id)
    : -1;

  useEffect(() => {
    if (!lightboxItem) return;
    document.body.style.overflow = 'hidden';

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
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [lightboxItem, visibleItems]);

  const navigateLightbox = (direction: 1 | -1) => {
    if (!lightboxItem || visibleItems.length === 0) return;
    const idx = visibleItems.findIndex((i) => i.id === lightboxItem.id);
    if (idx === -1) return;
    const nextIdx = (idx + direction + visibleItems.length) % visibleItems.length;
    setLightboxItem(visibleItems[nextIdx]);
  };

  return (
    <div>
      <PageHeader
        currentPage="gallery"
        kicker="EM Mentorship Moments"
        title="Photo Gallery"
        subtitle="Authentic photographs from EM Mentorship gatherings, teaching moments, leadership, and community fellowship led by Elick Mungai Mongare (Minister Eric) in Nairobi, Kenya."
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
                of{' '}
                <span className="font-semibold text-[#0B192C] tabular-nums">
                  {GALLERY_ITEMS.length}
                </span>{' '}
                authentic photographs
              </p>

              <div
                role="tablist"
                aria-label="Filter gallery by category"
                className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#F5F6F8] border border-[#E1E5EC] rounded-lg self-start sm:self-auto"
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
                      className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap min-h-[36px] ${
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

            {/* Responsive Masonry / Grid preserving natural image proportions */}
            <div
              className={
                visibleItems.length >= 3
                  ? 'mt-10 columns-1 sm:columns-2 lg:columns-3 gap-7'
                  : 'mt-10 grid grid-cols-1 sm:grid-cols-2 gap-7 items-start'
              }
            >
              {visibleItems.map((item, idx) => (
                <figure
                  key={item.id}
                  className="group break-inside-avoid mb-7 border border-[#E1E5EC] hover:border-[#C59B27]/70 rounded-lg overflow-hidden bg-white shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col"
                >
                  <button
                    type="button"
                    onClick={() => setLightboxItem(item)}
                    aria-label={`View ${item.title} enlarged in lightbox`}
                    className="relative w-full overflow-hidden bg-[#0B192C] text-left focus-visible:outline-2 block"
                  >
                    <ResilientImage
                      src={item.image}
                      alt={item.alt}
                      fallbackTitle={item.title}
                      priority={idx < 3}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="w-full h-auto block transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute bottom-3 right-3 w-9 h-9 rounded-md bg-[#07111F]/85 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity shadow-md"
                    >
                      <Maximize2 className="w-4 h-4" />
                    </span>
                  </button>

                  <figcaption className="p-5 flex-1 flex flex-col justify-between bg-white">
                    <div>
                      <div className="text-xs text-slate-500 flex items-center justify-between gap-2">
                        <span className="font-mono font-medium text-[#9A7412] tabular-nums">
                          {item.figureNumber}
                        </span>
                        <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0B192C]/70">
                          {item.category}
                        </span>
                      </div>
                      <h2 className="mt-2 font-serif text-xl font-semibold text-[#0B192C] leading-snug">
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

            {uploadedPhotos.length > 0 && (
              <section className="mt-14">
                <p className="eyebrow text-[#9A7412]">Latest moments</p>
                <h2 className="mt-2 font-serif text-3xl font-semibold text-[#0B192C]">Recently added photographs</h2>
                <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {uploadedPhotos.map((photo) => {
                    const src = photo.external_url || (photo.storage_path ? mediaPublicUrl(photo.storage_path) : '');
                    return <figure key={photo.id} className="overflow-hidden border border-[#E1E5EC] bg-white">
                      {src && <img src={src} alt={photo.title} loading="lazy" className="aspect-[4/3] w-full object-cover" />}
                      <figcaption className="p-4"><h3 className="font-serif text-xl font-semibold text-[#0B192C]">{photo.title}</h3>{photo.description && <p className="mt-2 text-sm leading-6 text-slate-600">{photo.description}</p>}</figcaption>
                    </figure>;
                  })}
                </div>
              </section>
            )}

            {/* Stay Connected via TikTok & WhatsApp */}
            <div className="mt-10 border border-[#E1E5EC] rounded-lg p-8 sm:p-10 bg-[#F7F4ED] flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#9A7412]">
                  Ongoing Mentorship Media
                </p>
                <h2 className="mt-2 font-serif text-2xl sm:text-3xl font-semibold text-[#0B192C]">
                  Watch Mentor Advice Videos &amp; Join the Conversation
                </h2>
                <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
                  Alongside periodic in-person mentorship meetings in Nairobi, Minister
                  Eric shares advice videos and inspirational quotes in our WhatsApp
                  group and on TikTok.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 shrink-0">
                <a
                  href={ORGANIZATION.tiktokUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 text-xs font-bold uppercase tracking-[0.12em] text-white bg-[#0B192C] hover:bg-[#132844] rounded-md transition-colors min-h-[44px]"
                >
                  <span>Follow on TikTok</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href={ORGANIZATION.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 text-xs font-bold uppercase tracking-[0.12em] text-[#07111F] bg-[#D4AF37] hover:bg-[#E7CA74] rounded-md transition-colors min-h-[44px]"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>WhatsApp Group</span>
                </a>
              </div>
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
            className="relative max-w-5xl w-full bg-white rounded-lg overflow-hidden border border-[#E1E5EC] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#E1E5EC] bg-[#F5F6F8]">
              <div className="text-xs text-slate-600 flex items-center gap-2.5">
                <span className="font-mono font-semibold text-[#9A7412]">
                  {lightboxItem.figureNumber}
                </span>
                <span aria-hidden="true">&middot;</span>
                <span className="font-semibold text-[#0B192C]">
                  {lightboxItem.category}
                </span>
                {currentIndex !== -1 && (
                  <>
                    <span aria-hidden="true">&middot;</span>
                    <span className="font-mono tabular-nums text-slate-500">
                      {currentIndex + 1} / {visibleItems.length}
                    </span>
                  </>
                )}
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

            <div className="relative bg-[#07111F] flex items-center justify-center p-2 sm:p-4 max-h-[70vh] overflow-hidden">
              <ResilientImage
                src={lightboxItem.image}
                alt={lightboxItem.alt}
                fallbackTitle={lightboxItem.title}
                priority
                sizes="(max-width: 1024px) 95vw, 960px"
                className="max-h-[64vh] w-auto max-w-full object-contain mx-auto rounded-sm"
              />
            </div>

            <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white">
              <div>
                <h3
                  id="lightbox-title"
                  className="font-serif text-2xl font-semibold text-[#0B192C]"
                >
                  {lightboxItem.title}
                </h3>
                <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                  {lightboxItem.caption}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                <button
                  type="button"
                  onClick={() => navigateLightbox(-1)}
                  aria-label="Previous photograph"
                  className="w-11 h-11 rounded-md border border-[#E1E5EC] hover:border-[#C59B27] hover:bg-[#F7F4ED] flex items-center justify-center text-[#0B192C] transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => navigateLightbox(1)}
                  aria-label="Next photograph"
                  className="w-11 h-11 rounded-md border border-[#E1E5EC] hover:border-[#C59B27] hover:bg-[#F7F4ED] flex items-center justify-center text-[#0B192C] transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

import React, { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import {
  GALLERY_CATEGORIES,
  GalleryCategory,
  GalleryItem,
  SHREE_BHAWANI_GALLERY,
} from '../data/shreeBhawaniData';
import { ResilientArchImage } from './ResilientArchImage';

export const GallerySection: React.FC = () => {
  const allItems = SHREE_BHAWANI_GALLERY;

  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const visibleItems: GalleryItem[] = useMemo(() => {
    if (activeCategory === 'All') return allItems;
    return allItems.filter((item) => item.categories.includes(activeCategory));
  }, [allItems, activeCategory]);

  const activeLightboxItem =
    lightboxIdx !== null ? visibleItems[lightboxIdx] ?? null : null;

  const handlePrev = () => {
    if (lightboxIdx === null || visibleItems.length === 0) return;
    setLightboxIdx((prev) =>
      prev === null ? 0 : prev === 0 ? visibleItems.length - 1 : prev - 1,
    );
  };

  const handleNext = () => {
    if (lightboxIdx === null || visibleItems.length === 0) return;
    setLightboxIdx((prev) =>
      prev === null ? 0 : prev === visibleItems.length - 1 ? 0 : prev + 1,
    );
  };

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      else if (e.key === 'ArrowLeft') handlePrev();
      else if (e.key === 'ArrowRight') handleNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  return (
    <div className="py-20 md:py-28 bg-[#F3F0EA] text-[#1E1D1A]">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
        <div className="pb-8 border-b border-[#1E1D1A]/12 flex flex-col gap-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-xs font-sb-mono text-[#9A5B2F]">Visual Architectural Portfolio</p>
              <h2 className="mt-3 font-sb-display text-4xl sm:text-5xl font-bold tracking-tight text-[#1E1D1A]">
                Gallery
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#5A5349]">
                Browse elevations, dining &amp; bedroom interiors, modular kitchens, landscaped
                courtyards, terrace gardens, and architectural visualizations. Click any image to
                open the full-screen lightbox.
              </p>
            </div>
            <p className="text-xs font-sb-mono text-[#5A5349] tabular-nums shrink-0">
              Showing {visibleItems.length} of {allItems.length} Works
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {GALLERY_CATEGORIES.map((category) => {
              const active = activeCategory === category;
              const count =
                category === 'All'
                  ? allItems.length
                  : allItems.filter((item) => item.categories.includes(category)).length;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => {
                    setActiveCategory(category);
                    setLightboxIdx(null);
                  }}
                  className={`px-3.5 py-2 text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#9A5B2F] text-[#FAF6EE] border-transparent'
                      : 'bg-[#FAF7F2] border-[#1E1D1A]/12 text-[#5A5349] hover:border-current hover:text-[#1E1D1A]'
                  }`}
                >
                  {category} ({count})
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {visibleItems.map((item, idx) => (
            <figure
              key={item.id}
              onClick={() => setLightboxIdx(idx)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setLightboxIdx(idx);
                }
              }}
              className="break-inside-avoid group cursor-pointer border overflow-hidden transition-colors bg-[#FAF7F2] border-[#1E1D1A]/12 hover:border-current"
            >
              <div className={`relative w-full overflow-hidden bg-neutral-900/10 ${item.aspectClass}`}>
                <ResilientArchImage
                  src={item.imageSrc}
                  alt={item.imageAlt}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  fallbackTitle={item.title}
                  loading="lazy"
                />
                <div className="absolute top-3 right-3 w-8 h-8 bg-black/65 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <Maximize2 className="w-3.5 h-3.5" />
                </div>
              </div>

              <figcaption className="p-4 sm:p-5">
                <div className="flex items-center gap-2 text-[11px] font-sb-mono text-[#9A5B2F]">
                  <span>{item.primaryLabel}</span>
                  {item.categories[1] && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#5A5349]">{item.categories[1]}</span>
                    </>
                  )}
                </div>
                <h3 className="mt-1.5 font-sb-display text-lg sm:text-xl font-semibold text-[#1E1D1A]">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#5A5349]">{item.subtitle}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {/* FULL-SCREEN GALLERY LIGHTBOX */}
      {activeLightboxItem && lightboxIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxItem.title}
          className="fixed inset-0 z-[80] bg-black/92 backdrop-blur-md flex flex-col justify-between p-4 sm:p-8"
          onClick={() => setLightboxIdx(null)}
        >
          <div
            className="flex items-center justify-between text-white max-w-6xl w-full mx-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <p className="text-xs font-sb-mono text-white/70">
                {activeLightboxItem.categories.join(' · ')} · {lightboxIdx + 1} /{' '}
                {visibleItems.length}
              </p>
              <p className="text-base sm:text-xl font-semibold mt-0.5">
                {activeLightboxItem.title}
              </p>
            </div>
            <button
              type="button"
              aria-label="Close gallery lightbox"
              onClick={() => setLightboxIdx(null)}
              className="p-2.5 text-white/80 hover:text-white cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div
            className="relative flex-1 flex items-center justify-center my-4 max-w-6xl w-full mx-auto min-h-0"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Previous gallery image"
              onClick={handlePrev}
              className="absolute left-0 sm:left-2 z-10 w-11 h-11 bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <div className="w-full h-full max-h-[75vh] flex items-center justify-center px-12 sm:px-16">
              <img
                src={activeLightboxItem.imageSrc}
                alt={activeLightboxItem.imageAlt}
                referrerPolicy="no-referrer"
                className="max-w-full max-h-[74vh] object-contain shadow-2xl"
              />
            </div>

            <button
              type="button"
              aria-label="Next gallery image"
              onClick={handleNext}
              className="absolute right-0 sm:right-2 z-10 w-11 h-11 bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          <div
            className="max-w-6xl w-full mx-auto flex flex-wrap items-center justify-between gap-3 text-xs text-white/75"
            onClick={(e) => e.stopPropagation()}
          >
            <span>{activeLightboxItem.subtitle}</span>
            <span className="font-mono text-white/55">
              Previous / Next arrows or keyboard ← → · Esc to close
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

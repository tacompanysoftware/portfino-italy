import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import type { Language } from '../types/boutique';
import type { BoutiqueTranslations } from '../data/translations';
import { GALLERY_PHOTOS } from '../data/boutiqueData';
import { getNextLightboxIndex } from '../utils/boutiqueLogic';

interface GallerySectionProps {
  language: Language;
  t: BoutiqueTranslations['gallery'];
}

export function GallerySection({ language, t }: GallerySectionProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const isRtl = language === 'ar';

  const handleNext = () => {
    setActiveIndex((prev) =>
      prev === null
        ? null
        : getNextLightboxIndex(prev, GALLERY_PHOTOS.length, 'next')
    );
  };

  const handlePrev = () => {
    setActiveIndex((prev) =>
      prev === null
        ? null
        : getNextLightboxIndex(prev, GALLERY_PHOTOS.length, 'prev')
    );
  };

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveIndex(null);
      } else if (e.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : getNextLightboxIndex(
                prev,
                GALLERY_PHOTOS.length,
                isRtl ? 'prev' : 'next'
              )
        );
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : getNextLightboxIndex(
                prev,
                GALLERY_PHOTOS.length,
                isRtl ? 'next' : 'prev'
              )
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, isRtl]);

  const activePhoto = activeIndex !== null ? GALLERY_PHOTOS[activeIndex] : null;

  return (
    <section
      id="gallery"
      className="py-20 lg:py-28 bg-[#F8F7F4] text-[#111111] dark:bg-[#111111] dark:text-[#F8F7F4] border-b border-[#111111]/10 dark:border-[#D8CBB8]/15 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="max-w-3xl mb-12">
          <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#626B52] dark:text-[#D8CBB8] mb-3">
            {t.eyebrow}
          </p>
          <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-medium text-[#111111] dark:text-[#F8F7F4] leading-[1.12] text-balance mb-4">
            {t.headline}
          </h2>
          <p className="text-base sm:text-lg text-[#292929]/85 dark:text-[#D8CBB8]/85 leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        {/* Campaign Editorial Grid using all authentic uploaded clothing photos */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[280px]">
          {GALLERY_PHOTOS.map((photo, idx) => {
            const spanClass =
              photo.aspect === 'tall'
                ? 'sm:row-span-2'
                : photo.aspect === 'wide'
                  ? 'lg:col-span-2'
                  : '';

            const title = photo.title[language];
            const detail = photo.detailLabel[language];

            return (
              <button
                key={photo.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`${t.expandLabel}: ${title}`}
                className={`group relative text-start overflow-hidden rounded-sm border border-[#111111]/15 dark:border-[#D8CBB8]/20 bg-[#EFECE6] dark:bg-[#1B1B1B] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] dark:focus-visible:outline-[#F8F7F4] ${spanClass}`}
              >
                <img
                  src={photo.imageSrc}
                  alt={title}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

                <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-[#111111]/85 via-[#111111]/45 to-transparent text-[#F8F7F4] flex items-end justify-between gap-3">
                  <div>
                    <p className="text-[11px] tracking-[0.16em] uppercase text-[#D8CBB8]">
                      {detail}
                    </p>
                    <p className="font-editorial text-base sm:text-lg font-medium">
                      {title}
                    </p>
                  </div>
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-sm bg-[#F8F7F4]/15 text-[#F8F7F4] group-hover:bg-[#F8F7F4] group-hover:text-[#111111] transition-colors shrink-0">
                    <Expand className="w-4 h-4" aria-hidden="true" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Full-Screen Accessible Lightbox */}
      {activePhoto && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title[language]}
          className="fixed inset-0 z-50 bg-[#111111] text-[#F8F7F4] flex flex-col justify-between p-4 sm:p-8"
        >
          <div className="flex items-center justify-between gap-4">
            <p className="text-xs sm:text-sm tracking-[0.18em] uppercase text-[#D8CBB8] tabular-nums">
              {activeIndex + 1} {t.countSeparator} {GALLERY_PHOTOS.length} ·{' '}
              {activePhoto.detailLabel[language]}
            </p>
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label={t.closeLightbox}
              className="inline-flex items-center justify-center w-11 h-11 rounded-sm border border-[#F8F7F4]/25 text-[#F8F7F4] hover:bg-[#292929] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F8F7F4]"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          <div className="relative flex-1 flex items-center justify-center my-4 max-w-5xl w-full mx-auto">
            <button
              type="button"
              onClick={handlePrev}
              aria-label={t.previousPhoto}
              className="inline-flex items-center justify-center w-11 h-11 rounded-sm border border-[#F8F7F4]/25 bg-[#292929]/80 text-[#F8F7F4] hover:bg-[#F8F7F4] hover:text-[#111111] transition-colors shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F8F7F4]"
            >
              {isRtl ? (
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              ) : (
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              )}
            </button>

            <div className="flex-1 mx-3 sm:mx-6 h-[64vh] max-h-[660px] flex items-center justify-center overflow-hidden rounded-sm border border-[#F8F7F4]/15 bg-[#0A0A0A]">
              <img
                src={activePhoto.imageSrc}
                alt={activePhoto.title[language]}
                referrerPolicy="no-referrer"
                className="max-w-full max-h-full object-contain"
              />
            </div>

            <button
              type="button"
              onClick={handleNext}
              aria-label={t.nextPhoto}
              className="inline-flex items-center justify-center w-11 h-11 rounded-sm border border-[#F8F7F4]/25 bg-[#292929]/80 text-[#F8F7F4] hover:bg-[#F8F7F4] hover:text-[#111111] transition-colors shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F8F7F4]"
            >
              {isRtl ? (
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              ) : (
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>

          <div className="text-center max-w-2xl mx-auto">
            <h3 className="font-editorial text-xl sm:text-2xl font-medium text-[#F8F7F4]">
              {activePhoto.title[language]}
            </h3>
          </div>
        </div>
      )}
    </section>
  );
}

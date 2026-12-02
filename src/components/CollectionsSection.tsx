import { ArrowRight, ArrowLeft } from 'lucide-react';
import type { CollectionCategory, Language } from '../types/boutique';
import type { BoutiqueTranslations } from '../data/translations';
import { COLLECTIONS } from '../data/boutiqueData';
import { Reveal } from './Reveal';

interface CollectionsSectionProps {
  language: Language;
  t: BoutiqueTranslations['collections'];
  onSelectCollection: (category: CollectionCategory) => void;
}

export function CollectionsSection({
  language,
  t,
  onSelectCollection,
}: CollectionsSectionProps) {
  const isRtl = language === 'ar';

  const handleExplore = (category: CollectionCategory) => {
    onSelectCollection(category);
    const el = document.getElementById('products');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="collections"
      className="py-20 lg:py-28 bg-[#F8F7F4] text-[#111111] dark:bg-[#141414] dark:text-[#F8F7F4] border-b border-[#111111]/10 dark:border-[#D8CBB8]/15 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="max-w-3xl mb-14">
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

        {/* Authentic Menswear Collection Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {COLLECTIONS.map((col, idx) => (
            <Reveal
              key={col.id}
              delayMs={idx * 60}
              className={idx === 0 ? 'md:col-span-2 lg:col-span-2' : ''}
            >
              <article className="group flex flex-col h-full bg-white dark:bg-[#1B1B1B] border border-[#111111]/10 dark:border-[#D8CBB8]/15 rounded-sm overflow-hidden transition-colors hover:border-[#111111]/30 dark:hover:border-[#D8CBB8]/40">
                <div
                  className={`overflow-hidden bg-[#EFECE6] dark:bg-[#242424] ${
                    idx === 0 ? 'aspect-[16/10]' : 'aspect-[4/3]'
                  }`}
                >
                  <img
                    src={col.imageSrc}
                    alt={col.imageAlt[language]}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between">
                  <div>
                    <h3 className="font-editorial text-2xl font-medium text-[#111111] dark:text-[#F8F7F4] mb-2">
                      {col.name[language]}
                    </h3>
                    <p className="text-sm text-[#292929]/80 dark:text-[#F8F7F4]/75 leading-relaxed mb-6">
                      {col.description[language]}
                    </p>
                  </div>

                  <div>
                    <button
                      type="button"
                      onClick={() => handleExplore(col.id)}
                      className="inline-flex items-center gap-2 text-sm font-medium text-[#111111] dark:text-[#D8CBB8] hover:text-[#626B52] dark:hover:text-[#F8F7F4] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111] dark:focus-visible:outline-[#F8F7F4]"
                    >
                      <span>{t.exploreCta}</span>
                      {isRtl ? (
                        <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                      ) : (
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

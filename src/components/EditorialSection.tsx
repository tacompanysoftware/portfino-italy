import type { BoutiqueTranslations } from '../data/translations';
import { BOUTIQUE_CONTACT } from '../data/boutiqueData';
import { Reveal } from './Reveal';

interface EditorialSectionProps {
  t: BoutiqueTranslations['editorial'];
}

export function EditorialSection({ t }: EditorialSectionProps) {
  return (
    <section
      id="about"
      className="py-20 lg:py-28 bg-[#111111] dark:bg-[#191919] text-[#F8F7F4] dark:border-y dark:border-[#D8CBB8]/15 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Editorial Look Photography */}
          <Reveal className="lg:col-span-6">
            <div className="grid grid-cols-12 gap-4 items-start">
              <div className="col-span-7 w-full overflow-hidden rounded-sm border border-[#D8CBB8]/20 aspect-[3/4]">
                <img
                  src={BOUTIQUE_CONTACT.editorialLookImage}
                  alt={t.lookAlt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="col-span-5 w-full overflow-hidden rounded-sm border border-[#D8CBB8]/20 aspect-[3/4] mt-8">
                <img
                  src={BOUTIQUE_CONTACT.editorialSecondaryImage}
                  alt={t.jacketAlt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </Reveal>

          {/* Luxury Fashion Magazine Text Column */}
          <Reveal delayMs={90} className="lg:col-span-6 space-y-6">
            <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#D8CBB8]">
              {t.eyebrow}
            </p>

            <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-medium text-[#F8F7F4] leading-[1.12] text-balance">
              {t.headline}
            </h2>

            <div className="w-16 h-[1px] bg-[#D8CBB8]/50" aria-hidden="true" />

            <p className="text-base sm:text-lg text-[#F8F7F4]/85 leading-relaxed max-w-xl">
              {t.description}
            </p>

            <p className="font-editorial italic text-lg sm:text-xl text-[#D8CBB8] leading-relaxed max-w-xl">
              “{t.brandBio}”
            </p>

            <div className="pt-2">
              <a
                href="#gallery"
                className="inline-flex items-center justify-center px-7 py-3.5 text-sm font-medium bg-[#D8CBB8] text-[#111111] hover:bg-[#F8F7F4] transition-colors rounded-sm whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F8F7F4]"
              >
                {t.cta}
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

import type { BoutiqueTranslations } from '../data/translations';
import { BOUTIQUE_CONTACT } from '../data/boutiqueData';

interface HeroSectionProps {
  t: BoutiqueTranslations['hero'];
}

export function HeroSection({ t }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative bg-[#111111] dark:bg-[#0B0B0B] text-[#F8F7F4] pt-24 pb-16 lg:pt-32 lg:pb-24 min-h-[620px] lg:min-h-[720px] flex items-center overflow-hidden transition-colors duration-300"
    >
      {/* Full-bleed Boutique Storefront Background at alpha 0.8 */}
      <div aria-hidden="true" className="absolute inset-0 z-0">
        <img
          src={BOUTIQUE_CONTACT.heroImage}
          alt={t.imageAlt}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-[center_35%] opacity-80"
        />
        {/* Directional readability gradient preserving the 0.8 alpha storefront visual */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#111111]/90 via-[#111111]/60 to-transparent rtl:bg-gradient-to-l" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/75 via-transparent to-[#111111]/40" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-8 lg:py-12">
        <div className="max-w-2xl flex flex-col justify-center">
          <div className="flex items-center gap-4 mb-8">
            <img
              src={BOUTIQUE_CONTACT.crestImage}
              alt={t.crestAlt}
              referrerPolicy="no-referrer"
              className="w-14 h-14 sm:w-16 sm:h-16 rounded-full object-cover border border-[#D8CBB8]/50 shrink-0 shadow-md"
            />
            <div>
              <p
                dir="ltr"
                className="font-editorial text-sm sm:text-base tracking-[0.22em] text-[#D8CBB8]"
              >
                {BOUTIQUE_CONTACT.brandName}
              </p>
              <p className="text-xs tracking-[0.16em] uppercase text-[#F8F7F4]/80 mt-1">
                {t.eyebrow}
              </p>
            </div>
          </div>

          <h1 className="font-editorial text-[clamp(2.4rem,4.8vw,4.35rem)] leading-[1.08] font-medium text-[#F8F7F4] text-balance mb-6 drop-shadow-sm">
            {t.headline}
          </h1>

          <p className="text-base sm:text-lg text-[#F8F7F4]/90 max-w-xl leading-relaxed mb-10">
            {t.description}
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <a
              href="#collections"
              className="inline-flex items-center justify-center px-7 py-3.5 text-sm sm:text-base font-medium bg-[#F8F7F4] text-[#111111] hover:bg-[#D8CBB8] transition-colors rounded-sm whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F8F7F4]"
            >
              {t.primaryCta}
            </a>

            <a
              href="#products"
              className="inline-flex items-center justify-center px-7 py-3.5 text-sm sm:text-base font-medium border border-[#D8CBB8]/70 bg-[#111111]/45 text-[#F8F7F4] hover:bg-[#292929] transition-colors rounded-sm whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F8F7F4]"
            >
              {t.secondaryCta}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

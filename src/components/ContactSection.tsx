import {
  Clock,
  ExternalLink,
  Instagram,
  MapPin,
  MessageCircle,
  Phone,
  Share2,
} from 'lucide-react';
import type { Language } from '../types/boutique';
import type { BoutiqueTranslations } from '../data/translations';
import { BOUTIQUE_CONTACT } from '../data/boutiqueData';
import { buildWhatsAppGeneralUrl } from '../utils/boutiqueLogic';

interface ContactSectionProps {
  language: Language;
  t: BoutiqueTranslations['contact'];
}

export function ContactSection({ language, t }: ContactSectionProps) {
  const whatsappUrl = buildWhatsAppGeneralUrl(
    BOUTIQUE_CONTACT.whatsappDigits,
    language
  );

  return (
    <section
      id="contact"
      className="py-20 lg:py-28 bg-[#F8F7F4] text-[#111111] dark:bg-[#141414] dark:text-[#F8F7F4] transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Boutique Contact Details */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#626B52] dark:text-[#D8CBB8] mb-3">
              {t.eyebrow}
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-medium text-[#111111] dark:text-[#F8F7F4] leading-[1.12] text-balance mb-4">
              {t.headline}
            </h2>
            <p className="text-base text-[#292929]/85 dark:text-[#D8CBB8]/85 leading-relaxed mb-10 max-w-xl">
              {t.subtitle}
            </p>

            <div className="divide-y divide-[#111111]/12 dark:divide-[#D8CBB8]/15 border-y border-[#111111]/12 dark:border-[#D8CBB8]/15">
              <div className="py-4 flex items-start gap-4">
                <Phone
                  className="w-5 h-5 text-[#626B52] dark:text-[#D8CBB8] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-medium tracking-wider uppercase text-[#626B52] dark:text-[#D8CBB8] mb-1">
                    {t.phoneLabel}
                  </p>
                  <a
                    href={BOUTIQUE_CONTACT.phoneHref}
                    dir="ltr"
                    className="inline-block text-sm sm:text-base font-medium text-[#111111] dark:text-[#F8F7F4] hover:text-[#626B52] dark:hover:text-[#D8CBB8] transition-colors tabular-nums"
                  >
                    {BOUTIQUE_CONTACT.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="py-4 flex items-start gap-4">
                <MessageCircle
                  className="w-5 h-5 text-[#626B52] dark:text-[#D8CBB8] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-medium tracking-wider uppercase text-[#626B52] dark:text-[#D8CBB8] mb-1">
                    {t.whatsappLabel}
                  </p>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    dir="ltr"
                    className="inline-flex items-center gap-1.5 text-sm sm:text-base font-medium text-[#111111] dark:text-[#F8F7F4] hover:text-[#626B52] dark:hover:text-[#D8CBB8] transition-colors tabular-nums"
                  >
                    <span>{BOUTIQUE_CONTACT.phoneDisplay}</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="py-4 flex items-start gap-4">
                <MapPin
                  className="w-5 h-5 text-[#626B52] dark:text-[#D8CBB8] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-medium tracking-wider uppercase text-[#626B52] dark:text-[#D8CBB8] mb-1">
                    {t.addressLabel}
                  </p>
                  <p className="text-sm sm:text-base text-[#292929] dark:text-[#F8F7F4]/85">
                    {t.addressValue}
                  </p>
                </div>
              </div>

              <div className="py-4 flex items-start gap-4">
                <Clock
                  className="w-5 h-5 text-[#626B52] dark:text-[#D8CBB8] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-medium tracking-wider uppercase text-[#626B52] dark:text-[#D8CBB8] mb-1">
                    {t.hoursLabel}
                  </p>
                  <p className="text-sm sm:text-base text-[#292929] dark:text-[#F8F7F4]/85">
                    {t.hoursValue}
                  </p>
                </div>
              </div>
            </div>

            {/* Direct Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium bg-[#111111] text-[#F8F7F4] hover:bg-[#292929] dark:bg-[#D8CBB8] dark:text-[#111111] dark:hover:bg-[#F8F7F4] transition-colors rounded-sm whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] dark:focus-visible:outline-[#F8F7F4]"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>{t.whatsappCta}</span>
              </a>

              <a
                href={BOUTIQUE_CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-3 text-sm font-medium border border-[#111111]/25 dark:border-[#D8CBB8]/30 text-[#111111] dark:text-[#F8F7F4] hover:bg-[#D8CBB8]/35 dark:hover:bg-[#292929] transition-colors rounded-sm whitespace-nowrap"
              >
                <Instagram className="w-4 h-4" aria-hidden="true" />
                <span>{t.instagramLabel}</span>
              </a>

              <a
                href={BOUTIQUE_CONTACT.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-3 text-sm font-medium border border-[#111111]/25 dark:border-[#D8CBB8]/30 text-[#111111] dark:text-[#F8F7F4] hover:bg-[#D8CBB8]/35 dark:hover:bg-[#292929] transition-colors rounded-sm whitespace-nowrap"
              >
                <Share2 className="w-4 h-4" aria-hidden="true" />
                <span>{t.facebookLabel}</span>
              </a>
            </div>
          </div>

          {/* Authentic Boutique Storefront Photograph */}
          <div className="lg:col-span-6 flex">
            <div className="relative w-full min-h-[380px] lg:min-h-[500px] rounded-sm overflow-hidden border border-[#111111]/15 dark:border-[#D8CBB8]/25 bg-[#111111]">
              <img
                src={BOUTIQUE_CONTACT.storefrontImage}
                alt={BOUTIQUE_CONTACT.brandName}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-[#111111]/90 via-[#111111]/55 to-transparent text-[#F8F7F4] flex items-center justify-between gap-4">
                <div>
                  <p
                    dir="ltr"
                    className="font-editorial text-lg tracking-[0.16em] text-[#F8F7F4]"
                  >
                    {BOUTIQUE_CONTACT.brandName}
                  </p>
                  <p dir="ltr" className="text-xs text-[#D8CBB8]">
                    {BOUTIQUE_CONTACT.instagramHandle}
                  </p>
                </div>
                <img
                  src={BOUTIQUE_CONTACT.crestImage}
                  alt={BOUTIQUE_CONTACT.brandName}
                  referrerPolicy="no-referrer"
                  className="w-12 h-12 rounded-full object-cover border border-[#D8CBB8]/50 shrink-0"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

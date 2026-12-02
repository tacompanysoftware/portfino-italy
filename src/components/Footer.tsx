import { Instagram, MessageCircle, Phone, Share2 } from 'lucide-react';
import type { Language } from '../types/boutique';
import type { BoutiqueTranslations } from '../data/translations';
import { BOUTIQUE_CONTACT } from '../data/boutiqueData';
import { buildWhatsAppGeneralUrl } from '../utils/boutiqueLogic';

interface FooterProps {
  language: Language;
  navT: BoutiqueTranslations['nav'];
  contactT: BoutiqueTranslations['contact'];
  footerT: BoutiqueTranslations['footer'];
}

export function Footer({ language, navT, contactT, footerT }: FooterProps) {
  const whatsappUrl = buildWhatsAppGeneralUrl(
    BOUTIQUE_CONTACT.whatsappDigits,
    language
  );

  const navLinks = [
    { href: '#home', label: navT.home },
    { href: '#collections', label: navT.collections },
    { href: '#products', label: navT.newArrivals },
    { href: '#about', label: navT.about },
    { href: '#gallery', label: 'Lookbook' },
    { href: '#contact', label: navT.contact },
  ];

  return (
    <footer className="bg-[#111111] dark:bg-[#0B0B0B] text-[#F8F7F4] pt-16 pb-10 border-t border-[#D8CBB8]/15 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#F8F7F4]/12">
          {/* Brand Column */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-4">
              <img
                src={BOUTIQUE_CONTACT.crestImage}
                alt={BOUTIQUE_CONTACT.brandName}
                referrerPolicy="no-referrer"
                className="w-12 h-12 rounded-full object-cover border border-[#D8CBB8]/45 shrink-0"
              />
              <span
                dir="ltr"
                className="font-editorial text-xl tracking-[0.2em] font-medium text-[#F8F7F4]"
              >
                {BOUTIQUE_CONTACT.brandName}
              </span>
            </div>
            <p className="text-sm text-[#D8CBB8]/85 leading-relaxed max-w-sm">
              {footerT.tagline}
            </p>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-medium tracking-[0.2em] uppercase text-[#D8CBB8]">
              {footerT.navigationTitle}
            </h3>
            <ul className="space-y-2.5 text-sm">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[#F8F7F4]/80 hover:text-[#F8F7F4] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social Column */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="text-xs font-medium tracking-[0.2em] uppercase text-[#D8CBB8]">
              {footerT.contactTitle}
            </h3>

            <div className="space-y-2.5 text-sm text-[#F8F7F4]/85">
              <a
                href={BOUTIQUE_CONTACT.phoneHref}
                dir="ltr"
                className="inline-flex items-center gap-2 hover:text-[#D8CBB8] transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#D8CBB8]" aria-hidden="true" />
                <span>{BOUTIQUE_CONTACT.phoneDisplay}</span>
              </a>
              <p className="text-xs text-[#F8F7F4]/65">{contactT.hoursValue}</p>
              <p className="text-xs text-[#F8F7F4]/65">{contactT.addressValue}</p>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="inline-flex items-center justify-center w-10 h-10 rounded-sm border border-[#D8CBB8]/30 text-[#F8F7F4] hover:bg-[#F8F7F4] hover:text-[#111111] transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={BOUTIQUE_CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="inline-flex items-center justify-center w-10 h-10 rounded-sm border border-[#D8CBB8]/30 text-[#F8F7F4] hover:bg-[#F8F7F4] hover:text-[#111111] transition-colors"
              >
                <Instagram className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={BOUTIQUE_CONTACT.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="inline-flex items-center justify-center w-10 h-10 rounded-sm border border-[#D8CBB8]/30 text-[#F8F7F4] hover:bg-[#F8F7F4] hover:text-[#111111] transition-colors"
              >
                <Share2 className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F8F7F4]/60">
          <p>{footerT.copyright}</p>
          <p dir="ltr" className="tracking-[0.18em] uppercase text-[#D8CBB8]/75">
            {BOUTIQUE_CONTACT.brandName}
          </p>
        </div>
      </div>
    </footer>
  );
}

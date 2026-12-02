import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import type { Language, ThemeMode } from '../types/boutique';
import type { BoutiqueTranslations } from '../data/translations';
import { BOUTIQUE_CONTACT } from '../data/boutiqueData';

interface NavbarProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  t: BoutiqueTranslations['nav'];
}

const LANGUAGES: Array<{ code: Language; label: string; aria: string }> = [
  { code: 'fr', label: 'FR', aria: 'Français' },
  { code: 'ar', label: 'AR', aria: 'العربية' },
  { code: 'en', label: 'EN', aria: 'English' },
];

export function Navbar({
  language,
  onLanguageChange,
  theme,
  onToggleTheme,
  t,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 28);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { href: '#home', label: t.home },
    { href: '#collections', label: t.collections },
    { href: '#products', label: t.newArrivals },
    { href: '#about', label: t.about },
    { href: '#contact', label: t.contact },
  ];

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${
        scrolled || mobileOpen
          ? 'bg-[#111111] text-[#F8F7F4] border-b border-[#D8CBB8]/15 shadow-sm'
          : 'bg-[#111111]/85 backdrop-blur-sm text-[#F8F7F4] border-b border-[#F8F7F4]/10'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-16 lg:h-20 flex items-center justify-between gap-2 sm:gap-4 lg:gap-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#home"
          onClick={handleLinkClick}
          dir="ltr"
          className="font-editorial text-sm sm:text-xl font-medium tracking-[0.14em] sm:tracking-[0.18em] text-[#F8F7F4] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F8F7F4]"
        >
          {BOUTIQUE_CONTACT.brandName}
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Navigation principale"
          className="hidden lg:flex items-center gap-7 text-sm font-medium"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 text-[#F8F7F4]/85 hover:text-[#F8F7F4] transition-colors whitespace-nowrap shrink-0 after:content-[''] after:absolute after:inset-x-0 after:bottom-0 after:h-[1px] after:bg-[#D8CBB8] after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F8F7F4]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Language Switcher + Dark Mode Toggle + Shop Collection CTA */}
        <div className="flex items-center gap-2 sm:gap-3.5 shrink-0">
          <div
            role="group"
            aria-label={t.languageLabel}
            className="flex items-center border border-[#D8CBB8]/30 rounded-sm p-0.5 bg-[#292929]/60"
          >
            {LANGUAGES.map((lang) => {
              const active = language === lang.code;
              return (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => onLanguageChange(lang.code)}
                  aria-label={lang.aria}
                  aria-pressed={active}
                  className={`px-1.5 sm:px-2 py-1 text-xs font-medium tracking-wider transition-colors whitespace-nowrap shrink-0 rounded-[2px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F8F7F4] ${
                    active
                      ? 'bg-[#F8F7F4] text-[#111111]'
                      : 'text-[#F8F7F4]/80 hover:text-[#F8F7F4]'
                  }`}
                >
                  {lang.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              theme === 'dark' ? t.switchToLightMode : t.switchToDarkMode
            }
            aria-pressed={theme === 'dark'}
            title={
              theme === 'dark' ? t.switchToLightMode : t.switchToDarkMode
            }
            className="inline-flex items-center justify-center w-9 h-9 rounded-sm border border-[#D8CBB8]/30 bg-[#292929]/60 text-[#F8F7F4] hover:border-[#D8CBB8] hover:bg-[#292929] transition-colors shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F8F7F4]"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-[#D8CBB8]" aria-hidden="true" />
            ) : (
              <Moon className="w-4 h-4 text-[#D8CBB8]" aria-hidden="true" />
            )}
          </button>

          <a
            href="#products"
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs sm:text-sm font-medium bg-[#D8CBB8] text-[#111111] hover:bg-[#F8F7F4] transition-colors rounded-sm whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F8F7F4]"
          >
            {t.shopCollection}
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? t.closeMenu : t.openMenu}
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 text-[#F8F7F4] hover:bg-[#292929] rounded-sm transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F8F7F4]"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden bg-[#111111] border-t border-[#D8CBB8]/15 px-6 py-6 space-y-5"
        >
          <nav className="flex flex-col space-y-3">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleLinkClick}
                className="py-2 text-base font-medium text-[#F8F7F4]/90 hover:text-[#F8F7F4] border-b border-[#292929]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <a
            href="#products"
            onClick={handleLinkClick}
            className="w-full inline-flex items-center justify-center px-5 py-3 text-sm font-medium bg-[#D8CBB8] text-[#111111] hover:bg-[#F8F7F4] transition-colors rounded-sm"
          >
            {t.shopCollection}
          </a>
        </div>
      )}
    </header>
  );
}

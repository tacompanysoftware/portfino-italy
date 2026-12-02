/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import type {
  CollectionCategory,
  Language,
  ThemeMode,
} from './types/boutique';
import { TRANSLATIONS } from './data/translations';
import { resolveThemeMode, toggleThemeMode } from './utils/boutiqueLogic';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { CollectionsSection } from './components/CollectionsSection';
import { ProductShowcaseSection } from './components/ProductShowcaseSection';
import { EditorialSection } from './components/EditorialSection';
import { GallerySection } from './components/GallerySection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

const THEME_STORAGE_KEY = 'portofino-theme';

export default function App() {
  const [language, setLanguage] = useState<Language>('fr');
  const [theme, setTheme] = useState<ThemeMode>(() => {
    if (typeof window === 'undefined') return 'light';
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    const prefersDark =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-color-scheme: dark)').matches;
    return resolveThemeMode(stored, prefersDark);
  });
  const [activeCategory, setActiveCategory] =
    useState<CollectionCategory>('all');
  const t = TRANSLATIONS[language];

  useEffect(() => {
    const dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
    document.documentElement.dir = dir;
    document.title = t.metaTitle;
  }, [language, t.metaTitle]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((prev) => toggleThemeMode(prev));
  };

  return (
    <div className="min-h-screen bg-[#F8F7F4] text-[#111111] dark:bg-[#111111] dark:text-[#F8F7F4] transition-colors duration-300 flex flex-col">
      <Navbar
        language={language}
        onLanguageChange={setLanguage}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        t={t.nav}
      />

      <main className="flex-1">
        <HeroSection t={t.hero} />
        <CollectionsSection
          language={language}
          t={t.collections}
          onSelectCollection={setActiveCategory}
        />
        <ProductShowcaseSection
          language={language}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          t={t.products}
        />
        <EditorialSection t={t.editorial} />
        <GallerySection language={language} t={t.gallery} />
        <ContactSection language={language} t={t.contact} />
      </main>

      <Footer
        language={language}
        navT={t.nav}
        contactT={t.contact}
        footerT={t.footer}
      />
    </div>
  );
}

import { useEffect, useState } from 'react';
import { Eye, MessageCircle, X } from 'lucide-react';
import type {
  CollectionCategory,
  Language,
  ProductItem,
} from '../types/boutique';
import type { BoutiqueTranslations } from '../data/translations';
import { BOUTIQUE_CONTACT, PRODUCTS } from '../data/boutiqueData';
import {
  buildWhatsAppProductUrl,
  filterProducts,
  formatWhatsAppProductMessage,
} from '../utils/boutiqueLogic';

interface ProductShowcaseSectionProps {
  language: Language;
  activeCategory: CollectionCategory;
  onCategoryChange: (category: CollectionCategory) => void;
  t: BoutiqueTranslations['products'];
}

const CATEGORIES: CollectionCategory[] = [
  'all',
  'new-arrivals',
  'jackets',
  'polos',
  'trousers',
  'casual',
];

export function ProductShowcaseSection({
  language,
  activeCategory,
  onCategoryChange,
  t,
}: ProductShowcaseSectionProps) {
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(
    null
  );
  const [chosenSize, setChosenSize] = useState('');
  const [chosenColor, setChosenColor] = useState('');
  const [customNote, setCustomNote] = useState('');

  const visibleProducts = filterProducts(PRODUCTS, activeCategory);

  const openProductModal = (product: ProductItem) => {
    setSelectedProduct(product);
    setChosenSize(product.sizes[0] ?? '');
    setChosenColor(product.colors[0] ?? '');
    setCustomNote('');
  };

  useEffect(() => {
    if (!selectedProduct) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProduct(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProduct]);

  return (
    <section
      id="products"
      className="py-20 lg:py-28 bg-[#F8F7F4] text-[#111111] dark:bg-[#111111] dark:text-[#F8F7F4] transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-8">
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

        {/* Honest Catalog Transparency Note */}
        <p className="text-xs sm:text-sm text-[#292929]/75 dark:text-[#D8CBB8]/75 border-y border-[#111111]/10 dark:border-[#D8CBB8]/15 py-3.5 mb-8 max-w-4xl">
          {t.catalogNote}
        </p>

        {/* Functional Category Filter Tabs */}
        <div
          role="tablist"
          aria-label={t.headline}
          className="flex flex-wrap items-center gap-2 mb-12"
        >
          {CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onCategoryChange(category)}
                className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] dark:focus-visible:outline-[#F8F7F4] ${
                  active
                    ? 'bg-[#111111] text-[#F8F7F4] dark:bg-[#D8CBB8] dark:text-[#111111]'
                    : 'bg-transparent text-[#292929] dark:text-[#F8F7F4]/80 border border-[#111111]/15 dark:border-[#D8CBB8]/25 hover:border-[#111111] dark:hover:border-[#D8CBB8]'
                }`}
              >
                {t.categories[category]}
              </button>
            );
          })}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {visibleProducts.map((product) => {
            const name = product.name[language];
            const categoryName = t.categories[product.category];
            const directWhatsappUrl = buildWhatsAppProductUrl(
              BOUTIQUE_CONTACT.whatsappDigits,
              name,
              language
            );

            return (
              <article
                key={product.id}
                data-testid={`product-card-${product.category}`}
                className="group flex flex-col bg-white dark:bg-[#1B1B1B] border border-[#111111]/10 dark:border-[#D8CBB8]/15 rounded-sm overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:border-[#111111]/30 dark:hover:border-[#D8CBB8]/40"
              >
                {/* Product Photography */}
                <div className="aspect-[4/5] overflow-hidden bg-[#EFECE6] dark:bg-[#242424]">
                  <img
                    src={product.imageSrc}
                    alt={name}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                {/* Product Metadata & Actions */}
                <div className="p-6 flex flex-col flex-1 justify-between">
                  <div>
                    {/* Zero-pill unboxed metadata */}
                    <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-[#626B52] dark:text-[#D8CBB8] font-medium mb-2">
                      <span>{categoryName}</span>
                      {product.isNewArrival && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-[#111111] dark:text-[#F8F7F4]">
                            {t.categories['new-arrivals']}
                          </span>
                        </>
                      )}
                    </div>

                    <h3 className="font-editorial text-xl font-medium text-[#111111] dark:text-[#F8F7F4] leading-snug mb-2">
                      {name}
                    </h3>

                    <p className="text-sm text-[#292929]/75 dark:text-[#F8F7F4]/75 leading-relaxed mb-4">
                      {product.shortNote[language]}
                    </p>

                    <div className="space-y-1 text-xs text-[#292929]/80 dark:text-[#F8F7F4]/70 border-t border-[#111111]/10 dark:border-[#D8CBB8]/15 pt-3 mb-5 tabular-nums">
                      <p className="text-sm font-medium text-[#111111] dark:text-[#D8CBB8]">
                        {product.price ? product.price : t.pricePending}
                      </p>
                      <p>
                        {product.sizes.length > 0
                          ? `${t.sizesLabel}: ${product.sizes.join(' / ')}`
                          : t.sizesPending}
                      </p>
                      <p>
                        {product.colors.length > 0
                          ? `${t.colorsLabel}: ${product.colors.join(', ')}`
                          : t.colorsPending}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-2.5">
                    <button
                      type="button"
                      onClick={() => openProductModal(product)}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs sm:text-sm font-medium border border-[#111111] dark:border-[#D8CBB8]/60 text-[#111111] dark:text-[#F8F7F4] hover:bg-[#111111] hover:text-[#F8F7F4] dark:hover:bg-[#D8CBB8] dark:hover:text-[#111111] transition-colors rounded-sm whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] dark:focus-visible:outline-[#F8F7F4]"
                    >
                      <Eye className="w-4 h-4" aria-hidden="true" />
                      <span>{t.viewProduct}</span>
                    </button>

                    <a
                      href={directWhatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs sm:text-sm font-medium bg-[#111111] text-[#F8F7F4] hover:bg-[#292929] dark:bg-[#D8CBB8] dark:text-[#111111] dark:hover:bg-[#F8F7F4] transition-colors rounded-sm whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] dark:focus-visible:outline-[#F8F7F4]"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>{t.orderWhatsapp}</span>
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Product Detail & WhatsApp Order Configurator Modal */}
      {selectedProduct && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedProduct.name[language]}
          className="fixed inset-0 z-50 bg-[#111111]/85 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
        >
          <div className="relative bg-[#F8F7F4] text-[#111111] dark:bg-[#1A1A1A] dark:text-[#F8F7F4] w-full max-w-4xl rounded-sm overflow-hidden border border-[#111111]/20 dark:border-[#D8CBB8]/25 shadow-2xl grid grid-cols-1 md:grid-cols-12 max-h-[92vh] overflow-y-auto">
            <button
              type="button"
              onClick={() => setSelectedProduct(null)}
              aria-label={t.modal.close}
              className="absolute top-3 end-3 z-10 inline-flex items-center justify-center w-10 h-10 bg-[#111111] text-[#F8F7F4] hover:bg-[#292929] dark:bg-[#292929] dark:text-[#F8F7F4] dark:hover:bg-[#D8CBB8] dark:hover:text-[#111111] rounded-sm transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] dark:focus-visible:outline-[#F8F7F4]"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>

            <div className="md:col-span-6 bg-[#EFECE6] dark:bg-[#242424] min-h-[300px] md:h-full">
              <img
                src={selectedProduct.imageSrc}
                alt={selectedProduct.name[language]}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between space-y-5">
              <div className="space-y-4">
                <p className="text-xs uppercase tracking-wider text-[#626B52] dark:text-[#D8CBB8] font-medium">
                  {t.categories[selectedProduct.category]}
                </p>

                <h3 className="font-editorial text-2xl font-medium text-[#111111] dark:text-[#F8F7F4] leading-snug">
                  {selectedProduct.name[language]}
                </h3>

                <p className="text-sm font-medium text-[#111111] dark:text-[#D8CBB8] tabular-nums">
                  {selectedProduct.price ?? t.pricePending}
                </p>

                <p className="text-sm text-[#292929]/80 dark:text-[#F8F7F4]/80 leading-relaxed">
                  {selectedProduct.shortNote[language]}
                </p>

                {/* Size selector if available, otherwise optional size inquiry input */}
                {selectedProduct.sizes.length > 0 ? (
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-[#111111] dark:text-[#F8F7F4] mb-2">
                      {t.modal.selectSize}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {selectedProduct.sizes.map((sz) => (
                        <button
                          key={sz}
                          type="button"
                          onClick={() => setChosenSize(sz)}
                          className={`px-3.5 py-1.5 text-xs font-medium rounded-sm border cursor-pointer ${
                            chosenSize === sz
                              ? 'bg-[#111111] text-[#F8F7F4] border-[#111111] dark:bg-[#D8CBB8] dark:text-[#111111] dark:border-[#D8CBB8]'
                              : 'bg-white text-[#111111] border-[#111111]/25 dark:bg-[#111111] dark:text-[#F8F7F4] dark:border-[#D8CBB8]/25'
                          }`}
                        >
                          {sz}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div>
                    <label
                      htmlFor="modal-size-input"
                      className="block text-xs font-medium uppercase tracking-wider text-[#111111] dark:text-[#D8CBB8] mb-1.5"
                    >
                      {t.modal.customSizeLabel}
                    </label>
                    <input
                      id="modal-size-input"
                      type="text"
                      value={chosenSize}
                      onChange={(e) => setChosenSize(e.target.value)}
                      placeholder={t.modal.customSizePlaceholder}
                      className="w-full px-3.5 py-2 text-sm bg-white dark:bg-[#111111] border border-[#111111]/20 dark:border-[#D8CBB8]/25 text-[#111111] dark:text-[#F8F7F4] placeholder:text-[#292929]/50 dark:placeholder:text-[#F8F7F4]/40 rounded-sm focus:outline-none focus:border-[#111111] dark:focus:border-[#D8CBB8]"
                    />
                  </div>
                )}

                {/* Color selector if available, otherwise optional color inquiry input */}
                {selectedProduct.colors.length > 0 ? (
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-[#111111] dark:text-[#F8F7F4] mb-2">
                      {t.modal.selectColor}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {selectedProduct.colors.map((clr) => (
                        <button
                          key={clr}
                          type="button"
                          onClick={() => setChosenColor(clr)}
                          className={`px-3.5 py-1.5 text-xs font-medium rounded-sm border cursor-pointer ${
                            chosenColor === clr
                              ? 'bg-[#111111] text-[#F8F7F4] border-[#111111] dark:bg-[#D8CBB8] dark:text-[#111111] dark:border-[#D8CBB8]'
                              : 'bg-white text-[#111111] border-[#111111]/25 dark:bg-[#111111] dark:text-[#F8F7F4] dark:border-[#D8CBB8]/25'
                          }`}
                        >
                          {clr}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div>
                    <label
                      htmlFor="modal-color-input"
                      className="block text-xs font-medium uppercase tracking-wider text-[#111111] dark:text-[#D8CBB8] mb-1.5"
                    >
                      {t.modal.customColorLabel}
                    </label>
                    <input
                      id="modal-color-input"
                      type="text"
                      value={chosenColor}
                      onChange={(e) => setChosenColor(e.target.value)}
                      placeholder={t.modal.customColorPlaceholder}
                      className="w-full px-3.5 py-2 text-sm bg-white dark:bg-[#111111] border border-[#111111]/20 dark:border-[#D8CBB8]/25 text-[#111111] dark:text-[#F8F7F4] placeholder:text-[#292929]/50 dark:placeholder:text-[#F8F7F4]/40 rounded-sm focus:outline-none focus:border-[#111111] dark:focus:border-[#D8CBB8]"
                    />
                  </div>
                )}

                <div>
                  <label
                    htmlFor="modal-note-input"
                    className="block text-xs font-medium uppercase tracking-wider text-[#111111] dark:text-[#D8CBB8] mb-1.5"
                  >
                    {t.modal.noteLabel}
                  </label>
                  <input
                    id="modal-note-input"
                    type="text"
                    value={customNote}
                    onChange={(e) => setCustomNote(e.target.value)}
                    placeholder={t.modal.notePlaceholder}
                    className="w-full px-3.5 py-2 text-sm bg-white dark:bg-[#111111] border border-[#111111]/20 dark:border-[#D8CBB8]/25 text-[#111111] dark:text-[#F8F7F4] placeholder:text-[#292929]/50 dark:placeholder:text-[#F8F7F4]/40 rounded-sm focus:outline-none focus:border-[#111111] dark:focus:border-[#D8CBB8]"
                  />
                </div>

                {/* Live WhatsApp Message Preview */}
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-wider text-[#626B52] dark:text-[#D8CBB8] mb-1.5">
                    {t.modal.messagePreviewLabel}
                  </p>
                  <pre className="whitespace-pre-wrap font-sans text-xs bg-white dark:bg-[#111111] border border-[#111111]/15 dark:border-[#D8CBB8]/20 rounded-sm p-3 text-[#292929] dark:text-[#D8CBB8] leading-relaxed">
                    {formatWhatsAppProductMessage(
                      selectedProduct.name[language],
                      language,
                      {
                        size: chosenSize,
                        color: chosenColor,
                        note: customNote,
                      }
                    )}
                  </pre>
                </div>
              </div>

              <div className="space-y-2.5 pt-2">
                <a
                  href={buildWhatsAppProductUrl(
                    BOUTIQUE_CONTACT.whatsappDigits,
                    selectedProduct.name[language],
                    language,
                    {
                      size: chosenSize,
                      color: chosenColor,
                      note: customNote,
                    }
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium bg-[#111111] text-[#F8F7F4] hover:bg-[#292929] dark:bg-[#D8CBB8] dark:text-[#111111] dark:hover:bg-[#F8F7F4] transition-colors rounded-sm whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] dark:focus-visible:outline-[#F8F7F4]"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>{t.modal.sendWhatsappOrder}</span>
                </a>
                <p className="text-[11px] text-[#292929]/70 dark:text-[#F8F7F4]/65 leading-relaxed">
                  {t.modal.directOrderDisclaimer}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

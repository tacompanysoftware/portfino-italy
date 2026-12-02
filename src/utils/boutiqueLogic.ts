import type {
  CollectionCategory,
  Language,
  ProductItem,
  ThemeMode,
  WhatsAppOrderOptions,
} from '../types/boutique';

export function resolveThemeMode(
  stored: string | null | undefined,
  prefersDark = false
): ThemeMode {
  if (stored === 'dark' || stored === 'light') {
    return stored;
  }
  return prefersDark ? 'dark' : 'light';
}

export function toggleThemeMode(current: ThemeMode): ThemeMode {
  return current === 'dark' ? 'light' : 'dark';
}

export function filterProducts(
  products: ProductItem[],
  category: CollectionCategory
): ProductItem[] {
  if (category === 'all') {
    return products;
  }
  if (category === 'new-arrivals') {
    return products.filter((item) => item.isNewArrival);
  }
  return products.filter((item) => item.category === category);
}

export function formatWhatsAppProductMessage(
  productName: string,
  lang: Language,
  options: WhatsAppOrderOptions = {}
): string {
  const size = options.size?.trim();
  const color = options.color?.trim();
  const note = options.note?.trim();

  if (lang === 'ar') {
    return [
      `مرحباً بورتوفينو إيطاليا، أود الاستفسار أو طلب المنتج التالي:`,
      `- القطعة: ${productName}`,
      size ? `- المقاس المطلوب: ${size}` : null,
      color ? `- اللون المطلوب: ${color}` : null,
      note ? `- ملاحظة: ${note}` : null,
      `يرجى تأكيد التوفر والسعر، شكراً لكم.`,
    ]
      .filter(Boolean)
      .join('\n');
  }

  if (lang === 'en') {
    return [
      `Hello Portofino Italy, I would like to inquire about or order:`,
      `- Item: ${productName}`,
      size ? `- Preferred size: ${size}` : null,
      color ? `- Preferred color: ${color}` : null,
      note ? `- Note: ${note}` : null,
      `Please confirm availability and pricing. Thank you.`,
    ]
      .filter(Boolean)
      .join('\n');
  }

  return [
    `Bonjour Portofino Italy, je souhaite commander ou obtenir des renseignements sur :`,
    `- Article : ${productName}`,
    size ? `- Taille souhaitée : ${size}` : null,
    color ? `- Coloris souhaité : ${color}` : null,
    note ? `- Précision : ${note}` : null,
    `Merci de me confirmer la disponibilité et le tarif.`,
  ]
    .filter(Boolean)
    .join('\n');
}

export function buildWhatsAppProductUrl(
  whatsappDigits: string,
  productName: string,
  lang: Language,
  options: WhatsAppOrderOptions = {}
): string {
  const message = formatWhatsAppProductMessage(productName, lang, options);
  return `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(message)}`;
}

export function buildWhatsAppGeneralUrl(
  whatsappDigits: string,
  lang: Language
): string {
  let msg: string;
  if (lang === 'ar') {
    msg = 'مرحباً بورتوفينو إيطاليا، أود الاستفسار عن مجموعتكم الجديدة من الملابس الرجالية.';
  } else if (lang === 'en') {
    msg = 'Hello Portofino Italy, I would like to inquire about your latest menswear collection.';
  } else {
    msg = 'Bonjour Portofino Italy, je souhaite me renseigner sur votre collection de prêt-à-porter masculin.';
  }
  return `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(msg)}`;
}

export function getNextLightboxIndex(
  currentIndex: number,
  total: number,
  direction: 'prev' | 'next'
): number {
  if (total <= 0) return 0;
  if (direction === 'next') {
    return (currentIndex + 1) % total;
  }
  return (currentIndex - 1 + total) % total;
}

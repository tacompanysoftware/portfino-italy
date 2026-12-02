export type Language = 'fr' | 'ar' | 'en';

export type ThemeMode = 'light' | 'dark';

export type CollectionCategory =
  | 'all'
  | 'new-arrivals'
  | 'jackets'
  | 'polos'
  | 'trousers'
  | 'casual';

export interface LocalizedText {
  fr: string;
  ar: string;
  en: string;
}

export interface CollectionItem {
  id: Exclude<CollectionCategory, 'all'>;
  name: LocalizedText;
  description: LocalizedText;
  imageSrc: string;
  imageAlt: LocalizedText;
}

export interface ProductItem {
  id: string;
  category: Exclude<CollectionCategory, 'all' | 'new-arrivals'>;
  isNewArrival: boolean;
  imageSrc: string;
  name: LocalizedText;
  shortNote: LocalizedText;
  /** Editable price string — leave null until confirmed by the boutique */
  price: string | null;
  /** Editable available sizes array (e.g. ['M', 'L', 'XL']) — empty until confirmed */
  sizes: string[];
  /** Editable available colors array (e.g. ['Marine', 'Noir']) — empty until confirmed */
  colors: string[];
}

export interface GalleryPhoto {
  id: string;
  imageSrc: string;
  title: LocalizedText;
  detailLabel: LocalizedText;
  aspect: 'tall' | 'wide' | 'square';
}

export interface WhatsAppOrderOptions {
  size?: string;
  color?: string;
  note?: string;
}

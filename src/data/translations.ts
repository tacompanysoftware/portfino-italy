import type { Language } from '../types/boutique';

export interface BoutiqueTranslations {
  metaTitle: string;
  nav: {
    home: string;
    collections: string;
    newArrivals: string;
    about: string;
    contact: string;
    shopCollection: string;
    openMenu: string;
    closeMenu: string;
    languageLabel: string;
    switchToDarkMode: string;
    switchToLightMode: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    imageAlt: string;
    crestAlt: string;
  };
  collections: {
    eyebrow: string;
    headline: string;
    subtitle: string;
    exploreCta: string;
  };
  products: {
    eyebrow: string;
    headline: string;
    subtitle: string;
    catalogNote: string;
    pricePending: string;
    sizesLabel: string;
    sizesPending: string;
    colorsLabel: string;
    colorsPending: string;
    viewProduct: string;
    orderWhatsapp: string;
    categories: {
      all: string;
      'new-arrivals': string;
      jackets: string;
      polos: string;
      trousers: string;
      casual: string;
    };
    modal: {
      close: string;
      selectSize: string;
      selectColor: string;
      customSizeLabel: string;
      customSizePlaceholder: string;
      customColorLabel: string;
      customColorPlaceholder: string;
      noteLabel: string;
      notePlaceholder: string;
      messagePreviewLabel: string;
      sendWhatsappOrder: string;
      directOrderDisclaimer: string;
    };
  };
  editorial: {
    eyebrow: string;
    headline: string;
    description: string;
    brandBio: string;
    cta: string;
    storefrontAlt: string;
    lookAlt: string;
    jacketAlt: string;
  };
  gallery: {
    eyebrow: string;
    headline: string;
    subtitle: string;
    expandLabel: string;
    closeLightbox: string;
    previousPhoto: string;
    nextPhoto: string;
    countSeparator: string;
  };
  contact: {
    eyebrow: string;
    headline: string;
    subtitle: string;
    phoneLabel: string;
    whatsappLabel: string;
    whatsappCta: string;
    instagramLabel: string;
    facebookLabel: string;
    addressLabel: string;
    addressValue: string;
    hoursLabel: string;
    hoursValue: string;
  };
  footer: {
    tagline: string;
    navigationTitle: string;
    contactTitle: string;
    copyright: string;
  };
}

export const TRANSLATIONS: Record<Language, BoutiqueTranslations> = {
  fr: {
    metaTitle: 'Portofino Italy — Boutique de Mode Masculine',
    nav: {
      home: 'Accueil',
      collections: 'Collections',
      newArrivals: 'Nouveautés',
      about: 'À Propos',
      contact: 'Contact',
      shopCollection: 'Voir la Collection',
      openMenu: 'Ouvrir le menu',
      closeMenu: 'Fermer le menu',
      languageLabel: 'Langue',
      switchToDarkMode: 'Activer le mode sombre',
      switchToLightMode: 'Activer le mode clair',
    },
    hero: {
      eyebrow: 'ÉLÉGANCE ITALIENNE · OLD MONEY & SPORT CHIC',
      headline: "L'Élégance Est un Art de Vivre.",
      description:
        'Découvrez une collection raffinée de prêt-à-porter masculin contemporain, pensée pour l’assurance, le style et l’élégance au quotidien.',
      primaryCta: 'Découvrir la Collection',
      secondaryCta: 'Commander',
      imageAlt: 'Façade et vitrine illuminée de la boutique Portofino Eleganza Italy',
      crestAlt: 'Emblème officiel Portofino Eleganza Italy',
    },
    collections: {
      eyebrow: 'Nos Univers',
      headline: 'Collections Masculines',
      subtitle:
        'Chaque pièce présentée reflète l’esthétique Portofino Italy : coupes soignées, textures nobles et silhouettes intemporelles.',
      exploreCta: 'Explorer la Collection',
    },
    products: {
      eyebrow: 'Sélection Boutique',
      headline: 'Nouveautés & Pièces Phares',
      subtitle:
        'Parcourez les articles photographiés en boutique. Sélectionnez une pièce pour préciser vos préférences et commander directement via WhatsApp.',
      catalogNote:
        'Les tarifs, tailles et coloris non encore renseignés sont marqués « à confirmer » et modifiables dans le catalogue avant publication.',
      pricePending: 'Prix à définir',
      sizesLabel: 'Tailles',
      sizesPending: 'Tailles : à confirmer',
      colorsLabel: 'Coloris',
      colorsPending: 'Coloris : à confirmer',
      viewProduct: 'Voir le Produit',
      orderWhatsapp: 'Commander via WhatsApp',
      categories: {
        all: 'Tout',
        'new-arrivals': 'Nouveautés',
        jackets: 'Vestes',
        polos: 'Polos',
        trousers: 'Pantalons',
        casual: 'Style Casual',
      },
      modal: {
        close: 'Fermer la fiche produit',
        selectSize: 'Choisir une taille',
        selectColor: 'Choisir un coloris',
        customSizeLabel: 'Taille souhaitée (à confirmer)',
        customSizePlaceholder: 'Ex. M, L, XL ou 42...',
        customColorLabel: 'Coloris ou précision (optionnel)',
        customColorPlaceholder: 'Ex. Marine, Beige, Noir...',
        noteLabel: 'Remarque complémentaire (optionnel)',
        notePlaceholder: 'Question sur la coupe, disponibilité en boutique...',
        messagePreviewLabel: 'Aperçu du message WhatsApp',
        sendWhatsappOrder: 'Envoyer la commande sur WhatsApp',
        directOrderDisclaimer:
          'Commande directe par message WhatsApp — disponibilité et tarif confirmés par notre équipe en boutique.',
      },
    },
    editorial: {
      eyebrow: 'Maison Portofino',
      headline: "L'Art du Vestiaire Masculin Moderne",
      description:
        'Découvrez une approche moderne du style masculin, où détails soignés, silhouettes intemporelles et allure contemporaine se rejoignent.',
      brandBio:
        'Élégance italienne, style Old Money & Sport Chic. Luxe discret. Classe éternelle.',
      cta: 'Explorer le Lookbook',
      storefrontAlt: 'Façade de la boutique Portofino Eleganza Italy',
      lookAlt: 'Tenue masculine coordonnée Portofino Italy',
      jacketAlt: 'Veste zippée bleu marine Portofino Italy sur mannequin',
    },
    gallery: {
      eyebrow: 'Campagne & Lookbook',
      headline: 'Galerie Boutique',
      subtitle:
        'Détails de matières, associations de tenues et sélections photographiées chez Portofino Italy.',
      expandLabel: 'Agrandir',
      closeLightbox: 'Fermer la galerie',
      previousPhoto: 'Photo précédente',
      nextPhoto: 'Photo suivante',
      countSeparator: 'sur',
    },
    contact: {
      eyebrow: 'Boutique & Conciergerie',
      headline: 'Visiter ou Commander',
      subtitle:
        'Notre équipe vous conseille directement par téléphone, WhatsApp ou sur nos comptes officiels Instagram et Facebook.',
      phoneLabel: 'Téléphone',
      whatsappLabel: 'Commande WhatsApp',
      whatsappCta: 'Écrire sur WhatsApp',
      instagramLabel: 'Instagram Officiel',
      facebookLabel: 'Page Facebook',
      addressLabel: 'Adresse de la boutique',
      addressValue: 'Adresse exacte à compléter par la boutique (Algérie)',
      hoursLabel: 'Horaires d’ouverture',
      hoursValue: 'Horaires à confirmer par la boutique',
    },
    footer: {
      tagline:
        'Élégance italienne, style Old Money & Sport Chic. Luxe discret. Classe éternelle.',
      navigationTitle: 'Navigation',
      contactTitle: 'Contact & Réseaux',
      copyright: '© 2026 Portofino Italy. Tous droits réservés.',
    },
  },

  ar: {
    metaTitle: 'بورتوفينو إيطاليا — بوتيك الأزياء الرجالية',
    nav: {
      home: 'الرئيسية',
      collections: 'المجموعات',
      newArrivals: 'وصل حديثاً',
      about: 'من نحن',
      contact: 'اتصل بنا',
      shopCollection: 'تسوق المجموعة',
      openMenu: 'فتح القائمة',
      closeMenu: 'إغلاق القائمة',
      languageLabel: 'اللغة',
      switchToDarkMode: 'تفعيل الوضع الداكن',
      switchToLightMode: 'تفعيل الوضع الفاتح',
    },
    hero: {
      eyebrow: 'أناقة إيطالية · أولد موني وسبورت شيك',
      headline: 'الأناقة أسلوب حياة.',
      description:
        'اكتشف مجموعة منتقاة من الأزياء الرجالية المعاصرة المصممة للثقة والأناقة والرقي اليومي.',
      primaryCta: 'اكتشف المجموعة',
      secondaryCta: 'اطلب الآن',
      imageAlt: 'واجهة وعرض متجر بورتوفينو إليغانزا إيطاليا المضيئة',
      crestAlt: 'الشعار الرسمي لبورتوفينو إيطاليا',
    },
    collections: {
      eyebrow: 'الأقسام المختارة',
      headline: 'مجموعات الأزياء الرجالية',
      subtitle:
        'كل قطعة تعكس هوية بورتوفينو إيطاليا: قصّات متقنة، خامات فاخرة، وإطلالات كلاسيكية متجددة.',
      exploreCta: 'استكشف المجموعة',
    },
    products: {
      eyebrow: 'تشكيلة البوتيك',
      headline: 'وصل حديثاً وقطع مختارة',
      subtitle:
        'تصفح القطع المصوّرة من مجموعتنا. اختر أي منتج لتحديد المقاس أو التفاصيل وإرسال الطلب مباشرة عبر واتساب.',
      catalogNote:
        'الأسعار والمقاسات والألوان غير المحددة حالياً تظهر بصيغة «يُؤكد لاحقاً» ويمكن تعديلها من ملف الكتالوج.',
      pricePending: 'السعر يُؤكد عند الطلب',
      sizesLabel: 'المقاسات',
      sizesPending: 'المقاسات: تُؤكد عند الطلب',
      colorsLabel: 'الألوان',
      colorsPending: 'الألوان: تُؤكد عند الطلب',
      viewProduct: 'عرض المنتج',
      orderWhatsapp: 'اطلب عبر واتساب',
      categories: {
        all: 'الكل',
        'new-arrivals': 'وصل حديثاً',
        jackets: 'سترات وجاكيتات',
        polos: 'تيشيرت بولو',
        trousers: 'سراويل',
        casual: 'إطلالات كاجوال',
      },
      modal: {
        close: 'إغلاق نافذة المنتج',
        selectSize: 'اختر المقاس',
        selectColor: 'اختر اللون',
        customSizeLabel: 'المقاس المطلوب (للاستفسار)',
        customSizePlaceholder: 'مثال: M أو L أو 42...',
        customColorLabel: 'اللون المطلوب (اختياري)',
        customColorPlaceholder: 'مثال: كحلي، بيج، أسود...',
        noteLabel: 'ملاحظات إضافية (اختياري)',
        notePlaceholder: 'استفسار عن المقاس أو التوفر في البوتيك...',
        messagePreviewLabel: 'معاينة رسالة واتساب',
        sendWhatsappOrder: 'إرسال الطلب عبر واتساب',
        directOrderDisclaimer:
          'الطلب مباشر عبر واتساب — يتم تأكيد السعر والتوفر والمقاس من قبل فريق البوتيك.',
      },
    },
    editorial: {
      eyebrow: 'دار بورتوفينو',
      headline: 'فن الأناقة الرجالية المعاصرة',
      description:
        'اكتشف مقاربة حديثة لأسلوب الرجل الأنيق، حيث تجتمع التفاصيل المتقنة والقصّات الخالدة والأناقة العصرية.',
      brandBio:
        'أناقة إيطالية، أسلوب Old Money & Sport Chic. فخامة هادئة ورقي دائم.',
      cta: 'تصفح المعرض',
      storefrontAlt: 'واجهة متجر بورتوفينو إليغانزا إيطاليا',
      lookAlt: 'تنسيق ملابس رجالية من بورتوفينو إيطاليا',
      jacketAlt: 'سترة كحلية بسحاب من بوتيك بورتوفينو إيطاليا',
    },
    gallery: {
      eyebrow: 'المعرض البصري',
      headline: 'إطلالات وتفاصيل البوتيك',
      subtitle:
        'لقطات حقيقية لتنسيقات الملابس والخامات والأحذية من بوتيك بورتوفينو إيطاليا.',
      expandLabel: 'عرض أكبر',
      closeLightbox: 'إغلاق المعرض',
      previousPhoto: 'الصورة السابقة',
      nextPhoto: 'الصورة التالية',
      countSeparator: 'من',
    },
    contact: {
      eyebrow: 'خدمة العملاء والزيارة',
      headline: 'تواصل معنا أو اطلب مباشرة',
      subtitle:
        'فريقنا في خدمتكم عبر الهاتف أو واتساب أو من خلال حساباتنا الرسمية على إنستغرام وفيسبوك.',
      phoneLabel: 'الهاتف',
      whatsappLabel: 'الطلب عبر واتساب',
      whatsappCta: 'تواصل عبر واتساب',
      instagramLabel: 'إنستغرام الرسمي',
      facebookLabel: 'صفحة فيسبوك',
      addressLabel: 'عنوان البوتيك',
      addressValue: 'يُضاف العنوان الدقيق للبوتيك هنا (الجزائر)',
      hoursLabel: 'ساعات العمل',
      hoursValue: 'تُؤكد ساعات العمل من قبل البوتيك',
    },
    footer: {
      tagline:
        'أناقة إيطالية، أسلوب Old Money & Sport Chic. فخامة هادئة ورقي دائم.',
      navigationTitle: 'التنقل',
      contactTitle: 'التواصل والحسابات',
      copyright: '© 2026 بورتوفينو إيطاليا. جميع الحقوق محفوظة.',
    },
  },

  en: {
    metaTitle: 'Portofino Italy — Men’s Fashion Boutique',
    nav: {
      home: 'Home',
      collections: 'Collections',
      newArrivals: 'New Arrivals',
      about: 'About',
      contact: 'Contact',
      shopCollection: 'Shop Collection',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      languageLabel: 'Language',
      switchToDarkMode: 'Switch to dark mode',
      switchToLightMode: 'Switch to light mode',
    },
    hero: {
      eyebrow: 'ITALIAN ELEGANCE · OLD MONEY & SPORT CHIC',
      headline: 'Elegance Is a Way of Life.',
      description:
        'Discover a refined collection of contemporary menswear, designed for confidence, style, and everyday elegance.',
      primaryCta: 'Discover the Collection',
      secondaryCta: 'Shop Now',
      imageAlt: 'Illuminated Portofino Eleganza Italy boutique storefront',
      crestAlt: 'Official Portofino Eleganza Italy Crest',
    },
    collections: {
      eyebrow: 'Curated Wardrobe',
      headline: 'Men’s Clothing Collections',
      subtitle:
        'Explore categories built directly around our boutique pieces—refined outerwear, knitwear, polos, trousers, and casual ensembles.',
      exploreCta: 'Explore Collection',
    },
    products: {
      eyebrow: 'Boutique Selection',
      headline: 'New Arrivals & Featured Pieces',
      subtitle:
        'Browse real garments photographed in our boutique. Select any piece to specify your options and inquire or order directly via WhatsApp.',
      catalogNote:
        'Where prices, sizes, or color options have not yet been supplied, fields remain marked for confirmation and can be edited in the catalog file.',
      pricePending: 'Price upon request',
      sizesLabel: 'Sizes',
      sizesPending: 'Sizes: upon confirmation',
      colorsLabel: 'Colors',
      colorsPending: 'Colors: upon confirmation',
      viewProduct: 'View Product',
      orderWhatsapp: 'Order via WhatsApp',
      categories: {
        all: 'All',
        'new-arrivals': 'New Arrivals',
        jackets: 'Jackets',
        polos: 'Polo Shirts',
        trousers: 'Trousers',
        casual: 'Casual Wear',
      },
      modal: {
        close: 'Close product details',
        selectSize: 'Select Size',
        selectColor: 'Select Color',
        customSizeLabel: 'Preferred Size (for inquiry)',
        customSizePlaceholder: 'e.g. M, L, XL, or 42...',
        customColorLabel: 'Preferred Color (optional)',
        customColorPlaceholder: 'e.g. Navy, Beige, Black...',
        noteLabel: 'Additional Note (optional)',
        notePlaceholder: 'Fit question, boutique availability...',
        messagePreviewLabel: 'WhatsApp Message Preview',
        sendWhatsappOrder: 'Send Order Inquiry on WhatsApp',
        directOrderDisclaimer:
          'Direct WhatsApp boutique order — final availability, sizing, and pricing are confirmed by our team.',
      },
    },
    editorial: {
      eyebrow: 'Casa Portofino',
      headline: 'The Art of Modern Menswear',
      description:
        'Discover a modern approach to men’s style, where refined details, timeless silhouettes, and contemporary fashion come together.',
      brandBio:
        'Italian elegance, Old Money & Sport Chic style. Quiet luxury. Timeless class.',
      cta: 'Explore the Gallery',
      storefrontAlt: 'Portofino Eleganza Italy boutique storefront',
      lookAlt: 'Curated menswear ensemble from Portofino Italy',
      jacketAlt: 'Navy zip-up jacket showcased on mannequin at Portofino Italy',
    },
    gallery: {
      eyebrow: 'Campaign & Lookbook',
      headline: 'Fashion Gallery',
      subtitle:
        'Authentic garment details, coordinated outfits, textures, and boutique displays from Portofino Italy.',
      expandLabel: 'Expand',
      closeLightbox: 'Close gallery',
      previousPhoto: 'Previous photo',
      nextPhoto: 'Next photo',
      countSeparator: 'of',
    },
    contact: {
      eyebrow: 'Boutique & Concierge',
      headline: 'Visit or Order Direct',
      subtitle:
        'Reach our boutique stylists directly by phone, WhatsApp, or through our official Instagram and Facebook pages.',
      phoneLabel: 'Phone',
      whatsappLabel: 'WhatsApp Ordering',
      whatsappCta: 'Message on WhatsApp',
      instagramLabel: 'Official Instagram',
      facebookLabel: 'Official Facebook',
      addressLabel: 'Boutique Address',
      addressValue: 'Verified street address to be added by the boutique',
      hoursLabel: 'Opening Hours',
      hoursValue: 'To be confirmed by the boutique',
    },
    footer: {
      tagline:
        'Italian elegance, Old Money & Sport Chic style. Quiet luxury. Timeless class.',
      navigationTitle: 'Navigation',
      contactTitle: 'Contact & Social',
      copyright: '© 2026 Portofino Italy. All rights reserved.',
    },
  },
};

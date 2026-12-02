import type {
  CollectionItem,
  GalleryPhoto,
  ProductItem,
} from '../types/boutique';

export const BOUTIQUE_CONTACT = {
  brandName: 'PORTOFINO ITALY',
  crestImage: '/assets/aistudio/image_e8856f09.png',
  storefrontImage: '/assets/aistudio/image_c93547d0.png',
  heroImage: '/assets/aistudio/image_c93547d0.png',
  editorialLookImage: '/assets/aistudio/image_cc348eb0.png',
  editorialSecondaryImage: '/assets/aistudio/image_921cf885.png',
  phoneDisplay: '+213 553 59 06 02',
  phoneHref: 'tel:+213553590602',
  whatsappDigits: '213553590602',
  instagramUrl: 'https://www.instagram.com/portofino_italy_/',
  instagramHandle: '@portofino_italy_',
  facebookUrl: 'https://www.facebook.com/share/1CLbMLxVpM/',
  googleMapsUrl: 'https://maps.google.com/?q=Portofino+Italy',
};

export const COLLECTIONS: CollectionItem[] = [
  {
    id: 'jackets',
    name: {
      fr: 'Vestes & Blousons',
      ar: 'سترات وجاكيتات',
      en: 'Jackets & Outerwear',
    },
    description: {
      fr: 'Blousons structurés et gilets matelassés aux lignes sobres et élégantes.',
      ar: 'جاكيتات أنيقة وسترات مبطنة بتفاصيل دقيقة وقصّات عصرية.',
      en: 'Structured zip blousons and quilted gilets crafted for refined layering.',
    },
    imageSrc: '/assets/aistudio/image_921cf885.png',
    imageAlt: {
      fr: 'Veste zippée bleu marine sur mannequin',
      ar: 'سترة كحلية بسحاب على مجسم عرض',
      en: 'Navy zip-up blouson jacket on boutique mannequin',
    },
  },
  {
    id: 'polos',
    name: {
      fr: 'Polos & Mailles',
      ar: 'قمصان بولو وتريكو',
      en: 'Polo Shirts & Knitwear',
    },
    description: {
      fr: 'Polos zippés à motifs graphiques, mailles col montant et pulls jacquard.',
      ar: 'قمصان بولو بسحاب ونقوش هندسية مع قطع تريكو دافئة.',
      en: 'Patterned zip polos, ribbed half-zip knits, and geometric jacquard sweaters.',
    },
    imageSrc: '/assets/aistudio/image_a8596d25.png',
    imageAlt: {
      fr: 'Polos manches longues à col zippé avec denim et baskets blanches',
      ar: 'قمصان بولو بأكمام طويلة منسقة مع جينز وحذاء أبيض',
      en: 'Patterned long-sleeve zip polo shirts paired with dark denim and white sneakers',
    },
  },
  {
    id: 'trousers',
    name: {
      fr: 'Pantalons & Denim',
      ar: 'سراويل وجينز',
      en: 'Trousers & Denim',
    },
    description: {
      fr: 'Pantalons en velours côtelé et denims sombres pour une coupe moderne.',
      ar: 'سراويل مخملية مضلعة وبناطيل جينز داكنة بقصّة متوازنة.',
      en: 'Textured corduroy drawstring trousers and dark-wash denim silhouettes.',
    },
    imageSrc: '/assets/aistudio/image_f9580c26.png',
    imageAlt: {
      fr: 'Pantalon en velours côtelé brun foncé avec baskets en suède',
      ar: 'سروال كوردروي بني داكن منسق مع حذاء جلد سويدي',
      en: 'Dark brown corduroy trousers styled with suede and white leather sneakers',
    },
  },
  {
    id: 'casual',
    name: {
      fr: 'Tenues Casual Chic',
      ar: 'إطلالات كاجوال شيك',
      en: 'Casual Wear',
    },
    description: {
      fr: 'Ensembles complets coordonnés mêlant confort, suède et esprit Sport Chic.',
      ar: 'تنسيقات متكاملة تجمع بين الراحة والجلد السويدي والأسلوب الرياضي الأنيق.',
      en: 'Coordinated everyday ensembles uniting knitwear, denim, and suede footwear.',
    },
    imageSrc: '/assets/aistudio/image_ff84c83b.png',
    imageAlt: {
      fr: 'Cardigan zippé vert forêt associé à un jean Diesel et des baskets',
      ar: 'كارديجان أخضر داكن بسحاب منسق مع جينز ديزل وحذاء رياضي',
      en: 'Forest green zip knit cardigan paired with Diesel denim and low-top sneakers',
    },
  },
  {
    id: 'new-arrivals',
    name: {
      fr: 'Nouveautés Boutique',
      ar: 'وصل حديثاً',
      en: 'New Arrivals',
    },
    description: {
      fr: 'Derniers arrivages de pulls jacquard et sneakers en suède et cuir.',
      ar: 'أحدث القطع الواصلة من كنزات الجاكار والأحذية الجلدية.',
      en: 'Latest boutique drops featuring geometric crewnecks and suede-leather sneakers.',
    },
    imageSrc: '/assets/aistudio/image_51adc4da.png',
    imageAlt: {
      fr: 'Pulls jacquard à motifs géométriques présentés sur portant en boutique',
      ar: 'كنزات صوفية بنقوش هندسية معروضة في البوتيك',
      en: 'Geometric patterned jacquard crewneck sweaters displayed on boutique rack',
    },
  },
];

/**
 * Authentic product showcase built directly from the uploaded boutique photos.
 * Prices, sizes, and colors remain null/empty until confirmed by the boutique owner.
 */
export const PRODUCTS: ProductItem[] = [
  {
    id: 'prod-navy-blouson',
    category: 'jackets',
    isNewArrival: true,
    imageSrc: '/assets/aistudio/image_921cf885.png',
    name: {
      fr: 'Veste Zippée Bleu Marine — Modèle Col Montant',
      ar: 'سترة كحلية بسحاب وياقة مرتفعة',
      en: 'Navy Zip-Up Jacket — Stand Collar',
    },
    shortNote: {
      fr: 'Veste marine à poches à rabat et poignets côtelés. Fiche tarif et tailles modifiable.',
      ar: 'سترة كحلية بجيوب أمامية وأكمام مطاطية. البيانات قابلة للتعديل.',
      en: 'Navy zip blouson with twin flap pockets and ribbed cuffs. Editable price and sizing.',
    },
    price: null,
    sizes: [],
    colors: [],
  },
  {
    id: 'prod-olive-vest-ensemble',
    category: 'jackets',
    isNewArrival: true,
    imageSrc: '/assets/aistudio/image_cc348eb0.png',
    name: {
      fr: 'Ensemble Gilet Matelassé Olive, Maille & Denim',
      ar: 'طقم صدرية زيتية مبطنة مع تريكو وجينز داكن',
      en: 'Olive Quilted Vest, Beige Half-Zip Knit & Denim Set',
    },
    shortNote: {
      fr: 'Gilet sans manches olive, pull col zippé beige, jean sombre et baskets noires.',
      ar: 'صدرية زيتية مبطنة، بلوفر بيج بسحاب، جينز داكن وحذاء أسود.',
      en: 'Olive quilted gilet paired with cream half-zip knit, dark denim, and black sneakers.',
    },
    price: null,
    sizes: [],
    colors: [],
  },
  {
    id: 'prod-forest-cardigan-set',
    category: 'casual',
    isNewArrival: false,
    imageSrc: '/assets/aistudio/image_ff84c83b.png',
    name: {
      fr: 'Cardigan Zippé Vert Forêt, Denim & Sneakers',
      ar: 'كارديجان أخضر داكن بسحاب مع جينز وحذاء',
      en: 'Forest Green Zip Knit, Dark Denim & Sneakers Set',
    },
    shortNote: {
      fr: 'Maille zippée vert forêt associée à un denim foncé et baskets blanches à empiècements.',
      ar: 'كنزة خضراء داكنة بسحاب منسقة مع جينز غامق وحذاء أبيض بتفاصيل زيتية.',
      en: 'Forest green full-zip knit cardigan matched with dark denim and tricolor sneakers.',
    },
    price: null,
    sizes: [],
    colors: [],
  },
  {
    id: 'prod-monogram-polos',
    category: 'polos',
    isNewArrival: true,
    imageSrc: '/assets/aistudio/image_a8596d25.png',
    name: {
      fr: 'Polos Manches Longues à Col Zippé & Motifs',
      ar: 'قمصان بولو بأكمام طويلة وياقة بسحاب',
      en: 'Patterned Long-Sleeve Zip Polo Shirts',
    },
    shortNote: {
      fr: 'Polos à motifs géométriques (crème et vert foncé) présentés avec denim brut et baskets blanches.',
      ar: 'بولو بنقوش هندسية (كريمي وأخضر داكن) مع جينز وحذاء أبيض.',
      en: 'Geometric patterned long-sleeve zip polos in cream and deep green with denim and white sneakers.',
    },
    price: null,
    sizes: [],
    colors: [],
  },
  {
    id: 'prod-corduroy-trousers',
    category: 'trousers',
    isNewArrival: false,
    imageSrc: '/assets/aistudio/image_f9580c26.png',
    name: {
      fr: 'Pantalon Velours Côtelé Brun & Baskets Suède',
      ar: 'سروال مخمل مضلع بني داكن مع حذاء سويدي',
      en: 'Espresso Corduroy Drawstring Trousers & Suede Sneakers',
    },
    shortNote: {
      fr: 'Pantalon en velours côtelé à cordon de serrage coordonné avec des baskets beige et blanc.',
      ar: 'سروال كوردروي بني داكن برباط خصر منسق مع حذاء بيج وأبيض.',
      en: 'Dark brown ribbed corduroy trousers paired with beige suede and white leather sneakers.',
    },
    price: null,
    sizes: [],
    colors: [],
  },
  {
    id: 'prod-jacquard-knit',
    category: 'polos',
    isNewArrival: true,
    imageSrc: '/assets/aistudio/image_51adc4da.png',
    name: {
      fr: 'Pulls Jacquard à Motifs Géométriques',
      ar: 'كنزات جاكار بنقوش هندسية',
      en: 'Geometric Jacquard Crewneck Sweaters',
    },
    shortNote: {
      fr: 'Mailles col rond à motifs géométriques noir, ocre et olive sur portant boutique.',
      ar: 'كنزات صوفية بنقوش هندسية بالأسود والبيج والزيتي.',
      en: 'Statement geometric jacquard knit sweaters in black, ochre, and olive tones.',
    },
    price: null,
    sizes: [],
    colors: [],
  },
  {
    id: 'prod-suede-sneakers',
    category: 'casual',
    isNewArrival: true,
    imageSrc: '/assets/aistudio/image_23de2722.png',
    name: {
      fr: 'Baskets Basses Suède Beige & Cuir Blanc',
      ar: 'حذاء رياضي جلد أبيض وسويد بيج',
      en: 'Beige Suede & White Leather Low-Top Sneakers',
    },
    shortNote: {
      fr: 'Sneakers bicolores en suède beige et cuir blanc sur semelle gomme (boîte ARMÉ).',
      ar: 'حذاء رياضي أنيق من السويد البيج والجلد الأبيض بنعل مطاطي.',
      en: 'Two-tone beige suede and crisp white leather sneakers with gum tread outsole.',
    },
    price: null,
    sizes: [],
    colors: [],
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'gal-navy-jacket',
    imageSrc: '/assets/aistudio/image_921cf885.png',
    title: {
      fr: 'Veste Bleu Marine & Détails Col Montant',
      ar: 'سترة كحلية وتفاصيل الياقة المرتفعة',
      en: 'Navy Zip Blouson & Tailored Pockets',
    },
    detailLabel: {
      fr: 'Détails & Coupe',
      ar: 'تفاصيل القطعة',
      en: 'Clothing Details',
    },
    aspect: 'tall',
  },
  {
    id: 'gal-storefront',
    imageSrc: '/assets/aistudio/image_c93547d0.png',
    title: {
      fr: 'Façade & Vitrine Portofino Eleganza Italy',
      ar: 'واجهة وعرض بوتيك بورتوفينو إيطاليا',
      en: 'Portofino Eleganza Italy Storefront',
    },
    detailLabel: {
      fr: 'Boutique',
      ar: 'البوتيك',
      en: 'Boutique Display',
    },
    aspect: 'wide',
  },
  {
    id: 'gal-olive-set',
    imageSrc: '/assets/aistudio/image_cc348eb0.png',
    title: {
      fr: 'Association Gilet Olive, Maille & Denim',
      ar: 'تنسيق الصدرية الزيتية مع التريكو والجينز',
      en: 'Olive Vest, Knitwear & Denim Combination',
    },
    detailLabel: {
      fr: 'Tenue Coordonnée',
      ar: 'تنسيق متكامل',
      en: 'Outfit Combination',
    },
    aspect: 'square',
  },
  {
    id: 'gal-corduroy-set',
    imageSrc: '/assets/aistudio/image_f9580c26.png',
    title: {
      fr: 'Texture Velours Côtelé & Baskets Suède',
      ar: 'خامة المخمل المضلع مع حذاء السويد',
      en: 'Corduroy Texture & Suede Footwear',
    },
    detailLabel: {
      fr: 'Textures & Matières',
      ar: 'الخامات والأنسجة',
      en: 'Fabrics & Textures',
    },
    aspect: 'square',
  },
  {
    id: 'gal-forest-knit',
    imageSrc: '/assets/aistudio/image_ff84c83b.png',
    title: {
      fr: 'Silhouette Sport Chic Vert Forêt & Denim',
      ar: 'إطلالة سبورت شيك بالأخضر الداكن والجينز',
      en: 'Forest Green Knit & Denim Ensemble',
    },
    detailLabel: {
      fr: 'Sélection Casual',
      ar: 'إطلالة كاجوال',
      en: 'Selected Look',
    },
    aspect: 'tall',
  },
  {
    id: 'gal-jacquard-rack',
    imageSrc: '/assets/aistudio/image_51adc4da.png',
    title: {
      fr: 'Mailles Jacquard & Mur Sneakers en Boutique',
      ar: 'كنزات الجاكار وجدار الأحذية في المتجر',
      en: 'Jacquard Knitwear & Boutique Sneaker Wall',
    },
    detailLabel: {
      fr: 'Collection Maille',
      ar: 'مجموعة التريكو',
      en: 'Knitwear Collection',
    },
    aspect: 'wide',
  },
  {
    id: 'gal-polos-flatlay',
    imageSrc: '/assets/aistudio/image_a8596d25.png',
    title: {
      fr: 'Polos Graphiques Zippés & Baskets Blanches',
      ar: 'قمصان بولو بنقوش هندسية وحذاء أبيض',
      en: 'Patterned Zip Polos & White Sneakers',
    },
    detailLabel: {
      fr: 'Photographie Produit',
      ar: 'تصوير المنتجات',
      en: 'Product Photography',
    },
    aspect: 'square',
  },
  {
    id: 'gal-suede-shoes',
    imageSrc: '/assets/aistudio/image_23de2722.png',
    title: {
      fr: 'Finition Suède Beige & Semelle Gomme',
      ar: 'تفاصيل السويد البيج والنعل المطاطي',
      en: 'Beige Suede & Leather Sneakers',
    },
    detailLabel: {
      fr: 'Chaussures',
      ar: 'أحذية رجالية',
      en: 'Footwear Detail',
    },
    aspect: 'square',
  },
];

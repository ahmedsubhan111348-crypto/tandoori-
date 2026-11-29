export interface MenuItem {
  id: string;
  name: string;
  category: 'Clay Tandoor' | 'Platters' | 'Royal Dum';
  spiceNote: string;
  description: string;
  price: number;
  rating: number;
  reviewCount: number;
  image: string;
  imageClassName?: string;
}

export interface FeatureItem {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  emblem: 'chefs' | 'ingredients' | 'taste' | 'dining';
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  caption: string;
  image: string;
  imageClassName?: string;
  spanClass: string;
}

export const IMAGES = {
  heroFeast: '/src/assets/images/hero_tandoor_feast_1795949463250.jpg',
  interior: '/src/assets/images/about_luxury_interior_1795949464609.jpg',
  tandooriChicken: '/src/assets/images/dish_tandoori_chicken_1795949463997.jpg',
  chickenTikka: '/src/assets/images/dish_chicken_tikka_1795949466125.jpg',
  malaiBoti: '/src/assets/images/dish_malai_boti_1795949466688.jpg',
  chickenBiryani: '/src/assets/images/dish_chicken_biryani_1795949466814.jpg',
};

export const RESTAURANT_INFO = {
  name: 'TANDOORI RESTAURANT',
  tagline: 'PAKISTAN × SAUDI ARABIA · UNITED BY TRADITION. CONNECTED BY TASTE.',
  phone: '+966 11 480 9200',
  phoneRaw: '966114809200',
  whatsappNumber: '966114809200',
  email: 'concierge@tandoorirestaurant.com',
  address: 'Olaya Boulevard, Al Olaya Luxury District, Riyadh 12214',
  hoursWeekday: 'Sun – Thu: 12:30 PM – 12:00 AM',
  hoursWeekend: 'Fri – Sat: 1:00 PM – 1:30 AM',
  mapEmbedUrl:
    'https://www.google.com/maps?q=Al+Olaya+Riyadh+Saudi+Arabia&output=embed',
  mapDirectionsUrl:
    'https://www.google.com/maps/search/?api=1&query=Al+Olaya+Riyadh+Saudi+Arabia',
};

export const FEATURES: FeatureItem[] = [
  {
    number: '01',
    title: 'Expert Chefs',
    subtitle: 'Pakistani Master Ustads',
    description:
      'Trained across royal frontier kitchens, our tandoor masters command 480°C clay ovens by instinct and flame.',
    emblem: 'chefs',
  },
  {
    number: '02',
    title: 'Fresh Ingredients',
    subtitle: 'Daily Sourced',
    description:
      'Prime heritage cuts, stone-ground whole spices, Kashmiri saffron, and garden herbs prepared every morning.',
    emblem: 'ingredients',
  },
  {
    number: '03',
    title: 'Authentic Taste',
    subtitle: '24-Hour Marinade',
    description:
      'Slow-rested spice infusions charred over glowing white oak charcoal for unmistakable smoky depth.',
    emblem: 'taste',
  },
  {
    number: '04',
    title: 'Saudi Hospitality',
    subtitle: 'Premium Majlis Dining',
    description:
      'Candlelit obsidian stone tables, brass architectural screens, and warm Arabian hospitality for memorable evenings.',
    emblem: 'dining',
  },
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'tandoori-chicken',
    name: 'Tandoori Chicken',
    category: 'Clay Tandoor',
    spiceNote: 'Clay Oven · Kashmiri Chili',
    description:
      'Bone-in spring chicken marinated 24 hours in strained yogurt, roasted garlic, and smoked paprika, finished with charred lime and mint chutney.',
    price: 24.0,
    rating: 4.9,
    reviewCount: 248,
    image: IMAGES.tandooriChicken,
  },
  {
    id: 'chicken-tikka',
    name: 'Chicken Tikka',
    category: 'Clay Tandoor',
    spiceNote: 'Cast Iron Sizzler · Saffron Butter',
    description:
      'Succulent boneless thigh morsels skewered over live charcoal embers, basted in saffron clarified butter with charred shallots.',
    price: 22.0,
    rating: 4.9,
    reviewCount: 312,
    image: IMAGES.chickenTikka,
  },
  {
    id: 'malai-boti',
    name: 'Malai Boti',
    category: 'Clay Tandoor',
    spiceNote: 'Velvet Cream · Green Cardamom',
    description:
      'Tender medallions steeped in heavy cream, aged cheddar, white pepper, and cardamom, delicately blistered in the clay tandoor.',
    price: 23.0,
    rating: 4.9,
    reviewCount: 196,
    image: IMAGES.malaiBoti,
  },
  {
    id: 'seekh-kebab',
    name: 'Seekh Kebab',
    category: 'Clay Tandoor',
    spiceNote: 'Brass Skewer · Fresh Coriander',
    description:
      'Hand-minced spiced chicken and lamb blended with ginger, toasted cumin, and green chili, seared crisp on traditional brass skewers.',
    price: 21.0,
    rating: 4.8,
    reviewCount: 184,
    image: IMAGES.heroFeast,
    imageClassName: 'object-[18%_74%] scale-[1.52] group-hover:scale-[1.6]',
  },
  {
    id: 'chicken-biryani',
    name: 'Chicken Biryani',
    category: 'Royal Dum',
    spiceNote: 'Copper Handi · Aged Basmati',
    description:
      'Fragrant saffron and rosewater basmati rice slow-steamed under pastry seal with spiced tandoori chicken, crispy onions, and toasted cashews.',
    price: 25.0,
    rating: 5.0,
    reviewCount: 279,
    image: IMAGES.chickenBiryani,
  },
  {
    id: 'bbq-platter',
    name: 'BBQ Platter',
    category: 'Platters',
    spiceNote: 'Grand Feast · Serves 2–3',
    description:
      'Our royal slate showcase uniting Tandoori Chicken, Chicken Tikka, Seekh Kebabs, garlic naan, sumac onions, and house chutneys.',
    price: 54.0,
    rating: 5.0,
    reviewCount: 415,
    image: IMAGES.heroFeast,
    imageClassName: 'object-[54%_68%] scale-[1.12] group-hover:scale-[1.18]',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'tandoor-preparation',
    title: 'Traditional Clay Tandoor & Live Fire',
    category: 'Live BBQ Preparation',
    caption:
      'Artisan clay ovens glowing at 480°C sear naan and skewers with unmistakable wood-ember aroma.',
    image: IMAGES.heroFeast,
    imageClassName: 'object-[80%_35%] scale-[1.18]',
    spanClass: 'md:col-span-7 md:row-span-2 min-h-[280px] md:min-h-[440px]',
  },
  {
    id: 'restaurant-interior',
    title: 'Saudi-Inspired Majlis Dining Hall',
    category: 'Restaurant Interiors',
    caption:
      'Brushed brass latticework, dark stone tables, and warm amber lighting frame every evening.',
    image: IMAGES.interior,
    imageClassName: 'object-[70%_50%]',
    spanClass: 'md:col-span-5 min-h-[220px]',
  },
  {
    id: 'fresh-grilled-chicken',
    title: 'Charcoal-Kissed Tandoori Chicken',
    category: 'Pakistani Heritage',
    caption:
      'Finished tableside with smoky char, lime zest, and emerald mint-coriander chutney.',
    image: IMAGES.tandooriChicken,
    spanClass: 'md:col-span-5 min-h-[220px]',
  },
  {
    id: 'saffron-handi-biryani',
    title: 'Royal Copper Handi Dum Biryani',
    category: 'Pakistani & Saudi Inspiration',
    caption:
      'Aged basmati infused with Kashmiri saffron, toasted cashews, and rosewater aroma.',
    image: IMAGES.chickenBiryani,
    spanClass: 'md:col-span-6 min-h-[240px]',
  },
  {
    id: 'royal-bbq-platter',
    title: 'The Grand Charcoal BBQ Feast',
    category: 'Premium Dining',
    caption:
      'Seekh kebabs, tandoori quarters, tikka skewers, and blistered naan arranged on volcanic slate.',
    image: IMAGES.heroFeast,
    imageClassName: 'object-[42%_65%] scale-[1.1]',
    spanClass: 'md:col-span-6 min-h-[240px]',
  },
];

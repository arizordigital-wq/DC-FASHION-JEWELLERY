export type EnquiryType =
  | 'Jewellery Enquiry'
  | 'Bridal Collection'
  | 'Product Information'
  | 'Store Visit'
  | 'Other';

export interface StoreConfig {
  announcementMessage: string;
  businessHours: string;
  hoursVerified: boolean;
  hoursNote: string;
  whatsappConfirmed: boolean;
  googleReviewsUrl: string;
  instagramUrl: string;
  enabledCategories: string[];
  updatedAt: string;
}

export interface CategoryItem {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  editorialIntro: string;
  heroImage?: string;
  motif: 'bridal' | 'ad' | 'earrings' | 'necklace' | 'bangles' | 'rings' | 'party' | 'daily';
  featuredOnHome: boolean;
  occasionFocus: string;
}

export interface ProductGalleryImage {
  src: string;
  alt: string;
  caption: string;
  cropPosition?: string;
}

export interface ProductItem {
  slug: string;
  name: string;
  categorySlug: string;
  categoryName: string;
  collectionSlugs: string[];
  jewelleryType: string;
  occasion: string[];
  designStyle: 'Traditional' | 'Contemporary' | 'Royal Heritage' | 'Bridal Statement';
  colour: string;
  shortDescription: string;
  description: string;
  stylingNotes: string[];
  primaryImage: string;
  galleryImages: ProductGalleryImage[];
  price: number | null;
  isNewArrival: boolean;
  isFeatured: boolean;
  isIllustrative: boolean;
}

export interface CustomerEnquiry {
  id: string;
  name: string;
  phone: string;
  email: string;
  enquiryType: EnquiryType;
  productSlug: string;
  productName: string;
  message: string;
  createdAt: string;
  status: 'received';
}

export interface FeedbackTheme {
  id: string;
  title: string;
  summary: string;
  aspect: string;
}

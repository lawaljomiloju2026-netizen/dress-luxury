export type PreferredContactMethod = 'Phone Call' | 'Email' | 'WhatsApp';

export type EnquiryType =
  | 'Product Pricing'
  | 'Product Availability'
  | 'Custom Clothing'
  | 'Bulk Orders'
  | 'Fabric and Textile Enquiries'
  | 'General Enquiry';

export type ClothingCategory =
  | "Men's Fashion"
  | "Women's Fashion"
  | 'Traditional and Native Wear'
  | 'Corporate and Formal Wear'
  | 'Casual Wear'
  | 'Fabrics and Textiles'
  | 'Custom-Made Outfits'
  | 'Special Occasion Clothing'
  | 'Ready-to-wear Clothing'
  | 'Other';

export type EnquiryStatus = 'new' | 'in_progress' | 'responded' | 'archived';

export interface Enquiry {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  category: string;
  enquiryType: EnquiryType;
  preferredContact: PreferredContactMethod;
  quantity?: string;
  budgetRange?: string;
  subject: string;
  message: string;
  status: EnquiryStatus;
  staffNotes?: string;
  createdAt: string;
}

export interface BusinessConfig {
  businessName: string;
  tagline: string;
  phone: string;
  whatsappNumber: string; // digits only or with + for wa.me links
  whatsappDisplay: string;
  email: string;
  address: string;
  city: string;
  country: string;
  openingHours: string;
  socialLinks: {
    instagram: string;
    facebook: string;
    tiktok: string;
    linkedin: string;
  };
}

export interface ProductItem {
  id: string;
  title: string;
  category: string;
  description: string;
  details: string[];
  image: string;
  badge?: string;
  priceNote: string;
  available: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  image: string;
  caption: string;
  details?: string;
}

export interface TestimonialItem {
  id: string;
  clientName: string;
  roleOrOccasion: string;
  quote: string;
  rating: number;
  outfitType: string;
  isDemo?: boolean;
}

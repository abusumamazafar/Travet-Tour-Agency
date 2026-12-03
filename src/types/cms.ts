export type UmrahCategory = 'Economy' | 'Standard' | 'Premium' | 'Family';

export interface UmrahPackage {
  id: string;
  slug: string;
  title: string;
  category: UmrahCategory;
  durationPlaceholder: string;
  makkahAccommodation: string;
  madinahAccommodation: string;
  flightIncluded: boolean;
  flightNote: string;
  transportIncluded: boolean;
  transportNote: string;
  visaIncluded: boolean;
  visaNote: string;
  pricePlaceholder: string;
  imageUrl: string;
  summary: string;
  highlights: string[];
  isSample: boolean;
  featured: boolean;
}

export interface CoreServiceContent {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  features: string[];
  ctaLabel: string;
  imageUrl: string;
  whatsappMessage: string;
}

export interface Testimonial {
  id: string;
  customerName: string;
  city: string;
  serviceUsed: string;
  feedback: string;
  rating: number;
  isPlaceholder: boolean;
}

export interface OfficeLocation {
  label: string;
  address: string;
  city: string;
  mapsQuery: string;
  lat: number;
  lng: number;
}

export interface ContactInfo {
  companyName: string;
  tagline: string;
  email: string;
  phones: string[];
  whatsappNumbers: {
    display: string;
    international: string;
    label: string;
  }[];
  headOffice: OfficeLocation;
  siteOffice: OfficeLocation;
  socialLinks: {
    facebook: string;
    instagram: string;
    linkedin: string;
    youtube: string;
  };
}

export type InquiryType =
  | 'umrah'
  | 'hajj'
  | 'flight'
  | 'hotel'
  | 'visa'
  | 'transport'
  | 'package'
  | 'contact';

export type RecordStatus = 'New' | 'In Review' | 'Quoted' | 'Confirmed' | 'Closed';

export interface InquiryRecord {
  id: string;
  referenceCode: string;
  type: InquiryType;
  status: RecordStatus;
  createdAt: string;
  contactName?: string;
  contactNumber: string;
  whatsappNumber?: string;
  email?: string;
  details: Record<string, string | number | boolean>;
  sourcePage?: string;
}

export interface B2BApplication {
  id: string;
  referenceCode: string;
  status: RecordStatus;
  createdAt: string;
  agencyName: string;
  contactPerson: string;
  city: string;
  businessAddress: string;
  mobileNumber: string;
  whatsappNumber: string;
  email: string;
  licenseDetails: string;
  servicesRequired: string[];
  message: string;
  consentGiven: boolean;
}

export interface PublicCmsContent {
  packages: UmrahPackage[];
  services: CoreServiceContent[];
  testimonials: Testimonial[];
  contactInfo: ContactInfo;
}

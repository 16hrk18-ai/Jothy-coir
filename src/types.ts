export interface Product {
  id: string;
  name: string;
  description: string;
  image: string;
  details: string[];
  specs: {
    moisture: string;
    ecRange: string;
    expansion: string;
    ph: string;
  };
}

export interface QAStandard {
  id: string;
  title: string;
  description: string;
  iconName: 'ShieldCheck' | 'FlaskConical' | 'Truck' | 'Award' | 'Settings' | 'Sparkles';
}

export interface Stat {
  id: string;
  label: string;
  targetValue: number;
  displayText: string;
  prefix?: string;
  suffix?: string;
}

export interface GalleryItem {
  id: string;
  category: 'processing' | 'inventory';
  title: string;
  description: string;
  image: string;
}

export interface InquiryFormData {
  companyName: string;
  importRegion: string;
  contactPerson: string;
  businessPhone: string;
  productCategory: string;
  estimatedTonnage: string;
  shippingPreference: string;
  corporateEmail: string;
  technicalNeeds: string;
}

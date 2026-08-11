export interface ServiceItem {
  id: string;
  title: string;
  category: 'manicure' | 'pedicure' | 'gel' | 'acrylic' | 'extensions' | 'art' | 'care';
  shortDesc: string;
  fullDesc: string;
  duration: string;
  highlights: string[];
  priceNote: string; // "Contact us for pricing" / "Call for details" as mandated
  popular?: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'all' | 'manicure' | 'pedicure' | 'gel' | 'art' | 'salon';
  imageUrl: string;
  tag: string;
}

export interface WhyUsReason {
  id: string;
  icon: string;
  title: string;
  description: string;
}

export interface AppointmentRequest {
  id: string;
  name: string;
  phone: string;
  email: string;
  service: string;
  date: string;
  time: string;
  notes?: string;
  createdAt: string;
}

export interface BusinessInfo {
  name: string;
  address: string;
  street: string;
  cityStateZip: string;
  phone: string;
  phoneFormatted: string;
  mapsUrl: string;
  hours: {
    day: string;
    hours: string;
  }[];
}

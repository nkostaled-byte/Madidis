export type PageType = 'home' | 'equipment' | 'services' | 'about' | 'projects' | 'contact' | 'privacy' | '404';

export interface EquipmentItem {
  id: string;
  name: string;
  category: 'compaction' | 'earthmoving' | 'lifting' | 'paving' | 'generators' | 'tools';
  categoryLabel: string;
  image: string;
  badge?: string;
  operatingWeight: string; // e.g. "75 kg", "12.5 Ton"
  powerOutput: string; // e.g. "3.0 kW Honda GX160", "98 kW CAT C4.4"
  fuelType: 'Petrol' | 'Diesel' | 'Electric' | 'Hydraulic';
  dailyRate: number; // in ZAR / USD
  weeklyRate: number;
  availability: 'Available' | 'On Site' | 'Limited Stock';
  wetHireAvailable: boolean; // Includes certified operator
  shortDesc: string;
  fullDesc: string;
  specs: {
    label: string;
    value: string;
  }[];
  features: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: 'Civil Infrastructure' | 'Roadworks & Compaction' | 'Mining Support' | 'Commercial Earthworks' | 'Water Infrastructure';
  location: string;
  client: string;
  duration: string;
  completionDate: string;
  image: string;
  galleryImages?: string[];
  description: string;
  equipmentDeployed: string[];
  keyMetrics: { label: string; value: string }[];
}

export interface ServiceItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  iconName: string;
  image: string;
  features: string[];
  industriesServed: string[];
  highlights: { label: string; value: string }[];
}

export interface QuoteFormData {
  equipmentIds: string[];
  hireType: 'dry' | 'wet'; // Dry = Machine only, Wet = Machine + Certified Operator
  startDate: string;
  durationDays: number;
  siteLocation: string;
  companyName: string;
  contactName: string;
  email: string;
  phone: string;
  additionalNotes?: string;
}

export interface QuoteEstimate {
  quoteReference: string;
  items: {
    equipment: EquipmentItem;
    dailyRate: number;
    subtotal: number;
  }[];
  operatorCostPerDay: number;
  transportFeeEstimate: number;
  vatAmount: number;
  estimatedTotal: number;
  durationDays: number;
  hireType: 'dry' | 'wet';
}

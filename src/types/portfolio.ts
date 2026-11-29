export interface DemoProject {
  id: number;
  slug: string;
  name: string;
  category: string;
  shortDescription: string;
  highlights: string[];
  palette: {
    bg: string;
    surface: string;
    accent: string;
    text: string;
    muted: string;
  };
  typography: {
    display: string;
    body: string;
  };
  imageUrl?: string;
  conceptBadge: string;
  previewTagline: string;
  interactiveFeatures: string[];
}

export interface PersonalProfile {
  name: string;
  role: string;
  brand: string;
  location: string;
  shortLocation: string;
  availability: string;
  email: string;
  whatsappNumber: string;
  whatsappDisplay: string;
  whatsappUrl: string;
  linkedinUrl: string;
  githubUrl: string;
  photoUrl: string;
  aboutHeading: string;
  aboutParagraphs: string[];
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  plainSummary: string;
  bestFor: string;
  accentColor: string;
  deliverables: string[];
  demoType:
    | 'business'
    | 'ecommerce'
    | 'portfolio'
    | 'landing'
    | 'redesign'
    | 'uiux'
    | 'maintenance';
}

export interface ProcessStep {
  step: string;
  title: string;
  subtitle: string;
  description: string;
  outcome: string;
  accent: string;
}

export interface PricingTier {
  id: string;
  name: string;
  priceInr: number;
  formattedPrice: string;
  summary: string;
  deliveryNote: string;
  accent: string;
  featured?: boolean;
  inclusions: string[];
}

export interface InquiryFormState {
  fullName: string;
  email: string;
  businessName: string;
  websiteType: string;
  budgetRange: string;
  description: string;
}

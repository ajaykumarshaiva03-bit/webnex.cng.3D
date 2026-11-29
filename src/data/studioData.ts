import {
  PersonalProfile,
  PricingTier,
  ProcessStep,
  ServiceItem,
} from '../types/portfolio';

/**
 * Centralized personal profile configuration.
 * Edit the values below to update AJAY Kumar's details across the entire site.
 */
export const PERSONAL_PROFILE: PersonalProfile = {
  name: 'AJAY Kumar',
  role: 'Web Designer & Developer',
  brand: 'WEBNEX.CNG',
  location: 'Chamarajanagar, Karnataka, India',
  shortLocation: 'Chamarajanagar, Karnataka',
  availability: 'Open for new website projects',
  email: 'ajaykumarshaiva03@gmail.com',
  whatsappNumber: '917996347359',
  whatsappDisplay: '+91 7996347359',
  whatsappUrl: 'https://wa.me/917996347359',
  linkedinUrl: 'https://www.linkedin.com',
  githubUrl: 'https://github.com',
  photoUrl: '/assets/aistudio/me_3db8da2a.png',
  aboutHeading: "Hi, I'm Ajay",
  aboutParagraphs: [
    "Hi, I'm Ajay, a Web Designer and Developer from Chamarajanagar, Karnataka. I enjoy creating modern, attractive and user-friendly websites that help businesses build their online presence.",
    'I work with HTML, CSS, JavaScript and React to turn ideas into responsive digital experiences. My goal is to create websites that look professional, work smoothly and provide a great experience for every visitor.',
  ],
};

export const DEFAULT_PROFILE = PERSONAL_PROFILE;

export const WHATSAPP_NUMBER = PERSONAL_PROFILE.whatsappNumber;
export const WHATSAPP_DISPLAY = PERSONAL_PROFILE.whatsappDisplay;
export const WHATSAPP_URL = PERSONAL_PROFILE.whatsappUrl;
export const CONTACT_EMAIL = PERSONAL_PROFILE.email;
export const WHATSAPP_DEFAULT_MESSAGE =
  'Hello Ajay! I visited WEBNEX.CNG and would like to discuss building a website.';

export function buildWhatsAppUrl(customMessage?: string): string {
  if (!customMessage) return PERSONAL_PROFILE.whatsappUrl;
  return `${PERSONAL_PROFILE.whatsappUrl}?text=${encodeURIComponent(customMessage)}`;
}

export interface TechnicalSkillItem {
  id: 'html' | 'css' | 'javascript' | 'react';
  name: string;
  tag: string;
  color: string;
  detail: string;
}

export const SKILLS_LIST: TechnicalSkillItem[] = [
  {
    id: 'html',
    name: 'HTML',
    tag: 'Structure & Semantics',
    color: '#DBEAFE',
    detail: 'Clean semantic page structure, accessible headings, and search-friendly content markup.',
  },
  {
    id: 'css',
    name: 'CSS',
    tag: 'Layout & Visual Craft',
    color: '#EFF6FF',
    detail: 'Responsive layouts, clean whitespace, balanced typography, and smooth hover transitions.',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    tag: 'Interactivity & Logic',
    color: '#DBEAFE',
    detail: 'Interactive navigation, form validation, dynamic filtering, and smooth user workflows.',
  },
  {
    id: 'react',
    name: 'React',
    tag: 'Component Architecture',
    color: '#EFF6FF',
    detail: 'Fast, modular user interfaces built with reusable components and smooth page views.',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'business-websites',
    number: '01',
    title: 'Business Website Development',
    plainSummary:
      'A clear, trustworthy website that explains what your business does and helps local customers contact or visit you easily.',
    bestFor: 'Clinics, restaurants, real estate, coaching centers & local shops',
    accentColor: '#DBEAFE',
    deliverables: [
      'Mobile-friendly multi-section layout',
      'Direct WhatsApp & call buttons',
      'Google Maps & basic search setup',
    ],
    demoType: 'business',
  },
  {
    id: 'ecommerce-websites',
    number: '02',
    title: 'E-commerce Websites',
    plainSummary:
      'An online store where visitors can browse your products, pick sizes or flavours, add items to a cart, and place orders smoothly.',
    bestFor: 'Clothing brands, bakeries, boutiques & retail stores',
    accentColor: '#DBEAFE',
    deliverables: [
      'Clean product catalogue & filters',
      'Interactive cart & checkout flow',
      'Easy product photo & price layout',
    ],
    demoType: 'ecommerce',
  },
  {
    id: 'portfolio-websites',
    number: '03',
    title: 'Portfolio Websites',
    plainSummary:
      'A showcase crafted around your visual work—whether photography, interiors, architecture, or creative services—so clients trust your taste immediately.',
    bestFor: 'Photographers, interior designers, architects & creators',
    accentColor: '#DBEAFE',
    deliverables: [
      'Gallery & fullscreen project viewer',
      'Personal story & studio bio',
      'Fast booking & inquiry form',
    ],
    demoType: 'portfolio',
  },
  {
    id: 'landing-pages',
    number: '04',
    title: 'Landing Page Development',
    plainSummary:
      'A single focused page designed to turn ad or social media visitors into inquiries, bookings, or sign-ups without distractions.',
    bestFor: 'New launches, seasonal offers, events & lead campaigns',
    accentColor: '#DBEAFE',
    deliverables: [
      'Clear headline & offer structure',
      'Interactive estimator or booking widget',
      'Fast load time for ad traffic',
    ],
    demoType: 'landing',
  },
  {
    id: 'website-redesign',
    number: '05',
    title: 'Website Redesign',
    plainSummary:
      'Turn an outdated, hard-to-read, or slow website into a fresh, modern experience that looks great on every phone and laptop.',
    bestFor: 'Established businesses with an older site',
    accentColor: '#DBEAFE',
    deliverables: [
      'Modern typography & colour refresh',
      'Cleaner navigation for visitors',
      'Mobile layout & speed improvements',
    ],
    demoType: 'redesign',
  },
  {
    id: 'ui-ux-design',
    number: '06',
    title: 'UI/UX Design',
    plainSummary:
      'Careful planning of every button, screen, and user step before coding begins—so visitors never feel lost or confused.',
    bestFor: 'Startups, web apps & custom booking flows',
    accentColor: '#DBEAFE',
    deliverables: [
      'Screen-by-screen visual layouts',
      'Interactive clickable flow',
      'Accessible contrast & readable text',
    ],
    demoType: 'uiux',
  },
  {
    id: 'website-maintenance',
    number: '07',
    title: 'Website Maintenance',
    plainSummary:
      'Ongoing updates when you need new photos, festival offers, price changes, or technical health checks without stress.',
    bestFor: 'Growing businesses wanting reliable ongoing support',
    accentColor: '#DBEAFE',
    deliverables: [
      'Text, offer & photo updates',
      'Broken-link & mobile checks',
      'Performance & backup care',
    ],
    demoType: 'maintenance',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'DISCOVER',
    subtitle: "Understand the client's business and goals",
    description:
      'We start with a simple conversation about your business, your customers, and what action you want visitors to take when they land on your site.',
    outcome: 'Clear project goals & target audience map',
    accent: '#DBEAFE',
  },
  {
    step: '02',
    title: 'PLAN',
    subtitle: 'Plan the website structure and content',
    description:
      'I organize the pages, sections, and customer journey in plain language so every visitor finds prices, services, and contact options effortlessly.',
    outcome: 'Section blueprint & content checklist',
    accent: '#DBEAFE',
  },
  {
    step: '03',
    title: 'DESIGN',
    subtitle: 'Create a beautiful user-friendly design',
    description:
      'Your brand colours, typography, interactive elements, and layout come together so the site looks original and works comfortably on phones and desktops.',
    outcome: 'Custom visual style & interactive preview',
    accent: '#DBEAFE',
  },
  {
    step: '04',
    title: 'DEVELOP',
    subtitle: 'Build and test the website',
    description:
      'I write clean, responsive code, wire up forms, WhatsApp links, and smooth animations, and test every screen size and browser navigation path.',
    outcome: 'Fast, tested interactive website build',
    accent: '#DBEAFE',
  },
  {
    step: '05',
    title: 'LAUNCH',
    subtitle: 'Publish the finished website',
    description:
      'Once you review and approve everything, we connect your domain, double-check speed and links, and take your digital home live.',
    outcome: 'Live website ready for customers',
    accent: '#DBEAFE',
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'starter',
    name: 'Starter Website',
    priceInr: 4999,
    formattedPrice: '₹4,999',
    summary: 'Ideal for solo professionals or local shops needing a clean online presence fast.',
    deliveryNote: '1-page responsive showcase',
    accent: '#F5F7FA',
    inclusions: [
      'Custom 1-page scrolling website',
      'Mobile & desktop responsive layout',
      'Direct WhatsApp & call integration',
      'Contact inquiry section',
      'Basic search engine metadata',
    ],
  },
  {
    id: 'business',
    name: 'Business Website',
    priceInr: 9999,
    formattedPrice: '₹9,999',
    summary: 'Built for growing businesses that want multiple sections, strong storytelling, and lead conversion.',
    deliveryNote: 'Up to 5 structured pages',
    accent: '#DBEAFE',
    featured: true,
    inclusions: [
      'Up to 5 custom-designed pages',
      'Custom brand palette & typography',
      'Interactive service / menu showcase',
      'WhatsApp + custom lead inquiry form',
      'Smooth scroll & hover animations',
      'Speed & mobile usability optimization',
    ],
  },
  {
    id: 'premium',
    name: 'Premium Website',
    priceInr: 19999,
    formattedPrice: '₹19,999',
    summary: 'An unforgettable custom-crafted flagship website tailored for standout brands and online stores.',
    deliveryNote: 'Up to 10 pages + interactive flows',
    accent: '#F5F7FA',
    inclusions: [
      'Up to 10 bespoke pages or store views',
      'Interactive booking or custom configurator',
      'E-commerce catalogue & cart experience',
      'Custom motion & page transitions',
      'Priority revisions & launch checklist',
      '30-day post-launch adjustment support',
    ],
  },
];

export const ESTIMATOR_CONFIG = {
  websiteTypes: [
    { id: 'landing', label: 'Single Landing Page', basePrice: 4999 },
    { id: 'business', label: 'Business Website', basePrice: 8999 },
    { id: 'portfolio', label: 'Creative Portfolio', basePrice: 9999 },
    { id: 'ecommerce', label: 'E-Commerce Store', basePrice: 15999 },
  ],
  pagePricePerExtraPage: 1000,
  includedPages: 3,
  designLevels: [
    { id: 'clean', label: 'Clean Minimal', multiplierPrice: 0 },
    { id: 'editorial', label: 'Custom Brand Editorial', multiplierPrice: 2500 },
    { id: 'interactive', label: 'Interactive & Custom Motion', multiplierPrice: 5000 },
  ],
  features: [
    { id: 'whatsapp', label: 'WhatsApp Quick Lead Flow', price: 0 },
    { id: 'booking', label: 'Appointment / Table Booking UI', price: 2000 },
    { id: 'catalog', label: 'Product Filter & Cart Drawer', price: 3500 },
    { id: 'calculator', label: 'Interactive Price / EMI Tool', price: 2500 },
    { id: 'seo', label: 'Local SEO & Speed Setup', price: 1500 },
    { id: 'multilingual', label: 'Bilingual Content Layout', price: 3000 },
  ],
};

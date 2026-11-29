import { DemoProject } from '../types/portfolio';

export const DEMO_CONCEPT_LABEL = 'DEMO CONCEPT BY WEBNEX.CNG';

export const DEMO_PROJECTS: DemoProject[] = [
  {
    id: 1,
    slug: 'nova-fashion',
    name: 'Nova Fashion',
    category: 'Fashion E-Commerce',
    shortDescription:
      'An editorial clothing storefront with lookbook draping, size selection, and a live slide-out shopping bag.',
    highlights: [
      'Editorial asymmetric lookbook grid',
      'Interactive garment size & colour swatches',
      'Slide-over cart drawer with live INR subtotal',
    ],
    palette: {
      bg: '#FAF8F5',
      surface: '#FFFFFF',
      accent: '#C8A97E',
      text: '#141413',
      muted: '#6E6B65',
    },
    typography: {
      display: 'Playfair Display',
      body: 'Plus Jakarta Sans',
    },
    imageUrl: '/src/assets/images/demo_nova_fashion_1795952655706.jpg',
    conceptBadge: DEMO_CONCEPT_LABEL,
    previewTagline: 'Architectural tailoring & slow-crafted linen.',
    interactiveFeatures: ['Category filter', 'Size & colour picker', 'Live shopping bag'],
  },
  {
    id: 2,
    slug: 'taste-hub',
    name: 'Taste Hub',
    category: 'Restaurant Website',
    shortDescription:
      'A candlelit fine-dining concept featuring course-by-course tasting menus and instant table reservation.',
    highlights: [
      'Dark stoneware palette with warm amber contrast',
      'Course switcher (Starters, Mains, Desserts, Pairings)',
      'Interactive table booking & guest count selector',
    ],
    palette: {
      bg: '#161210',
      surface: '#211B17',
      accent: '#F59E0B',
      text: '#F7F1E8',
      muted: '#B5A89B',
    },
    typography: {
      display: 'Fraunces',
      body: 'DM Sans',
    },
    imageUrl: '/src/assets/images/demo_taste_hub_1795952656226.jpg',
    conceptBadge: DEMO_CONCEPT_LABEL,
    previewTagline: 'Wood-fired seasonal plates & saffron infusions.',
    interactiveFeatures: ['Course menu tabs', 'Dietary filter', 'Table reservation flow'],
  },
  {
    id: 3,
    slug: 'luxe-estates',
    name: 'Luxe Estates',
    category: 'Real Estate Website',
    shortDescription:
      'An architectural property showcase built for luxury villas, penthouses, and private site-visit scheduling.',
    highlights: [
      'Full-bleed twilight architectural hero',
      'Property type filter & interactive EMI calculator',
      'Private viewing request workflow',
    ],
    palette: {
      bg: '#F7F7F4',
      surface: '#FFFFFF',
      accent: '#0284C7',
      text: '#0F172A',
      muted: '#64748B',
    },
    typography: {
      display: 'Cormorant Garamond',
      body: 'Manrope',
    },
    imageUrl: '/src/assets/images/demo_luxe_estates_1795952656175.jpg',
    conceptBadge: DEMO_CONCEPT_LABEL,
    previewTagline: 'Cantilevered coastal residences & private estates.',
    interactiveFeatures: ['Residence filter', 'EMI estimator', 'Tour scheduler'],
  },
  {
    id: 4,
    slug: 'glow-beauty',
    name: 'Glow Beauty',
    category: 'Beauty Salon Website',
    shortDescription:
      'A serene botanical skin and hair studio concept with treatment pricing and real-time slot booking.',
    highlights: [
      'Soft rose & plum editorial warmth',
      'Service tabs for Skin, Hair, Bridal & Rituals',
      'Stylist selection & appointment slot picker',
    ],
    palette: {
      bg: '#FFF7FA',
      surface: '#FFFFFF',
      accent: '#E11D48',
      text: '#3B1D2A',
      muted: '#7E5768',
    },
    typography: {
      display: 'Fraunces',
      body: 'Plus Jakarta Sans',
    },
    conceptBadge: DEMO_CONCEPT_LABEL,
    previewTagline: 'Botanical skincare rituals & modern bridal styling.',
    interactiveFeatures: ['Treatment menu', 'Stylist selector', 'Slot booking'],
  },
  {
    id: 5,
    slug: 'technova',
    name: 'Technova',
    category: 'Technology Company',
    shortDescription:
      'A high-precision B2B cloud and automation platform concept with interactive architecture explorer.',
    highlights: [
      'Crisp grid layout with monospace technical metrics',
      'Interactive system node inspector',
      'Monthly vs. Annual cloud tier switch',
    ],
    palette: {
      bg: '#0B1020',
      surface: '#121931',
      accent: '#38BDF8',
      text: '#F8FAFC',
      muted: '#94A3B8',
    },
    typography: {
      display: 'Space Grotesk',
      body: 'JetBrains Mono',
    },
    conceptBadge: DEMO_CONCEPT_LABEL,
    previewTagline: 'Distributed edge infrastructure for modern teams.',
    interactiveFeatures: ['Node inspector', 'Billing toggle', 'API sandbox preview'],
  },
  {
    id: 6,
    slug: 'fitzone',
    name: 'FitZone',
    category: 'Gym & Fitness Website',
    shortDescription:
      'An energetic athletic club concept featuring live class timetables, coach profiles, and macro calculators.',
    highlights: [
      'Condensed athletic typography & electric lime accents',
      'Day-of-week & training style timetable filter',
      'Interactive BMI & daily calorie target calculator',
    ],
    palette: {
      bg: '#101214',
      surface: '#1A1E23',
      accent: '#C5FF4A',
      text: '#FFFFFF',
      muted: '#9CA3AF',
    },
    typography: {
      display: 'Barlow Condensed',
      body: 'DM Sans',
    },
    conceptBadge: DEMO_CONCEPT_LABEL,
    previewTagline: 'Strength conditioning, turf sprints & recovery.',
    interactiveFeatures: ['Timetable filter', 'Fitness calculator', 'Trial pass claim'],
  },
  {
    id: 7,
    slug: 'educore',
    name: 'EduCore',
    category: 'Education Platform',
    shortDescription:
      'A structured online learning portal concept with interactive syllabus accordions and sample quiz checks.',
    highlights: [
      'Calm indigo & bright paper legibility',
      'Track switcher (Design, Code, Business)',
      'Interactive syllabus progress & mini-quiz preview',
    ],
    palette: {
      bg: '#F4F7FF',
      surface: '#FFFFFF',
      accent: '#4F46E5',
      text: '#1E1B4B',
      muted: '#5B597A',
    },
    typography: {
      display: 'Outfit',
      body: 'Plus Jakarta Sans',
    },
    conceptBadge: DEMO_CONCEPT_LABEL,
    previewTagline: 'Guided cohort learning built for practical mastery.',
    interactiveFeatures: ['Track filter', 'Expandable curriculum', 'Interactive quiz'],
  },
  {
    id: 8,
    slug: 'urban-cafe',
    name: 'Urban Cafe',
    category: 'Cafe Website',
    shortDescription:
      'A warm specialty coffeehouse concept with single-origin brew guides and custom pickup cup builder.',
    highlights: [
      'Espresso, cream & roasted copper tones',
      'Interactive brew method & origin explorer',
      'Custom milk, roast & pickup order ticket',
    ],
    palette: {
      bg: '#FBF6EE',
      surface: '#FFFFFF',
      accent: '#B45309',
      text: '#2C1A12',
      muted: '#785A4B',
    },
    typography: {
      display: 'Fraunces',
      body: 'DM Sans',
    },
    conceptBadge: DEMO_CONCEPT_LABEL,
    previewTagline: 'Small-batch roasts, slow pour-overs & morning bake.',
    interactiveFeatures: ['Brew guide', 'Drink customizer', 'Pickup order summary'],
  },
  {
    id: 9,
    slug: 'auto-prime',
    name: 'Auto Prime',
    category: 'Automotive Website',
    shortDescription:
      'A precision electric & performance vehicle showroom with live exterior finish customizer and test-drive booking.',
    highlights: [
      'Graphite showroom with crimson telemetry accents',
      'Live vector vehicle colour & wheel trim switcher',
      'Performance spec comparison & test-drive form',
    ],
    palette: {
      bg: '#111317',
      surface: '#1B1F26',
      accent: '#EF4444',
      text: '#F1F5F9',
      muted: '#94A3B8',
    },
    typography: {
      display: 'Outfit',
      body: 'JetBrains Mono',
    },
    conceptBadge: DEMO_CONCEPT_LABEL,
    previewTagline: 'Electric grand touring engineered for clean lines.',
    interactiveFeatures: ['Paint configurator', 'Trim selector', 'Test-drive booking'],
  },
  {
    id: 10,
    slug: 'medicare-plus',
    name: 'Medicare Plus',
    category: 'Healthcare Website',
    shortDescription:
      'A trustworthy multi-specialty clinic portal with department search and clear doctor slot booking.',
    highlights: [
      'Reassuring sky-blue & crisp white clinical clarity',
      'Specialty & doctor directory search',
      'Clear appointment slot picker with visit type',
    ],
    palette: {
      bg: '#F0F9FF',
      surface: '#FFFFFF',
      accent: '#0284C7',
      text: '#0C4A6E',
      muted: '#476E85',
    },
    typography: {
      display: 'Plus Jakarta Sans',
      body: 'Inter',
    },
    conceptBadge: DEMO_CONCEPT_LABEL,
    previewTagline: 'Accessible diagnostics, specialists & family care.',
    interactiveFeatures: ['Department filter', 'Doctor availability', 'Appointment booking'],
  },
  {
    id: 11,
    slug: 'travelscape',
    name: 'Travelscape',
    category: 'Travel Website',
    shortDescription:
      'A vibrant expedition planner with destination mood filtering and a custom day-by-day itinerary estimator.',
    highlights: [
      'Sunlit sand, deep teal & terracotta travel palette',
      'Terrain mood filter (Mountains, Coast, Heritage)',
      'Interactive traveler count & trip budget estimator',
    ],
    palette: {
      bg: '#FFFBF2',
      surface: '#FFFFFF',
      accent: '#EA580C',
      text: '#134E4A',
      muted: '#5F7470',
    },
    typography: {
      display: 'Outfit',
      body: 'DM Sans',
    },
    conceptBadge: DEMO_CONCEPT_LABEL,
    previewTagline: 'Curated slow-travel routes across peaks & coasts.',
    interactiveFeatures: ['Mood filter', 'Day itinerary tabs', 'Trip estimator'],
  },
  {
    id: 12,
    slug: 'elite-interiors',
    name: 'Elite Interiors',
    category: 'Interior Design Website',
    shortDescription:
      'A gallery-inspired architectural interiors studio with interactive material boards and room brief builder.',
    highlights: [
      'Travertine cream & warm oak editorial poise',
      'Live material & finish palette switcher',
      'Room scope & consultation brief creator',
    ],
    palette: {
      bg: '#F5F2EB',
      surface: '#FFFFFF',
      accent: '#A16207',
      text: '#292524',
      muted: '#78716C',
    },
    typography: {
      display: 'Cormorant Garamond',
      body: 'Manrope',
    },
    imageUrl: '/src/assets/images/demo_elite_interiors_1795952656340.jpg',
    conceptBadge: DEMO_CONCEPT_LABEL,
    previewTagline: 'Tactile stone, warm timber & quiet spatial proportion.',
    interactiveFeatures: ['Material board', 'Room portfolio', 'Consultation brief'],
  },
  {
    id: 13,
    slug: 'digital-edge',
    name: 'Digital Edge',
    category: 'Digital Marketing Website',
    shortDescription:
      'A conversion-focused growth agency concept with interactive channel strategy mixer and audit planner.',
    highlights: [
      'High-contrast editorial obsidian & electric lime',
      'Interactive channel mix simulator (SEO, Paid, Content)',
      'Streamlined growth audit inquiry drawer',
    ],
    palette: {
      bg: '#121216',
      surface: '#1C1C22',
      accent: '#C5FF4A',
      text: '#FAFAFA',
      muted: '#A1A1AA',
    },
    typography: {
      display: 'Space Grotesk',
      body: 'DM Sans',
    },
    conceptBadge: DEMO_CONCEPT_LABEL,
    previewTagline: 'Search, creative & performance funnels in sync.',
    interactiveFeatures: ['Channel mixer', 'Case framework', 'Audit planner'],
  },
  {
    id: 14,
    slug: 'sweet-cravings',
    name: 'Sweet Cravings',
    category: 'Bakery Website',
    shortDescription:
      'A joyful artisan patisserie concept featuring an interactive custom celebration cake configurator.',
    highlights: [
      'Soft blush & cocoa cream patisserie aesthetic',
      'Live custom cake size, sponge & frosting builder',
      'Morning pastry box cart & pickup selector',
    ],
    palette: {
      bg: '#FFF8F6',
      surface: '#FFFFFF',
      accent: '#DB2777',
      text: '#4A252B',
      muted: '#8A6067',
    },
    typography: {
      display: 'Playfair Display',
      body: 'DM Sans',
    },
    imageUrl: '/src/assets/images/demo_sweet_cravings_1795952656878.jpg',
    conceptBadge: DEMO_CONCEPT_LABEL,
    previewTagline: 'Laminated butter pastry & bespoke celebration cakes.',
    interactiveFeatures: ['Custom cake builder', 'Pastry box cart', 'Pickup note'],
  },
  {
    id: 15,
    slug: 'pixelframe',
    name: 'Pixelframe',
    category: 'Photography Portfolio',
    shortDescription:
      'A monochrome darkroom gallery with toggleable camera EXIF specs, series filtering, and fullscreen lightbox.',
    highlights: [
      'Gallery-grade obsidian canvas with silver-gelatin tone',
      'Toggleable camera EXIF metadata (aperture, shutter, ISO)',
      'Fullscreen lightbox viewer & fine-art print inquiry',
    ],
    palette: {
      bg: '#0A0A0B',
      surface: '#141417',
      accent: '#E4E4E7',
      text: '#F4F4F5',
      muted: '#8D8D97',
    },
    typography: {
      display: 'Cormorant Garamond',
      body: 'JetBrains Mono',
    },
    imageUrl: '/src/assets/images/demo_pixelframe_1795952657524.jpg',
    conceptBadge: DEMO_CONCEPT_LABEL,
    previewTagline: 'Silver-gelatin landscapes & architectural light studies.',
    interactiveFeatures: ['EXIF overlay toggle', 'Series filter', 'Fullscreen lightbox'],
  },
];

export const DEMO_CATEGORIES = [
  'All',
  'Commerce & Retail',
  'Food & Hospitality',
  'Lifestyle & Spaces',
  'Tech & Education',
  'Services & Media',
] as const;

export function getDemoCategoryGroup(slug: string): string {
  switch (slug) {
    case 'nova-fashion':
    case 'auto-prime':
    case 'sweet-cravings':
      return 'Commerce & Retail';
    case 'taste-hub':
    case 'urban-cafe':
    case 'travelscape':
      return 'Food & Hospitality';
    case 'luxe-estates':
    case 'glow-beauty':
    case 'elite-interiors':
      return 'Lifestyle & Spaces';
    case 'technova':
    case 'educore':
    case 'digital-edge':
      return 'Tech & Education';
    default:
      return 'Services & Media';
  }
}

import logoLight from '../assets/media/logo-light.png';
import logoDark from '../assets/media/logo-dark.png';
import codeCrafterLogo from '../assets/media/codeCrafter.png';

import hero1Civic from '../assets/hero/hero-1-civic.jpg';
import hero2Civic from '../assets/hero/hero-2-civic.jpg';
import hero2Commercial from '../assets/hero/hero-2-commercial.jpg';
import hero3Villa from '../assets/hero/hero-3-villa.jpg';
import proj1 from '../assets/pdf-projects/csjm-community-front.jpg';
import proj2 from '../assets/media/proj-2.jpg';
import studio1 from '../assets/media/studio-1.jpg';
import studio2 from '../assets/media/studio-2.jpg';
import studio3 from '../assets/media/studio-3.jpg';
import svc2 from '../assets/media/svc-2.jpg';
import svc3 from '../assets/media/svc-3.jpg';
import svc5 from '../assets/media/svc-5.jpg';
import gal1 from '../assets/media/gal-1.jpg';
import gal2 from '../assets/media/gal-2.jpg';
import gal3 from '../assets/media/gal-3.jpg';
import gal4 from '../assets/media/gal-4.jpg';
import hestiaHousingExt from '../assets/pdf-projects/hestia-housing-ext.jpg';
import aabhaResidenceExterior from '../assets/pdf-projects/aabha-residence-exterior.jpg';
import townhouseArchedFacade from '../assets/pdf-projects/townhouse-arched-facade.jpg';

export const STUDIO_INFO = {
  name: 'ABHIKARM',
  tagline: 'The Architect Studio',
  headline: 'Designing spaces shaped by light, climate & craft.',
  manifesto:
    'Founded in Lucknow in 1998, we design enduring residential, commercial, and institutional spaces — balancing climate intelligence, Vastu harmony, and modern form.',
  location: 'Vibhuti Khand, Gomti Nagar · Lucknow',
  email: 'abhikarms@gmail.com',
  phone: '+91 98388 05222',
  heroFallback: hero1Civic,
  logoLight,
  logoDark,
  codeCrafterLogo,
};

export const HERO_HIGHLIGHTS = [
  {
    label: '01 / BESPOKE RESIDENCE',
    title: 'Classical Arched Residence',
    meta: 'Lucknow · Heritage Form & Craft',
    image: hero1Civic,
  },
  {
    label: '02 / INSTITUTIONAL LANDMARK',
    title: 'CSJM University Community Centre',
    meta: 'Kanpur · Arched Civic Pavilion',
    image: hero2Civic,
  },
  {
    label: '03 / COMMERCIAL & URBAN',
    title: 'Gomti Nagar Corporate Landmark',
    meta: 'Lucknow · Sandstone & Louvers',
    image: hero2Commercial,
  },
  {
    label: '04 / COURTYARD PAVILION',
    title: 'Timber & Reflecting Water Villa',
    meta: 'Lucknow · Vastu & Passive Light',
    image: hero3Villa,
  },
];

export const STUDIO_STATS = [
  { value: 500, suffix: '+', label: 'Projects Completed' },
  { value: 29, suffix: '+', label: 'Years Since 1998' },
  { value: 20, suffix: '+', label: 'Architects & Engineers' },
  { value: 15, suffix: '+', label: 'Cities Across India' },
];

export const DISCIPLINES = [
  {
    id: '01',
    title: 'Architecture',
    scope: 'Residential · Commercial · Institutional',
    image: proj1,
  },
  {
    id: '02',
    title: 'Interiors',
    scope: 'Hospitality · Living · Workspaces',
    image: studio2,
  },
  {
    id: '03',
    title: 'Vastu & Climate',
    scope: 'Orientation · Daylight · Passive Cooling',
    image: gal2,
  },
  {
    id: '04',
    title: 'Master Planning',
    scope: 'Townships · Campuses · Urban Rehabilitation',
    image: studio1,
  },
  {
    id: '05',
    title: 'Turnkey & PMC',
    scope: 'Execution · Engineering · Delivery',
    image: svc5,
  },
];

export const FEATURED_PROJECTS = [
  {
    id: 'gomti-commercial-pavilion',
    index: '01 / COMMERCIAL & HOSPITALITY',
    title: 'Twilight Reflection Pavilion',
    location: 'Gomti Nagar, Lucknow',
    category: 'Commercial',
    area: '32,500 sq.ft',
    year: 'Completed',
    image: gal3,
    summary: 'Cantilevered teak soffits and floor-to-ceiling black steel glazing anchored beside an illuminated reflecting pool courtyard.',
    deliverables: ['Architectural Design', 'Facade Engineering', 'Turnkey PMC'],
  },
  {
    id: 'dhanachuli-timber-retreat',
    index: '02 / HOSPITALITY & HILLS',
    title: 'Timber Verandah Hill Retreat',
    location: 'Dhanachuli, Nainital (U.K.)',
    category: 'Hospitality',
    area: '18,500 sq.ft',
    year: 'Completed',
    image: gal1,
    summary: 'Exposed deodar timber colonnades, stepped hardwood decks, and deep mountain eaves shaped for shaded hillside dining.',
    deliverables: ['Site Planning', 'Timber Joinery', 'Landscape'],
  },
  {
    id: 'aabha-residence-lucknow',
    index: '03 / BESPOKE RESIDENCE',
    title: 'Terracotta & Timber Louver Residence',
    location: 'Gomti Nagar, Lucknow',
    category: 'Residential',
    area: '6,400 sq.ft',
    year: 'Completed',
    image: aabhaResidenceExterior,
    summary: 'Actual Lucknow residence uniting warm terracotta cladding, vertical timber privacy screens, glass balconies, and a trellis pergola.',
    deliverables: ['Architecture', 'Bespoke Interiors', 'Vastu Planning'],
  },
  {
    id: 'surya-timber-lounge',
    index: '04 / BOUTIQUE INTERIORS',
    title: 'Sculpted Timber Hospitality Lounge',
    location: 'Kanpur, Uttar Pradesh',
    category: 'Interiors',
    area: '8,200 sq.ft',
    year: 'Completed',
    image: studio3,
    summary: 'Curved layered oak ceiling planes, warm travertine floors, and sun-drenched lounge alcoves crafted for calm acoustic flow.',
    deliverables: ['Interior Architecture', 'Lighting Design', 'Custom Joinery'],
  },
];

export const GALLERY_STRIP = [
  { image: hestiaHousingExt, caption: 'Hestia Residential Towers · Gomti Nagar Ext., Lucknow' },
  { image: townhouseArchedFacade, caption: 'OYO Town House · Arched Boutique Facade, Husainganj' },
  { image: proj2, caption: 'Private Residence Lounge · Warm Cove Illumination' },
  { image: svc2, caption: 'Sculptural Parametric Gallery · Form Study' },
  { image: svc3, caption: 'Executive Penthouse · Bespoke Sculpted Chandelier' },
  { image: gal4, caption: 'Organic Timber Salon · Fluid Acoustic Ceiling' },
  { image: gal2, caption: 'Deep Overhang Timber Deck · Passive Climate Study' },
];

export const PROCESS_STEPS = [
  { num: '01', title: 'Concept', line: 'Site, climate & brief distilled into spatial intent.' },
  { num: '02', title: 'Design', line: '3D massing, Vastu alignment & material palettes.' },
  { num: '03', title: 'Execute', line: 'Precision drawings, engineering & site supervision.' },
  { num: '04', title: 'Handover', line: 'Turnkey finishing delivered on schedule.' },
];

export const TESTIMONIALS = [
  {
    quote:
      'Abhikarm delivered a thoughtful, climate-responsive home that felt effortless from day one.',
    name: 'Amit Verma',
    role: 'Homeowner, Lucknow',
  },
  {
    quote:
      'Clean space planning, transparent execution, and rare technical command across every detail.',
    name: 'Neha Singh',
    role: 'Interior Client',
  },
  {
    quote:
      'From early feasibility to final handover, their team balanced aesthetics with rock-solid engineering.',
    name: 'Rakesh Mishra',
    role: 'Commercial Project Owner',
  },
  {
    quote:
      'Practical, refined solutions delivered on time without compromising a single architectural detail.',
    name: 'Pooja Sharma',
    role: 'Residential Client',
  },
];

export const TICKER_TAGS = [
  'Architectural Design',
  'Interior Architecture',
  'Vastu Planning',
  'Climate-Responsive Facades',
  'Master Planning',
  'Turnkey Execution',
  'Heritage & Craft',
  'Sustainable Spaces',
];

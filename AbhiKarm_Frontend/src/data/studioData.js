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
import dhanachuliHillResort from '../assets/pdf-projects/dhanachuli-hill-resort.jpg';
import gomtiCommercialComplex from '../assets/pdf-projects/gomti-commercial-complex.jpg';
import sushantJaaliVilla from '../assets/pdf-projects/sushant-jaali-villa.jpg';
import civicComplex from '../assets/portfolio/civic-complex.jpg';
import corporateHub from '../assets/portfolio/corporate-hub.jpg';
import infraHq from '../assets/portfolio/infra-hq.jpg';
import executiveSuite from '../assets/portfolio/executive-suite.jpg';
import sportsCanttCover from '../assets/pdf-projects/sports-cantt-cover.jpg';
import gangaSinchaiCover from '../assets/pdf-projects/ganga-sinchai-cover.jpg';
import csjmHero from '../assets/csjm/facade-opt4-main.jpg';
import canttProposedSite from '../assets/cantt/proposed-site-plan.jpg';
import warMuseumAerial from '../assets/war-museum/aerial-courtyard.jpg';
import gangaSinchaiLobby from '../assets/pdf-projects/ganga-sinchai-page-11.jpg';
import gangaSinchaiSolar from '../assets/pdf-projects/ganga-sinchai-page-25.jpg';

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
  // {
  //   label: '03 / COMMERCIAL & URBAN',
  //   title: 'Gomti Nagar Corporate Landmark',
  //   meta: 'Lucknow · Sandstone & Louvers',
  //   image: hero2Commercial,
  // },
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
    id: 'residential-villas',
    detailRoute: '/projects/csjm-community-centre',
    index: '01 / CIVIC & INSTITUTIONAL',
    title: 'Community Centre, CSJM University',
    verticalTag: 'INSTITUTIONAL',
    location: 'Kanpur, Uttar Pradesh',
    category: 'Architecture',
    area: '3,713.9 Sqm.',
    year: 'Concept Proposal',
    image: csjmHero,
    summary:
      'Comprehensive architectural feasibility, three spatial proposals (up to 874 banquet seats), 279-car puzzle parking, and four conceptual facade studies for CSJM University.',
    deliverables: ['Master Planning', 'Facade Studies', 'Spatial Proposals'],
  },
  {
    id: 'ganga-sinchai-bhawan',
    detailRoute: '/work/ganga-sinchai-bhawan',
    slug: 'ganga-sinchai-bhawan',
    index: '02 / INSTITUTIONAL RENOVATION',
    title: 'Ganga Sinchai Bhawan',
    verticalTag: 'INSTITUTIONAL',
    location: 'Thelibagh, Lucknow',
    category: 'Architecture',
    area: 'G+4 Institutional Building',
    year: 'Revised Project 2026',
    image: gangaSinchaiCover,
    summary:
      'Comprehensive renovation and modernization of Ganga Sinchai Bhawan with an HPL facade, accessible lifts, VRF cooling, fire protection, rooftop solar, and rainwater harvesting.',
    deliverables: ['Architecture', 'Renovation', 'Sustainable MEP'],
  },
  {
    id: 'sports-centre-cantt-lucknow',
    detailRoute: '/work/sports-centre-cantt-lucknow',
    slug: 'sports-centre-cantt-lucknow',
    index: '03 / SPORTS & RECREATION',
    title: 'Sports Centre, Cantt',
    verticalTag: 'SPORTS',
    location: 'Cantonment, Lucknow',
    category: 'Sports',
    area: '16,324.26 sq.m',
    year: 'Concept Proposal',
    image: sportsCanttCover,
    summary:
      'A 4.03-acre sports complex and clubhouse with a cricket ground, 200 m running track, indoor courts, swimming pool, dining, banquet, parking, and landscaped open areas.',
    deliverables: ['Sports Architecture', 'Clubhouse', 'Site Planning'],
  },
  {
    id: 'group-housing',
    detailRoute: '/projects/cantt-multilevel-parking',
    index: '04 / URBAN INFRASTRUCTURE',
    title: 'Multilevel Robotic Parking, Cantt',
    verticalTag: 'INFRASTRUCTURE',
    location: 'Sadar Bazaar, Lucknow',
    category: 'Commercial',
    area: '2,098.90 Sqm.',
    year: 'Concept Proposal',
    image: canttProposedSite,
    summary:
      'Automated 4-level robotic car parking for 100 vehicles integrated above a 588.42 Sqm. commercial arcade and topped with a 150 KW rooftop solar array.',
    deliverables: ['Robotic Parking', 'Commercial Arcade', 'Solar & MEP'],
  },
  {
    id: 'civic-cultural',
    detailRoute: '/projects/war-museum-lucknow',
    index: '05 / CIVIC & MEMORIAL',
    title: 'Proposed War Museum, Lucknow',
    verticalTag: 'CULTURAL',
    location: 'Lucknow, Uttar Pradesh',
    category: 'Architecture',
    area: '31.135 Acres',
    year: 'Concept Proposal',
    image: warMuseumAerial,
    summary:
      'A 31.135-acre civic memorial and military heritage campus organized around Pancha Mahabhuta five-element gallery wings, naval courtyard, and Light & Sound amphitheatre.',
    deliverables: ['Museum Architecture', 'Master Planning', 'Memorial Plaza'],
  },
  {
    id: 'hill-resorts',
    index: '06 / HILL HOSPITALITY',
    title: 'Hill Resorts & Retreats',
    verticalTag: 'HOSPITALITY',
    location: 'Dhanachuli, Nainital (U.K.)',
    category: 'Hospitality',
    area: '24,000 sq.ft',
    year: 'Completed',
    image: dhanachuliHillResort,
    summary:
      'Stepped stone masonry, pitched hill eaves, and timber balconies tailored to rugged Himalayan terrain and panoramic valley views.',
    deliverables: ['Hill Architecture', 'Site Grading', 'Timber Joinery'],
  },
  {
    id: 'boutique-hotels',
    index: '07 / BOUTIQUE HOTELS',
    title: 'Boutique Hotels & Suites',
    verticalTag: 'HERITAGE',
    location: 'Husainganj, Lucknow',
    category: 'Hospitality',
    area: '18,500 sq.ft',
    year: 'Completed',
    image: townhouseArchedFacade,
    summary:
      'Classical arched urban hotel facades reimagined with tall glazed entry portals and warm hospitality interiors.',
    deliverables: ['Facade Design', 'Hospitality Interiors', 'Lighting'],
  },
  {
    id: 'commercial-retail',
    index: '08 / RETAIL & OFFICES',
    title: 'Commercial & Retail Hubs',
    verticalTag: 'MIXED-USE',
    location: 'Vibhuti Khand, Lucknow',
    category: 'Commercial',
    area: '36,000 sq.ft',
    year: 'Completed',
    image: gomtiCommercialComplex,
    summary:
      'Cantilevered timber soffits, angled metal screening, and high-visibility glazed retail podiums engineered for urban footfall.',
    deliverables: ['Commercial Architecture', 'Facade Screening', 'PMC'],
  },
  {
    id: 'executive-interiors',
    index: '09 / EXECUTIVE INTERIORS',
    title: 'Corporate & Lounge Interiors',
    verticalTag: 'INTERIORS',
    location: 'Kanpur, Uttar Pradesh',
    category: 'Interiors',
    area: '12,000 sq.ft',
    year: 'Completed',
    image: executiveSuite,
    summary:
      'Fluted walnut wall paneling, honed stone surfaces, concealed perimeter ceiling coves, and acoustic workspace planning.',
    deliverables: ['Interior Architecture', 'Lighting Design', 'Custom Joinery'],
  },
  {
    id: 'vastu-climate-villas',
    index: '10 / VASTU & CLIMATE',
    title: 'Jaali & Vastu Homes',
    verticalTag: 'VASTU DESIGN',
    location: 'Sushant Golf City, Lucknow',
    category: 'Residential',
    area: '5,800 sq.ft',
    year: 'Completed',
    image: sushantJaaliVilla,
    summary:
      'Perforated architectural jaali screens, planted terrace gardens, and Vastu-calibrated plans for natural daylight and privacy.',
    deliverables: ['Vastu Planning', 'Climate Facades', 'Terrace Landscape'],
  },
  // {
  //   id: 'public-infrastructure',
  //   index: '11 / HILL INFRASTRUCTURE',
  //   title: 'Public & Hill Campuses',
  //   verticalTag: 'INFRASTRUCTURE',
  //   location: 'Dehradun & Nainital, U.K.',
  //   category: 'Architecture',
  //   area: '54,000 sq.ft',
  //   year: 'Ongoing',
  //   image: infraHq,
  //   summary:
  //     'Dressed Himalayan stone retaining wings and cantilevered glazed administrative pavilions stepped cleanly into mountain slopes.',
  //   deliverables: ['Campus Architecture', 'Structural Coordination', 'Green Design'],
  // },
  // {
  //   id: 'guest-houses',
  //   index: '11 / CIVIC GUEST HOUSES',
  //   title: 'Guest Houses & Pavilions',
  //   verticalTag: 'GUEST HOUSES',
  //   location: 'Ayodhya, Uttar Pradesh',
  //   category: 'Hospitality',
  //   area: '14,200 sq.ft',
  //   year: 'Completed',
  //   image: ayodhyaGuesthouseArches,
  //   summary:
  //     'Warm sandstone arched verandahs and patterned jali balustrades blending regional heritage proportions with modern guest comfort.',
  //   deliverables: ['Heritage Architecture', 'Interior Planning', 'Turnkey PMC'],
  // },
  // {
  //   id: 'townships-campuses',
  //   index: '12 / TOWNSHIPS & ATRIUMS',
  //   title: 'Township & Atrium Planning',
  //   verticalTag: 'MASTER PLANS',
  //   location: 'Sitapur & Lucknow Region',
  //   category: 'Architecture',
  //   area: '1,20,000 sq.ft',
  //   year: 'Completed',
  //   image: modelTehsilCampus,
  //   summary:
  //     'Large-scale campus zoning, central green quadrangles, and structured circulation networks integrating public and administrative buildings.',
  //   deliverables: ['Urban Master Planning', 'Campus Zoning', 'Execution PMC'],
  // },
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

import tehsil1 from '../assets/government/model-tehsil-maholi/01-tehsil.webp';
import tehsil2 from '../assets/government/model-tehsil-maholi/02-tehsil.webp';
import tehsil3 from '../assets/government/model-tehsil-maholi/03-tehsil.webp';
import csjmHero from '../assets/csjm/facade-opt4-main.webp';
import gangaSinchaiCover from '../assets/pdf-projects/ganga-sinchai-cover.webp';
import sportsCanttCover from '../assets/pdf-projects/sports-cantt-cover.webp';

export const MODEL_TEHSIL_PROJECT = {
  id: 'model-tehsil-maholi',
  slug: 'model-tehsil-maholi',
  detailRoute: '/work/model-tehsil-maholi',
  index: '06 / MODEL TEHSIL CAMPUS',
  title: 'Model Tehsil at Maholi, Uttar Pradesh',
  titleMain: 'Model Tehsil',
  titleSub: 'Maholi, Sitapur (U.P.)',
  verticalTag: 'GOVERNMENT',
  location: 'Maholi, Sitapur, Uttar Pradesh',
  category: 'Government Projects',
  isGovernment: true,
  area: 'G+1 Revenue & Civic Complex',
  year: 'Completed',
  image: tehsil2,
  summary:
    'Executed government administrative complex at Maholi featuring symmetrical G+1 terracotta-and-cream court wings, twin regional chhatri domes, framed stair towers, and an arched perimeter campus wall.',
  deliverables: ['Civic Architecture', 'Campus Master Plan', 'Turnkey Supervision'],
  typology: 'Government Revenue & Administrative Building (G+1)',
  clientLabel: 'Government of Uttar Pradesh · Model Tehsil Commission',
  briefHeading:
    'Dignified public administration architecture pairing vernacular chhatri domes with structured citizen circulation.',
  briefBody:
    'Built as a modern Model Tehsil complex at Maholi in Sitapur district, the campus organizes revenue courts, record rooms, SDM and Tehsildar offices, and citizen service halls across a balanced U-shaped G+1 administrative block. Deep terracotta masonry piers shade recessed verandah corridors, while twin white hemispherical chhatri domes, proud corner stair towers, and a patterned arched boundary wall anchor its civic presence.',
  stats: [
    { icon: 'location', value: 'Maholi, U.P.', label: 'Sitapur district civic complex' },
    { icon: 'building', value: 'G+1 Complex', label: 'U-shaped administrative wings' },
    { icon: 'layers', value: 'Verandah Court', label: 'Shaded public waiting arcades' },
    { icon: 'sparkles', value: 'Completed Site', label: 'On-site photography records' },
  ],
  galleryHeading: 'Completed government campus photographs',
  gallerySubheading: 'On-site views capturing the symmetrical G+1 administrative elevation, corner stair towers, twin chhatri domes, and arched boundary enclosure.',
  gallery: [
    {
      src: tehsil2,
      group: 'Exterior',
      title: 'Symmetrical Central Administrative Facade',
      caption: 'Central administrative wing flanked by dual hemispherical domes, terracotta colonnades, and the patterned boundary wall.',
    },
    {
      src: tehsil1,
      group: 'Exterior',
      title: 'Gatehouse & Left Stair Tower Perspective',
      caption: 'Corner vertical stair core, recessed verandah bays, and secure main campus entrance gate.',
    },
    {
      src: tehsil3,
      group: 'Exterior',
      title: 'Campus Wings & Perimeter Forecourt',
      caption: 'Broad horizontal frontage connecting public revenue wings and perimeter parking approach.',
    },
  ],
  programme: [
    'Symmetrical U-shaped G+1 plan organizing SDM, Tehsildar, and revenue court chambers cleanly',
    'Continuous shaded ground and first-floor corridor verandahs for high-footfall citizen queues',
    'Twin corner vertical staircase towers framed cleanly in bold terracotta piers',
    'Signature twin chhatri domes and rhythmic stepped parapet reinforcing regional civic identity',
    'Patterned arched perimeter compound wall and wide forecourt vehicular turnaround',
  ],
  ctaEyebrow: 'Government & Civic Architecture',
  ctaHeading: 'Planning a government headquarters, tehsil complex, or civic landmark?',
};

export const GOVERNMENT_SIBLINGS = [
  MODEL_TEHSIL_PROJECT,
  {
    slug: 'csjm-community-centre',
    detailRoute: '/projects/csjm-community-centre',
    title: 'Community Centre, CSJM University',
    location: 'Kanpur, Uttar Pradesh',
    image: csjmHero,
  },
  {
    slug: 'ganga-sinchai-bhawan',
    detailRoute: '/work/ganga-sinchai-bhawan',
    title: 'Ganga Sinchai Bhawan',
    location: 'Thelibagh, Lucknow',
    image: gangaSinchaiCover,
  },
  {
    slug: 'sports-centre-cantt-lucknow',
    detailRoute: '/work/sports-centre-cantt-lucknow',
    title: 'Sports Centre, Cantt',
    location: 'Cantonment, Lucknow',
    image: sportsCanttCover,
  },
];

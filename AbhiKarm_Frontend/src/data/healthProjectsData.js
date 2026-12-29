// Rani Katiyari Sahib Hospital, Hardoi
import raniFacade from '../assets/health/rani-katiyari-hardoi/01-facade.webp';
import raniPerspective from '../assets/health/rani-katiyari-hardoi/02-perspective.webp';

// Kiranlata Hospital
import kiranlataElevation from '../assets/health/kiranlata-hospital/01-elevation.webp';

// Veterinary Hospital Shatabdi at Lucknow
import vet1 from '../assets/Hospitality/Veterinary hospital Shatabdi at lucknow/FINAL VIEW/WhatsApp Image 2026-07-27 at 12.07.36.webp';
import vet2 from '../assets/Hospitality/Veterinary hospital Shatabdi at lucknow/FINAL VIEW/WhatsApp Image 2026-07-27 at 16.21.03.webp';

export const HEALTH_PROJECTS = [
  {
    id: 'rani-katiyari-hospital-hardoi',
    slug: 'rani-katiyari-hospital-hardoi',
    detailRoute: '/work/rani-katiyari-hospital-hardoi',
    index: '25 / HEALTHCARE CAMPUS',
    title: 'Rani Katiyari Sahib Hospital, Hardoi',
    titleMain: 'Rani Katiyari Hospital',
    titleSub: 'Hardoi, Uttar Pradesh',
    verticalTag: 'HEALTHCARE',
    location: 'Hardoi, Uttar Pradesh',
    category: 'Health',
    area: 'Multi-Wing G+2 District Hospital',
    year: 'Completed Campus',
    image: raniFacade,
    summary:
      'Operational multi-storey urban hospital campus in Hardoi combining a covered ambulance arrival portico, organized emergency forecourt parking, rooftop solar energy array, and wide street frontage.',
    deliverables: ['Healthcare Architecture', 'Clinical Space Planning', 'PMC & Campus Layout'],
    typology: 'Multi-Specialty District Hospital (G+2)',
    clientLabel: 'Rani Katiyari Sahib Hospital, Hardoi',
    briefHeading:
      'High-volume urban healthcare architecture engineered for rapid emergency access, daylight wards, and solar efficiency.',
    briefBody:
      'Located on a prominent arterial road in Hardoi, Rani Katiyari Sahib Hospital organizes multi-wing clinical inpatient wards and outpatient departments inside a crisp white G+2 institutional complex. A prominent covered entrance porte-cochere connects directly to dedicated ambulance and visitor forecourt bays, while an upper solar photovoltaic roof array offsets daytime hospital cooling and clinical power loads.',
    stats: [
      { icon: 'location', value: 'Hardoi, U.P.', label: 'Main arterial urban frontage' },
      { icon: 'building', value: 'G+2 Complex', label: 'Multi-wing hospital blocks' },
      { icon: 'layers', value: 'Solar + Emergency', label: 'Rooftop PV & ambulance court' },
      { icon: 'sparkles', value: 'Operational', label: 'Completed healthcare campus' },
    ],
    galleryHeading: 'Aerial campus & hospital frontage views',
    gallerySubheading: 'Completed hospital complex views illustrating emergency portico drop-off, parking court, and solar terrace.',
    gallery: [
      {
        src: raniFacade,
        group: 'Campus Views',
        title: 'Main Hospital Arrival Portico & Rooftop Solar',
        caption: 'Multi-storey white hospital wings anchored by a covered central entrance porch and rooftop solar installation.',
      },
      {
        src: raniPerspective,
        group: 'Campus Views',
        title: 'Urban Context & Forecourt Circulation',
        caption: 'Full campus footprint along the main road showing dedicated ambulance and vehicle parking bays.',
      },
    ],
    programme: [
      'Direct covered vehicular & ambulance drop-off portico opening into central reception triage',
      'Organized perimeter parking forecourt separating emergency vehicles from pedestrian street entry',
      'Rhythmic deep-set vertical window bays delivering diffused natural daylight across inpatient rooms',
      'Grid-connected rooftop solar photovoltaic array supporting continuous clinical power needs',
      'Dual rooftop canopy terraces aiding passive shading across upper-level service cores',
    ],
    ctaEyebrow: 'Healthcare & Hospital Design',
    ctaHeading: 'Planning a hospital, medical center, or specialty healthcare campus?',
  },
  {
    id: 'kiranlata-hospital',
    slug: 'kiranlata-hospital',
    detailRoute: '/work/kiranlata-hospital',
    index: '26 / HOSPITAL ARCHITECTURE',
    title: 'Kiranlata Hospital',
    titleMain: 'Kiranlata Hospital',
    titleSub: 'Healthcare Facility',
    verticalTag: 'HEALTHCARE',
    location: 'Uttar Pradesh',
    category: 'Health',
    area: 'Two-Storey Glazed Medical Block',
    year: 'Ongoing Construction',
    image: kiranlataElevation,
    summary:
      'Contemporary two-storey healthcare block with wide structural grid bays, full-height clinical glazing, cantilevered slab overhangs, and an integrated wheelchair ramp-and-step arrival plinth.',
    deliverables: ['Hospital Architecture', 'Structural Grid Planning', 'Facade & Working Drawings'],
    typology: 'Multi-Specialty Clinic & Hospital Building',
    clientLabel: 'Kiranlata Hospital Commission',
    briefHeading:
      'Clean structural spans and daylight-rich glazed bays paired with barrier-free patient ramp arrival.',
    briefBody:
      'Conceived around an efficient modular RCC structural grid, Kiranlata Hospital maximizes flexible floor plates for outpatient consultations, diagnostic suites, and inpatient wards. Generous deep cantilevered roof and slab overhangs protect full-height perimeter glazing from direct harsh sun, while a combined stepped and central wheelchair ramp plinth ensures effortless patient entry from the paved forecourt.',
    stats: [
      { icon: 'location', value: 'Uttar Pradesh', label: 'Regional medical facility' },
      { icon: 'building', value: 'G+1 Block', label: 'Modular structural bay frame' },
      { icon: 'layers', value: 'Ramp + Steps', label: 'Barrier-free patient entrance' },
      { icon: 'sparkles', value: 'Ongoing Site', label: 'Full-height glazed facade' },
    ],
    galleryHeading: 'Site construction & elevation plate',
    gallerySubheading: 'On-site view showing the completed structural shell, glazed bay rhythm, and barrier-free entrance plinth.',
    gallery: [
      {
        src: kiranlataElevation,
        group: 'Site Progress',
        title: 'Primary Facade, Glazed Bays & Patient Ramp',
        caption: 'Two-storey structural bay facade featuring deep solar slab overhangs and integrated central wheelchair ramp access.',
      },
    ],
    programme: [
      'Column-optimized modular structural grid permitting flexible diagnostic and ward partitioning',
      'Integrated stepped and central wheelchair ramp entry plinth with paved forecourt turnaround',
      'Deep cantilevered slab eaves shading large vertical clinical glazing bays against solar heat',
      'Segregated side service corridor accommodating utility access and emergency movement',
      'Provisions in upper stair-tower core for phased vertical floor expansion',
    ],
    ctaEyebrow: 'Healthcare & Hospital Design',
    ctaHeading: 'Designing a multi-specialty hospital, nursing home, or clinical complex?',
  },
  {
    id: 'veterinary-hospital-shatabdi-lucknow',
    slug: 'veterinary-hospital-shatabdi-lucknow',
    detailRoute: '/work/veterinary-hospital-shatabdi-lucknow',
    index: '27 / INSTITUTIONAL HEALTHCARE',
    title: 'Shatabdi Veterinary Hospital, Lucknow',
    titleMain: 'Shatabdi Veterinary',
    titleSub: 'Hospital, Lucknow',
    verticalTag: 'HEALTHCARE',
    location: 'Lucknow, Uttar Pradesh',
    category: 'Health',
    area: 'Specialized OPD Facility',
    year: 'Final Proposal',
    image: vet1,
    summary:
      'Architectural elevation design for Pt. Deendayal Shatabdi Rajkiya Pashu Chikitsalaya in Lucknow — pairing terracotta brick jaali screens and animal relief motifs with segregated Large & Small Animal OPDs.',
    deliverables: ['Institutional Facade', 'Clinical Zoning', '3D Visualization'],
    typology: 'Government Veterinary Hospital',
    clientLabel: 'Pt. Deendayal Shatabdi Veterinary Hospital',
    briefHeading:
      'Civic healthcare architecture combining breathable terracotta jaali screens, clear OPD segregation, and dignified public entry.',
    briefBody:
      'Designed for the Pt. Deendayal Shatabdi Rajkiya Pashu Chikitsalaya in Lucknow, the building reimagines a public veterinary facility with warmth, clarity, and passive climate resilience. Perforated terracotta brick jaali towers shade tall vertical glazing and waiting zones, while metallic animal relief silhouettes celebrate the hospital’s purpose. Ground-level circulation cleanly separates Large Animal OPD and Small Animal OPD entries with barrier-free ramps.',
    stats: [
      { icon: 'location', value: 'Lucknow, U.P.', label: 'Government veterinary campus' },
      { icon: 'building', value: 'Dual OPD', label: 'Large & small animal zones' },
      { icon: 'layers', value: 'Brick Jaali', label: 'Passive solar shading' },
      { icon: 'sparkles', value: '2 Final Views', label: 'Front elevation proposals' },
    ],
    galleryHeading: 'Final architectural elevation views',
    gallerySubheading: 'Two facade studies balancing classical columned reception portals with breathable terracotta jaali bays.',
    gallery: [
      {
        src: vet1,
        group: 'Final View 01',
        title: 'Columned Reception & Jaali Colonade',
        caption: 'Double-height glazed main entrance framed by twin classical columns, green glass fins, and terracotta jaali bays.',
      },
      {
        src: vet2,
        group: 'Final View 02',
        title: 'Segregated Large & Small Animal OPD Elevation',
        caption: 'Dedicated Large Animal OPD portal and Small Animal OPD entry framed by full-height brick jaali towers.',
      },
    ],
    programme: [
      'Functional segregation of Large Animal OPD and Small Animal OPD circulation',
      'Full-height perforated terracotta brick jaali screens reducing harsh solar heat gain',
      'Custom metallic animal relief medallions integrated directly into facade masonry',
      'Double-height glazed reception atrium with accessible ramp and covered portico',
      'Clear bilingual civic signage and landscaped perimeter buffer along the street edge',
      'Low-maintenance plaster, exposed brick, and toughened glass material palette',
    ],
    ctaEyebrow: 'Public & Healthcare Architecture',
    ctaHeading: 'Designing an institutional hospital, clinic, or public service campus?',
  },
];

export const HEALTH_PROJECT_BY_SLUG = Object.fromEntries(
  HEALTH_PROJECTS.map((project) => [project.slug, project])
);

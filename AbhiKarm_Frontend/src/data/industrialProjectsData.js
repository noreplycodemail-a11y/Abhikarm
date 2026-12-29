import dairyHero from '../assets/industrial/dairy-plant-dehri/01-hero-perspective.webp';
import dairyMain from '../assets/industrial/dairy-plant-dehri/02-main-block.webp';
import dairyProcess from '../assets/industrial/dairy-plant-dehri/03-process-wing.webp';
import dairyBay from '../assets/industrial/dairy-plant-dehri/04-loading-bay.webp';
import dairyFacility from '../assets/industrial/dairy-plant-dehri/05-facility-view.webp';
import dairyElevated from '../assets/industrial/dairy-plant-dehri/06-elevated-view.webp';
import dairyTanker from '../assets/industrial/dairy-plant-dehri/07-tanker-bay.webp';
import dairyPiping from '../assets/industrial/dairy-plant-dehri/08-process-piping.webp';
import dairyFacade from '../assets/industrial/dairy-plant-dehri/09-plant-facade.webp';
import dairyChilling from '../assets/industrial/dairy-plant-dehri/10-chilling-unit.webp';

export const INDUSTRIAL_PROJECTS = [
  {
    id: 'dairy-plant-dehri-on-sone',
    slug: 'dairy-plant-dehri-on-sone',
    detailRoute: '/work/dairy-plant-dehri-on-sone',
    index: '28 / INDUSTRIAL INFRASTRUCTURE',
    title: '5 LLP Dairy Plant at Dehri On Sone, Patna',
    titleMain: '5 LLP Dairy Plant',
    titleSub: 'Dehri-on-Sone, Patna',
    verticalTag: 'INDUSTRIAL',
    location: 'Dehri-on-Sone, Patna',
    category: 'Industrial',
    area: '5 LLP Processing Campus',
    year: 'Master Plan & 3D',
    image: dairyHero,
    summary:
      'Integrated 5 LLP dairy processing plant combining the main pasteurization hall, multi-level powder plant, service & boiler blocks, water treatment plant, OHT, and admin wing.',
    deliverables: ['Industrial Master Planning', 'Process Block Architecture', 'Utility & Site Engineering'],
    typology: 'Agro-Industrial Dairy Processing Campus',
    clientLabel: '5 LLP Dairy Plant, Dehri-on-Sone, Patna',
    briefHeading:
      'Purpose-built industrial layout separating heavy milk reception bays, clean processing wings, utility blocks, and administration.',
    briefBody:
      'Planned for efficient material flow at Dehri-on-Sone near Patna, the 5 LLP Dairy Plant integrates dedicated milk tanker receiving docks, a hygienic Main Plant hall, a tall Powder Plant tower, Boiler and Service Blocks, Water Treatment Plant (WTP), overhead tank (OHT), and a standalone Administrative Block along a continuous perimeter logistics loop.',
    stats: [
      { icon: 'location', value: 'Dehri-on-Sone', label: 'Patna industrial corridor, Bihar' },
      { icon: 'building', value: '5 LLP Capacity', label: 'Main plant & powder tower' },
      { icon: 'layers', value: 'Full Utilities', label: 'Boiler, WTP, OHT & service bay' },
      { icon: 'sparkles', value: 'Turnkey Design', label: 'Master plan & 3D visualization' },
    ],
    galleryHeading: '3D master perspective & plant layout',
    gallerySubheading: 'Integrated campus view highlighting process halls, tanker docks, utility towers, and admin facade.',
    gallery: [
      {
        src: dairyHero,
        title: 'Overall 3D Campus Perspective',
        caption: 'Aerial view showing Main Plant, Powder Plant, Service Block, Admin Block, Boiler, WTP & OHT',
        group: 'Master 3D',
      },
      {
        src: dairyMain,
        title: 'Milk Silos & Process Wing',
        caption: 'Vertical stainless steel milk silos integrated adjacent to the main processing hall',
        group: 'Site Context',
      },
    ],
    programme: [
      'High-capacity Main Plant hall with segregated raw milk reception docks and hygienic cold zones',
      'Multi-level Spray-Dry Powder Plant tower engineered for heavy industrial equipment loads',
      'Integrated Boiler Block, Water Treatment Plant (WTP), and Overhead Tank (OHT) utility core',
      'Independent Administrative Block positioned at the campus arrival entry',
      'Perimeter heavy-vehicle tanker turnaround apron separating logistics from staff zones',
    ],
    ctaEyebrow: 'Industrial Architecture',
    ctaHeading: 'Planning an agro-processing facility, dairy plant, or industrial campus?',
  },
  {
    id: 'dairy-plant-dehri-complex',
    slug: 'dairy-plant-dehri-complex',
    detailRoute: '/work/dairy-plant-dehri-complex',
    index: '29 / EXECUTED INDUSTRIAL PLANT',
    title: 'Dairy Plant at Dehri On Sone',
    titleMain: 'Dairy Plant Complex',
    titleSub: 'Dehri-on-Sone, Bihar',
    verticalTag: 'INDUSTRIAL',
    location: 'Dehri-on-Sone, Bihar',
    category: 'Industrial',
    area: 'Multi-Bay Process & Utility Plant',
    year: 'Executed Plant',
    image: dairyElevated,
    summary:
      'Executed dairy plant complex featuring insulated overhead process piping bridges, milk silos, covered loading bays, DG utility yard, and hygienic cleanroom corridors.',
    deliverables: ['Industrial Execution', 'Process Corridor MEP', 'Structural & Utility Yard'],
    typology: 'Operational Dairy Production Facility',
    clientLabel: 'Dairy Plant, Dehri-on-Sone',
    briefHeading:
      'Executed industrial processing blocks linked by elevated SS process-piping racks and heavy-duty service yards.',
    briefBody:
      'Built on-site at Dehri-on-Sone, this industrial facility pairs long-span RCC processing wings with food-grade tiled internal corridors, overhead insulated SS chilled-water and steam piping manifolds, insulated outdoor storage silos, and dedicated power backup yards.',
    stats: [
      { icon: 'location', value: 'Dehri-on-Sone', label: 'Executed Bihar plant site' },
      { icon: 'building', value: 'Process & Silos', label: 'Food-grade plant & external silos' },
      { icon: 'layers', value: 'MEP Pipe Racks', label: 'Overhead insulated service bridges' },
      { icon: 'sparkles', value: 'Operational', label: 'Active dairy processing campus' },
    ],
    galleryHeading: 'On-site execution & operational plant views',
    gallerySubheading: 'Executed processing corridors, milk silos, overhead utility pipe bridges, and expanding structural bays.',
    gallery: [
      {
        src: dairyElevated,
        title: 'Plant Utility Courtyard & Overhead Pipe Bridge',
        caption: 'External DG unit and steel utility bridge spanning between processing blocks',
        group: 'Operational Views',
      },
      {
        src: dairyMain,
        title: 'Outdoor Milk Silos & Tanker Reception',
        caption: 'Stainless steel storage silos flanking the main plant tanker bay',
        group: 'Operational Views',
      },
      {
        src: dairyFacility,
        title: 'Hygienic Process Corridor & Overhead Piping',
        caption: 'Insulated SS process piping network running above food-grade tiled plant passage',
        group: 'Operational Views',
      },
      {
        src: dairyPiping,
        title: 'MEP Manifold & Cleanroom Corridor',
        caption: 'Color-coded utility and dairy process lines inside the production block',
        group: 'Operational Views',
      },
      {
        src: dairyProcess,
        title: 'Structural Expansion Wing',
        caption: 'Long-span RCC frame and brick infill during multi-bay plant expansion',
        group: 'Construction & Expansion',
      },
      {
        src: dairyBay,
        title: 'Warehouse & Dispatch Bays',
        caption: 'Raised plinth loading platform along the cold-chain dispatch wing',
        group: 'Construction & Expansion',
      },
      {
        src: dairyTanker,
        title: 'Extended RCC Frame & Storage Block',
        caption: 'Additional processing and packaging bays under construction',
        group: 'Construction & Expansion',
      },
      {
        src: dairyFacade,
        title: 'Plant Boundary & Service Elevation',
        caption: 'Completed production perimeter and industrial circulation road',
        group: 'Operational Views',
      },
      {
        src: dairyChilling,
        title: 'Chilling & Utility Services Block',
        caption: 'Dedicated mechanical cooling and cold-storage service wing',
        group: 'Operational Views',
      },
    ],
    programme: [
      'Operational milk silos and tanker unloading bay connected directly to pasteurization hall',
      'Hygienic tiled internal processing corridors with overhead SS insulated utility racks',
      'Multi-bay RCC expansion wing designed for scaled cold storage and packaging lines',
      'Dedicated DG power backup and mechanical chilling utility courtyard',
    ],
    ctaEyebrow: 'Industrial Execution',
    ctaHeading: 'Looking for industrial architecture or turnkey manufacturing plant planning?',
  },
];

export const INDUSTRIAL_PROJECT_BY_SLUG = Object.fromEntries(
  INDUSTRIAL_PROJECTS.map((project) => [project.slug, project])
);

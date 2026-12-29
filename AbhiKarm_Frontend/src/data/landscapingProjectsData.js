import kisanCourt from '../assets/landscaping/kisan-park-lucknow/01-entrance-court.webp';
import kisanPromenade from '../assets/landscaping/kisan-park-lucknow/02-park-promenade.webp';
import kisanMuseum from '../assets/landscaping/kisan-park-lucknow/03-irrigation-museum.webp';
import kisanAmphitheatre from '../assets/landscaping/kisan-park-lucknow/04-amphitheatre.webp';
import kisanLakefront from '../assets/landscaping/kisan-park-lucknow/05-lakefront.webp';
import kisanMasterPlan from '../assets/landscaping/kisan-park-lucknow/06-master-plan.webp';

import guptarPlan from '../assets/landscaping/ayodhya-guptar-park/01-view.webp';
import guptarView2 from '../assets/landscaping/ayodhya-guptar-park/02-view.webp';
import guptarView3 from '../assets/landscaping/ayodhya-guptar-park/03-view.webp';
import guptarView4 from '../assets/landscaping/ayodhya-guptar-park/04-view.webp';
import guptarView5 from '../assets/landscaping/ayodhya-guptar-park/05-view.webp';

import bwOpt1 from '../assets/landscaping/kisan-park-boundary-wall/01-option1-elevation.webp';
import bwOpt2 from '../assets/landscaping/kisan-park-boundary-wall/02-option2-elevation.webp';
import bwStreet from '../assets/landscaping/kisan-park-boundary-wall/03-proposed-street-view.webp';
import bwCanalWall from '../assets/landscaping/kisan-park-boundary-wall/04-canal-interpretation-wall.webp';
import bwPanel from '../assets/landscaping/kisan-park-boundary-wall/05-interpretation-wall-panel.webp';
import bwIlluminated from '../assets/landscaping/kisan-park-boundary-wall/06-illuminated-boundary.webp';

import stNight from '../assets/landscaping/kisan-park-statue-plaza/01-statue-night-lighting.webp';
import stWallLight from '../assets/landscaping/kisan-park-statue-plaza/02-interpretation-wall-lighting.webp';
import stRelief from '../assets/landscaping/kisan-park-statue-plaza/03-statue-court-3d.webp';
import stMurals from '../assets/landscaping/kisan-park-statue-plaza/04-semicircular-murals.webp';
import stMuralPanel from '../assets/landscaping/kisan-park-statue-plaza/05-mural-panel-view.webp';
import stPlaza from '../assets/landscaping/kisan-park-statue-plaza/06-plaza-perspective.webp';

export const LANDSCAPING_PROJECTS = [
  {
    id: 'kisan-park-lucknow',
    slug: 'kisan-park-lucknow',
    detailRoute: '/work/kisan-park-lucknow',
    index: '29 / PUBLIC LANDSCAPE',
    title: 'Pt. Deen Dayal Upadhyaya Kisan Park, Lucknow',
    titleMain: 'Deen Dayal Kisan Park',
    titleSub: 'Raebareli Road, Lucknow',
    verticalTag: 'LANDSCAPING',
    location: 'Raebareli Road, Lucknow',
    category: 'Landscaping',
    area: 'Linear Civic Memorial & Water Park',
    year: '2026 Commission',
    image: kisanLakefront,
    summary:
      'Linear memorial landscape and civic recreation corridor for U.P. Project Corporation Ltd., integrating a 20-ft statue monument court, semi-circular amphitheater, Irrigation Museum, sports courts, and meandering lake system.',
    deliverables: ['Landscape Architecture', 'Lakeside Master Planning', 'Civic Recreation Zoning'],
    typology: 'Public Memorial Park & Recreation Corridor',
    clientLabel: 'U.P. Project Corporation Ltd. (UPPCL)',
    briefHeading:
      'A linear cultural landscape linking ceremonial memorial architecture, ecological lakes, and active recreation.',
    briefBody:
      'Designed along Raebareli Road in Lucknow, Pt. Deen Dayal Upadhyaya Kisan Park sequences visitor movement from an urban gateway and interpretation wall plaza through an open-air amphitheater, Irrigation Museum, central parking spine, outdoor sports complex, and elevated pedestrian boardwalks spanning interconnected bio-filtration lakes.',
    stats: [
      { icon: 'location', value: 'Lucknow, U.P.', label: 'Raebareli Road civic corridor' },
      { icon: 'building', value: 'Statue & Museum', label: 'Ceremonial court & Irrigation Museum' },
      { icon: 'layers', value: 'Lakes & Amphitheater', label: 'Boardwalks, lawns & sports zone' },
      { icon: 'sparkles', value: 'U.P.P.C.L.', label: 'Public landscape commission' },
    ],
    galleryHeading: 'Landscape zoning, museum court & lakefront layout',
    gallerySubheading: 'Master planning sheets covering the Irrigation Museum, amphitheater lawn, and meandering lakes.',
    gallery: [
      {
        src: kisanLakefront,
        title: 'Meandering Lakefront & Boardwalk Plan',
        caption: 'Interconnected bio-filtration water bodies bordered by pedestrian trails and shaded shelters',
        group: 'Master Plans',
      },
      {
        src: kisanMuseum,
        title: 'Irrigation & Cultural Museum Court',
        caption: 'Organic angular museum footprint linked with musical fountain and amphitheater terraces',
        group: 'Master Plans',
      },
      {
        src: kisanAmphitheatre,
        title: 'Open-Air Amphitheater & Event Lawn',
        caption: 'Circular stepped outdoor amphitheater and cultural performance stage',
        group: 'Master Plans',
      },
      {
        src: kisanCourt,
        title: 'Entrance Court & Gramin Parvesh Plan',
        caption: 'Entrance lily pond, guard room, ticket court, and monument zone layout',
        group: 'Master Plans',
      },
      {
        src: kisanMasterPlan,
        title: 'Complete Linear Park Master Plan',
        caption: 'End-to-end site zoning from Urban Gateway to Bio-Filtration Lake',
        group: 'Master Plans',
      },
    ],
    programme: [
      '20-foot ceremonial statue monument anchor framed by semi-circular interpretation walls',
      'Irrigation Museum wing and semi-circular outdoor amphitheater for civic cultural events',
      'Interconnected meandering bio-filtration lakes bridged by elevated pedestrian boardwalks',
      'Central parking spine feeding outdoor sports courts and active recreation zones',
      'Structured urban gateway plazas and landscape lighting along Raebareli Road',
    ],
    ctaEyebrow: 'Landscape Architecture',
    ctaHeading: 'Designing a public park, memorial plaza, or waterfront landscape?',
  },
  {
    id: 'ayodhya-guptar-park',
    slug: 'ayodhya-guptar-park',
    detailRoute: '/work/ayodhya-guptar-park',
    index: '30 / HERITAGE PARK LANDSCAPE',
    title: 'Guptar Park Beautification, Ayodhya',
    titleMain: 'Guptar Park',
    titleSub: 'Cantonment, Ayodhya',
    verticalTag: 'LANDSCAPING',
    location: 'Ayodhya Cantt, U.P.',
    category: 'Landscaping',
    area: 'Heritage Riverfront Garden',
    year: 'UPRNSS Proposal',
    image: guptarPlan,
    summary:
      'Repair, renovation, and landscape beautification of Guptar Park (Company Garden) on the banks of the Saryu River for the Govt. Horticulture Dept. & UPRNSS, featuring red sandstone pathways, gazebos, rose garden, and topiary.',
    deliverables: ['Heritage Garden Renewal', 'Horticulture Planting Plan', 'Pathways & Visitor Amenities'],
    typology: 'Heritage Botanical & Riverfront Park',
    clientLabel: 'UPRNSS & Govt. Horticulture Dept., Ayodhya',
    briefHeading:
      'Revitalizing Ayodhya’s historic Company Garden along the sacred Saryu banks with gentle walkways and shaded pavilions.',
    briefBody:
      'Located beside Guptar Ghat in Ayodhya Cantt, the landscape renewal preserves mature canopy trees while introducing 4.5 m red sandstone walkways, rose garden SS railings, a bridged water pond, open-air gym, children play zone, heritage gazebos, and decorative MS topiary installations.',
    stats: [
      { icon: 'location', value: 'Ayodhya Cantt', label: 'Near Guptar Ghat on Saryu banks' },
      { icon: 'building', value: 'UPRNSS Agency', label: 'Govt. Horticulture & Food Processing' },
      { icon: 'layers', value: 'Sandstone Trails', label: 'Water pond bridge, gazebos & rose garden' },
      { icon: 'sparkles', value: 'Heritage Renewal', label: 'Eco-tourism & public recreation' },
    ],
    galleryHeading: 'Site layout plan & proposed park elements',
    gallerySubheading: 'Planting master plan, circulation loop, entrance gates, and garden pavilions.',
    gallery: [
      {
        src: guptarPlan,
        title: 'Guptar Park Site Layout Plan',
        caption: 'Complete horticulture zoning, water body bridge, rose garden, and red sandstone loops',
        group: 'Site Plans',
      },
      {
        src: guptarView2,
        title: 'Pathway & Zone Details',
        caption: 'Proposed entrance gates, boundary articulation, and pedestrian circulation layout',
        group: 'Site Plans',
      },
      {
        src: guptarView3,
        title: 'Park Amenities & Green Cover',
        caption: 'Shaded pergola seating, gazebos, and open-air recreational pockets',
        group: 'Park Elements',
      },
      {
        src: guptarView4,
        title: 'Topiary & Landscape Furniture',
        caption: 'Botanical sculpture accents and landscaped entrance court views',
        group: 'Park Elements',
      },
      {
        src: guptarView5,
        title: 'Plantation & Material Schedule',
        caption: 'Native species palette and hardscape specification sheets',
        group: 'Park Elements',
      },
    ],
    programme: [
      '4.5 m red sandstone heritage walking loops preserving mature canopy trees',
      'Bridged landscaped water body, fountain plazas, and shaded gazebo seating',
      'Refurbished Rose Garden with SS perimeter railings and ornamental horticulture beds',
      'Open-air fitness zones, children play area, and MS topiary sculptural accents',
      'Integrated visitor arrival gates, ticket counters, and riverfront linkages to Guptar Ghat',
    ],
    ctaEyebrow: 'Heritage Park Renewal',
    ctaHeading: 'Planning a civic garden renovation or eco-tourism landscape?',
  },
  {
    id: 'kisan-park-boundary-wall',
    slug: 'kisan-park-boundary-wall',
    detailRoute: '/work/kisan-park-boundary-wall',
    index: '31 / CIVIC BOUNDARY & MURAL WALL',
    title: 'Kisan Park Boundary & Interpretation Wall',
    titleMain: 'Boundary & Mural Wall',
    titleSub: 'Kisan Park, Raebareli Road',
    verticalTag: 'LANDSCAPING',
    location: 'Raebareli Road, Lucknow',
    category: 'Landscaping',
    area: 'Canal-Edge Urban Perimeter',
    year: 'Revised Design 2026',
    image: bwOpt1,
    summary:
      'Architectural perimeter boundary wall and sculpted Agra sandstone interpretation reliefs along the Upper Ganga & Indira Canal frontage at Pt. Deen Dayal Upadhyaya Kisan Park.',
    deliverables: ['Boundary Wall Architecture', 'Sandstone Relief Panels', 'Perimeter Lighting Design'],
    typology: 'Civic Park Boundary & Cultural Interpretation Wall',
    clientLabel: 'U.P. Project Corporation Ltd. (UPPCL)',
    briefHeading:
      'Transforming the park street edge into an open-air cultural chronicle of regional irrigation heritage.',
    briefBody:
      'Commissioned by U.P. Project Corporation Ltd., the revised boundary wall replaces opaque masonry with rhythmically spaced arched ironwork bays anchored by Agra sandstone bas-relief panels celebrating the Upper Ganga Canal (Est. 1854), Indira Canal Aqueduct, and agricultural engineering heritage.',
    stats: [
      { icon: 'location', value: 'Lucknow, U.P.', label: 'Raebareli Road street frontage' },
      { icon: 'building', value: '2 Options', label: 'Arched grill & sandstone piers' },
      { icon: 'layers', value: 'Canal Murals', label: 'Upper Ganga & Indira Canal panels' },
      { icon: 'sparkles', value: 'U.P.P.C.L.', label: 'Revised August 2026 proposal' },
    ],
    galleryHeading: 'Boundary elevation options & carved canal reliefs',
    gallerySubheading: 'Street elevation comparisons alongside Agra sandstone bas-relief storytelling panels.',
    gallery: [
      {
        src: bwOpt1,
        title: 'Boundary Wall Option 01 — Indira Canal Relief',
        caption: 'Terracotta-toned masonry piers, cusped ironwork grilles, and carved brass-finish aqueduct panel',
        group: 'Boundary Elevations',
      },
      {
        src: bwOpt2,
        title: 'Boundary Wall Option 02 — Rhythm Variation',
        caption: 'Alternative cornice molding and vertical grille proportioning along the park perimeter',
        group: 'Boundary Elevations',
      },
      {
        src: bwStreet,
        title: 'Proposed Streetscape View',
        caption: 'Continuous highway-facing civic edge integrating landscaped planters and signage',
        group: 'Boundary Elevations',
      },
      {
        src: bwCanalWall,
        title: 'Upper Ganga Canal (1854) Bas-Relief Panel',
        caption: 'Hand-carved sandstone panel depicting Haridwar ghats, canal aqueducts, and harvests',
        group: 'Interpretation Panels',
      },
      {
        src: bwPanel,
        title: 'Canal System Heritage Mural Study',
        caption: 'Architectural relief composition narrating North Indian irrigation history',
        group: 'Interpretation Panels',
      },
      {
        src: bwIlluminated,
        title: 'Evening Illuminated Perimeter Study',
        caption: 'Warm grazing lights accentuating carved sandstone frames after dusk',
        group: 'Interpretation Panels',
      },
    ],
    programme: [
      'Cusped architectural MS railing bays maintaining visual porosity into the park greens',
      'Weather-resistant sandstone-clad piers framing monumental story plaques',
      'Detailed bas-relief panels honoring Upper Ganga Canal (Est. 1854) & Indira Canal Aqueduct',
      'Warm evening architectural grazing lights along the entire street corridor',
    ],
    ctaEyebrow: 'Civic Urban Edge',
    ctaHeading: 'Designing a public monument perimeter, boundary architecture, or heritage wall?',
  },
  {
    id: 'kisan-park-statue-plaza',
    slug: 'kisan-park-statue-plaza',
    detailRoute: '/work/kisan-park-statue-plaza',
    index: '32 / STATUE PLAZA & SCULPTED PANELS',
    title: 'Statue & Interpretation Wall Plaza, Kisan Park',
    titleMain: 'Statue & Heritage Plaza',
    titleSub: 'Kisan Park, Lucknow',
    verticalTag: 'LANDSCAPING',
    location: 'Raebareli Road, Lucknow',
    category: 'Landscaping',
    area: '40 ft Memorial Plaza & 6 Curved Murals',
    year: 'August 2026 Commission',
    image: kisanPromenade,
    summary:
      'Ceremonial plaza centered on a 20–40 ft Pandit Deen Dayal Upadhyay statue surrounded by stepped turf terraces and six curved Agra-sandstone bas-relief panels depicting Integral Humanism.',
    deliverables: ['Monument Plaza Architecture', 'Sandstone Mural Concepts', 'Architectural Cove & Flood Lighting'],
    typology: 'Ceremonial Memorial Plaza & Interpretation Court',
    clientLabel: 'U.P. Project Corporation Ltd. (UPPCL)',
    briefHeading:
      'A raised axial memorial court uniting monumental sculpture, sandstone storytelling reliefs, and evening light.',
    briefBody:
      'Approached along a wide axial paved promenade, the plaza elevates the Pandit Deen Dayal Upadhyay statue on a stepped granite pedestal backed by six concave stone walls. Hand-carved Agra sandstone panels narrate Rural Childhood, Rashtradharma, Integral Humanism, and Nation Building, illuminated by warm nocturnal grazers.',
    stats: [
      { icon: 'location', value: 'Lucknow, U.P.', label: 'Kisan Park central monument court' },
      { icon: 'building', value: '6 Mural Bays', label: 'Dry-clad carved Agra sandstone' },
      { icon: 'layers', value: 'Axial Terraces', label: 'Stepped green plinth & paved court' },
      { icon: 'sparkles', value: 'Night Lighting', label: 'Architectural grazing & cove wash' },
    ],
    galleryHeading: 'Statue plaza 3D views, sandstone reliefs & lighting studies',
    gallerySubheading: 'Complete concept package from stepped memorial terraces to sculpted Agra sandstone mural compositions.',
    gallery: [
      {
        src: kisanPromenade,
        title: 'Monument Plaza & Curved Wall Court',
        caption: 'Central statue pedestal flanked by semicircular carved sandstone narrative walls',
        group: 'Plaza 3D',
      },
      {
        src: stRelief,
        title: 'Pandit Deen Dayal Upadhyay Bas-Relief Plate',
        caption: 'Integral Humanism quote plaque in textured Agra sandstone relief finish',
        group: 'Sandstone Murals',
      },
      {
        src: stMurals,
        title: 'Sandstone Carving Series (LJT-01 to PEW-08)',
        caption: 'Multi-panel architectural relief taxonomy covering 2.5 m to 15 m narrative walls',
        group: 'Sandstone Murals',
      },
      {
        src: stNight,
        title: 'Evening Monument Lighting Reference',
        caption: 'Warm vertical grazing light across relief figures and fluted feature borders',
        group: 'Night Lighting',
      },
      {
        src: stWallLight,
        title: 'Interpretation Wall Illuminated Study',
        caption: 'Nocturnal illumination study highlighting bronze-gold relief depth',
        group: 'Night Lighting',
      },
      {
        src: stMuralPanel,
        title: 'Historical Bas-Relief Panel Detail',
        caption: 'Detailed stone-carving depth and dry-cladding joint layout',
        group: 'Sandstone Murals',
      },
      {
        src: stPlaza,
        title: 'Plaza Forecourt & Planting Perspective',
        caption: 'Axial approach court integrating stepped turf tiers and ceremonial lighting',
        group: 'Plaza 3D',
      },
    ],
    programme: [
      'Elevated axial granite pedestal centered within semi-circular stepped lawn terraces',
      'Dry-clad hand-carved Agra sandstone panels spanning 3 m to 15 m narrative compositions',
      'Concealed uplighting & warm wall-grazing luminaires crafted for nocturnal readability',
      'Continuous ceremonial paving linking arrival courtyard and adjacent museum promenade',
    ],
    ctaEyebrow: 'Memorial Landscape',
    ctaHeading: 'Envisioning a civic memorial court, sculpture plaza, or cultural promenade?',
  },
];

export const LANDSCAPING_PROJECT_BY_SLUG = Object.fromEntries(
  LANDSCAPING_PROJECTS.map((project) => [project.slug, project])
);

import puntherWalkway from '../assets/urban-planning/punther-lake/01-lake-walkway.webp';
import puntherPlaza from '../assets/urban-planning/punther-lake/02-entrance-plaza.webp';
import puntherGazebo from '../assets/urban-planning/punther-lake/03-gazebo-zone.webp';
import puntherPlay from '../assets/urban-planning/punther-lake/04-play-zone.webp';
import puntherYoga from '../assets/urban-planning/punther-lake/05-yoga-area.webp';
import puntherPlan from '../assets/urban-planning/punther-lake/06-site-plan.webp';

import ujjain3D from '../assets/urban-planning/navgrah-ujjain/01-3d-site-plan.webp';
import ujjainCourtyard from '../assets/urban-planning/navgrah-ujjain/02-mandir-courtyard.webp';
import ujjainPlaza from '../assets/urban-planning/navgrah-ujjain/03-entrance-plaza.webp';
import ujjainGhat from '../assets/urban-planning/navgrah-ujjain/04-ghat-canopy.webp';
import ujjainGate from '../assets/urban-planning/navgrah-ujjain/05-entrance-gate.webp';
import ujjainArcades from '../assets/urban-planning/navgrah-ujjain/06-yatra-arcades.webp';

import sethGhatPlan from '../assets/urban-planning/seth-ghat-mandir/01-view.webp';
import sethGhatSheet from '../assets/urban-planning/seth-ghat-mandir/02-view.webp';
import sethGhatAerial from '../assets/urban-planning/seth-ghat-mandir/04-view.webp';
import sethGhatSection from '../assets/urban-planning/seth-ghat-mandir/05-view.webp';

import duwariPlan from '../assets/urban-planning/duwari-township/01-proposed-site-plan.webp';
import duwariLanduse from '../assets/urban-planning/duwari-township/02-landuse-layout.webp';
import duwariRoads from '../assets/urban-planning/duwari-township/03-road-network.webp';
import duwariSections from '../assets/urban-planning/duwari-township/04-road-sections.webp';

import meerutCover from '../assets/urban-planning/rajiv-awas-meerut/01-cover.webp';
import meerutPlan from '../assets/urban-planning/rajiv-awas-meerut/02-dwelling-unit-plan.webp';
import meerutSection from '../assets/urban-planning/rajiv-awas-meerut/03-dwelling-section.webp';

export const URBAN_PLANNING_PROJECTS = [
  {
    id: 'punther-lake-development',
    slug: 'punther-lake-development',
    detailRoute: '/work/punther-lake-development',
    index: '31 / WATERFRONT URBANISM',
    title: 'Punther Lake Tourism Development',
    titleMain: 'Punther Lakefront',
    titleSub: 'Tanda, Ambedkar Nagar',
    verticalTag: 'URBAN PLANNING',
    location: 'Tehsil Tanda, Ambedkar Nagar',
    category: 'Urban Planning',
    area: '2,52,770 Sqm. Lake · 9,160 Sqm. Zone',
    year: 'Tourism Proposal 2025',
    image: puntherWalkway,
    summary:
      'Eco-tourism waterfront master plan spanning 2.52 lakh Sqm. of Punther Lake near the Ghaghara River, introducing raised entrance plazas, lakeside walkways, floating gazebos, yoga lawns, and children play zones.',
    deliverables: ['Waterfront Master Planning', 'Tourism Infrastructure', 'Promenade & Gazebo Design'],
    typology: 'Lakefront Tourism & Public Promenade',
    clientLabel: 'Punther Lake Tourism Development',
    briefHeading:
      'Reconnecting rural settlements with the lake edge through continuous walkable promenades and tranquil pavilions.',
    briefBody:
      'Positioned along a serene water body close to the Ghaghara corridor in Ambedkar Nagar, the Punther Lake project organizes a 9,160 Sqm. public intervention perimeter with an elevated entrance plaza, cantilevered lakeside gazebos, dedicated yoga meadows, children play parks, and clean public amenities.',
    stats: [
      { icon: 'location', value: 'Tanda, U.P.', label: 'Ambedkar Nagar district' },
      { icon: 'building', value: '2,52,770 Sqm.', label: 'Natural lake footprint' },
      { icon: 'layers', value: '9,160 Sqm.', label: 'Proposed lakefront development' },
      { icon: 'sparkles', value: 'Walkable Loop', label: 'Gazebos, yoga & promenade' },
    ],
    galleryHeading: 'Waterfront perspectives & site planning',
    gallerySubheading: '3D views along the perimeter pathway, gazebo deck, entrance plaza, and yoga park.',
    gallery: [
      {
        src: puntherWalkway,
        title: 'Lakeside Pedestrian Promenade',
        caption: 'Continuous landscaped walkway and viewing rail tracing the lake shore',
        group: '3D Views',
      },
      {
        src: puntherPlaza,
        title: 'Elevated Entrance Plaza',
        caption: 'Upper promenade entry terrace overlooking the water edge',
        group: '3D Views',
      },
      {
        src: puntherGazebo,
        title: 'Floating Gazebo & Deck Zone',
        caption: 'Piled boardwalk gazebos extending over shallow water edges',
        group: '3D Views',
      },
      {
        src: puntherPlay,
        title: 'Children Play & Activity Park',
        caption: 'Buffered neighborhood play courts framed by shade trees',
        group: 'Site Zones',
      },
      {
        src: puntherYoga,
        title: 'Morning Yoga & Wellness Lawn',
        caption: 'Quiet lakeside meditation terrace away from main vehicular noise',
        group: 'Site Zones',
      },
      {
        src: puntherPlan,
        title: 'Proposed Lakefront Site Plan',
        caption: 'Integrated perimeter master plan across the 9,160 Sqm. tourism zone',
        group: 'Site Zones',
      },
    ],
    programme: [
      'Upper arrival promenade and landscaped plaza framing views across the 2.52 lakh Sqm. lake',
      'Piled wooden gazebo pavilions and lakeside viewing decks along shallow water edges',
      'Dedicated yoga meadow, open wellness court, and buffered children play zone',
      'Continuous walkable perimeter path connecting visitor amenities and drinking water kiosks',
    ],
    ctaEyebrow: 'Waterfront Urbanism',
    ctaHeading: 'Envisioning a lakefront promenade or eco-tourism master plan?',
  },
  {
    id: 'navgrah-shani-mandir-ujjain',
    slug: 'navgrah-shani-mandir-ujjain',
    detailRoute: '/work/navgrah-shani-mandir-ujjain',
    index: '32 / HERITAGE PRECINCT PLANNING',
    title: 'Navgrah Shani Mandir Redevelopment, Ujjain',
    titleMain: 'Navgrah Shani Mandir',
    titleSub: 'Indore Road, Ujjain',
    verticalTag: 'URBAN PLANNING',
    location: 'Ujjain, Madhya Pradesh',
    category: 'Urban Planning',
    area: 'Phase I & Phase II Temple Precinct',
    year: 'Master Plan Proposal',
    image: ujjain3D,
    summary:
      'Phased urban heritage and pilgrim-crowd redevelopment of the ancient Navgrah Shani Temple complex on Indore Road, integrating a 9-Lingam entrance plaza, riverfront ghats, arcaded yatri sheds, and ceremonial courtyards.',
    deliverables: ['Heritage Precinct Planning', 'Pilgrim Circulation Design', 'Ghat & Arcade Architecture'],
    typology: 'Sacred Heritage & Pilgrim Urban Precinct',
    clientLabel: 'Navgrah Shani Mandir Trust / Ujjain',
    briefHeading:
      'Blending sacred Vastu geometry with high-capacity pilgrim circulation, shaded arcades, and stepped river ghats.',
    briefBody:
      'Rooted in traditional temple geometry, the two-phase redevelopment organizes thousands of daily devotees through sequenced courtyards: an exterior Entrance Plaza featuring the Nine Lingams with Surya Dev and Shani Dev alignments, enclosed Yatri Shed arcades, Yag Shala courtyard, and stepped ghats with ceremonial canopies along the water edge.',
    stats: [
      { icon: 'location', value: 'Ujjain, M.P.', label: 'Indore Road sacred precinct' },
      { icon: 'building', value: 'Phase I & II', label: 'Phased pilgrim master plan' },
      { icon: 'layers', value: '3 Courtyards', label: 'Entrance plaza, yatri shed & ghats' },
      { icon: 'sparkles', value: 'Vastu Geometry', label: '9-Lingam axis & shaded arcades' },
    ],
    galleryHeading: '3D precinct overview, courtyards & riverfront ghats',
    gallerySubheading: 'Architectural master views spanning entrance gateways, temple courtyard, and ghat canopies.',
    gallery: [
      {
        src: ujjain3D,
        title: 'Complete 3D Precinct Master Plan',
        caption: 'Aerial perspective of the entrance forecourt, temple sanctum courtyard, and ghat edge',
        group: 'Master Views',
      },
      {
        src: ujjainCourtyard,
        title: 'Proposed Mandir Courtyard & Yag Shala',
        caption: 'Processional axial courtyard linking the main shrine, yag shala, and hawan kund',
        group: 'Master Views',
      },
      {
        src: ujjainPlaza,
        title: '9-Lingam Entrance Plaza',
        caption: 'Geometric ceremonial court framed by shaded peripheral arcades',
        group: 'Courtyards',
      },
      {
        src: ujjainGhat,
        title: 'Stepped Riverfront Ghat & Canopies',
        caption: 'Chhatri-topped bathing pavilions and wide stairways along the water edge',
        group: 'Courtyards',
      },
      {
        src: ujjainGate,
        title: 'Ceremonial Entrance Gate',
        caption: 'Carved stone portal welcoming pilgrims from Indore Road',
        group: 'Gates & Arcades',
      },
      {
        src: ujjainArcades,
        title: 'Arcaded Yatri Shed Complex',
        caption: 'Sheltered colonnaded queue halls protecting devotees from heat and rain',
        group: 'Gates & Arcades',
      },
    ],
    programme: [
      'Phase I & II redevelopment aligned with sacred Vastu proportions and solar axes',
      'Ceremonial 9-Lingam Entrance Plaza anchored by Surya Dev and Shani Dev alignments',
      'Shaded colonnaded Yatri Shed arcades organizing high-volume pilgrim queues',
      'Stepped riverfront ghats with chhatri bathing canopies and ramp-assisted stairways',
    ],
    ctaEyebrow: 'Heritage Precinct Planning',
    ctaHeading: 'Designing a cultural corridor, temple precinct, or heritage master plan?',
  },
  {
    id: 'seth-ghat-riverfront-lakhimpur',
    slug: 'seth-ghat-riverfront-lakhimpur',
    detailRoute: '/work/seth-ghat-riverfront-lakhimpur',
    index: '33 / RIVERFRONT REDEVELOPMENT',
    title: 'Seth Ghat Riverfront & Mandir, Lakhimpur Kheri',
    titleMain: 'Seth Ghat Riverfront',
    titleSub: 'Ull River, Lakhimpur Kheri',
    verticalTag: 'URBAN PLANNING',
    location: 'Lakhimpur Kheri, U.P.',
    category: 'Urban Planning',
    area: '450 m Riverfront Stretch',
    year: 'Urban Renewal Proposal',
    image: sethGhatPlan,
    summary:
      'Holistic cultural riverfront rejuvenation along the Ull River connecting disconnected historic ghats via two-level continuous promenades, open-air theatre, clock tower island, jetty pavilions, haat, and organic park.',
    deliverables: ['Riverfront Master Planning', 'Ghat Rejuvenation', 'Civic Cultural Spaces'],
    typology: 'Riverfront Urban Renewal & Cultural Precinct',
    clientLabel: 'Lakhimpur Kheri Civic Redevelopment',
    briefHeading:
      'Stitching fragmented riverbanks into a cohesive civic waterfront with two-level promenades and cultural amphitheaters.',
    briefBody:
      'Covering 300 m along the south-western bank and 150 m along the north-eastern bank of the Ull River, the Seth Ghat proposal stabilizes river edges, restores temple and satsang zones, and creates a bridged circular open-air theatre island anchored by a clock tower, organic garden, jogging tracks, and boat jetty.',
    stats: [
      { icon: 'location', value: 'Lakhimpur, U.P.', label: 'Ull River cultural corridor' },
      { icon: 'building', value: '450 m Span', label: 'Two-bank riverfront stretch' },
      { icon: 'layers', value: 'Open-Air Theatre', label: 'Bridged island, clock tower & jetty' },
      { icon: 'sparkles', value: 'Dual Promenades', label: 'Jogging loop, haat & ghats' },
    ],
    galleryHeading: 'Riverfront master plan, zoning & cross-sections',
    gallerySubheading: 'Integrated site plans illustrating two-level promenades, circular theatre island, and Ull River alignment.',
    gallery: [
      {
        src: sethGhatPlan,
        title: 'Seth Ghat Master Site Plan',
        caption: 'Satsang Bhavan, Janana & Mardana Ghats, Jetty, and Circular Open-Air Theatre Island',
        group: 'Master Plans',
      },
      {
        src: sethGhatSheet,
        title: 'Urban Riverfront Zoning & Amenities',
        caption: 'Parking court, Gaushala, STP zone, and interconnected park trails',
        group: 'Master Plans',
      },
      {
        src: sethGhatAerial,
        title: 'Cultural & Waterfront Activity Clusters',
        caption: 'Haat bazaar, riverside organic garden, clock tower plaza, and footbridges',
        group: 'Master Plans',
      },
      {
        src: sethGhatSection,
        title: 'Typical Riverfront Edge Section',
        caption: 'Cross-sectional profile showing two-level promenades and flood-resilient pitching',
        group: 'Master Plans',
      },
    ],
    programme: [
      '450 m continuous two-level promenade connecting Janana, Mardana, and Saraf Ghats',
      'Bridged river island hosting a circular Open-Air Theatre and iconic Clock Tower',
      'Haat bazaar courtyard, riverside organic garden, jogging tracks, and boat jetty',
      'Flood-resilient embankment pitching, STP integration, and heritage Satsang Bhavan',
    ],
    ctaEyebrow: 'Riverfront Renewal',
    ctaHeading: 'Planning an urban riverfront or civic cultural precinct?',
  },
  {
    id: 'duwari-industrial-township-upsidc',
    slug: 'duwari-industrial-township-upsidc',
    detailRoute: '/work/duwari-industrial-township-upsidc',
    index: '34 / INDUSTRIAL TOWNSHIP',
    title: 'Duwari Industrial Township (UPSIDC), Kanpur Dehat',
    titleMain: 'Duwari Township',
    titleSub: 'Kanpur Dehat, Uttar Pradesh',
    verticalTag: 'URBAN PLANNING',
    location: 'Duwari, Kanpur Dehat',
    category: 'Urban Planning',
    area: '77.82 Hectares Surveyed',
    year: 'UPSIDC Master Plan',
    image: duwariPlan,
    summary:
      'Comprehensive 77.82-hectare industrial land development master plan for UPSIDC in Kanpur Dehat, structuring 30 m / 24 m / 18 m arterial road networks, flatted factories, substation, housing, and green belts.',
    deliverables: ['Township Master Planning', 'Road Hierarchy & Sections', 'Land-Use & Plot Subdivision'],
    typology: 'Planned Industrial Township & Infrastructure',
    clientLabel: 'UPSIDC / Kanpur Dehat',
    briefHeading:
      'High-efficiency industrial parcel planning anchored by hierarchical freight corridors and balanced green buffers.',
    briefBody:
      'Encompassing 77.82 hectares of surveyed land (70.82 hectares net planning area) at Duwari Village in Kanpur Dehat, the master plan distributes graded industrial plots, a flatted factory hub, commercial and administrative pockets, residential zones, ESS substation, and central green parks across 30.0 m, 24.0 m, and 18.0 m engineered road networks.',
    stats: [
      { icon: 'location', value: 'Kanpur Dehat', label: 'Duwari Village industrial zone' },
      { icon: 'building', value: '77.82 Hectares', label: '70.82 Ha net planning area' },
      { icon: 'layers', value: '30m / 24m / 18m', label: 'Engineered freight road hierarchy' },
      { icon: 'sparkles', value: 'UPSIDC', label: 'Industrial township subdivision' },
    ],
    galleryHeading: 'Township subdivision, road hierarchy & land-use plans',
    gallerySubheading: 'Surveyed boundary integration, plot schedule distribution, and typical road cross-sections.',
    gallery: [
      {
        src: duwariPlan,
        title: 'Proposed Industrial Township Site Plan',
        caption: 'Plot matrix, admin block, flatted factory, STP, and peripheral green parks',
        group: 'Township Plans',
      },
      {
        src: duwariLanduse,
        title: 'Regional Context & Survey Overlay',
        caption: 'Kanpur Dehat / Ramabai Nagar regional connectivity and 77.82 Ha survey integration',
        group: 'Township Plans',
      },
      {
        src: duwariRoads,
        title: 'Proposed Road Circulation Network',
        caption: 'Color-coded 30.0 m, 24.0 m, and 18.0 m freight and internal circulation spine',
        group: 'Infrastructure',
      },
      {
        src: duwariSections,
        title: 'Typical Roadway Cross-Sections',
        caption: 'Carriageway, storm drain, utility trench, and plantation verge geometry',
        group: 'Infrastructure',
      },
    ],
    programme: [
      'Graded industrial plot subdivision (450 Sqm. to 2,100 Sqm.) across 70.82 net hectares',
      '30.0 m, 24.0 m, and 18.0 m freight-ready road hierarchy with stormwater drains and green verges',
      'Dedicated Flatted Factory hub, ESS substation, administrative zone, and residential pockets',
      'Distributed green parks and river-edge buffer reserves',
    ],
    ctaEyebrow: 'Industrial Township Planning',
    ctaHeading: 'Planning an industrial estate, SEZ, or township master plan?',
  },
  {
    id: 'rajiv-awas-yojna-meerut',
    slug: 'rajiv-awas-yojna-meerut',
    detailRoute: '/work/rajiv-awas-yojna-meerut',
    index: '35 / URBAN REHABILITATION',
    title: 'Rajiv Awas Yojna Slum Redevelopment, Meerut',
    titleMain: 'RAY Slum Redevelopment',
    titleSub: 'Meerut, Uttar Pradesh',
    verticalTag: 'URBAN PLANNING',
    location: 'Meerut, Uttar Pradesh',
    category: 'Urban Planning',
    area: '14.77 Hectares · 1,017 Units',
    year: 'C&DS U.P. Jal Nigam',
    image: meerutCover,
    summary:
      'In-situ slum rehabilitation and urban infrastructure DPR prepared for C&DS U.P. Jal Nigam across 14.77 hectares in Meerut, delivering 1,017 flood-resilient dwelling units with storm drainage, water supply, and roads.',
    deliverables: ['In-Situ Urban Renewal', 'Low-Income Housing Prototypes', 'Civic Infrastructure DPR'],
    typology: 'In-Situ Slum Rehabilitation & Social Housing',
    clientLabel: 'C&DS Uttar Pradesh Jal Nigam',
    briefHeading:
      'Flood-resilient in-situ housing prototypes and civic drainage infrastructure uplifting dense urban settlements.',
    briefBody:
      'Prepared for Construction and Design Services (U.P. Jal Nigam), the Meerut Rajiv Awas Yojna study maps socio-economic conditions, drain-adjacent vulnerabilities, and phased redevelopment across 14.77 hectares—proposing 1,017 incremental RCC dwelling units (Type-A 30.36 sq.m) with raised plinths against water-logging.',
    stats: [
      { icon: 'location', value: 'Meerut, U.P.', label: 'Multi-ward urban clusters' },
      { icon: 'building', value: '1,017 Units', label: 'In-situ RCC dwelling prototypes' },
      { icon: 'layers', value: '14.77 Hectares', label: 'Roads, drainage & water network' },
      { icon: 'sparkles', value: 'U.P. Jal Nigam', label: 'C&DS urban housing DPR' },
    ],
    galleryHeading: 'DPR presentation sheets & housing prototypes',
    gallerySubheading: 'Typological Type-A dwelling unit plans and flood-resilient sectional layouts.',
    gallery: [
      {
        src: meerutCover,
        title: 'Project Overview & Agency Sheet',
        caption: 'Rajiv Awas Yojna Slum Redevelopment dossier for C&DS U.P. Jal Nigam',
        group: 'Housing Prototypes',
      },
      {
        src: meerutPlan,
        title: 'Proposed Type-A Dwelling Unit Plans',
        caption: '30.36 sq.m covered area incremental housing module for in-situ upgrades',
        group: 'Housing Prototypes',
      },
      {
        src: meerutSection,
        title: 'Structural RCC Section & Raised Plinth',
        caption: 'Flood-resilient framing eliminating seasonal water-logging inside homes',
        group: 'Housing Prototypes',
      },
    ],
    programme: [
      'In-situ rehabilitation of 1,017 dwelling units across 14.77 hectares in Meerut',
      'Incremental Type-A (30.36 sq.m) RCC housing modules with raised flood-safe plinths',
      'Integrated trunk stormwater drainage, potable water supply, and paved street networks',
    ],
    ctaEyebrow: 'Urban Rehabilitation',
    ctaHeading: 'Developing affordable housing or civic urban renewal master plans?',
  },
];

export const URBAN_PLANNING_PROJECT_BY_SLUG = Object.fromEntries(
  URBAN_PLANNING_PROJECTS.map((project) => [project.slug, project])
);

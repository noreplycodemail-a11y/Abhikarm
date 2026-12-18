import facadeOpt1Main from '../assets/csjm/facade-opt1-main.webp';
import facadeOpt1Alt from '../assets/csjm/facade-opt1-alt.webp';
import facadeOpt2Main from '../assets/csjm/facade-opt2-main.webp';
import facadeOpt2Alt from '../assets/csjm/facade-opt2-alt.webp';
import facadeOpt3Front from '../assets/csjm/facade-opt3-front.webp';
import facadeOpt3Rear from '../assets/csjm/facade-opt3-rear.webp';
import facadeOpt4Main from '../assets/csjm/facade-opt4-main.webp';
import facadeOpt4Plaza from '../assets/csjm/facade-opt4-plaza.webp';
import sitePlanImg from '../assets/csjm/site-plan.webp';
import siteAerialImg from '../assets/csjm/site-aerial-view.webp';
import prop1GroundPlan from '../assets/csjm/prop1-ground-plan.webp';
import prop1FirstPlan from '../assets/csjm/prop1-first-plan.webp';
import prop1SeatingPlan from '../assets/csjm/prop1-seating-plan.webp';
import prop2GroundPlan from '../assets/csjm/prop2-ground-plan.webp';
import prop2FirstPlan from '../assets/csjm/prop2-first-plan.webp';
import prop4GroundPlan from '../assets/csjm/prop4-ground-plan.webp';
import prop4FirstPlan from '../assets/csjm/prop4-first-plan.webp';

export const CSJM_PROJECT = {
  slug: 'csjm-community-centre',
  code: 'INSTITUTIONAL COMMISSION // KANPUR, U.P.',
  title: 'Community Centre, CSJM University',
  subtitle:
    'Comprehensive architectural feasibility, spatial zoning, multi-option banquet & convention planning, and four distinct facade studies for Chhatrapati Shahu Ji Maharaj University, Kanpur.',
  heroImage: facadeOpt4Main,
  secondaryBanner: facadeOpt1Main,
  sitePlanImage: sitePlanImg,
  siteAerialImage: siteAerialImg,
  keyMetrics: [
    { label: 'Client & Campus', value: 'CSJM University, Kanpur' },
    { label: 'Site Area', value: '3,713.9 Sqm.' },
    { label: 'Coordinates', value: '26°30\'04.8"N 80°16\'05.9"E' },
    { label: 'Max Hall Capacity', value: '874 Seats (Combined)' },
    { label: 'Parking Provision', value: '279 Cars (69 + 210 Puzzle)' },
    { label: 'Typology', value: 'Civic & Institutional' },
  ],
  locationContext: {
    region: 'Kanpur Nagar, southern bank of River Ganga (~80 km west of Lucknow)',
    terrain:
      'Mostly flat alluvial and mixed soil terrain with a gentle natural slope northward toward the Ganges basin.',
    roadsAndLandmarks:
      'Bounded by 7.50 m and 5.0 m wide bituminous campus roads near Natraj Moorti roundabout, adjacent to the campus Temple, Health Centre, Open Gym, and staff quarters.',
    distances: [
      { city: 'Lucknow', distance: '94.4 km' },
      { city: 'Agra', distance: '138 km' },
      { city: 'New Delhi', distance: '521 km' },
    ],
    climate: [
      {
        season: 'Summer (Apr – Jun)',
        detail: 'Hot and dry tropical conditions reaching 40°C – 45°C, driving deep facade shading and solar louver studies.',
      },
      {
        season: 'Monsoon (Jul – Sep)',
        detail: 'Seasonal rainfall averaging ~900 mm, accommodated via rainwater harvesting units and covered entrance porches.',
      },
      {
        season: 'Winter (Dec – Feb)',
        detail: 'Cool and foggy northern plains winter benefiting from south/east daylight apertures and landscaped forecourts.',
      },
    ],
  },
  designPrinciples: [
    {
      number: '01',
      title: 'Inclusivity & Accessibility',
      description:
        'Universal design across every floor with step-free ramps, tactile wayfinding signage, dedicated handicap restrooms, elevators, and sensory-considerate circulation.',
    },
    {
      number: '02',
      title: 'Green & Resilient Infrastructure',
      description:
        'Earthquake-resistant structural framing paired with solar energy integration, rainwater harvesting, RO-UV purified water systems, and passive cross-ventilation.',
    },
    {
      number: '03',
      title: 'Flexibility & Multipurpose Use',
      description:
        'Acoustic movable partitions allowing halls to transform effortlessly between intimate academic seminars, 250+ guest functions, and 870+ seat convocations.',
    },
    {
      number: '04',
      title: 'Place-making & Campus Identity',
      description:
        'Celebrates local craft and institutional heritage through landscaped plazas, sculptural colonnades, terracotta jali screens, and serene fountain courts.',
    },
    {
      number: '05',
      title: 'Environmental Responsibility',
      description:
        'Low-impact materials such as Aerocon Concrete, ventilated curtain walls, terracotta masonry, and energy-efficient daylighting strategies.',
    },
  ],
  proposals: [
    {
      id: 'proposal-01',
      badge: 'PROPOSAL 01',
      title: 'Linear Monumental Block & Central Fountain Forecourt',
      tagline:
        'Maximizes banquet capacity (up to 874 seats) alongside a ceremonial double-height lobby and dedicated 3-stack puzzle parking complex.',
      metrics: [
        { label: 'Footprint', value: '66,690 × 35,000 mm' },
        { label: 'Entrance Porch', value: '9,000 × 12,000 mm' },
        { label: 'Double-Height Lobby', value: '12,000 × 26,420 mm' },
        { label: 'Total Parking', value: '279 Cars (69 + 210 Puzzle)' },
      ],
      seatingModes: [
        { mode: 'Single Hall (Hall 01)', dimensions: '15,000 × 20,000 mm', seats: '272 Seats' },
        { mode: 'Combined (Halls 01 + 02)', dimensions: '20,000 × 30,000 mm', seats: '552 Seats' },
        { mode: 'Grand Hall (Halls 01–03)', dimensions: '20,000 × 45,000 mm', seats: '874 Seats' },
      ],
      programHighlights: [
        'Ground Floor Dining Halls: 15,000 × 20,000 mm & 30,000 × 20,000 mm',
        'VIP Lounge (12,370 × 4,410 mm) with private anteroom & rest facilities',
        'Commercial Kitchen (14,700 × 7,040 mm), Store, Pantry, Office & Electrical Room',
        'Vertical Core: 4 Elevators (2 sets), 2 Staircases + dedicated He/She/Handicap Restrooms',
        'Front landscaped forecourt with feature fountain and flower beds along 7.50 m road',
      ],
      drawings: [
        {
          title: 'Proposal 01 — Ground Floor & Site Circulation Plan',
          caption: '66.69 m × 35 m footprint with front fountain plaza and 279-car parking bay',
          image: prop1GroundPlan,
        },
        {
          title: 'Proposal 01 — First Floor Hall Planning',
          caption: 'Three modular 15 m × 20 m halls with dual elevator cores and pre-function lobby',
          image: prop1FirstPlan,
        },
        {
          title: 'Proposal 01 — Flexible Seating Configurations',
          caption: '272 / 552 / 874 seat transformation study via operable acoustic partitions',
          image: prop1SeatingPlan,
        },
      ],
    },
    {
      id: 'proposal-02',
      badge: 'PROPOSAL 02',
      title: 'Phased Campus Continuity & Space-Frame Event Lawn',
      tagline:
        'Preserves the existing Community Centre uninterrupted while introducing a dramatic 27 m × 43 m M.S. space-frame canopy over the lawn.',
      metrics: [
        { label: 'Footprint', value: '53,050 × 44,000 mm' },
        { label: 'Ground Floor Area', value: '1,857.74 Sqm.' },
        { label: 'First / Second Floor', value: '1,678.66 Sqm.' },
        { label: 'M.S. Canopy / Lawn', value: '27 m × 43 m / 39 m × 45.5 m' },
      ],
      seatingModes: [
        { mode: 'Single Hall (Hall 01)', dimensions: '14,000 × 20,000 mm', seats: '256 Seats' },
        { mode: 'Combined (Halls 01 + 02)', dimensions: '28,000 × 20,000 mm', seats: '530 Seats' },
        { mode: 'Grand Hall (Halls 01–03)', dimensions: '42,000 × 20,000 mm', seats: '828 Seats' },
      ],
      programHighlights: [
        '3 independent entry points with 5,000 mm wide sheltered entrance verandah',
        'Twin Ground Floor Dining Halls (27,885 × 20,000 mm each) + Kitchen & Buffer Zone',
        'Upgraded Vertical Core: 3 Passenger Lifts + 2 Staircases + 1 Service Lift + 1 Dedicated VIP Lift',
        'Dedicated Partition Storage Room (9,915 × 6,350 mm) and 5,000 × 5,000 mm VIP Lounge',
        'Parking Zone: 69 Random Surface Spaces + 210 Puzzle Parking Stacks (279 total)',
      ],
      drawings: [
        {
          title: 'Proposal 02 — Ground Floor & Space-Frame Lawn Plan',
          caption: 'keeps existing Community Centre active beside new 39 m × 45.5 m event lawn',
          image: prop2GroundPlan,
        },
        {
          title: 'Proposal 02 — First Floor Partitioned Banquet Halls',
          caption: 'Dedicated VIP lift, service lift, partition store, and up to 828 seats',
          image: prop2FirstPlan,
        },
      ],
    },
    {
      id: 'proposal-04',
      badge: 'PROPOSAL 04',
      title: 'Grand Dome Atrium, VIP Suite Wing & Dual Sky Terraces',
      tagline:
        'An expanded 5,358 Sqm. two-level architectural landmark anchored by a 6 m diameter domed double-height lobby and residential guest suites.',
      metrics: [
        { label: 'Footprint', value: '65,950 × 71,375 mm' },
        { label: 'Ground Floor Area', value: '2,679.2 Sqm.' },
        { label: 'First Floor Area', value: '2,679.2 Sqm.' },
        { label: 'Clear Floor Massing', value: '6.0 m Structural Height' },
      ],
      seatingModes: [
        { mode: 'Dining Hall 01 (GF)', dimensions: '28,000 × 20,000 mm', seats: 'Primary Dining' },
        { mode: 'Dining Hall 02 (GF)', dimensions: '14,000 × 20,000 mm', seats: 'Secondary Dining' },
        { mode: 'First Floor Halls × 3', dimensions: '14,000 × 20,000 mm ea.', seats: 'Acoustic Partitions' },
      ],
      programHighlights: [
        'Monumental Double-Height Entrance Lobby (17,280 × 25,280 mm) crowned by 6,000 Ø Dome',
        'Exclusive VIP & Hospitality Wing: VIP Lounge (15,460 × 18,085 mm), Suite Room & 2 Guest Rooms',
        'Two Expressed First-Floor Terraces (17,720 × 27,375 mm & 15,000 × 9,000 mm) for outdoor receptions',
        'Dual-level separation between back-of-house kitchen/services and public ceremonial axes',
      ],
      drawings: [
        {
          title: 'Proposal 04 — Ground Floor Master Plan (2,679.2 Sqm.)',
          caption: 'Includes domed lobby, VIP Suite Wing, Guest Rooms, and twin Dining Halls',
          image: prop4GroundPlan,
        },
        {
          title: 'Proposal 04 — First Floor & Open Terraces (2,679.2 Sqm.)',
          caption: 'Three acoustic-partitioned halls opening onto two generous rooftop terraces',
          image: prop4FirstPlan,
        },
      ],
    },
  ],
  facadeOptions: [
    {
      id: 'option-1',
      code: 'OPTION 01',
      title: 'Fluid Parabolic Arches & Curtain Glazing',
      materiality: 'White Aerocon Concrete Ribs · Full-Height Curtain Glass · Illuminated Colonnade',
      description:
        'Graceful double-height parabolic concrete arches frame a luminous glazed volume, lending classical institutional gravitas while flooding the interior foyer with diffused daylight.',
      primaryImage: facadeOpt1Main,
      secondaryImage: facadeOpt1Alt,
    },
    {
      id: 'option-2',
      code: 'OPTION 02',
      title: 'Biomorphic Rib Colonnade & Terraced Court',
      materiality: 'Sculptural Branching Columns · Cantilevered Upper Box · Landscaped Steps',
      description:
        'A rhythmic exoskeleton of branching white ribs rises from the plinth to support an overhanging roof plane, dissolving the boundary between the hall interior and the evening plaza.',
      primaryImage: facadeOpt2Main,
      secondaryImage: facadeOpt2Alt,
    },
    {
      id: 'option-3',
      code: 'OPTION 03',
      title: 'Terracotta Jali Crown & Tensile Space-Frame',
      materiality: 'Perforated Terracotta Jali · Vertical Stone Fins · M.S. Tree-Column Canopy',
      description:
        'Balances contemporary rectilinear massing with a cantilevered terracotta jali crown that filters Kanpur’s harsh summer glare, overlooking a delicate white space-frame lawn canopy.',
      primaryImage: facadeOpt3Front,
      secondaryImage: facadeOpt3Rear,
    },
    {
      id: 'option-4',
      code: 'OPTION 04',
      title: 'Horizontal Timber & Bronze Solar Louver Grid',
      materiality: 'Warm Louvered Sun Breakers · Exposed Pilasters · Circular Fountain Forecourt',
      description:
        'Horizontal solar-shading louvers modulate direct afternoon radiation across expansive glass bays, anchored by a landscaped entrance promenade and central water fountain.',
      primaryImage: facadeOpt4Main,
      secondaryImage: facadeOpt4Plaza,
    },
  ],
};

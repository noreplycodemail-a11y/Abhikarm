import siteSurroundingsImg from '../assets/cantt/site-surroundings.webp';
import existingSurveyImg from '../assets/cantt/existing-survey.webp';
import proposedSitePlanImg from '../assets/cantt/proposed-site-plan.webp';
import groundFloorPlanImg from '../assets/cantt/ground-floor-plan.webp';
import stackingFloorPlanImg from '../assets/cantt/stacking-floor-plan.webp';
import schematicSectionImg from '../assets/cantt/schematic-section.webp';

export const CANTT_PARKING_PROJECT = {
  slug: 'cantt-multilevel-parking',
  code: 'URBAN INFRASTRUCTURE // CANTONMENT BOARD LUCKNOW',
  clientAgency: 'U. P. Projects Corporation Ltd. (A U. P. Govt. Undertaking)',
  title: 'Multilevel Robotic Parking & Commercial Complex',
  location: 'Sadar Bazaar, Cantonment Board, Lucknow (U.P.)',
  subtitle:
    'Automated 4-level robotic car parking for 100 vehicles integrated above a 588.42 Sqm. revenue-generating commercial retail floor and topped with a 150 KW grid-interactive rooftop solar array.',
  heroImage: proposedSitePlanImg,
  siteSurroundingsImage: siteSurroundingsImg,
  keyMetrics: [
    { label: 'Executing Agency', value: 'U.P. Projects Corp. Ltd.' },
    { label: 'Total Plot Area', value: '1,595.78 Sqm.' },
    { label: 'Total Built-up Area', value: '2,098.90 Sqm.' },
    { label: 'Automated Capacity', value: '100 Cars (4 Levels)' },
    { label: 'Commercial Arcade', value: '588.42 Sqm. (GF)' },
    { label: 'Solar & EV Power', value: '150 KW Solar · 10 EV' },
  ],
  projectConcept: {
    overview:
      'Conceived for the high-density commercial corridor of Sadar Bazaar, Lucknow Cantonment, the project resolves acute vehicular congestion while sustaining financial viability through ground-level commercial retail establishments.',
    circulationAndMassing:
      'Designed as a Ground Floor commercial podium (3.6 m floor height) crowned by two double-stack automated robotic parking floors (5.6 m each, housing Levels 01–04; 14.8 m total superstructure height above a 2.0 m robotic lift pit). Vehicles enter and exit at ground level via 2 robotic lifts operating in a clockwise 4.5 m perimeter approach loop.',
    surroundings: [
      'Fronting Main Road (Mangal Pandey Road) between Charbagh and Sadar Bazaar near Cantt Flyover',
      'Adjacent to Fruit Market on the west, 900 KL OHT & UG Tank to the south, and conserved Peepal Tree near the Entry gate',
      'Clear 4.50 m building setback on all sides with separate Entry and Exit gates plus Rainwater Harvesting pit',
    ],
  },
  areaAndParkingSchedule: [
    {
      level: 'Ground Floor (Commercial)',
      builtUpArea: '699.63 Sqm.',
      floorHeight: '3,600 mm (3.6 m)',
      capacityOrUse: '5 Commercial Halls (6,345 × 18,000 mm = 588.42 Sqm.) + 2 Robotic Lifts',
    },
    {
      level: 'First Floor (Parking Lvl-1 & Lvl-2)',
      builtUpArea: '699.63 Sqm.',
      floorHeight: '5,600 mm (5.6 m)',
      capacityOrUse: '50 Cars Automated Stack (25 Cars Lvl-1 + 25 Cars Lvl-2)',
    },
    {
      level: 'Second Floor (Parking Lvl-3 & Lvl-4)',
      builtUpArea: '699.63 Sqm.',
      floorHeight: '5,600 mm (5.6 m)',
      capacityOrUse: '50 Cars Automated Stack (25 Cars Lvl-3 + 25 Cars Lvl-4)',
    },
  ],
  provisions: [
    {
      number: '01',
      category: 'Ground Floor Commercial & Access',
      items: [
        '5 Commercial Halls / Shops totaling 588.42 Sqm. active frontage',
        'Dedicated Entry & Exit gates with clockwise 4.5 m internal approach road',
        '2 Automated Robotic Car Lifts with 2,000 mm lift pit & turntable bays',
        'Electrical Room & Data Control Room (36 Sqm. each)',
      ],
    },
    {
      number: '02',
      category: 'Automated 4-Level Stacking System',
      items: [
        '100-car automated storage across 4 vertical stacking levels (25 cars/level)',
        'Integrated twin shuttle transfer shafts & M.S. external maintenance staircase',
        'Automated Car Parking Control, Occupancy Display & Boom Barriers',
        'Dedicated Fire Fighting System engineered across all parking decks',
      ],
    },
    {
      number: '03',
      category: 'Clean Energy, Power & Security',
      items: [
        '150 KW Grid-Interactive Rooftop Solar PV Plant over structural space frame',
        '10 Electric Vehicle (EV) Charging Points with dedicated power provisioning',
        '2 × 200 KVA DG Sets for uninterrupted robotic lift operation',
        'CCTV Surveillance, Access Control, Emergency Lighting & Rainwater Harvesting',
      ],
    },
  ],
  drawings: [
    {
      id: 'site-surroundings',
      tabLabel: '01 / Context',
      title: 'Site & Surroundings Context Map',
      caption:
        'Aerial neighborhood analysis showing Mangal Pandey Road, Cantt Flyover, Fruit Market, STP, UG Tank, and 900 KL OHT.',
      image: siteSurroundingsImg,
    },
    {
      id: 'existing-survey',
      tabLabel: '02 / Survey',
      title: 'Existing Plan / Site Survey (1,595.78 Sqm.)',
      caption:
        'Pre-development site survey documenting brick perimeter roads, boundary wall (38.79 m + 10.19 m), OHT, and road axis toward Charbagh and Sadar Bazaar.',
      image: existingSurveyImg,
    },
    {
      id: 'proposed-site',
      tabLabel: '03 / Site Plan',
      title: 'Proposed Site & Circulation Plan',
      caption:
        '48.98 m × 36.01 m plot layout with separated Entry/Exit along Main Road, 4.50 m clockwise vehicle loop, Rainwater Harvesting, and preserved Peepal Tree.',
      image: proposedSitePlanImg,
    },
    {
      id: 'ground-floor',
      tabLabel: '04 / Ground Plan',
      title: 'Ground Floor Commercial & Robotic Lift Plan',
      caption:
        '5 modular Commercial Halls (6,345 × 18,000 mm each = 588.42 Sqm.), 2 Robotic Parking Lifts, 4.50 m setback perimeter, and external M.S. staircase.',
      image: groundFloorPlanImg,
    },
    {
      id: 'stacking-plan',
      tabLabel: '05 / Stacking Plan',
      title: 'First & Second Floor Car Stacking Plan (25 Cars / Level)',
      caption:
        'Symmetrical automated bay layout numbering Bays 01–25 per level across two vertical shuttle shafts (100 cars across 4 automated levels).',
      image: stackingFloorPlanImg,
    },
    {
      id: 'schematic-section',
      tabLabel: '06 / Section',
      title: 'Schematic Structural & Robotic Lift Section',
      caption:
        'Vertical cross-section illustrating the 2,000 mm pit, 3,600 mm Commercial podium, and dual 5,600 mm double-stack Parking Levels 01–04 (14,800 mm total height).',
      image: schematicSectionImg,
    },
  ],
  costEstimate: {
    grandTotal: '₹2,675.19 Lakh',
    note: 'Preliminary Cost Estimate (Values in ₹ Lakhs, as per project presentation)',
    highlights: [
      { head: 'Building Structure (A)', amount: '₹750.67 L' },
      { head: 'Fire Fighting & Site Development (B–C)', amount: '₹66.69 L' },
      { head: 'DG Sets (200 KVA × 2) & EV Charging (10 Nos.)', amount: '₹41.53 L' },
      { head: 'CCTV, Access Control, Boom Barrier & Parking Display', amount: '₹17.36 L' },
      { head: 'Automated Robotic Car Parking System (100 Cars)', amount: '₹1,475.00 L' },
      { head: '150 KW Rooftop Solar PV Power Plant + Space Frame', amount: '₹96.43 L' },
    ],
    statutorySummary:
      'Includes 1% contingencies (₹885.02 L gross civil), 5% departmental working deduction (₹840.77 L net), plus 10% centage (₹84.08 L), 1% labour cess (₹8.41 L), 18% GST (₹151.34 L), and 3.75% external electrification (₹19.16 L) to arrive at ₹2,675.19 Lakh Grand Total.',
  },
};

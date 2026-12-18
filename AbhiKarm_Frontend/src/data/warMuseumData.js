import aerialCourtyardImg from '../assets/war-museum/aerial-courtyard.webp';
import entranceAxisImg from '../assets/war-museum/entrance-axis.webp';
import proposedSitePlanImg from '../assets/war-museum/proposed-site-plan.webp';
import entrancePlazaImg from '../assets/war-museum/entrance-plaza.webp';
import hangarDisplayImg from '../assets/war-museum/hangar-display.webp';
import doubleHeightLobbyImg from '../assets/war-museum/double-height-lobby.webp';
import courtyardNavalImg from '../assets/war-museum/courtyard-naval.webp';
import foodCourtImg from '../assets/war-museum/food-court.webp';
import galleriesParadeImg from '../assets/war-museum/galleries-parade.webp';
import lightSoundShowImg from '../assets/war-museum/light-sound-show.webp';
import amphitheatreImg from '../assets/war-museum/amphitheatre.webp';

export const WAR_MUSEUM_PROJECT = {
  slug: 'war-museum-lucknow',
  code: 'CIVIC & CULTURAL LANDMARK // LUCKNOW, U.P.',
  title: 'Proposed War Museum, Lucknow',
  subtitle:
    'A 31.135-acre civic memorial and military heritage campus preserving India’s martial legacy—from 1857 to modern tri-service operations—within fluid Pancha Mahabhuta gallery pavilions.',
  heroImage: aerialCourtyardImg,
  secondaryBanner: entranceAxisImg,
  masterPlanImage: proposedSitePlanImg,
  keyMetrics: [
    { label: 'Site Area', value: '1,26,000 Sqm. (31.135 Acre)' },
    { label: 'Location', value: 'Lucknow, Uttar Pradesh' },
    { label: 'Coordinates', value: '26.8276° N, 80.9671° E' },
    { label: 'Concept Core', value: '5 Elements (Pancha Mahabhuta)' },
    { label: 'Campus Program', value: '26 Master-Planned Zones' },
    { label: 'Typology', value: 'Civic & Memorial Campus' },
  ],
  visionAndObjectives: {
    vision:
      'To create a world-class war museum that preserves and interprets India’s military history—with special focus on the First War of Independence (1857)—while chronicling subsequent conflicts, UN peacekeeping missions, and the evolution of India’s Armed Forces.',
    objectives: [
      {
        title: 'Preservation',
        detail: 'Safeguard rare military artifacts, archival documents, treaties, and oral histories.',
      },
      {
        title: 'Education',
        detail: 'Provide interactive galleries, research rooms, and historical learning for students and scholars.',
      },
      {
        title: 'Commemoration',
        detail: 'Honor the supreme sacrifices of soldiers and civilians through the Wall of Names & Eternal Flame.',
      },
      {
        title: 'Engagement',
        detail: 'Deliver immersive recreated battlefields, VR/AR simulators, and weekend Light & Sound shows.',
      },
      {
        title: 'Tourism',
        detail: 'Establish a landmark destination enriching Lucknow’s architectural and heritage circuit.',
      },
    ],
  },
  siteAndClimate: {
    geography:
      'Located in Lucknow along the southern bank of the Gomti River in Southwest Central Uttar Pradesh, with the River Ganga flowing north and alluvial/mixed soil terrain sloping gently northward.',
    climate: [
      { season: 'Summer (Mar – Jun)', detail: 'Hot and dry plains weather ranging 35°C – 45°C; answered with shaded courtyards and canopies.' },
      { season: 'Monsoon (Jul – Sep)', detail: 'Moderate rainfall and higher humidity integrated with reflective water basins.' },
      { season: 'Winter (Nov – Feb)', detail: 'Cool and pleasant 7°C – 22°C ideal for parade grounds and outdoor Light & Sound shows.' },
    ],
  },
  fiveElements: [
    {
      number: '23',
      element: 'Earth (Prithvi)',
      branch: 'Army Display Wing',
      description:
        'Symbolizes stability, strength, and defense—representing infantry, fortifications, tanks, artillery, and ground forces.',
    },
    {
      number: '22',
      element: 'Water (Jal)',
      branch: 'Navy Display Wing',
      description:
        'Represents adaptability, flow, and sustenance—connecting naval heritage, submarines, coastal defense, and the courtyard vessel pool.',
    },
    {
      number: '24',
      element: 'Space (Akash)',
      branch: 'Space & Command Wing',
      description:
        'Embodies boundlessness, vigilance, and intelligence—covering satellite systems, space defense, cyber operations, and command networks.',
    },
    {
      number: '21',
      element: 'Air (Vayu)',
      branch: 'Air Force Display Wing',
      description:
        'Represents speed and reach—housing suspended combat aircraft, drones, cockpit simulators, and aerial communication heritage.',
    },
    {
      number: '25',
      element: 'Fire (Agni)',
      branch: 'Interactive Zone',
      description:
        'Symbolizes energy and strategic power—hosting dynamic battle dioramas, holograms, VR/AR simulators, and firepower exhibits.',
    },
  ],
  masterPlanZones: [
    '01. Visitor’s Parking',
    '02. Bus Parking',
    '03. Main Entry Gate',
    '04. Exit Gate',
    '05. Ticket Booth',
    '06. Cloakroom & Lockers',
    '07. Visitor & Staff Parking',
    '08. Outdoor Light & Sound Shows',
    '09. Canopy Sitting Areas',
    '10. Memorial & Flagpole Plaza',
    '11. Amphitheatre',
    '12. Kiosks',
    '13. Open Food Court & Seating',
    '14. Public Toilets',
    '15. March Practice & Parade Ground',
    '16. Back-of-House Support Facilities',
    '17. Outdoor Heavy Display',
    '18. Central Reflection Water Body',
    '19. Landscaped Sitting Promenade',
    '20. Memorial Display Axis',
    '21. Air (Vayu) – Air Force Display',
    '22. Water (Jal) – Navy Display',
    '23. Earth (Prithvi) – Army Display',
    '24. Space (Akash) – Space Display',
    '25. Fire (Agni) – Interactive Zone',
    '26. Remembrance Garden / Courtyard',
  ],
  architecturalSpaces: [
    {
      id: 'courtyard-aerial',
      tabLabel: 'Ring & Courtyard',
      title: 'Fluid Ring Building & Skylit Gallery Wings',
      caption:
        'Envisioned as an architectural artifact itself—five curved skylit exhibition wings enclose a tranquil landscaped courtyard anchored by terraces, pavilions, and water courts.',
      image: aerialCourtyardImg,
    },
    {
      id: 'entrance-vista',
      tabLabel: 'Entrance Axis',
      title: 'Ceremonial Entrance Axis & Central Reflection Basin',
      caption:
        'Sweeping axial approach lined by tree avenues, reflection pools, and outdoor aircraft/vessel exhibits framing the arched facade of the main museum complex.',
      image: entranceAxisImg,
    },
    {
      id: 'hangar-atrium',
      tabLabel: 'Hangar Display',
      title: 'Curved Aviation Atrium & Suspended Aircraft Hangar',
      caption:
        'Multi-level soaring concourse with flowing ramped walkways under a glazed structural skylight showcasing full-scale suspended fighter aircraft.',
      image: hangarDisplayImg,
    },
    {
      id: 'lobby-naval',
      tabLabel: 'Lobby & Courtyard',
      title: 'Double-Height Lobby & Naval Reflection Court',
      caption:
        'Canted structural columns blur interior thresholds with the landscaped courtyard, opening directly toward the ship-in-pool naval memorial exhibit.',
      image: doubleHeightLobbyImg,
    },
    {
      id: 'naval-pool',
      tabLabel: 'Naval Court',
      title: 'Inner Courtyard & Open-Air Maritime Exhibit',
      caption:
        'Protected inner lawn bordered by rhythmic vertical louvers and brick-paved walkways surrounding the central naval vessel basin.',
      image: courtyardNavalImg,
    },
    {
      id: 'light-sound',
      tabLabel: 'Light & Sound',
      title: 'Open-Air Light & Sound Show & Parade Precinct',
      caption:
        'Weekend civic Light & Sound stage and ceremonial parade ground portraying post-independence Indian Armed Forces campaigns and Central Command heritage.',
      image: lightSoundShowImg,
    },
    {
      id: 'parade-memorial',
      tabLabel: 'Memorial & Parade',
      title: 'Triumphal Memorial Arch, Tricolour Plaza & Canopy Courts',
      caption:
        'Sculptural sandstone memorial gate, monumental national flag mast, stepped amphitheatre, and tensile shaded public resting pavilions.',
      image: galleriesParadeImg,
    },
    {
      id: 'public-commons',
      tabLabel: 'Plaza & Food Court',
      title: 'Stepped Amphitheatre, Tensile Canopies & Open Food Court',
      caption:
        'All-weather visitor amenities integrating open-air dining pavilions, stepped civic amphitheatre seating, and continuous pedestrian loops.',
      images: [amphitheatreImg, foodCourtImg, entrancePlazaImg],
      image: amphitheatreImg,
    },
  ],
  curatorialProgram: [
    {
      id: 'service-galleries',
      tabLabel: 'Tri-Service Galleries',
      title: 'Thematic Service Branches & Timeline Journey',
      summary:
        'Sequential chronological storytelling from the 1857 First War of Independence through 1947–48, 1961 Goa, 1962 & 1967 Sino-Indian conflicts, 1965, 1971 Liberation War, Siachen (Op. Meghdoot), Maldives (Op. Cactus), Kargil (Op. Safedsagar), and Operation Bandar.',
      highlights: [
        'Army Zone: Artillery, tanks, uniforms, battle dioramas & infantry heritage',
        'Navy Zone: INS Vikrant carrier legacy, submarine periscopes & sonar experiences',
        'Air Force Zone: Combat cockpit displays, flight simulators & dogfight chronicles',
        'Special Forces & Gallantry Wing: PVC, MVC, VrC, Ashoka Chakra, Kirti/Shaurya Chakra & PVSM/AVSM/VSM honors',
      ],
    },
    {
      id: 'experiential-tech',
      tabLabel: 'Experiential & Interactive',
      title: 'Immersive Battlefields, VR/AR & Touchscreen Archives',
      summary:
        'Next-generation exhibition technologies transform archival history into tactile, participatory experiences for students, researchers, and families.',
      highlights: [
        'Recreated Battlefields: Walk-through trenches, bunkers & war rooms with sound and lighting',
        'Holographic Storytelling: Soldier statues narrating firsthand wartime accounts',
        'VR / AR & War Game Simulators: Fighter cockpit flights, submarine navigation & battalion drills',
        'Digitized Regimental Archives: Searchable nominal rolls, war diaries, coded messages & treaties',
      ],
    },
    {
      id: 'outdoor-memorial',
      tabLabel: 'Outdoor & Memorial',
      title: 'Heavy Equipment Parks, Silent Chamber & Eternal Flame',
      summary:
        'Expansive open grounds house monumental military hardware alongside deeply contemplative civic memorial spaces.',
      highlights: [
        'Tank & Artillery Court + Open-Air Fighter, Helicopter & Transport Aircraft Park',
        'Wall of Names engraved with martyrs’ tributes & Eternal Flame centerpiece',
        'Silent Chamber: Minimal contemplative space with soft acoustics and diffused lighting',
        'Weekend Light & Sound Shows + March Practice & National Day Parade Ground',
      ],
    },
    {
      id: 'research-support',
      tabLabel: 'Learning & Support',
      title: 'Curatorial Labs, Archives & Back-of-House Infrastructure',
      summary:
        'Purpose-built conservation, scholarly, and logistical infrastructure supports year-round museum operations.',
      highlights: [
        'Military Archive Library, Scholar Research Room, Seminar Hall & Model-Making Workshops',
        'Artifact Conservation Lab, Climate-Controlled Storage & Exhibit Fabrication Workshop',
        'Heavy Artifact Loading Bay, Security CCTV Control Room & Curatorial/Admin Offices',
        'Visitor Amenities: Ticket Booth, Cloakroom/Lockers, Museum Shop, Café & Open Food Court',
      ],
    },
  ],
};

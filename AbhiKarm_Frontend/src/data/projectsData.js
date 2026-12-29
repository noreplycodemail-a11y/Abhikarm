import civicComplex from '../assets/portfolio/civic-complex.webp';
import corporateHub from '../assets/portfolio/corporate-hub.webp';
import infraHq from '../assets/portfolio/infra-hq.webp';
import courtyardResidences from '../assets/portfolio/courtyard-residences.webp';
import executiveSuite from '../assets/portfolio/executive-suite.webp';
import trainingBlock from '../assets/portfolio/training-block.webp';

export const PROJECT_CATEGORIES = [
  'All',
  'Public & Institutional',
  'Commercial',
  'Residential',
  'Interiors',
];

export const PROJECTS = [
  {
    id: '01',
    title: 'Sandstone Civic & Cultural Pavilion',
    category: 'Public & Institutional',
    status: 'Completed',
    location: 'Gomti Nagar, Lucknow',
    client: 'Lucknow Development Authority (LDA)',
    scope: 'Master Planning · Sandstone Architecture · Water Court',
    description:
      'Red sandstone colonnades, overhead steel pergola trellises, and a calm perimeter reflection basin engineered for sunlit civic gatherings.',
    image: civicComplex,
  },
  {
    id: '02',
    title: 'Regional Banking & Corporate Hub',
    category: 'Commercial',
    status: 'Completed',
    location: 'Hazratganj & Gomti Nagar, Lucknow',
    client: 'State Bank of India (SBI)',
    scope: 'Architecture · Turnkey Interiors · MEP Engineering',
    description:
      'Vertical sandstone fins paired with double-height warm glazed podiums and granite landscaped plazas for high-efficiency corporate banking.',
    image: corporateHub,
  },
  {
    id: '03',
    title: 'Uttarakhand Hill Infrastructure Campus',
    category: 'Public & Institutional',
    status: 'Ongoing',
    location: 'Dehradun & Nainital, Uttarakhand',
    client: 'USIDCL Uttarakhand',
    scope: 'Hill Architecture · Structural · Passive Green Design',
    description:
      'Dressed Himalayan stone retaining wings and cantilevered glass administrative pavilions stepped gently into mist-covered mountain slopes.',
    image: infraHq,
  },
  {
    id: '04',
    title: 'Urban Axis Courtyard Residences',
    category: 'Residential',
    status: 'Completed',
    location: 'Vrindavan Yojna, Lucknow',
    client: 'Shree Hari Realtech / Urban Axis',
    scope: 'Housing Architecture · Vastu Layout · Landscape',
    description:
      'Symmetric terracotta-and-ivory residential wings enclosing a lush palm promenade, central reflecting pool, and warm evening recessed balconies.',
    image: courtyardResidences,
  },
  {
    id: '05',
    title: 'Executive Lounge & Conference Suite',
    category: 'Interiors',
    status: 'Completed',
    location: 'Kanpur, Uttar Pradesh',
    client: 'UPSIC Ltd., Kanpur',
    scope: 'Interior Architecture · Lighting · Custom Joinery',
    description:
      'Fluted walnut wall paneling, honed beige stone surfaces, concealed perimeter ceiling coves, and panoramic floor-to-ceiling urban daylight.',
    image: executiveSuite,
  },
  {
    id: '06',
    title: 'Public Works & Model Tehsil Campus',
    category: 'Public & Institutional',
    status: 'Completed',
    location: 'Sitapur & Bhopal Region',
    client: 'Public Works Department (UP & MP)',
    scope: 'Campus Planning · Institutional Architecture · PMC',
    description:
      'Exposed brick and sandstone institutional wings connected by deep colonnade porticos and generous stepped stone public walkways.',
    image: trainingBlock,
  },
];

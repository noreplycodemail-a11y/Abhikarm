import commercialHeader from '../assets/headers/commercial-header.webp';
import governmentHeader from '../assets/headers/services-header.webp';
import healthHeader from '../assets/headers/health-header.webp';
import hospitalityHeader from '../assets/headers/blogs-header.webp';
import industrialHeader from '../assets/headers/industrial-header.webp';
import institutionalHeader from '../assets/headers/institutional-header.webp';
import interiorHeader from '../assets/headers/disciplines-header.webp';
import landscapingHeader from '../assets/headers/landscaping-header.webp';
import residentialHeader from '../assets/headers/residential-header.webp';
import urbanPlanningHeader from '../assets/headers/contact-header.webp';

export const CATEGORY_HEADER_BANNERS = {
  Commercial: { image: commercialHeader, positionClass: 'object-center' },
  'Government Projects': { image: governmentHeader, positionClass: 'object-center' },
  Health: { image: healthHeader, positionClass: 'object-center' },
  Hospitality: { image: hospitalityHeader, positionClass: 'object-center' },
  Industrial: { image: industrialHeader, positionClass: 'object-center' },
  Institutional: { image: institutionalHeader, positionClass: 'object-center' },
  Interior: { image: interiorHeader, positionClass: 'object-center' },
  Landscaping: { image: landscapingHeader, positionClass: 'object-center' },
  Residential: { image: residentialHeader, positionClass: 'object-[center_30%]' },
  'Urban Planning': { image: urbanPlanningHeader, positionClass: 'object-center' },
};

export const DISCIPLINE_HEADER_BANNERS = {
  architecture: { image: commercialHeader, positionClass: 'object-center' },
  interior: { image: interiorHeader, positionClass: 'object-center' },
  'urban-planning': { image: urbanPlanningHeader, positionClass: 'object-center' },
  landscaping: { image: landscapingHeader, positionClass: 'object-center' },
};

export function getProjectCategoryHeader(project) {
  if (!project) return CATEGORY_HEADER_BANNERS.Commercial;
  if (project.category === 'Government Projects') {
    return CATEGORY_HEADER_BANNERS['Government Projects'];
  }
  return (
    CATEGORY_HEADER_BANNERS[project.category] ||
    (project.isGovernment
      ? CATEGORY_HEADER_BANNERS['Government Projects']
      : CATEGORY_HEADER_BANNERS.Commercial)
  );
}

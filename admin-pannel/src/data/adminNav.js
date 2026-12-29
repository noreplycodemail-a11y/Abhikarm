import {
  // Building2,
  // FileText,
  // Images,
  LayoutDashboard,
  MessageSquareMore,
  // Settings,
  // Users,
} from 'lucide-react';

export const ADMIN_NAV_ITEMS = [
  {
    label: 'Dashboard',
    to: '/dashboard',
    icon: LayoutDashboard,
    eyebrow: 'Overview',
    description: 'Studio metrics, recent architectural inquiries, and quick content actions.',
  },
  // {
  //   label: 'Projects',
  //   to: '/projects',
  //   icon: Building2,
  //   eyebrow: 'Portfolio',
  //   description: 'Manage residential, institute, health, interior, commercial, and government works.',
  // },
  // {
  //   label: 'Gallery',
  //   to: '/gallery',
  //   icon: Images,
  //   eyebrow: 'Visual Archive',
  //   description: 'Curate photography plates, spatial renders, and lightbox collections.',
  // },
  // {
  //   label: 'Blogs',
  //   to: '/blogs',
  //   icon: FileText,
  //   eyebrow: 'Design Journal',
  //   description: 'Publish essays, research notes, and architectural discourse.',
  // },
  // {
  //   label: 'Clients',
  //   to: '/clients',
  //   icon: Users,
  //   eyebrow: 'Partners',
  //   description: 'Manage PSU, government authorities, banking, and corporate client entries.',
  // },
  {
    label: 'Inquiries',
    to: '/inquiries',
    icon: MessageSquareMore,
    eyebrow: 'Consultations',
    description: 'Review incoming site consultation requests and project leads.',
  },
  // {
  //   label: 'Settings',
  //   to: '/settings',
  //   icon: Settings,
  //   eyebrow: 'System',
  //   description: 'Configure studio profile, contact addresses, and portal preferences.',
  // },
];

export function getNavItemByPath(pathname) {
  return ADMIN_NAV_ITEMS.find((item) => pathname.startsWith(item.to)) || ADMIN_NAV_ITEMS[0];
}

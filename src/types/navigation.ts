export type PageId =
  | 'home'
  | 'about'
  | 'pillars'
  | 'programmes'
  | 'approach'
  | 'impact'
  | 'events'
  | 'gallery'
  | 'videos'
  | 'admin'
  | 'contact'
  | 'join';

export interface RouteMeta {
  id: PageId;
  path: string;
  label: string;
  shortLabel: string;
  title: string;
  description: string;
}

export const ROUTES: Record<PageId, RouteMeta> = {
  home: {
    id: 'home',
    path: '/',
    label: 'Home',
    shortLabel: 'Home',
    title: 'EM Mentorship | Nurturing Purpose. Building Character. Shaping the Future.',
    description:
      'EM Mentorship is a youth mentorship initiative founded by Elick Mungai Mongare (Minister Eric) in Nairobi, Kenya, serving young people aged 13–23.',
  },
  about: {
    id: 'about',
    path: '/about',
    label: 'About Us',
    shortLabel: 'About',
    title: 'About Us | EM Mentorship — Nairobi, Kenya',
    description:
      'Official vision, mission, founder profile, nine core objectives, and eight core values of EM Mentorship in Nairobi, Kenya.',
  },
  pillars: {
    id: 'pillars',
    path: '/pillars',
    label: 'Our Seven Pillars',
    shortLabel: 'Seven Pillars',
    title: 'Our Seven Pillars | EM Mentorship',
    description:
      'The seven official mentorship pillars guiding spiritual, academic, moral, emotional, social, career, and counselling support for youth aged 13–23.',
  },
  programmes: {
    id: 'programmes',
    path: '/programmes',
    label: 'Programmes and Activities',
    shortLabel: 'Programmes',
    title: 'Programmes and Activities | EM Mentorship',
    description:
      'Ten official mentorship, discipleship, life skills, career guidance, counselling, talent, outreach, and parent engagement activities.',
  },
  approach: {
    id: 'approach',
    path: '/approach',
    label: 'Our Approach',
    shortLabel: 'Approach',
    title: 'Our Approach | EM Mentorship',
    description:
      'Seven core elements of EM Mentorship’s approach: Relationship, Teaching, Listening, Guidance, Encouragement, Empowerment, and Safeguarding.',
  },
  impact: {
    id: 'impact',
    path: '/impact',
    label: 'Our Impact',
    shortLabel: 'Impact',
    title: 'Our Impact | EM Mentorship',
    description:
      'More than 50 young people aged 13–23 reached in Nairobi, Kenya, alongside EM Mentorship’s long-term commitments.',
  },
  events: {
    id: 'events',
    path: '/events',
    label: 'Events and Announcements',
    shortLabel: 'Events',
    title: 'Events and Announcements | EM Mentorship',
    description:
      'Schedule notices and inquiries for EM Mentorship meetings, workshops, conferences, and outreach in Nairobi, Kenya.',
  },
  gallery: {
    id: 'gallery',
    path: '/gallery',
    label: 'Gallery',
    shortLabel: 'Gallery',
    title: 'Gallery | EM Mentorship',
    description:
      'Authentic photographs from EM Mentorship gatherings, teaching moments, leadership, and youth community engagement in Nairobi, Kenya.',
  },
  videos: {
    id: 'videos',
    path: '/videos',
    label: 'Videos',
    shortLabel: 'Videos',
    title: 'Mentorship Videos | EM Mentorship',
    description: 'Watch mentorship guidance, reflections and learning resources shared by EM Mentorship.',
  },
  admin: {
    id: 'admin',
    path: '/admin',
    label: 'Administrator',
    shortLabel: 'Admin',
    title: 'Administrator | EM Mentorship',
    description: 'Private EM Mentorship website management workspace.',
  },
  contact: {
    id: 'contact',
    path: '/contact',
    label: 'Contact Us',
    shortLabel: 'Contact',
    title: 'Contact Us | EM Mentorship — Elick Mungai Mongare',
    description:
      'Contact Elick Mungai Mongare (Minister Eric) at EM Mentorship in Nairobi, Kenya via phone, WhatsApp (+254 701 197 626), or email.',
  },
  join: {
    id: 'join',
    path: '/join',
    label: 'Join EM Mentorship',
    shortLabel: 'Join Us',
    title: 'Join EM Mentorship | Apply or Inquire',
    description:
      'Register interest to join EM Mentorship as a young person aged 13–23, volunteer mentor, or community collaborator in Nairobi, Kenya.',
  },
};

export function resolvePageFromPath(pathname: string): PageId | null {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  const match = Object.values(ROUTES).find((route) => route.path === normalized);
  return match?.id ?? null;
}

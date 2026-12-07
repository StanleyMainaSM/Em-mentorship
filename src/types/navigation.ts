export type PageId =
  | 'home'
  | 'about'
  | 'pillars'
  | 'programmes'
  | 'approach'
  | 'impact'
  | 'events'
  | 'gallery'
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
      'EM Mentorship is a youth mentorship organization in Nairobi, Kenya serving teenagers and young adults aged 13–23. Learn Today, Lead Tomorrow.',
  },
  about: {
    id: 'about',
    path: '/about',
    label: 'About Us',
    shortLabel: 'About',
    title: 'About Us | EM Mentorship — Nairobi, Kenya',
    description:
      'Learn about EM Mentorship’s mission, motto, and commitment to guiding teenagers and young adults aged 13–23 in Nairobi, Kenya.',
  },
  pillars: {
    id: 'pillars',
    path: '/pillars',
    label: 'Our Seven Pillars',
    shortLabel: 'Seven Pillars',
    title: 'Our Seven Pillars | EM Mentorship',
    description:
      'Explore the seven foundational pillars guiding personal purpose, ethical character, and leadership formation at EM Mentorship.',
  },
  programmes: {
    id: 'programmes',
    path: '/programmes',
    label: 'Programmes and Activities',
    shortLabel: 'Programmes',
    title: 'Programmes and Activities | EM Mentorship',
    description:
      'Structured mentorship cohorts and learning activities designed for young people aged 13–23 in Nairobi, Kenya.',
  },
  approach: {
    id: 'approach',
    path: '/approach',
    label: 'Our Approach',
    shortLabel: 'Approach',
    title: 'Our Approach | EM Mentorship',
    description:
      'How EM Mentorship delivers structured, relational, and accountable mentorship for teenagers and young adults.',
  },
  impact: {
    id: 'impact',
    path: '/impact',
    label: 'Our Impact',
    shortLabel: 'Impact',
    title: 'Our Impact | EM Mentorship',
    description:
      'EM Mentorship’s evaluation framework, outcome areas, and public reporting commitments for youth aged 13–23.',
  },
  events: {
    id: 'events',
    path: '/events',
    label: 'Events and Announcements',
    shortLabel: 'Events',
    title: 'Events and Announcements | EM Mentorship',
    description:
      'Official schedule notices, programme announcements, and upcoming session updates from EM Mentorship in Nairobi, Kenya.',
  },
  gallery: {
    id: 'gallery',
    path: '/gallery',
    label: 'Gallery',
    shortLabel: 'Gallery',
    title: 'Gallery | EM Mentorship',
    description:
      'Visual perspectives of youth mentorship, leadership workshops, and community engagement in Nairobi, Kenya.',
  },
  contact: {
    id: 'contact',
    path: '/contact',
    label: 'Contact Us',
    shortLabel: 'Contact',
    title: 'Contact Us | EM Mentorship — Nairobi, Kenya',
    description:
      'Get in touch with EM Mentorship in Nairobi, Kenya for programme inquiries, parent information, or mentorship questions.',
  },
  join: {
    id: 'join',
    path: '/join',
    label: 'Join EM Mentorship',
    shortLabel: 'Join Us',
    title: 'Join EM Mentorship | Apply as a Mentee or Mentor',
    description:
      'Apply to join EM Mentorship as a mentee (ages 13–23) or volunteer mentor in Nairobi, Kenya.',
  },
};

export function resolvePageFromPath(pathname: string): PageId {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  const match = Object.values(ROUTES).find((r) => r.path === normalized);
  return match ? match.id : 'home';
}

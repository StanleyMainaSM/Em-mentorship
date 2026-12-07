export const ORGANIZATION = {
  name: 'EM Mentorship',
  shortName: 'EM MENTORSHIP',
  tagline: 'Nurturing Purpose. Building Character. Shaping the Future.',
  motto: 'Learn Today, Lead Tomorrow.',
  location: 'Nairobi, Kenya',
  audience: 'Teenagers and young adults aged 13–23 years',
  ageRange: '13–23 Years',
  email: 'info@emmentorship.org',
  officeHours: 'Monday – Friday · 08:30 – 17:00 EAT',
} as const;

export const IMAGES = {
  hero: '/src/assets/images/hero_nairobi_mentorship_1796635199424.jpg',
  about: '/src/assets/images/about_nairobi_leadership_1796635200030.jpg',
  approach: '/src/assets/images/approach_workshop_dialogue_1796635200476.jpg',
  forum: '/src/assets/images/gallery_youth_forum_1796635200374.jpg',
  community: '/src/assets/images/gallery_community_service_1796635201831.jpg',
} as const;

export interface PillarItem {
  index: string;
  id: string;
  title: string;
  theme: 'Purpose' | 'Character' | 'Future';
  summary: string;
  focusAreas: string[];
  ageRelevance: string;
  guidingQuestion: string;
}

export const SEVEN_PILLARS: PillarItem[] = [
  {
    index: '01',
    id: 'purpose-identity',
    title: 'Purpose & Self-Discovery',
    theme: 'Purpose',
    summary:
      'Helping young people articulate who they are, recognize their strengths, and build personal direction beyond peer pressure.',
    focusAreas: [
      'Values clarification and personal mission',
      'Strengths awareness and self-confidence',
      'Intentional short- and medium-term goal setting',
    ],
    ageRelevance: 'Core across ages 13–23',
    guidingQuestion: 'What principles and strengths define the life I am building?',
  },
  {
    index: '02',
    id: 'character-ethics',
    title: 'Character & Integrity',
    theme: 'Character',
    summary:
      'Cultivating honesty, accountability, discipline, and moral courage in everyday academic, family, and public conduct.',
    focusAreas: [
      'Ethical decision-making under social pressure',
      'Personal responsibility and keeping commitments',
      'Respect, empathy, and constructive conduct',
    ],
    ageRelevance: 'Foundational for ages 13–23',
    guidingQuestion: 'How do my daily choices reflect integrity when no one is watching?',
  },
  {
    index: '03',
    id: 'academic-excellence',
    title: 'Learning & Intellectual Discipline',
    theme: 'Future',
    summary:
      'Embodying the motto "Learn Today, Lead Tomorrow" through curiosity, disciplined study habits, and critical reasoning.',
    focusAreas: [
      'Structured study routines and time stewardship',
      'Analytical thinking and problem-solving',
      'Effective written and spoken communication',
    ],
    ageRelevance: 'Secondary & tertiary learners (13–23)',
    guidingQuestion: 'Am I building the habits of focus and curiosity required for mastery?',
  },
  {
    index: '04',
    id: 'leadership-civic',
    title: 'Leadership & Civic Stewardship',
    theme: 'Future',
    summary:
      'Preparing youth to transition from passive observers to principled contributors in schools, campuses, and Nairobi communities.',
    focusAreas: [
      'Servant leadership and collaborative teamwork',
      'Public speaking and respectful dialogue',
      'Civic awareness and community responsibility',
    ],
    ageRelevance: 'Progressive emphasis ages 15–23',
    guidingQuestion: 'How can I serve and elevate the spaces I belong to today?',
  },
  {
    index: '05',
    id: 'career-readiness',
    title: 'Career & Vocational Pathways',
    theme: 'Future',
    summary:
      'Bridging the gap between classroom learning and real-world readiness through structured exposure, work ethic, and planning.',
    focusAreas: [
      'Academic subject and career path alignment',
      'Professional etiquette and workplace readiness',
      'Exploring enterprise, trades, and professions',
    ],
    ageRelevance: 'Senior teens & young adults (16–23)',
    guidingQuestion: 'What skills and preparation will sustain meaningful work?',
  },
  {
    index: '06',
    id: 'financial-digital',
    title: 'Financial & Digital Stewardship',
    theme: 'Character',
    summary:
      'Equipping youth with sound habits around personal finances, saving, and responsible, safe participation in digital spaces.',
    focusAreas: [
      'Personal budgeting and delayed gratification',
      'Discerning online conduct and digital safety',
      'Productive use of technology for learning',
    ],
    ageRelevance: 'Practical life skills ages 13–23',
    guidingQuestion: 'Do my financial and digital habits support my long-term future?',
  },
  {
    index: '07',
    id: 'resilience-wellbeing',
    title: 'Emotional Resilience & Healthy Relationships',
    theme: 'Purpose',
    summary:
      'Strengthening emotional maturity, healthy peer boundaries, and constructive coping through life transitions.',
    focusAreas: [
      'Managing stress, setbacks, and transitions',
      'Building respectful friendships and mentorship trust',
      'Self-awareness and seeking timely guidance',
    ],
    ageRelevance: 'Continuous support ages 13–23',
    guidingQuestion: 'How do I remain steady, hopeful, and grounded through challenge?',
  },
];

export interface CohortProgramme {
  code: string;
  name: string;
  ageGroup: string;
  stageLabel: string;
  description: string;
  coreFocus: string[];
  format: string;
}

export const COHORT_PROGRAMMES: CohortProgramme[] = [
  {
    code: 'COHORT I',
    name: 'Foundations Track',
    ageGroup: 'Ages 13–15',
    stageLabel: 'Early Adolescence',
    description:
      'Designed for younger teenagers navigating identity, peer environments, and foundational academic discipline.',
    coreFocus: [
      'Self-awareness and healthy personal boundaries',
      'Study discipline and curiosity habits',
      'Respectful communication and character basics',
    ],
    format: 'Guided small-group circles with senior mentor facilitation',
  },
  {
    code: 'COHORT II',
    name: 'Direction & Character Track',
    ageGroup: 'Ages 16–18',
    stageLabel: 'Upper Secondary Transition',
    description:
      'Supports older teenagers preparing for national transitions, leadership roles, and thoughtful post-school decisions.',
    coreFocus: [
      'Purpose-driven decision-making and integrity',
      'Academic and career pathway discernment',
      'Public speaking and peer leadership practice',
    ],
    format: 'Interactive seminars, thematic workshops, and mentor check-ins',
  },
  {
    code: 'COHORT III',
    name: 'Emerging Leaders Track',
    ageGroup: 'Ages 19–23',
    stageLabel: 'Young Adulthood & Career Entry',
    description:
      'Equips university, college, and early-career young adults to step into ethical leadership, work readiness, and community service.',
    coreFocus: [
      'Career readiness, workplace ethics, and stewardship',
      'Civic leadership and community initiative design',
      'Peer-mentorship readiness for younger cohorts',
    ],
    format: 'Roundtable dialogues, mentorship pairings, and applied service projects',
  },
];

export interface ActivityFormat {
  index: string;
  title: string;
  cadence: string;
  summary: string;
}

export const ACTIVITY_FORMATS: ActivityFormat[] = [
  {
    index: '01',
    title: 'Mentorship Circles',
    cadence: 'Core Cohort Format',
    summary:
      'Age-appropriate small-group sessions where mentees examine character, purpose, and real-life dilemmas alongside vetted mentors.',
  },
  {
    index: '02',
    title: 'One-on-One Check-Ins',
    cadence: 'Individual Guidance',
    summary:
      'Structured individual conversations focused on personal goals, academic accountability, and confidential guidance within safeguarding standards.',
  },
  {
    index: '03',
    title: 'Leadership & Life-Skills Clinics',
    cadence: 'Focused Workshops',
    summary:
      'Practical sessions covering communication, financial literacy, digital citizenship, and career preparation.',
  },
  {
    index: '04',
    title: 'Community Service Outreach',
    cadence: 'Applied Citizenship',
    summary:
      'Organized youth-led initiatives in Nairobi that translate classroom learning into tangible civic responsibility.',
  },
];

export interface ApproachStep {
  step: string;
  title: string;
  subtitle: string;
  detail: string;
}

export const APPROACH_STEPS: ApproachStep[] = [
  {
    step: '01',
    title: 'Listen & Understand',
    subtitle: 'Age-Aware Onboarding',
    detail:
      'Every young person enters mentorship with a distinct family, school, and personal context. We begin by understanding each mentee’s stage between ages 13 and 23.',
  },
  {
    step: '02',
    title: 'Pair & Anchor',
    subtitle: 'Structured Relationship',
    detail:
      'Mentees are connected with vetted adult mentors and peers within clear safeguarding, respect, and accountability boundaries.',
  },
  {
    step: '03',
    title: 'Learn & Reflect',
    subtitle: 'Seven-Pillar Formation',
    detail:
      'Guided sessions connect timeless character principles to practical daily decisions in study, friendship, finances, and digital life.',
  },
  {
    step: '04',
    title: 'Practice & Lead',
    subtitle: 'Real-World Application',
    detail:
      'Participants apply what they learn through leadership roles, public dialogue, and constructive service in their communities.',
  },
];

export interface ImpactDomain {
  index: string;
  domain: string;
  indicatorFocus: string;
  measurementMethod: string;
}

export const IMPACT_FRAMEWORK: ImpactDomain[] = [
  {
    index: '01',
    domain: 'Clarity of Purpose',
    indicatorFocus: 'Articulated personal goals, values alignment, and intentional planning.',
    measurementMethod: 'Cohort reflection reviews at entry and cycle completion.',
  },
  {
    index: '02',
    domain: 'Character & Accountability',
    indicatorFocus: 'Consistent attendance, reliability, ethical reasoning, and peer respect.',
    measurementMethod: 'Mentor observation rubrics and structured self-assessments.',
  },
  {
    index: '03',
    domain: 'Learning & Readiness',
    indicatorFocus: 'Study discipline, communication confidence, and career/academic readiness.',
    measurementMethod: 'Workshop participation records and milestone check-ins.',
  },
  {
    index: '04',
    domain: 'Active Contribution',
    indicatorFocus: 'Engagement in school leadership, peer support, or Nairobi community service.',
    measurementMethod: 'Documented service participation and cohort project reflections.',
  },
];

export interface GalleryItem {
  id: string;
  figureNumber: string;
  title: string;
  category: 'Mentorship' | 'Workshops' | 'Community';
  location: string;
  caption: string;
  image: string;
  alt: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'roundtable-dialogue',
    figureNumber: 'Fig. 01',
    title: 'Structured Mentorship Roundtable',
    category: 'Mentorship',
    location: 'Nairobi, Kenya',
    caption:
      'Representative visual study of small-group mentorship dialogue guiding young people on purpose, ethics, and thoughtful listening.',
    image: IMAGES.hero,
    alt: 'Kenyan teenagers and young adults seated at a sunlit wooden table engaged in a structured mentorship discussion in Nairobi',
  },
  {
    id: 'guided-academic-mentoring',
    figureNumber: 'Fig. 02',
    title: 'Individual & Small-Group Guidance',
    category: 'Mentorship',
    location: 'Nairobi, Kenya',
    caption:
      'Visual representation of attentive mentor-mentee check-ins supporting academic discipline and personal goal clarity.',
    image: IMAGES.about,
    alt: 'An experienced Kenyan mentor speaking warmly with two young female students over open notebooks in a bright study room',
  },
  {
    id: 'peer-leadership-workshop',
    figureNumber: 'Fig. 03',
    title: 'Emerging Leaders Collaboration',
    category: 'Workshops',
    location: 'Nairobi, Kenya',
    caption:
      'Visual study of young adults working collaboratively on leadership communication, strategy, and accountability exercises.',
    image: IMAGES.approach,
    alt: 'Four East African young adults collaborating around a timber table with notebooks during a leadership workshop',
  },
  {
    id: 'youth-seminar-assembly',
    figureNumber: 'Fig. 04',
    title: 'Youth Leadership Forum Setting',
    category: 'Workshops',
    location: 'Nairobi, Kenya',
    caption:
      'Visual perspective of large-group seminar learning bringing secondary and university-age students together for dialogue.',
    image: IMAGES.forum,
    alt: 'Attentive Kenyan secondary and university-age youth seated in a timber and stone seminar auditorium during a leadership dialogue',
  },
  {
    id: 'community-outreach-teamwork',
    figureNumber: 'Fig. 05',
    title: 'Community Service & Civic Engagement',
    category: 'Community',
    location: 'Nairobi, Kenya',
    caption:
      'Visual representation of outdoor peer learning and community outreach teamwork putting "Learn Today, Lead Tomorrow" into action.',
    image: IMAGES.community,
    alt: 'Kenyan youth participants gathered outdoors around a study table in green Nairobi surroundings during a community outreach session',
  },
];

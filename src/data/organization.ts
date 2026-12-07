export const ORGANIZATION = {
  name: 'EM Mentorship',
  shortName: 'EM MENTORSHIP',
  initiativeType: 'Youth Mentorship Initiative',
  founderName: 'Elick Mungai Mongare',
  founderAlias: 'Minister Eric',
  tagline: 'Nurturing Purpose. Building Character. Shaping the Future.',
  motto: 'Learn Today, Lead Tomorrow.',
  vision:
    'To raise a generation of spiritually grounded, responsible, disciplined, purpose-driven young people who positively influence their families, communities, and society.',
  mission:
    'To mentor, guide, teach, encourage, and equip young people through biblical principles, practical life skills, character development, leadership training, guidance and counselling, and meaningful relationships that prepare them for life and purposeful living.',
  location: 'Nairobi, Kenya',
  audience: 'Young people aged 13–23 years',
  ageRange: '13–23 Years',
  phoneDisplay: '+254 701 197 626',
  phoneHref: 'tel:+254701197626',
  whatsappNumber: '254701197626',
  whatsappUrl: 'https://wa.me/254701197626',
  email: 'mungaelick@gmail.com',
  emailHref: 'mailto:mungaelick@gmail.com',
  tiktokUrl: 'https://vm.tiktok.com/ZS9PG7Q6khBxf-A6o4m/',
} as const;

/**
 * Set this path once the official uploaded logo file is placed in src/assets/brand/
 * e.g. '/src/assets/brand/em-mentorship-logo.png'
 */
export const OFFICIAL_LOGO_ASSET: string | null = null;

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
  category: 'Faith & Character' | 'Growth & Guidance' | 'Leadership & Career';
  summary: string;
}

export const SEVEN_PILLARS: PillarItem[] = [
  {
    index: '01',
    id: 'spiritual-formation',
    title: 'Spiritual Formation',
    category: 'Faith & Character',
    summary:
      "Helping young people develop faith, understand God's Word, prayer, Christian values, spiritual discipline, and a personal relationship with God.",
  },
  {
    index: '02',
    id: 'academic-development-excellence',
    title: 'Academic Development and Excellence',
    category: 'Leadership & Career',
    summary:
      'Encouraging discipline in learning, education, study habits, academic responsibility, perseverance, and excellence.',
  },
  {
    index: '03',
    id: 'character-moral-development',
    title: 'Character and Moral Development',
    category: 'Faith & Character',
    summary:
      'Building honesty, integrity, respect, humility, obedience, responsibility, self-control, kindness, and accountability.',
  },
  {
    index: '04',
    id: 'personal-emotional-development',
    title: 'Personal and Emotional Development',
    category: 'Growth & Guidance',
    summary:
      'Helping young people understand themselves, build confidence, manage emotions, overcome fear, deal with rejection, develop resilience, and make healthy choices.',
  },
  {
    index: '05',
    id: 'leadership-social-development',
    title: 'Leadership and Social Development',
    category: 'Leadership & Career',
    summary:
      'Developing leadership, communication, teamwork, respect, social responsibility, conflict resolution, and positive relationships.',
  },
  {
    index: '06',
    id: 'career-talent-purpose-development',
    title: 'Career, Talent and Purpose Development',
    category: 'Leadership & Career',
    summary:
      'Helping young people identify talents, explore careers, discover purpose, set goals, develop skills, and prepare for opportunities.',
  },
  {
    index: '07',
    id: 'guidance-counselling',
    title: 'Guidance and Counselling',
    category: 'Growth & Guidance',
    summary:
      'Providing a listening ear, guidance, encouragement, emotional support, and appropriate referrals for personal, family, academic, social, or emotional challenges.',
  },
];

export const CORE_OBJECTIVES: string[] = [
  'Help young people discover their identity, value, gifts, and purpose.',
  'Promote spiritual growth and a relationship with God.',
  'Nurture integrity, discipline, responsibility, respect, and good character.',
  'Equip young people with practical life skills.',
  'Provide guidance and support through challenges.',
  'Encourage academic growth, career awareness, talents, and personal development.',
  'Develop leadership abilities and positive influence.',
  'Create a supportive environment where young people can talk, ask questions, and seek help.',
  'Empower young people to make wise decisions and become responsible members of society.',
];

export interface CoreValueItem {
  index: string;
  name: string;
  meaning: string;
}

export const CORE_VALUES: CoreValueItem[] = [
  {
    index: '01',
    name: 'Faith',
    meaning: 'Trusting God and living according to biblical principles.',
  },
  {
    index: '02',
    name: 'Integrity',
    meaning: 'Doing what is right, even when no one is watching.',
  },
  {
    index: '03',
    name: 'Respect',
    meaning: 'Valuing every individual.',
  },
  {
    index: '04',
    name: 'Responsibility',
    meaning: "Taking ownership of one's actions and decisions.",
  },
  {
    index: '05',
    name: 'Discipline',
    meaning: 'Developing consistency and self-control.',
  },
  {
    index: '06',
    name: 'Compassion',
    meaning: 'Caring for others and their needs.',
  },
  {
    index: '07',
    name: 'Excellence',
    meaning: 'Striving to do our best.',
  },
  {
    index: '08',
    name: 'Purpose',
    meaning: 'Living intentionally and preparing for the future.',
  },
];

export interface OfficialProgramme {
  index: string;
  id: string;
  title: string;
  pillarConnection: string;
  description: string;
}

export const OFFICIAL_PROGRAMMES: OfficialProgramme[] = [
  {
    index: '01',
    id: 'mentorship-meetings',
    title: 'Mentorship Meetings',
    pillarConnection: 'Personal, Moral & Social Formation',
    description:
      'Regular interactive mentorship gatherings where young people aged 13–23 engage openly on identity, values, life choices, and purposeful living.',
  },
  {
    index: '02',
    id: 'bible-teaching-discipleship',
    title: 'Bible Teaching and Discipleship',
    pillarConnection: 'Spiritual Formation',
    description:
      "Grounded teaching of God's Word, prayer, and Christian discipleship designed to build spiritual discipline and a personal relationship with God.",
  },
  {
    index: '03',
    id: 'life-skills-training',
    title: 'Life Skills Training',
    pillarConnection: 'Personal & Emotional Development',
    description:
      'Practical equipping in self-management, healthy decision-making, emotional resilience, personal responsibility, and navigating daily challenges.',
  },
  {
    index: '04',
    id: 'leadership-development',
    title: 'Leadership Development',
    pillarConnection: 'Leadership & Social Development',
    description:
      'Training young people in communication, teamwork, conflict resolution, social responsibility, and positive influence among peers and communities.',
  },
  {
    index: '05',
    id: 'career-guidance',
    title: 'Career Guidance',
    pillarConnection: 'Career, Talent & Purpose Development',
    description:
      'Helping youth explore career paths, connect academic diligence to future opportunities, set goals, and prepare thoughtfully for next steps.',
  },
  {
    index: '06',
    id: 'guidance-and-counselling',
    title: 'Guidance and Counselling',
    pillarConnection: 'Guidance & Counselling',
    description:
      'Offering a listening ear, compassionate encouragement, emotional support, and appropriate referrals for personal, family, academic, or social challenges.',
  },
  {
    index: '07',
    id: 'talent-development',
    title: 'Talent Development',
    pillarConnection: 'Career, Talent & Purpose Development',
    description:
      'Creating space for young people to discover, nurture, and apply their God-given gifts, abilities, and creative potential.',
  },
  {
    index: '08',
    id: 'outreach-community-service',
    title: 'Outreach and Community Service',
    pillarConnection: 'Compassion & Social Responsibility',
    description:
      'Mobilizing young people to care for others and serve communities in Nairobi with humility, compassion, and active citizenship.',
  },
  {
    index: '09',
    id: 'workshops-and-conferences',
    title: 'Workshops and Conferences',
    pillarConnection: 'Cross-Pillar Equipping',
    description:
      'Focused thematic gatherings addressing faith, academic excellence, character, emotional health, and purpose for youth cohorts.',
  },
  {
    index: '10',
    id: 'parent-family-engagement',
    title: 'Parent and Family Engagement',
    pillarConnection: 'Safeguarding & Partnership',
    description:
      'Partnering constructively with parents and families so youth receive consistent encouragement and accountability at home and in mentorship.',
  },
];

export interface ProposedFutureInitiative {
  index: string;
  title: string;
  status: 'Proposed Future Capability';
  description: string;
}

export const PROPOSED_PROGRAMME_ENHANCEMENTS: ProposedFutureInitiative[] = [
  {
    index: '01',
    title: 'Age-Segmented Cohort Circles (13–15, 16–18, 19–23)',
    status: 'Proposed Future Capability',
    description:
      'Proposed grouping of mentorship meetings into dedicated age tracks so early teens, upper secondary students, and young adults receive stage-specific dialogue.',
  },
  {
    index: '02',
    title: 'Structured Mentorship Curriculum Resources',
    status: 'Proposed Future Capability',
    description:
      'Planned development of dedicated mentorship study guides and participant workbooks aligned to the Seven Pillars.',
  },
  {
    index: '03',
    title: 'Formal Mentor Equipping & Training Track',
    status: 'Proposed Future Capability',
    description:
      'Proposed training programme to equip and support additional vetted mentors serving youth across Nairobi.',
  },
];

export interface ApproachElement {
  index: string;
  title: string;
  detail: string;
}

export const APPROACH_ELEMENTS: ApproachElement[] = [
  {
    index: '01',
    title: 'Relationship',
    detail:
      'Building genuine relationships through trust, respect, care, and understanding.',
  },
  {
    index: '02',
    title: 'Teaching',
    detail:
      'Providing relevant biblical and practical lessons that address real-life situations.',
  },
  {
    index: '03',
    title: 'Listening',
    detail:
      'Giving young people an opportunity to express themselves without fear of being judged.',
  },
  {
    index: '04',
    title: 'Guidance',
    detail:
      'Helping young people make informed, responsible, and wise decisions.',
  },
  {
    index: '05',
    title: 'Encouragement',
    detail:
      'Reminding young people that their past, mistakes, or present challenges do not define their future.',
  },
  {
    index: '06',
    title: 'Empowerment',
    detail:
      'Helping young people take responsibility for their lives and develop their potential.',
  },
  {
    index: '07',
    title: 'Safeguarding',
    detail:
      'Promoting a safe, respectful, and supportive mentoring environment.',
  },
];

export interface ImpactFact {
  label: string;
  value: string;
  context: string;
}

export const ESTABLISHED_IMPACT_FACTS: ImpactFact[] = [
  {
    label: 'Current Reach',
    value: 'More than 50 young people',
    context: 'Youth currently reached through EM Mentorship activities.',
  },
  {
    label: 'Target Group',
    value: 'Ages 13–23',
    context: 'Teenagers and young adults guided in faith, character, and life skills.',
  },
  {
    label: 'Primary Location',
    value: 'Nairobi, Kenya',
    context: 'Active mentorship engagements rooted in Nairobi communities.',
  },
];

export const LONG_TERM_COMMITMENTS: { index: string; title: string; detail: string }[] = [
  {
    index: '01',
    title: 'Expanding Our Reach',
    detail:
      'Extending mentorship access to more teenagers and young adults aged 13–23 across Nairobi and beyond.',
  },
  {
    index: '02',
    title: 'Strengthening Programmes',
    detail:
      'Deepening the consistency and depth of our ten core mentorship, discipleship, guidance, and life-skills programmes.',
  },
  {
    index: '03',
    title: 'Developing Structured Mentorship Resources',
    detail:
      'Creating durable, practical mentorship guides and training materials anchored in our Seven Pillars.',
  },
  {
    index: '04',
    title: 'Equipping Mentors',
    detail:
      'Preparing and supporting dedicated mentors who embody integrity, compassion, and safeguarding standards.',
  },
];

export interface GalleryItem {
  id: string;
  figureNumber: string;
  title: string;
  category: 'Mentorship' | 'Workshops' | 'Community';
  caption: string;
  image: string;
  alt: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'illustrative-mentorship-dialogue',
    figureNumber: 'Illustrative Fig. 01',
    title: 'Youth Mentorship Dialogue',
    category: 'Mentorship',
    caption:
      'Illustrative photograph representing small-group youth mentorship conversation. Official EM Mentorship event photographs will be published once supplied.',
    image: IMAGES.hero,
    alt: 'Illustrative scene of Kenyan youth engaged in a mentorship discussion around a wooden table',
  },
  {
    id: 'illustrative-guidance-counselling',
    figureNumber: 'Illustrative Fig. 02',
    title: 'Guidance and Personal Encouragement',
    category: 'Mentorship',
    caption:
      'Illustrative photograph representing attentive guidance and listening. Not a documentary record of an EM Mentorship session.',
    image: IMAGES.about,
    alt: 'Illustrative scene of an adult mentor speaking attentively with two young students',
  },
  {
    id: 'illustrative-leadership-workshop',
    figureNumber: 'Illustrative Fig. 03',
    title: 'Leadership and Life Skills Collaboration',
    category: 'Workshops',
    caption:
      'Illustrative photograph representing youth teamwork and leadership skill-building.',
    image: IMAGES.approach,
    alt: 'Illustrative scene of East African young adults collaborating with notebooks in a workshop setting',
  },
  {
    id: 'illustrative-youth-conference',
    figureNumber: 'Illustrative Fig. 04',
    title: 'Workshops and Conferences Setting',
    category: 'Workshops',
    caption:
      'Illustrative photograph representing a youth conference and teaching gathering.',
    image: IMAGES.forum,
    alt: 'Illustrative scene of Kenyan students seated in a seminar hall during a youth forum',
  },
  {
    id: 'illustrative-outreach-service',
    figureNumber: 'Illustrative Fig. 05',
    title: 'Outreach and Community Service',
    category: 'Community',
    caption:
      'Illustrative photograph representing youth community outreach and peer encouragement.',
    image: IMAGES.community,
    alt: 'Illustrative scene of Kenyan youth working together outdoors in a community outreach activity',
  },
];

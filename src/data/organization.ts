import heroImage from '../assets/images/hero_nairobi_mentorship_1796635199424.jpg';
import aboutImage from '../assets/images/about_nairobi_leadership_1796635200030.jpg';
import approachImage from '../assets/images/approach_workshop_dialogue_1796635200476.jpg';
import forumImage from '../assets/images/gallery_youth_forum_1796635200374.jpg';
import communityImage from '../assets/images/gallery_community_service_1796635201831.jpg';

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

/** Original EM Mentorship logo supplied by the organization. */
export const OFFICIAL_LOGO_ASSET = 'data:image/jpeg;base64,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';

export const IMAGES = {
  hero: heroImage,
  about: aboutImage,
  approach: approachImage,
  forum: forumImage,
  community: communityImage,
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
      'Recognising the responsibility to protect young people and the need to develop clear, practical arrangements before expanding activities involving minors.',
  },
];

export interface ImpactFact {
  label: string;
  value: string;
  context: string;
}

export const ESTABLISHED_IMPACT_FACTS: ImpactFact[] = [
  { label: 'Development stage', value: 'A growing initiative', context: 'EM Mentorship is a small, developing youth mentorship initiative.' },
  { label: 'Intended audience', value: 'Ages 13–23', context: 'The initiative is intended to encourage and guide young people.' },
  { label: 'Location', value: 'Nairobi, Kenya', context: 'Based in Nairobi, Kenya.' },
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


/** Confirmed activities currently taking place; not a list of future programme areas. */
export const CURRENT_ACTIVITIES = [
  { title: 'Periodic in-person mentorship meetings', detail: 'Meetings are arranged from time to time. The mentor announces dates in the WhatsApp group when a meeting is planned.' },
  { title: 'WhatsApp group encouragement', detail: 'Mentorship advice videos and inspirational quotes are shared in the group.' },
  { title: 'Mentorship videos on TikTok', detail: 'The founder/mentor shares mentorship and advice videos on TikTok.' },
] as const;

export type NetworkCategory =
  | 'Technology & Dev'
  | 'Career & Business'
  | 'Education & Family'
  | 'Media & Social'
  | 'Travel & Transport'
  | 'Lifestyle & Living';

export interface NetworkWebsite {
  id: number;
  name: string;
  url: string | null;
  category: NetworkCategory;
  description: string;
  icon: string;
  isCurrent?: boolean;
  note?: string;
}

export const PARENT_NETWORK = {
  name: 'RajToolBox Network',
  url: 'https://www.rajtoolbox.com/',
  founder: 'Raj Singh Sengar',
  qualification: 'B.Sc. Physics',
  email: 'rajdailytools@gmail.com',
  tagline: 'A connected network of practical online tools, calculators, and digital platforms.',
};

/**
 * Official RajToolBox Network directory (all 26 websites).
 * Note: RajYouTubeBox URL is intentionally left null until its verified official URL is supplied.
 */
export const NETWORK_WEBSITES: NetworkWebsite[] = [
  {
    id: 1,
    name: 'RajDevBox',
    url: 'https://www.rajdevbox.online/',
    category: 'Technology & Dev',
    description: 'Developer utilities, code formatters, and everyday web engineering helpers.',
    icon: 'Code2',
  },
  {
    id: 2,
    name: 'RajResumeBox',
    url: 'https://www.rajresumebox.online/',
    category: 'Career & Business',
    description: 'Resume building utilities and structured CV formatting tools for job seekers.',
    icon: 'FileText',
  },
  {
    id: 3,
    name: 'RajHRBox',
    url: 'https://www.rajhrbox.online/',
    category: 'Career & Business',
    description: 'Human resources calculators, payroll helpers, and workplace planning utilities.',
    icon: 'Users',
  },
  {
    id: 4,
    name: 'RajStudyBox',
    url: 'https://www.rajstudybox.online/',
    category: 'Education & Family',
    description: 'Study planners, academic calculators, and practical learning utilities for students.',
    icon: 'GraduationCap',
  },
  {
    id: 5,
    name: 'RajJobBox',
    url: 'https://www.rajjobbox.online/',
    category: 'Career & Business',
    description: 'Job search planning tools, interview preparation helpers, and career resources.',
    icon: 'Briefcase',
  },
  {
    id: 6,
    name: 'RajBusinessBox',
    url: 'https://www.rajbusinessbox.online/',
    category: 'Career & Business',
    description: 'Business calculators, margin planning, and day-to-day operational tools.',
    icon: 'Building2',
  },
  {
    id: 7,
    name: 'RajFitBox',
    url: 'https://www.rajfitbox.online/',
    category: 'Lifestyle & Living',
    description: 'Fitness calculators, workout trackers, and wellness planning utilities.',
    icon: 'HeartPulse',
  },
  {
    id: 8,
    name: 'RajSpeedBox',
    url: 'https://www.rajspeedbox.online/',
    category: 'Technology & Dev',
    description: 'Speed, performance, and conversion utilities built for quick diagnostics.',
    icon: 'Gauge',
  },
  {
    id: 9,
    name: 'RajShippingBox',
    url: 'https://www.rajshippingbox.online/',
    category: 'Travel & Transport',
    description: 'Shipping calculators, package dimension tools, and freight logistics utilities.',
    icon: 'Package',
  },
  {
    id: 10,
    name: 'RajSocialBox',
    url: 'https://www.rajsocialbox.online/',
    category: 'Media & Social',
    description: 'Social media planning tools, caption utilities, and content sizing helpers.',
    icon: 'Share2',
  },
  {
    id: 11,
    name: 'RajVideoBox',
    url: 'https://www.rajvideobox.online/',
    category: 'Media & Social',
    description: 'Video planning, aspect-ratio, and creator workflow utilities.',
    icon: 'Video',
  },
  {
    id: 12,
    name: 'RajMusicBox',
    url: 'https://www.rajmusicbox.online/',
    category: 'Media & Social',
    description: 'Music and audio utilities including tempo, pitch, and listening tools.',
    icon: 'Music',
  },
  {
    id: 13,
    name: 'RajYouTubeBox',
    url: null,
    category: 'Media & Social',
    description: 'YouTube creator planning and channel helper platform within RajToolBox Network.',
    icon: 'PlaySquare',
    note: 'Verified URL pending',
  },
  {
    id: 14,
    name: 'RajSolarBox',
    url: 'https://www.rajsolarbox.online/',
    category: 'Technology & Dev',
    description: 'Solar energy calculators, panel sizing, and clean power planning utilities.',
    icon: 'Sun',
  },
  {
    id: 15,
    name: 'RajTravelBox',
    url: 'https://www.rajtravelbox.online/',
    category: 'Travel & Transport',
    description: 'International travel planning, trip calculators, live currency & weather utilities.',
    icon: 'Plane',
    isCurrent: true,
  },
  {
    id: 16,
    name: 'RajClimateBox',
    url: 'https://www.rajclimatebox.online/',
    category: 'Lifestyle & Living',
    description: 'Climate awareness tools, environmental calculators, and sustainability insights.',
    icon: 'CloudSun',
  },
  {
    id: 17,
    name: 'RajAgriBox',
    url: 'http://rajagribox.online/',
    category: 'Lifestyle & Living',
    description: 'Agriculture planning calculators and practical farming utility resources.',
    icon: 'Sprout',
  },
  {
    id: 18,
    name: 'RajInvestBox',
    url: 'http://rajinvestbox.online/',
    category: 'Career & Business',
    description: 'Investment calculators, compounding estimators, and financial planning helpers.',
    icon: 'TrendingUp',
  },
  {
    id: 19,
    name: 'RajTechBox',
    url: 'https://www.rajtechbox.online/',
    category: 'Technology & Dev',
    description: 'Everyday tech utilities, hardware converters, and digital reference tools.',
    icon: 'Cpu',
  },
  {
    id: 20,
    name: 'RajFashionBox',
    url: 'https://rajfashionbox.online/',
    category: 'Lifestyle & Living',
    description: 'Fashion sizing guides, outfit planners, and style utility tools.',
    icon: 'Shirt',
  },
  {
    id: 21,
    name: 'RajPropertyBox',
    url: 'https://www.rajpropertybox.online/',
    category: 'Career & Business',
    description: 'Real estate area converters, EMI helpers, and property planning tools.',
    icon: 'Home',
  },
  {
    id: 22,
    name: 'RajPetBox',
    url: 'https://rajpetbox.online/',
    category: 'Lifestyle & Living',
    description: 'Pet care calculators, feeding planners, and everyday companion utilities.',
    icon: 'PawPrint',
  },
  {
    id: 23,
    name: 'RajPrintBox',
    url: 'http://rajprintbox.online/',
    category: 'Technology & Dev',
    description: 'Print sizing, DPI resolution, and paper format conversion utilities.',
    icon: 'Printer',
  },
  {
    id: 24,
    name: 'RajLanguageBox',
    url: 'https://www.rajlanguagebox.online/',
    category: 'Education & Family',
    description: 'Language learning utilities, text tools, and multilingual reference helpers.',
    icon: 'Languages',
  },
  {
    id: 25,
    name: 'RajMathBox',
    url: 'https://www.rajmathbox.online/',
    category: 'Education & Family',
    description: 'Mathematics calculators, formula solvers, and quick numerical utilities.',
    icon: 'Calculator',
  },
  {
    id: 26,
    name: 'RajParentBox',
    url: 'https://rajparentbox.online/',
    category: 'Education & Family',
    description: 'Practical parenting utilities, child schedule tools, and family planners.',
    icon: 'Baby',
  },
];

export const NETWORK_CATEGORIES: ('All' | NetworkCategory)[] = [
  'All',
  'Travel & Transport',
  'Technology & Dev',
  'Career & Business',
  'Education & Family',
  'Media & Social',
  'Lifestyle & Living',
];

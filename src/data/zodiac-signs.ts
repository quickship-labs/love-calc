export interface ZodiacSign {
  slug: string;
  name: string;
  symbol: string;
  element: 'fire' | 'earth' | 'air' | 'water';
  dateRange: string;
  traits: string[];
  soulmateMatches: string[]; // top 3 best matches
  worstMatches: string[]; // 2 worst matches
  loveStyle: string; // 2-3 sentences
  attractedTo: string; // What they look for in a partner
}

export const zodiacSignsData: ZodiacSign[] = [
  {
    slug: 'aries',
    name: 'Aries',
    symbol: '\u2648',
    element: 'fire',
    dateRange: 'March 21 - April 19',
    traits: ['Bold', 'Passionate', 'Competitive', 'Energetic', 'Spontaneous'],
    soulmateMatches: ['leo', 'sagittarius', 'libra'],
    worstMatches: ['cancer', 'capricorn'],
    loveStyle: 'Aries loves fiercely and without reservation. They pursue their partners with intensity and thrive on excitement and novelty in relationships. They need a partner who can match their energy and keep up with their adventurous spirit.',
    attractedTo: 'Confidence, independence, and a zest for life',
  },
  {
    slug: 'taurus',
    name: 'Taurus',
    symbol: '\u2649',
    element: 'earth',
    dateRange: 'April 20 - May 20',
    traits: ['Loyal', 'Sensual', 'Patient', 'Devoted', 'Grounded'],
    soulmateMatches: ['virgo', 'capricorn', 'cancer'],
    worstMatches: ['aquarius', 'leo'],
    loveStyle: 'Taurus is the ultimate romantic, creating beautiful experiences and showing love through touch and comfort. They build relationships slowly but once committed, they are unwavering. Stability and trust are non-negotiable.',
    attractedTo: 'Reliability, warmth, and appreciation for the finer things',
  },
  {
    slug: 'gemini',
    name: 'Gemini',
    symbol: '\u264A',
    element: 'air',
    dateRange: 'May 21 - June 20',
    traits: ['Witty', 'Curious', 'Adaptable', 'Social', 'Expressive'],
    soulmateMatches: ['libra', 'aquarius', 'sagittarius'],
    worstMatches: ['virgo', 'pisces'],
    loveStyle: 'Gemini needs mental stimulation above all else in love. They fall for someone who can hold a great conversation and keep them guessing. Variety and communication are the keys to their heart.',
    attractedTo: 'Intelligence, humor, and a sense of adventure',
  },
  {
    slug: 'cancer',
    name: 'Cancer',
    symbol: '\u264B',
    element: 'water',
    dateRange: 'June 21 - July 22',
    traits: ['Nurturing', 'Intuitive', 'Protective', 'Emotional', 'Devoted'],
    soulmateMatches: ['scorpio', 'pisces', 'taurus'],
    worstMatches: ['aries', 'sagittarius'],
    loveStyle: 'Cancer loves with their whole heart and creates a deep emotional sanctuary for their partner. They express love through care, cooking, and creating a warm home. They need emotional security and a partner who values family.',
    attractedTo: 'Emotional depth, loyalty, and a nurturing nature',
  },
  {
    slug: 'leo',
    name: 'Leo',
    symbol: '\u264C',
    element: 'fire',
    dateRange: 'July 23 - August 22',
    traits: ['Generous', 'Dramatic', 'Confident', 'Warm', 'Charismatic'],
    soulmateMatches: ['aries', 'sagittarius', 'libra'],
    worstMatches: ['taurus', 'scorpio'],
    loveStyle: 'Leo loves grandly and generously, showering their partner with attention and affection. They want to be adored and will adore right back tenfold. Romance, loyalty, and passion are at the center of every Leo relationship.',
    attractedTo: 'Admiration, creativity, and someone who shines alongside them',
  },
  {
    slug: 'virgo',
    name: 'Virgo',
    symbol: '\u264D',
    element: 'earth',
    dateRange: 'August 23 - September 22',
    traits: ['Thoughtful', 'Analytical', 'Devoted', 'Practical', 'Kind'],
    soulmateMatches: ['taurus', 'capricorn', 'cancer'],
    worstMatches: ['gemini', 'sagittarius'],
    loveStyle: 'Virgo shows love through acts of service and attention to detail. They remember the little things and work tirelessly to improve the relationship. They may not be the most outwardly romantic, but their devotion runs deep.',
    attractedTo: 'Integrity, intelligence, and genuine kindness',
  },
  {
    slug: 'libra',
    name: 'Libra',
    symbol: '\u264E',
    element: 'air',
    dateRange: 'September 23 - October 22',
    traits: ['Charming', 'Harmonious', 'Fair', 'Romantic', 'Social'],
    soulmateMatches: ['gemini', 'aquarius', 'leo'],
    worstMatches: ['cancer', 'capricorn'],
    loveStyle: 'Libra is the zodiac\'s true romantic, always seeking their perfect partner. They create beautiful, balanced relationships and value harmony above all. They express love through thoughtful gestures, meaningful conversations, and elegant experiences.',
    attractedTo: 'Beauty, balance, and a refined sense of style',
  },
  {
    slug: 'scorpio',
    name: 'Scorpio',
    symbol: '\u264F',
    element: 'water',
    dateRange: 'October 23 - November 21',
    traits: ['Intense', 'Passionate', 'Loyal', 'Magnetic', 'Perceptive'],
    soulmateMatches: ['cancer', 'pisces', 'virgo'],
    worstMatches: ['leo', 'aquarius'],
    loveStyle: 'Scorpio loves with an unmatched intensity and depth. They seek soul-level connections and will go to the ends of the earth for the person they love. Trust is sacred, and once earned, their loyalty is eternal.',
    attractedTo: 'Depth, mystery, and unwavering honesty',
  },
  {
    slug: 'sagittarius',
    name: 'Sagittarius',
    symbol: '\u2650',
    element: 'fire',
    dateRange: 'November 22 - December 21',
    traits: ['Adventurous', 'Optimistic', 'Free-spirited', 'Honest', 'Philosophical'],
    soulmateMatches: ['aries', 'leo', 'aquarius'],
    worstMatches: ['virgo', 'cancer'],
    loveStyle: 'Sagittarius approaches love as the greatest adventure of all. They need freedom within a relationship and a partner who wants to explore the world alongside them. Their love is expansive, honest, and full of laughter.',
    attractedTo: 'Freedom, humor, and a love of exploration',
  },
  {
    slug: 'capricorn',
    name: 'Capricorn',
    symbol: '\u2651',
    element: 'earth',
    dateRange: 'December 22 - January 19',
    traits: ['Ambitious', 'Disciplined', 'Reliable', 'Traditional', 'Loyal'],
    soulmateMatches: ['taurus', 'virgo', 'pisces'],
    worstMatches: ['aries', 'libra'],
    loveStyle: 'Capricorn takes love seriously and builds relationships like they build their careers — with dedication and long-term vision. They show love through commitment, providing security, and working hard for their family\'s future.',
    attractedTo: 'Ambition, maturity, and shared goals for the future',
  },
  {
    slug: 'aquarius',
    name: 'Aquarius',
    symbol: '\u2652',
    element: 'air',
    dateRange: 'January 20 - February 18',
    traits: ['Innovative', 'Independent', 'Humanitarian', 'Unique', 'Intellectual'],
    soulmateMatches: ['gemini', 'libra', 'sagittarius'],
    worstMatches: ['taurus', 'scorpio'],
    loveStyle: 'Aquarius loves unconventionally and values friendship as the foundation of romance. They need intellectual connection and space to be themselves. Their love is progressive, accepting, and often ahead of its time.',
    attractedTo: 'Originality, open-mindedness, and a cause to believe in',
  },
  {
    slug: 'pisces',
    name: 'Pisces',
    symbol: '\u2653',
    element: 'water',
    dateRange: 'February 19 - March 20',
    traits: ['Dreamy', 'Compassionate', 'Artistic', 'Intuitive', 'Selfless'],
    soulmateMatches: ['cancer', 'scorpio', 'capricorn'],
    worstMatches: ['gemini', 'sagittarius'],
    loveStyle: 'Pisces loves with a boundless, almost fairy-tale devotion. They merge with their partner emotionally and create a world of romance and imagination. They need a partner who appreciates their sensitivity and dreams alongside them.',
    attractedTo: 'Emotional depth, creativity, and gentle strength',
  },
];

export function getZodiacSignBySlug(slug: string): ZodiacSign | undefined {
  return zodiacSignsData.find((s) => s.slug === slug);
}

export function getAllZodiacSlugs(): string[] {
  return zodiacSignsData.map((s) => s.slug);
}

export function getSignName(slug: string): string {
  return zodiacSignsData.find((s) => s.slug === slug)?.name || slug;
}

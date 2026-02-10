export interface RelationshipQuestion {
  id: string;
  question: string;
  options: {
    id: string;
    text: string;
    scores: Record<string, number>;
  }[];
}

export interface RelationshipResult {
  id: string;
  title: string;
  emoji: string;
  description: string;
  traits: string[];
  tips: string[];
  compatibility: string;
}

export const relationshipResults: RelationshipResult[] = [
  {
    id: 'secure-attachment',
    title: 'Secure & Steady',
    emoji: '\u{1F3E0}',
    description:
      'You bring a grounded, emotionally stable presence to your relationships. You are comfortable with intimacy and independence in equal measure, and you communicate your needs clearly without fear or hesitation. Partners feel safe with you because you offer consistency and warmth. You handle conflict with maturity and are able to repair after disagreements without holding grudges.',
    traits: [
      'Communicates feelings openly and honestly',
      'Comfortable with both closeness and personal space',
      'Trusts their partner and does not need constant reassurance',
      'Handles conflict calmly and seeks resolution',
      'Emotionally available and responsive to a partner\'s needs',
    ],
    tips: [
      'Continue nurturing your emotional awareness and open communication',
      'Be patient with partners who may have different attachment styles',
      'Use your stability as a foundation to keep growing together',
      'Remember that even secure relationships benefit from intentional effort and date nights',
    ],
    compatibility:
      'You pair well with all types but bring out the best in Passionate & Connected partners, helping them feel safe enough to relax into the relationship',
  },
  {
    id: 'anxious-attachment',
    title: 'Passionate & Connected',
    emoji: '\u{1F525}',
    description:
      'You love deeply and wholeheartedly, bringing incredible emotional intensity to your relationships. You are highly attuned to your partner\'s moods and crave closeness and reassurance. When you feel connected, you are the most devoted and attentive partner anyone could ask for. Your challenge is managing the worry that sometimes accompanies your deep capacity for love.',
    traits: [
      'Deeply empathetic and attuned to a partner\'s emotions',
      'Craves frequent communication and reassurance',
      'Falls in love passionately and gives their whole heart',
      'Can become anxious when a partner seems distant or distracted',
      'Highly invested in the relationship and willing to work through challenges',
    ],
    tips: [
      'Practice self-soothing techniques before reacting to perceived distance',
      'Communicate your needs directly instead of testing your partner',
      'Build a strong sense of self outside the relationship through hobbies and friendships',
      'Choose partners who are consistent and communicative to help you feel secure',
    ],
    compatibility:
      'You thrive with Secure & Steady partners whose consistency helps calm your worries, creating a balanced and deeply loving dynamic',
  },
  {
    id: 'avoidant-attachment',
    title: 'Independent & Free',
    emoji: '\u{1F985}',
    description:
      'You value your autonomy and personal space highly, and you bring a refreshing sense of self-sufficiency to your relationships. You are often the calm, cool presence that others admire. You show love through actions more than words and need a partner who respects your independence. Your greatest strength is your ability to maintain your identity within a partnership.',
    traits: [
      'Values personal space and alone time to recharge',
      'Shows love through thoughtful actions rather than grand verbal declarations',
      'Keeps a cool head during emotional conflicts',
      'Takes time to open up and build trust gradually',
      'Maintains strong personal boundaries and a rich independent life',
    ],
    tips: [
      'Practice sharing your feelings even when it feels uncomfortable',
      'Reassure your partner verbally that you care, even if it does not come naturally',
      'Recognize that needing space is valid, but communicate it kindly rather than withdrawing',
      'Push yourself to be slightly more vulnerable than feels comfortable to deepen intimacy',
    ],
    compatibility:
      'You pair well with Secure & Steady partners who respect your need for space while gently encouraging deeper emotional connection',
  },
  {
    id: 'growth-oriented',
    title: 'Growth & Adventure',
    emoji: '\u{1F331}',
    description:
      'You see relationships as a journey of mutual discovery and personal evolution. You are always looking for ways to grow, try new things, and push boundaries together with your partner. Stagnation is your biggest fear, and you thrive when both partners are committed to becoming their best selves. You bring energy, curiosity, and a sense of possibility to every relationship.',
    traits: [
      'Constantly seeking new experiences and challenges to share',
      'Values personal development and encourages it in a partner',
      'Gets restless in relationships that feel routine or stagnant',
      'Open-minded and adaptable to change',
      'Sees challenges as opportunities for the relationship to strengthen',
    ],
    tips: [
      'Balance your drive for novelty with appreciation for the comfort of familiar routines',
      'Make sure growth goals are shared rather than imposed on your partner',
      'Celebrate small everyday moments, not just big milestones and adventures',
      'Check in regularly to ensure your partner is energized, not exhausted, by the pace of change',
    ],
    compatibility:
      'You pair best with other Growth & Adventure types or Secure & Steady partners who share your enthusiasm for exploration while providing a stable home base',
  },
];

export const relationshipQuestions: RelationshipQuestion[] = [
  {
    id: 'rq-1',
    question:
      'Your partner wants to spend the entire weekend together. How do you feel?',
    options: [
      {
        id: 'rq-1-a',
        text: 'Sounds wonderful. I love spending relaxed, quality time together.',
        scores: {
          'secure-attachment': 3,
          'anxious-attachment': 1,
          'avoidant-attachment': 0,
          'growth-oriented': 0,
        },
      },
      {
        id: 'rq-1-b',
        text: 'Thrilled! The more time together the better. I would cancel everything else.',
        scores: {
          'secure-attachment': 0,
          'anxious-attachment': 3,
          'avoidant-attachment': 0,
          'growth-oriented': 1,
        },
      },
      {
        id: 'rq-1-c',
        text: 'I would prefer to spend some of that time on my own hobbies and recharge.',
        scores: {
          'secure-attachment': 0,
          'anxious-attachment': 0,
          'avoidant-attachment': 3,
          'growth-oriented': 0,
        },
      },
      {
        id: 'rq-1-d',
        text: 'Great, but let us plan something exciting and new rather than just hanging around.',
        scores: {
          'secure-attachment': 0,
          'anxious-attachment': 0,
          'avoidant-attachment': 0,
          'growth-oriented': 3,
        },
      },
    ],
  },
  {
    id: 'rq-2',
    question:
      'Your partner has not texted you back for several hours. What is your first reaction?',
    options: [
      {
        id: 'rq-2-a',
        text: 'They are probably just busy. I will hear from them when they are free.',
        scores: {
          'secure-attachment': 3,
          'anxious-attachment': 0,
          'avoidant-attachment': 1,
          'growth-oriented': 0,
        },
      },
      {
        id: 'rq-2-b',
        text: 'I start wondering if something is wrong or if they are upset with me.',
        scores: {
          'secure-attachment': 0,
          'anxious-attachment': 3,
          'avoidant-attachment': 0,
          'growth-oriented': 0,
        },
      },
      {
        id: 'rq-2-c',
        text: 'I barely notice because I have been deep in my own activities.',
        scores: {
          'secure-attachment': 0,
          'anxious-attachment': 0,
          'avoidant-attachment': 3,
          'growth-oriented': 0,
        },
      },
      {
        id: 'rq-2-d',
        text: 'I use the time to work on something meaningful and text them about it later.',
        scores: {
          'secure-attachment': 1,
          'anxious-attachment': 0,
          'avoidant-attachment': 0,
          'growth-oriented': 3,
        },
      },
    ],
  },
  {
    id: 'rq-3',
    question:
      'After a big argument with your partner, what do you typically want to do?',
    options: [
      {
        id: 'rq-3-a',
        text: 'Talk it through calmly and find a resolution together.',
        scores: {
          'secure-attachment': 3,
          'anxious-attachment': 1,
          'avoidant-attachment': 0,
          'growth-oriented': 0,
        },
      },
      {
        id: 'rq-3-b',
        text: 'Reconnect immediately. I cannot stand feeling disconnected from them.',
        scores: {
          'secure-attachment': 0,
          'anxious-attachment': 3,
          'avoidant-attachment': 0,
          'growth-oriented': 0,
        },
      },
      {
        id: 'rq-3-c',
        text: 'Take space to cool down on my own before revisiting the issue.',
        scores: {
          'secure-attachment': 0,
          'anxious-attachment': 0,
          'avoidant-attachment': 3,
          'growth-oriented': 1,
        },
      },
      {
        id: 'rq-3-d',
        text: 'Reflect on what the argument revealed and how we can grow from it.',
        scores: {
          'secure-attachment': 1,
          'anxious-attachment': 0,
          'avoidant-attachment': 0,
          'growth-oriented': 3,
        },
      },
    ],
  },
  {
    id: 'rq-4',
    question:
      'Your partner is offered an amazing job opportunity in another city. How do you approach it?',
    options: [
      {
        id: 'rq-4-a',
        text: 'We sit down together and weigh the pros and cons as a team.',
        scores: {
          'secure-attachment': 3,
          'anxious-attachment': 0,
          'avoidant-attachment': 0,
          'growth-oriented': 1,
        },
      },
      {
        id: 'rq-4-b',
        text: 'I worry about what it means for us and need reassurance that we will stay close.',
        scores: {
          'secure-attachment': 0,
          'anxious-attachment': 3,
          'avoidant-attachment': 0,
          'growth-oriented': 0,
        },
      },
      {
        id: 'rq-4-c',
        text: 'I think they should do what is best for their career. We can figure things out.',
        scores: {
          'secure-attachment': 0,
          'anxious-attachment': 0,
          'avoidant-attachment': 3,
          'growth-oriented': 0,
        },
      },
      {
        id: 'rq-4-d',
        text: 'This could be an exciting new chapter for both of us. I am open to the adventure.',
        scores: {
          'secure-attachment': 0,
          'anxious-attachment': 0,
          'avoidant-attachment': 0,
          'growth-oriented': 3,
        },
      },
    ],
  },
  {
    id: 'rq-5',
    question:
      'How do you feel about sharing passwords and having access to each other\'s phones?',
    options: [
      {
        id: 'rq-5-a',
        text: 'I am open to it if it comes up naturally, but I do not feel the need to check.',
        scores: {
          'secure-attachment': 3,
          'anxious-attachment': 0,
          'avoidant-attachment': 0,
          'growth-oriented': 1,
        },
      },
      {
        id: 'rq-5-b',
        text: 'I would feel more secure knowing we have nothing to hide from each other.',
        scores: {
          'secure-attachment': 0,
          'anxious-attachment': 3,
          'avoidant-attachment': 0,
          'growth-oriented': 0,
        },
      },
      {
        id: 'rq-5-c',
        text: 'I prefer to keep some things private. Everyone deserves personal space.',
        scores: {
          'secure-attachment': 0,
          'anxious-attachment': 0,
          'avoidant-attachment': 3,
          'growth-oriented': 0,
        },
      },
      {
        id: 'rq-5-d',
        text: 'Trust should be built through actions and communication, not phone access.',
        scores: {
          'secure-attachment': 1,
          'anxious-attachment': 0,
          'avoidant-attachment': 0,
          'growth-oriented': 3,
        },
      },
    ],
  },
  {
    id: 'rq-6',
    question:
      'Your partner wants to have a deep conversation about the future of your relationship. What is your reaction?',
    options: [
      {
        id: 'rq-6-a',
        text: 'I welcome it. Open conversation about where we are headed is healthy.',
        scores: {
          'secure-attachment': 3,
          'anxious-attachment': 0,
          'avoidant-attachment': 0,
          'growth-oriented': 1,
        },
      },
      {
        id: 'rq-6-b',
        text: 'I am eager but nervous. I hope they feel as strongly about our future as I do.',
        scores: {
          'secure-attachment': 0,
          'anxious-attachment': 3,
          'avoidant-attachment': 0,
          'growth-oriented': 0,
        },
      },
      {
        id: 'rq-6-c',
        text: 'I feel a bit of pressure. I would rather let things unfold organically.',
        scores: {
          'secure-attachment': 0,
          'anxious-attachment': 0,
          'avoidant-attachment': 3,
          'growth-oriented': 0,
        },
      },
      {
        id: 'rq-6-d',
        text: 'Excited. I love envisioning all the things we could do and become together.',
        scores: {
          'secure-attachment': 0,
          'anxious-attachment': 1,
          'avoidant-attachment': 0,
          'growth-oriented': 3,
        },
      },
    ],
  },
  {
    id: 'rq-7',
    question:
      'Your partner starts spending more time with a new friend. How do you handle it?',
    options: [
      {
        id: 'rq-7-a',
        text: 'Good for them. Having their own friendships is important and healthy.',
        scores: {
          'secure-attachment': 3,
          'anxious-attachment': 0,
          'avoidant-attachment': 1,
          'growth-oriented': 0,
        },
      },
      {
        id: 'rq-7-b',
        text: 'I feel a twinge of jealousy and want to know more about this new friend.',
        scores: {
          'secure-attachment': 0,
          'anxious-attachment': 3,
          'avoidant-attachment': 0,
          'growth-oriented': 0,
        },
      },
      {
        id: 'rq-7-c',
        text: 'I appreciate having some extra time to myself while they are out.',
        scores: {
          'secure-attachment': 0,
          'anxious-attachment': 0,
          'avoidant-attachment': 3,
          'growth-oriented': 0,
        },
      },
      {
        id: 'rq-7-d',
        text: 'I am curious and would love to meet this person and maybe all hang out together.',
        scores: {
          'secure-attachment': 1,
          'anxious-attachment': 0,
          'avoidant-attachment': 0,
          'growth-oriented': 3,
        },
      },
    ],
  },
  {
    id: 'rq-8',
    question:
      'What does your ideal relationship look like in five years?',
    options: [
      {
        id: 'rq-8-a',
        text: 'A stable, loving partnership built on mutual trust and shared routines.',
        scores: {
          'secure-attachment': 3,
          'anxious-attachment': 1,
          'avoidant-attachment': 0,
          'growth-oriented': 0,
        },
      },
      {
        id: 'rq-8-b',
        text: 'An incredibly close bond where we are each other\'s whole world.',
        scores: {
          'secure-attachment': 0,
          'anxious-attachment': 3,
          'avoidant-attachment': 0,
          'growth-oriented': 0,
        },
      },
      {
        id: 'rq-8-c',
        text: 'Two independent people who choose to be together while maintaining their own lives.',
        scores: {
          'secure-attachment': 0,
          'anxious-attachment': 0,
          'avoidant-attachment': 3,
          'growth-oriented': 1,
        },
      },
      {
        id: 'rq-8-d',
        text: 'A dynamic partnership that has evolved through shared goals, travel, and new challenges.',
        scores: {
          'secure-attachment': 0,
          'anxious-attachment': 0,
          'avoidant-attachment': 0,
          'growth-oriented': 3,
        },
      },
    ],
  },
  {
    id: 'rq-9',
    question:
      'Your partner is going through a hard time and becomes emotionally withdrawn. What do you do?',
    options: [
      {
        id: 'rq-9-a',
        text: 'Gently let them know I am here when they are ready to talk, and give them space in the meantime.',
        scores: {
          'secure-attachment': 3,
          'anxious-attachment': 0,
          'avoidant-attachment': 1,
          'growth-oriented': 0,
        },
      },
      {
        id: 'rq-9-b',
        text: 'I feel their withdrawal deeply and try hard to get them to open up and reconnect.',
        scores: {
          'secure-attachment': 0,
          'anxious-attachment': 3,
          'avoidant-attachment': 0,
          'growth-oriented': 0,
        },
      },
      {
        id: 'rq-9-c',
        text: 'I give them plenty of room. I understand needing to process things alone.',
        scores: {
          'secure-attachment': 0,
          'anxious-attachment': 0,
          'avoidant-attachment': 3,
          'growth-oriented': 0,
        },
      },
      {
        id: 'rq-9-d',
        text: 'I suggest we try something new together, like a class or trip, to shift the energy.',
        scores: {
          'secure-attachment': 0,
          'anxious-attachment': 0,
          'avoidant-attachment': 0,
          'growth-oriented': 3,
        },
      },
    ],
  },
  {
    id: 'rq-10',
    question:
      'What matters most to you when choosing a long-term partner?',
    options: [
      {
        id: 'rq-10-a',
        text: 'Emotional maturity, reliability, and the ability to communicate honestly.',
        scores: {
          'secure-attachment': 3,
          'anxious-attachment': 0,
          'avoidant-attachment': 0,
          'growth-oriented': 1,
        },
      },
      {
        id: 'rq-10-b',
        text: 'Deep emotional connection, devotion, and making me feel like their top priority.',
        scores: {
          'secure-attachment': 0,
          'anxious-attachment': 3,
          'avoidant-attachment': 0,
          'growth-oriented': 0,
        },
      },
      {
        id: 'rq-10-c',
        text: 'Respect for my independence and not being overly needy or clingy.',
        scores: {
          'secure-attachment': 0,
          'anxious-attachment': 0,
          'avoidant-attachment': 3,
          'growth-oriented': 0,
        },
      },
      {
        id: 'rq-10-d',
        text: 'Shared ambition, curiosity about the world, and a desire to keep evolving.',
        scores: {
          'secure-attachment': 0,
          'anxious-attachment': 0,
          'avoidant-attachment': 0,
          'growth-oriented': 3,
        },
      },
    ],
  },
];

export function getRelationshipResultById(
  id: string
): RelationshipResult | undefined {
  return relationshipResults.find((r) => r.id === id);
}

export function getAllRelationshipResultIds(): string[] {
  return relationshipResults.map((r) => r.id);
}
